# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = [
#   "numpy==2.5.4", "onnxruntime==1.31.0", "Pillow==13.0.0",
#   "Flask==3.1.2", "waitress==3.0.2",
# ]
# ///
"""Place grimace.onnx next to this file, then run: uv run serve.py"""
from io import BytesIO
import json
import os
from pathlib import Path

from flask import Flask, jsonify, request
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps
from waitress import serve

model = Path(__file__).with_name("grimace.onnx")
if not model.is_file():
    raise SystemExit("Request the Grimace One model and place grimace.onnx next to serve.py.")

ort.disable_telemetry_events()
options = ort.SessionOptions()
options.intra_op_num_threads = 2
session = ort.InferenceSession(str(model), options, providers=["CPUExecutionProvider"])
names = json.loads(session.get_modelmeta().custom_metadata_map.get("grimace.names", "[]"))
size = session.get_inputs()[0].shape[1]
if len(names) != 36 or session.get_inputs()[0].shape != [1, size, size, 3]:
    raise SystemExit("Expected the Grimace One single-face ONNX export.")

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 8 * 1024 * 1024


@app.get("/health")
def health():
    return {"ready": True}


@app.post("/v1/landmarks")
def landmarks():
    if request.mimetype != "image/jpeg":
        return jsonify(error="Send a JPEG with Content-Type: image/jpeg."), 415
    try:
        with Image.open(BytesIO(request.get_data()), formats=["JPEG"]) as photo:
            if photo.width != photo.height or photo.width > 4096:
                return jsonify(error="Use a square crop up to 4096 pixels per side."), 422
            image = ImageOps.exif_transpose(photo).convert("RGB")
    except (OSError, ValueError, Image.DecompressionBombError):
        return jsonify(error="Could not read this JPEG."), 400

    rgb = np.asarray(image.resize((size, size), Image.Resampling.BOX), dtype=np.uint8)
    points = session.run(["landmarks"], {"rgb": rgb[None]})[0][0]
    return {
        "width": image.width,
        "height": image.height,
        "landmarks": [
            {"name": name, "x": round(float(x) * image.width, 2),
             "y": round(float(y) * image.height, 2), "confidence": round(float(score), 4)}
            for name, (x, y, score) in zip(names, points, strict=True)
        ],
    }


if __name__ == "__main__":
    serve(app, host=os.getenv("GRIMACE_HOST", "127.0.0.1"), port=8765,
          threads=1, max_request_body_size=app.config["MAX_CONTENT_LENGTH"])
