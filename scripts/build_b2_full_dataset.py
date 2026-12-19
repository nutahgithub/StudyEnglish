import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Table of Contents and metadata for all 28 units of Destination B2
b2_raw_units = [
    {
        "id": 1,
        "title": "Present time: present simple, present continuous, present perfect simple, present perfect continuous, stative verbs",
        "type": "grammar",
        "bookPage": 6
    },
    {
        "id": 2,
        "title": "Travel and transport",
        "type": "vocabulary",
        "bookPage": 12
    },
    {
        "id": 3,
        "title": "Past time: past simple, past continuous, past perfect simple, past perfect continuous, would, used to / be/get used to",
        "type": "grammar",
        "bookPage": 18
    },
    {
        "id": 4,
        "title": "Hobbies, sport and games",
        "type": "vocabulary",
        "bookPage": 24
    },
    {
        "id": 5,
        "title": "Future time / present tenses in time clauses / prepositions of time and place",
        "type": "grammar",
        "bookPage": 30
    },
    {
        "id": 6,
        "title": "Science and technology",
        "type": "vocabulary",
        "bookPage": 36
    },
    {
        "id": 7,
        "title": "Articles / countable and uncountable nouns / quantifiers",
        "type": "grammar",
        "bookPage": 42
    },
    {
        "id": 8,
        "title": "The media",
        "type": "vocabulary",
        "bookPage": 48
    },
    {
        "id": 9,
        "title": "Conditionals: zero, first, second, third, mixed, inverted / unless, in case, as/so long as, provided (that)",
        "type": "grammar",
        "bookPage": 54
    },
    {
        "id": 10,
        "title": "People and society",
        "type": "vocabulary",
        "bookPage": 60
    },
    {
        "id": 11,
        "title": "Comparatives and superlatives / so, such, enough, too",
        "type": "grammar",
        "bookPage": 66
    },
    {
        "id": 12,
        "title": "The law and crime",
        "type": "vocabulary",
        "bookPage": 72
    },
    {
        "id": 13,
        "title": "Modals: ability, permission, advice, criticism, obligation and necessity, degrees of certainty",
        "type": "grammar",
        "bookPage": 78
    },
    {
        "id": 14,
        "title": "Health and fitness",
        "type": "vocabulary",
        "bookPage": 84
    },
    {
        "id": 15,
        "title": "The passive / the causative / direct and indirect objects",
        "type": "grammar",
        "bookPage": 94
    },
    {
        "id": 16,
        "title": "Food and drink",
        "type": "vocabulary",
        "bookPage": 100
    },
    {
        "id": 17,
        "title": "-ing form or infinitive / prefer, would rather, had better / infinitives of purpose",
        "type": "grammar",
        "bookPage": 106
    },
    {
        "id": 18,
        "title": "Education and learning",
        "type": "vocabulary",
        "bookPage": 112
    },
    {
        "id": 19,
        "title": "Questions / question tags / indirect questions",
        "type": "grammar",
        "bookPage": 118
    },
    {
        "id": 20,
        "title": "Weather and the environment",
        "type": "vocabulary",
        "bookPage": 124
    },
    {
        "id": 21,
        "title": "Reported speech / reported questions / reporting verbs",
        "type": "grammar",
        "bookPage": 130
    },
    {
        "id": 22,
        "title": "Money and shopping",
        "type": "vocabulary",
        "bookPage": 136
    },
    {
        "id": 23,
        "title": "Relative clauses / participles",
        "type": "grammar",
        "bookPage": 142
    },
    {
        "id": 24,
        "title": "Entertainment",
        "type": "vocabulary",
        "bookPage": 148
    },
    {
        "id": 25,
        "title": "Unreal past, wishes / contrast",
        "type": "grammar",
        "bookPage": 154
    },
    {
        "id": 26,
        "title": "Fashion and design",
        "type": "vocabulary",
        "bookPage": 160
    },
    {
        "id": 27,
        "title": "Inversions / possessives",
        "type": "grammar",
        "bookPage": 166
    },
    {
        "id": 28,
        "title": "Work and business",
        "type": "vocabulary",
        "bookPage": 172
    }
]

# We will generate comprehensive, authentic units for all 28 units with full theories and rich exercises!
print(f"Destination B2 curriculum plan ready with {len(b2_raw_units)} units.")

