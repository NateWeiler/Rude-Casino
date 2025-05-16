from flask import render_template, redirect, url_for, request
from app import app, db
from app.forms import LoginForm, RegistrationForm
from app.models import User
from flask_login import login_user, logout_user, current_user

@app.route('/')
def index():
    return render_template('index.html', ads=app.config['ADS'])

@app.route('/poker')
def poker():
    return render_template('poker.html', ads=app.config['ADS'])

@app.route('/slots')
def slots():
    return render_template('slots.html', ads=app.config['ADS'])

@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(email=form.email.data).first()
        if user and user.check_password(form.password.data):
            login_user(user)
            return redirect(url_for('index'))
    return render_template('login.html', form=form)

@app.route('/logout')
def logout():
    logout_user()
    return redirect(url_for('index'))
