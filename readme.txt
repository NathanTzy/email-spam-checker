TECHNOLOGIES USED
-----------------

Frontend:
- HTML
- Tailwind CSS
- JavaScript

Backend:
- Python
- FastAPI
- Uvicorn
- Pydantic

Machine Learning:
- TensorFlow / Keras
- NumPy
- Trained AI Model (spam_model.keras)


HOW TO RUN THE PROJECT
----------------------

1. INSTALL THE REQUIRED SOFTWARE

Make sure you have installed:

- Visual Studio Code
- Python
- Node.js and npm
- Live Server extension in VS Code

Note: Tailwind CSS extension is optional.


2. INSTALL FRONTEND DEPENDENCIES

Make sure you are in the main project folder (the folder containing package.json).

Run:

npm install

After installation, build the Tailwind CSS:

npm run build

This generates the CSS file inside the dist folder.


3. INSTALL BACKEND DEPENDENCIES

Open a new terminal in VS Code.

Navigate to the backend folder:

cd backend

Install the required Python packages:

pip install -r requirements.txt

If pip does not work, try:

python -m pip install -r requirements.txt

Make sure the spam_model.keras file is also available inside the backend folder.


4. RUN THE BACKEND API

While inside the backend folder, run:

uvicorn main:app --reload --port 8000

If successful, you should see:

INFO: Uvicorn running on http://127.0.0.1:8000
INFO: Application startup complete.

You can check the API using these addresses:

API Home:
http://127.0.0.1:8000/

API Documentation:
http://127.0.0.1:8000/docs

Keep this terminal running.


5. RUN THE FRONTEND WEBSITE

Go back to the main project folder in VS Code.

1. Find index.html.
2. Right-click the file.
3. Select Open with Live Server.

The website should open at:

http://127.0.0.1:5500

Make sure the backend is still running while using the website.


HOW THE APPLICATION WORKS
-------------------------

1. User enters an email subject and message.
2. The frontend sends the email data to the FastAPI backend.
3. The backend combines the subject and message into one text.
4. TensorFlow processes the text using the trained AI model.
5. The model generates a spam probability score.
6. The backend classifies the email as SPAM or HAM.
7. The prediction result is sent back to the frontend.
8. The frontend displays the classification result and risk score.


PREDICTION LOGIC
----------------

The AI model generates a spam probability between 0 and 1.

- Spam probability >= 0.5: SPAM
- Spam probability < 0.5: HAM

The risk score displayed on the website represents the spam probability converted into a percentage.


API ENDPOINTS
-------------

GET /

Checks whether the backend API is running.

URL:
http://127.0.0.1:8000/


POST /predict

Receives the email subject and message, then returns the AI prediction.

Example request:

{
  "subject": "Congratulations! You won a prize",
  "message": "Click this link to claim your free reward."
}

Example response:

{
  "label": "SPAM",
  "confidence": 85.68,
  "spam_probability": 0.8568
}


TROUBLESHOOTING
---------------

1. TAILWIND CSS IS NOT WORKING

Run these commands from the main project folder:

npm install
npm run build

Also, make sure index.html links to the generated CSS file:

<link href="./dist/output.css" rel="stylesheet">


2. FASTAPI IS NOT RUNNING

Make sure you are inside the backend folder and have installed the Python dependencies.

Then run:

uvicorn main:app --reload --port 8000


3. CORS ERROR

Make sure the frontend is opened using:

http://127.0.0.1:5500

This address must match the origin allowed in the backend CORS configuration.


4. AI MODEL NOT FOUND

Make sure this file exists:

backend/spam_model.keras

Without this file, the backend cannot load the trained AI model.


IMPORTANT NOTES
---------------

- The frontend and backend must run at the same time.
- Keep the backend terminal open while using the website.
- Run npm run build whenever you need to rebuild the Tailwind CSS.
- Make sure the trained AI model is available before starting the backend.
