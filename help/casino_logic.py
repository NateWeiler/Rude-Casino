from js import document, console
import random

# This would contain more complex game logic in a full implementation
# For now, just some basic Python functions that can be called from JS

def calculate_winnings(bet_amount, odds):
    """
    Calculate winnings based on bet amount and odds
    """
    return bet_amount * odds

def get_random_insult():
    """
    Return a random insult from Python
    """
    insults = [
        "Your gambling skills are as bad as your fashion sense.",
        "I've seen better luck from a rabbit's foot in a graveyard.",
        "You're about as sharp as a bowling ball.",
        "If ignorance is bliss, you must be the happiest person here.",
        "You're not pretty enough to be this stupid."
    ]
    return random.choice(insults)

def dealer_reaction(outcome, bet_amount):
    """
    Generate a dealer reaction based on game outcome
    """
    if outcome == "win":
        reactions = [
            f"Ugh, you won ${bet_amount}. Don't get used to it.",
            f"Pure luck. Here's your ${bet_amount}, loser.",
            f"Take your ${bet_amount} and get out of my sight."
        ]
    elif outcome == "lose":
        reactions = [
            f"HA! Told you you'd lose ${bet_amount}.",
            f"Another ${bet_amount} for the house. Pathetic.",
            f"${bet_amount} gone. Want to lose some more?"
        ]
    else:  # push/tie
        reactions = [
            f"Wow, you didn't lose for once. Still a loser though.",
            f"Break even. How boring.",
            f"${bet_amount} returned. Try harder next time."
        ]
    
    return random.choice(reactions)