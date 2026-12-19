# Emotion Detector

A simple Flask web app that detects emotions in text using Watson NLP.

You enter a sentence on the web page, and the app gives back scores for anger, disgust, fear, joy, and sadness, plus the dominant emotion. If the text is blank or invalid, it shows an error message and asks you to try again.

## Files

- `EmotionDetection/emotion_detection.py` - sends text to Watson NLP and formats the result
- `EmotionDetection/__init__.py` - packages `EmotionDetection`
- `server.py` - Flask server
- `templates/index.html` and `static/mywebscript.js` - web page
- `test_emotion_detection.py` - unit tests

## How to run

Install packages:

```bash
pip install -r requirements.txt
```

Start the server:

```bash
python3 server.py
```

Run tests:

```bash
python3 test_emotion_detection.py
```
