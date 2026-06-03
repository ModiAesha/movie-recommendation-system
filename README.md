# 🎬 CineMatch — Movie Recommendation System

A content-based movie recommendation system that suggests 
similar movies based on your selection.

Model trained on TMDB 5000 Movie Dataset using Google Colab.
Generates movies.pkl and similarity.pkl files which are used 
by the Flask app for recommendations.

---

## 📸 Screenshots
 
<img width="1353" height="641" alt="image" src="https://github.com/user-attachments/assets/9c800224-cf52-4ac8-8944-fa59efbe6c00" />
<img width="1348" height="645" alt="image" src="https://github.com/user-attachments/assets/0de00df9-3ae0-4164-bbd2-f3a522599593" />
---


## ✨ Features

- Search from 4803+ movies
- Get top 5 similar movie recommendations instantly
- Shows match percentage and rating for each result
- Clean dark themed UI

---

## 🛠️ Tech Stack

- **Python & Flask** — Backend
- **HTML, CSS, JavaScript** — Frontend
- **scikit-learn** — ML library
- **Pandas** — Data processing
- **TMDB 5000 Dataset** — Movie data from Kaggle

---

## 🧠 Algorithm Used

**Content Based Filtering** using:

1. **CountVectorizer** — Converts movie tags (genres, cast, keywords, director) into numbers
2. **Cosine Similarity** — Finds most similar movies by measuring angle between vectors

---

## ⚙️ How to Run

```bash
pip install -r requirements.txt
python app.py
```

Open → http://127.0.0.1:5000

---
