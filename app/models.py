from app import db, login_manager
from flask_login import UserMixin

class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(64), unique=True)
    email = db.Column(db.String(120), unique=True)
    balance = db.Column(db.Float, default=0.0)
    social_id = db.Column(db.String(140))
    
@login_manager.user_loader
def load_user(id):
    return User.query.get(int(id))
