var questionBank = [
  // --- MULTIPLE CHOICE (Pilihan Ganda Biasa) ---
  {"Topic": "Tenses", "Type": "mc", "Question": "He ___ to campus every day.", "A": "go", "B": "going", "C": "goes", "D": "went", "Answer": "C", "Explanation": "Simple present tense for daily habits: Subject (He) + V-s/es ('goes')."},
  {"Topic": "Tenses", "Type": "mc", "Question": "The boys ___ football now.", "A": "play", "B": "played", "C": "are playing", "D": "have played", "Answer": "C", "Explanation": "Keyword 'now' indicates present continuous tense (am/is/are + V-ing)."},
  {"Topic": "Tenses", "Type": "mc", "Question": "Look! It ___ right now.", "A": "rains", "B": "is raining", "C": "rained", "D": "has rained", "Answer": "B", "Explanation": "Keyword 'Look!' signals an action happening right now (present continuous)."},
  {"Topic": "Tenses", "Type": "mc", "Question": "Last night I ___ nightmares.", "A": "get", "B": "got", "C": "am getting", "D": "will get", "Answer": "B", "Explanation": "Keyword 'Last night' indicates simple past tense (Verb 2 'got')."},
  {"Topic": "Tenses", "Type": "mc", "Question": "I ___ studying English when he called me last night.", "A": "am", "B": "have been", "C": "was", "D": "will be", "Answer": "C", "Explanation": "Past continuous tense uses 'was/were + V-ing' for an interrupted action."},
  {"Topic": "Tenses", "Type": "mc", "Question": "She has ___ in Jakarta since 2010.", "A": "live", "B": "lives", "C": "lived", "D": "living", "Answer": "C", "Explanation": "Present perfect tense uses 'has/have + Verb 3'."},
  {"Topic": "Tenses", "Type": "mc", "Question": "They ___ completed their assignment yet.", "A": "haven't", "B": "hasn't", "C": "don't", "D": "didn't", "Answer": "A", "Explanation": "'Yet' in negative present perfect sentence uses 'haven't' for plural subjects."},
  {"Topic": "Tenses", "Type": "mc", "Question": "By this time tomorrow, we ___ in Bali.", "A": "arrive", "B": "will arrive", "C": "will be arriving", "D": "arrived", "Answer": "C", "Explanation": "Future continuous tense indicates an action in progress at a specific future time."},
  {"Topic": "Tenses", "Type": "mc", "Question": "He ___ a new car yesterday.", "A": "buy", "B": "buys", "C": "bought", "D": "has bought", "Answer": "C", "Explanation": "'Yesterday' requires simple past tense (Verb 2 'bought')."},
  {"Topic": "Tenses", "Type": "mc", "Question": "Water ___ at 100 degrees Celsius.", "A": "boil", "B": "boils", "C": "is boiling", "D": "boiled", "Answer": "B", "Explanation": "Scientific facts use simple present tense (singular subject uses 'boils')."},
  {"Topic": "Vocabulary", "Type": "mc", "Question": "What is the synonym of 'rapid'?", "A": "Slow", "B": "Fast", "C": "Heavy", "D": "Soft", "Answer": "B", "Explanation": "'Rapid' means moving with great speed, synonymous with 'Fast'."},
  {"Topic": "Vocabulary", "Type": "mc", "Question": "What is the antonym of 'brave'?", "A": "Courageous", "B": "Fearless", "C": "Cowardly", "D": "Strong", "Answer": "C", "Explanation": "'Brave' means showing courage; its opposite is 'Cowardly'."},
  {"Topic": "Preposition", "Type": "mc", "Question": "She is interested ___ learning Python.", "A": "on", "B": "in", "C": "at", "D": "with", "Answer": "B", "Explanation": "The adjective 'interested' is always followed by the preposition 'in'."},
  {"Topic": "Preposition", "Type": "mc", "Question": "We arrived ___ the airport at 8 PM.", "A": "in", "B": "on", "C": "at", "D": "to", "Answer": "C", "Explanation": "We use 'at' for specific locations like airports or stations."},
  {"Topic": "Pronoun", "Type": "mc", "Question": "This book is ___ , not yours.", "A": "mine", "B": "my", "C": "me", "D": "I", "Answer": "A", "Explanation": "Possessive pronoun 'mine' stands alone without a following noun."},
  {"Topic": "Vocabulary", "Type": "mc", "Question": "Choose the correct spelling:", "A": "Accomodation", "B": "Accommodation", "C": "Acommodation", "D": "Acomodation", "Answer": "B", "Explanation": "The correct spelling is 'accommodation' with double 'c' and double 'm'."},
  {"Topic": "Vocabulary", "Type": "mc", "Question": "What is the plural form of 'cactus'?", "A": "Cactuses", "B": "Cacti", "C": "Cactus", "D": "Cactii", "Answer": "B", "Explanation": "The traditional plural form of words ending in -us (Latin origin) is -i ('cacti')."},

  // --- TRUE OR FALSE (Benar / Salah) ---
  {"Topic": "Grammar", "Type": "tf", "Question": "The sentence 'She don't like coffee' is grammatically correct.", "Answer": "False", "Explanation": "'She' is third-person singular, so it requires 'doesn't like'."},
  {"Topic": "Grammar", "Type": "tf", "Question": "In English, adjectives usually come before nouns.", "Answer": "True", "Explanation": "Adjectives precede nouns in standard English structure."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The past tense of 'run' is 'runned'.", "Answer": "False", "Explanation": "'Run' is an irregular verb; its past tense is 'ran'."},
  {"Topic": "Grammar", "Type": "tf", "Question": "'An' is used before words starting with a vowel sound.", "Answer": "True", "Explanation": "We use 'an' before words beginning with vowel sounds (e.g., 'an apple')."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The modal verb 'must' expresses obligation.", "Answer": "True", "Explanation": "'Must' indicates necessity or strong obligation."},
  {"Topic": "Grammar", "Type": "tf", "Question": "'Information' is a countable noun.", "Answer": "False", "Explanation": "'Information' is an uncountable noun and has no plural form."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The superlative form of 'good' is 'goodest'.", "Answer": "False", "Explanation": "The superlative of 'good' is irregular ('best')."},
  {"Topic": "Grammar", "Type": "tf", "Question": "Present continuous tense can indicate future plans.", "Answer": "True", "Explanation": "It is frequently used for fixed future arrangements."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The plural form of 'child' is 'childs'.", "Answer": "False", "Explanation": "The irregular plural form of 'child' is 'children'."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The word 'quickly' functions as an adverb.", "Answer": "True", "Explanation": "Adverbs describe verbs, and 'quickly' modifies actions."},
  {"Topic": "Grammar", "Type": "tf", "Question": "The past participle of 'eat' is 'eaten'.", "Answer": "True", "Explanation": "'Eat - ate - eaten' is the correct verb form progression."},
  {"Topic": "Grammar", "Type": "tf", "Question": "We use 'whom' as the subject of a sentence.", "Answer": "False", "Explanation": "'Whom' is used as the object; 'who' is used as the subject."},

  // --- DATE SPELLING (Soal Latin, Tanpa Contoh/Permisalan) ---
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'fifteenth of april two thousand twenty-six' (British format)?", 
    "Answer": "15/04/2026",
    "Explanation": "British format: Day (15) / Month (04) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'july fourth two thousand twenty-six' (American format)?", 
    "Answer": "07/04/2026",
    "Explanation": "American format: Month (07) / Day (04) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'twenty-fifth of december two thousand twenty-six' (British format)?", 
    "Answer": "25/12/2026",
    "Explanation": "British format: Day (25) / Month (12) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'november ninth two thousand twenty-six' (American format)?", 
    "Answer": "11/09/2026",
    "Explanation": "American format: Month (11) / Day (09) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'first of january two thousand twenty-six' (British format)?", 
    "Answer": "01/01/2026",
    "Explanation": "British format: Day (01) / Month (01) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'february fourteenth two thousand twenty-six' (American format)?", 
    "Answer": "02/14/2026",
    "Explanation": "American format: Month (02) / Day (14) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'nineteenth of september two thousand seven' (British format)?", 
    "Answer": "19/09/2007",
    "Explanation": "British format: Day (19) / Month (09) / Year (2007)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'october thirty-first two thousand twenty-six' (American format)?", 
    "Answer": "10/31/2026",
    "Explanation": "American format: Month (10) / Day (31) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'july thirty-first two thousand twenty-six' (American format)?", 
    "Answer": "07/31/2026",
    "Explanation": "American format: Month (10) / Day (31) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'September thirty two thousand twenty-six' (American format)?", 
    "Answer": "09/30/2026",
    "Explanation": "American format: Month (10) / Day (31) / Year (2026)."
  },
  {
    "Topic": "Date Spelling", "Type": "date", 
    "Question": "What is the date for: 'January thirty-first two thousand twenty-six' (American format)?", 
    "Answer": "01/31/2026",
    "Explanation": "American format: Month (10) / Day (31) / Year (2026)."
  }
];