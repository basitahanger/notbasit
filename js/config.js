// Everything you might want to change is in this file.
const BIRTHDAY_CONFIG = {
  recipientName: "Maleeha",
  age: 20,
  heading: "Happy Birthday, Maleeha!",
  subtitle: "Yayyy! Wishing you the happiest birthday ever!!",

  // REPLACE THE MUSIC FILE HERE (volume: 0 to 1)
  audio: { src: "./assets/audio/birthday-song.mp3", volume: 0.4, loop: true },

  // REPLACE MALEEHA'S PHOTO HERE
  photo: { src: "./assets/images/maleeha-photo.jpg", caption: "HBD Rajnikanth ♡" },

  // EDIT THE BIRTHDAY LETTER HERE
  // Each "quoted line," is one paragraph. You can add as many as you like.
  // Use backticks `like this` if your text contains "double quotes".
  letter: {
    "greeting": "HAPPIEST BIRTHDAY PRED,",
    "paragraphs": [
      "I hope this day be the best day of your life, i hope this year and the years after this bring you peace, happiness, health, and wealth (you gotta be the CEO), I Wanted to do something from a very long to try to show how much you matter to me and this is a very small thing that i could think of, you deserve the world , and how much i appreciate your presence in my life, you're the kindest and the funniest soul I've ever met, you've been there for me at my worse and i cant do anything to repay that, but i promise that ill be there for you , whenever you're feeling low or anything you can count me in. Happy birthday once again , may Allah protect you from evil bitches amen."
    ],
    "signature": "ILY<3"
  },

  firstButton: "Click me",
  // [message after the click, next button label]. One row per click.
  clicks: [
    ["Haha! I fooled you!", "Blow me"],
    ["Nope, not that easy.", "Catch me"],
    ["Aww, did I move?", "Over here!"],
    ["Wrong location, birthday girl.", "Click me"],
    ["You're actually trying?!", "Again!"],
    ["Too slow, Maleeha.", "Try harder"],
    ["I have legs apparently.", "Here I am"],
    ["This is kinda embarrassing for you.", "Click it"],
    ["Don't give up now.", "Again!"],
    ["HAHAHA. You're halfway there.", "Click me"],
    ["Still chasing me?", "Catch me"],
    ["Missed me? ♡", "Over here"],
    ["I believe in you. Barely.", "Click it"],
    ["Your fingers are getting a workout.", "Again!"],
    ["Okay okay, almost there.", "Click me"],
    ["You're emotionally invested now.", "Catch me"],
    ["I'm running out of hiding places.", "Here!"],
    ["Two more, birthday girl!", "Click me"],
    ["ONE MORE. I promise.", "Final click"],
    ["Wait... you actually did it?", ""]
  ],

  reveal: [
    "Hehe... you finally caught me.",
    "You had to click that button 20 times...",
    "Because today, you're turning 20!",
    "Happy 20th Birthday, Maleeha! ♡",
    "I have something for you."
  ],
  ending: "Once again, happy birthday, Maleeha. ♡",

  // Speeds in milliseconds
  timing: { clickLock: 450, finalMessage: 2800, revealLine: 2800, envelopeOpen: 1700 },

  // Testing only. Keep enabled:false before sharing.
  // startingState: "home", "reveal", "envelope" or "letter"
  developer: { enabled: false, startingState: "home", startingClicks: 0 }
};
