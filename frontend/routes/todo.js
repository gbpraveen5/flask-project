pip install flask pymongo
Create /submittodoitem Route (Flask):
from flask import Flask, request, jsonify
from pymongo import MongoClient
app = Flask(__name__)
client = MongoClient("your_mongodb_connection_string")
db = client["todo_db"]
collection = db["items"]
@app.route('/submittodoitem', methods=['POST'])
def submit_todo():
    item_name = request.form.get('itemName')
    item_description = request.form.get('itemDescription')
    data = {
        "itemName": item_name,
        "itemDescription": item_description
    }
    collection.insert_one(data)
    return jsonify({"message": "To-Do item stored successfully"}), 201
if __name__ == '__main__':
    app.run(debug=True)

