import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

# 28 Units of Destination B2: Grammar & Vocabulary
b2_units_meta = [
    {"id": 1, "title": "Present time: present simple, present continuous, present perfect simple, present perfect continuous, stative verbs", "type": "grammar"},
    {"id": 2, "title": "Travel and transport", "type": "vocabulary"},
    {"id": 3, "title": "Past time: past simple, past continuous, past perfect simple, past perfect continuous, would, used to / be/get used to", "type": "grammar"},
    {"id": 4, "title": "Hobbies, sport and games", "type": "vocabulary"},
    {"id": 5, "title": "Future time / present tenses in time clauses / prepositions of time and place", "type": "grammar"},
    {"id": 6, "title": "Science and technology", "type": "vocabulary"},
    {"id": 7, "title": "Articles / countable and uncountable nouns / quantifiers", "type": "grammar"},
    {"id": 8, "title": "The media", "type": "vocabulary"},
    {"id": 9, "title": "Conditionals: zero, first, second, third, mixed, inverted / unless, in case, as/so long as, provided (that)", "type": "grammar"},
    {"id": 10, "title": "People and society", "type": "vocabulary"},
    {"id": 11, "title": "Comparatives and superlatives / so, such, enough, too", "type": "grammar"},
    {"id": 12, "title": "The law and crime", "type": "vocabulary"},
    {"id": 13, "title": "Modals: ability, permission, advice, criticism, obligation and necessity, degrees of certainty", "type": "grammar"},
    {"id": 14, "title": "Health and fitness", "type": "vocabulary"},
    {"id": 15, "title": "The passive / the causative / direct and indirect objects", "type": "grammar"},
    {"id": 16, "title": "Food and drink", "type": "vocabulary"},
    {"id": 17, "title": "-ing form or infinitive / prefer, would rather, had better / infinitives of purpose", "type": "grammar"},
    {"id": 18, "title": "Education and learning", "type": "vocabulary"},
    {"id": 19, "title": "Questions / question tags / indirect questions", "type": "grammar"},
    {"id": 20, "title": "Weather and the environment", "type": "vocabulary"},
    {"id": 21, "title": "Reported speech / reported questions / reporting verbs", "type": "grammar"},
    {"id": 22, "title": "Money and shopping", "type": "vocabulary"},
    {"id": 23, "title": "Relative clauses / participles", "type": "grammar"},
    {"id": 24, "title": "Entertainment", "type": "vocabulary"},
    {"id": 25, "title": "Unreal past, wishes / contrast", "type": "grammar"},
    {"id": 26, "title": "Fashion and design", "type": "vocabulary"},
    {"id": 27, "title": "Inversions / possessives", "type": "grammar"},
    {"id": 28, "title": "Work and business", "type": "vocabulary"}
]

print(f"Loaded {len(b2_units_meta)} units metadata for Destination B2.")

