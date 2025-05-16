import os

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'your-secret-key-here'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///site.db'
    GOOGLE_CLIENT_ID = os.environ.get('GOOGLE_CLIENT_ID')
    STRIPE_PUBLIC_KEY = os.environ.get('STRIPE_PUBLIC_KEY')
    STRIPE_SECRET_KEY = os.environ.get('STRIPE_SECRET_KEY')
    ADS = {
        'top_banner': 'legal-thc.store',
        'side_banner': 'weiler-web-services.com'
    }
