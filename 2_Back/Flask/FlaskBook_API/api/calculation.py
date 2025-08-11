
from pathlib import Path
import cv2
import numpy as np
import torch
from flask import current_app, jsonify

from FlaskBook_API.api.postprocess import draw_lines, draw_text, make_color, make_line
from FlaskBook_API.api.preparation import load_image
from FlaskBook_API.api.preprocess import image_to_tensor

basedir = Path(__file__).parent.parent

def detection(request):
    dic_result = {}
    labels = current_app.config["DETECTION_LABELS"]
    image, file_name = load_image(request)
    image_tensor = image_to_tensor(image)


    # 모델의 읽어들이기
    try :
        model = torch.load("model.pt", weights_only=False)
    except FileNotFoundError:
        return jsonify({"error": "Model file not found"}), 404
    
    model = model.eval()
    print("Model loaded successfully")

    output = model([image_tensor])[0]
    result_image = np.array(image.copy())

    for box, label, score in zip(output["boxes"], output["labels"], output["scores"]):
        if score < 0.5:
            continue

        color = make_color(labels)
        line = make_line(result_image)
        c1 = int(box[0]), int(box[1])
        c2 = int(box[2]), int(box[3])
        draw_lines(c1, c2, result_image, line, color)

        draw_text(result_image, line, c1, color, labels[label])
        dic_result[labels[label]] = round(100 * score.item())

    print(file_name)
    dir_image = str(basedir / "data" / "output" / file_name)

    cv2.imwrite(dir_image, cv2.cvtColor(result_image, cv2.COLOR_RGB2BGR))
    return jsonify(dic_result), 201
