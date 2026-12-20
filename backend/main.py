import tensorflow as tf

from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


# Create the FastAPI app
app = FastAPI(title="Email Spam Checker API")


# Allow the frontend to connect to the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
    ],
    allow_credentials=False,
    allow_methods=["*"], 
    allow_headers=["*"]
)


# Load the trained spam detection model
MODEL_PATH = Path(__file__).parent / "spam_model.keras"
model = tf.keras.models.load_model(MODEL_PATH)



class EmailInput(BaseModel):
    subject: str
    message: str


@app.get("/")
def home():
    return {
        "status": "online",
        "message": "Email Spam Checker API is running!"
    }


@app.post("/predict")
def predict_email(data: EmailInput):

    # Combine the subject and message into one text
    email_text = data.subject + " " + data.message

    # Convert the email text into a TensorFlow tensor
    email_tensor = tf.constant(
        [email_text],
        dtype=tf.string
    )

    prediction = float(
        model(email_tensor, training=False).numpy()[0][0]
    )

    # Classify the email based on a 0.5 threshold
    if prediction >= 0.5:
        label = "SPAM"
        confidence = prediction * 100
    else:
        label = "HAM"
        confidence = (1 - prediction) * 100

    # Return the prediction result
    return {
        "label": label,
        "confidence": round(confidence, 2),
        "spam_probability": round(prediction, 4)
    }