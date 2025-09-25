# from flask import Flask, request, jsonify
# import tensorflow as tf
# from PIL import Image
# import numpy as np

# app = Flask(__name__)

# # Load a simple pretrained model (MobileNetV2)
# model = tf.keras.applications.MobileNetV2(weights="imagenet")  # For demo

# # Function to process image
# def process_image(img):
#     img = img.resize((224,224))  # resize
#     img_array = tf.keras.preprocessing.image.img_to_array(img)
#     img_array = np.expand_dims(img_array, axis=0)
#     img_array = tf.keras.applications.mobilenet_v2.preprocess_input(img_array)
#     return img_array

# @app.route("/predict", methods=["POST"])
# def predict():
#     file = request.files['file']
#     img = Image.open(file)
#     img_array = process_image(img)

#     preds = model.predict(img_array)
#     # Decode predictions (ImageNet labels)
#     decoded = tf.keras.applications.mobilenet_v2.decode_predictions(preds, top=1)[0][0]
#     pest_name = decoded[1]
#     confidence = float(decoded[2])

#     # For demo, convert random ImageNet class to pest type
#     pest_types = ["Aphid","Whitefly","Red Spider Mite","Leaf Miner"]
#     import random
#     result = {
#         "pest": random.choice(pest_types),
#         "confidence": round(confidence, 2),
#         "severity": "Medium"
#     }

#     return jsonify(result)

# if __name__ == "__main__":
#     app.run(port=8000)




from flask import Flask, request, jsonify
import tensorflow as tf
from PIL import Image
import numpy as np
import random

app = Flask(__name__)

# Load a simple pretrained model (MobileNetV2)
model = tf.keras.applications.MobileNetV2(weights="imagenet")  # For demo

# Function to process image
def process_image(img):
    img = img.resize((224,224))  # resize
    img_array = tf.keras.preprocessing.image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = tf.keras.applications.mobilenet_v2.preprocess_input(img_array)
    return img_array

# Pest remedies mapping
pest_remedies = {
    "Aphid": "Spray neem oil or insecticidal soap. Remove heavily infested leaves.",
    "Whitefly": "Use yellow sticky traps and neem oil sprays.",
    "Red Spider Mite": "Increase humidity, spray water, and use miticides if severe.",
    "Leaf Miner": "Remove affected leaves and use neem oil or spinosad."
}

@app.route("/predict", methods=["POST"])
def predict():
    file = request.files['file']
    img = Image.open(file)
    img_array = process_image(img)

    preds = model.predict(img_array)
    # Decode predictions (ImageNet labels)
    decoded = tf.keras.applications.mobilenet_v2.decode_predictions(preds, top=1)[0][0]
    pest_name = decoded[1]

    # For demo, randomly choose pest
    pest_name = random.choice(list(pest_remedies.keys()))
    confidence = round(float(decoded[2]), 2)

    result = {
        "pest": pest_name,
        "confidence": confidence,
        "severity": "Medium",   # Can later compute based on confidence
        "remedy": pest_remedies.get(pest_name, "Consult expert for treatment.")
    }

    return jsonify(result)

if __name__ == "__main__":
    app.run(port=8000)
