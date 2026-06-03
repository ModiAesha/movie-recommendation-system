from flask import Flask, render_template, request, jsonify
import pickle
import pandas as pd

app = Flask(__name__)

# Load saved model
movies     = pickle.load(open('movies.pkl', 'rb'))
similarity = pickle.load(open('similarity.pkl', 'rb'))

def recommend(movie_title):
    if movie_title not in movies['title'].values:
        return []

    idx = movies[movies['title'] == movie_title].index[0]
    distances = similarity[idx]
    similar = sorted(
        list(enumerate(distances)),
        reverse=True,
        key=lambda x: x[1]
    )[1:6]

    results = []
    for movie_idx, score in similar:
        results.append({
            'title'  : movies.iloc[movie_idx]['title'],
            'rating' : round(float(movies.iloc[movie_idx]['vote_average']), 1),
            'score'  : round(float(score), 2)
        })
    return results

@app.route('/')
def home():
    # Send all movie titles to frontend
    movie_list = sorted(movies['title'].tolist())
    return render_template('index.html',
                           movies=movie_list)

@app.route('/recommend', methods=['POST'])
def get_recommendations():
    data  = request.get_json()
    title = data.get('title', '')
    recs  = recommend(title)
    return jsonify({'recommendations': recs})

if __name__ == '__main__':
    app.run(debug=True)