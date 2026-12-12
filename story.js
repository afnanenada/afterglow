/* AFTERGLOW — single-character, fourth-wall-breaking story.
   Ahmed is the only fictional character. Player presence is dialogue choices only. */
(() => {
  const say = (text, expr = "neutral", variants = null) => ({ type: "say", text, expr, variants });
  const narrate = text => ({ type: "narration", text });
  const ask = (prompt, options) => ({ type: "choice", prompt, options });
  const option = (label, reply, traits, flag) => ({ label, reply, traits, flag });

  window.AFTERGLOW_STORY = [
    {
      id: "garden", number: "01", chapter: "CHAPTER 01 · THE GARDEN", title: "The Garden",
      subtitle: "A Special Gift", bg: "assets/backgrounds/chapter01_garden.jpg", outfit: "hoodie",
      lines: [
        narrate("The screen fades in slowly. A seaside garden rests above the water. The plants stir in the evening breeze, and the ocean catches the last gold of the sunset. Ahmed sits quietly, looking toward the horizon."),
        say("...Oh.", "neutral"),
        say("You're here.", "neutral"),
        say("I was beginning to think nobody was going to show up.", "smiling"),
        narrate("He looks directly toward you through the screen, then tilts his head as if checking whether you are still there."),
        say("Well... this is a little strange.", "confused"),
        say("You're looking at me, aren't you?", "confused"),
        say("Right. I suppose that's the whole point.", "smiling"),
        say("Let me introduce myself. I'm Ahmed. Although... you probably already know that.", "neutral"),
        say("There's something I should tell you.", "neutral"),
        say("Afnan designed me specifically for you.", "surprised"),
        say("Yes. Specifically you.", "neutral"),
        say("I wonder what you expected me to look like.", "confused"),
        ask("How do you answer?", [
          option("Honestly? I didn't know what to expect.", "That's fair. Then I guess we have to discover what kind of person I am together.", { reflective: 2, curious: 1 }, "open_minded"),
          option("I expected someone more interesting.", "Wow. We've known each other for approximately thirty seconds and you're already criticizing me? Impressive.", { playful: 2 }, "teased_first"),
          option("I think you look exactly right.", "...Oh. That's actually a rather nice thing to say. Thank you.", { warm: 2 }, "complimented_design")
        ]),
        say("I have to admit, I was curious about your reaction.", "smiling", [
          { if: "open_minded", text: "You seem willing to let things unfold. I like that. Less pressure on both of us." },
          { if: "teased_first", text: "I should probably develop a thicker skin. Or a better opening line." },
          { if: "complimented_design", text: "I wasn't sure what you'd think when you finally saw me. I'm glad the first impression wasn't a disaster." }
        ]),
        say("Do you know what's funny? I have a name, a face, clothes, expressions...", "neutral"),
        say("But I don't know much about the person I'm supposed to be talking to.", "confused"),
        say("So, can I ask you something?", "smiling"),
        ask("What kind of person are you?", [
          option("Someone who thinks too much.", "That sounds exhausting. Do you ever give your thoughts a day off?", { reflective: 2 }, "overthinker"),
          option("Someone who enjoys quiet places.", "Then this garden was a good choice. Sometimes silence is better than having to fill every second with words.", { calm: 2, warm: 1 }, "quiet_places"),
          option("Someone who likes unexpected conversations.", "Unexpected conversations? Well, I hope I can meet your expectations. That's a lot of pressure for a first meeting.", { playful: 1, curious: 2 }, "unexpected_talk")
        ]),
        say("Interesting. I was going to guess, but that would've been unfair. I don't know you yet.", "neutral", [
          { if: "overthinker", text: "I might ask you a question and then spend the next ten minutes wondering whether I phrased it correctly. So perhaps we're in good company." },
          { if: "quiet_places", text: "I think I understand. A place doesn't have to be loud to make you feel less alone." },
          { if: "unexpected_talk", text: "Then I should warn you: I have a habit of asking questions at inconvenient moments." }
        ]),
        say("Can I ask you something about me now?", "smiling"),
        ask("What are you curious about?", [
          option("Do you know why Afnan designed you?", "Not entirely. I know I was created for this conversation. But I suppose the interesting part is what happens after we start talking.", { curious: 2, reflective: 1 }, "asked_purpose"),
          option("Are you always this curious?", "Only when someone interesting appears. Or when I have absolutely nothing else to do. I'm still deciding which explanation sounds better.", { playful: 2 }, "asked_curiosity"),
          option("What do you think of your design?", "I like the hoodie. Practical. Comfortable. Doesn't demand too much attention. Though I wonder what Afnan was thinking when choosing it.", { warm: 1, curious: 1 }, "asked_design")
        ]),
        say("There's one design decision I haven't made peace with.", "confused"),
        say("Apparently, Afnan designed me a little shorter than she first imagined.", "annoyed"),
        say("I only found out after the fact. No consultation. No appeals process.", "annoyed"),
        say("So, be honest. Do I look like the handsome guy she imagined?", "smiling"),
        ask("Choose your answer carefully.", [
          option("Absolutely. She has excellent taste.", "I knew it. Finally, an independent review from someone with impeccable judgement.", { warm: 2, playful: 1 }, "handsome_yes"),
          option("She said the result was better than the sketch.", "Better than the sketch? That's a very specific kind of victory. I'll take it.", { warm: 1, curious: 1 }, "handsome_sketch"),
          option("She spent more time on your personality than your face.", "That's either thoughtful or a very diplomatic way to avoid answering. I'm watching you.", { playful: 1, reflective: 1 }, "handsome_diplomacy")
        ]),
        say("And about the height situation...", "neutral", [
          { if: "handsome_yes", text: "Since you have such excellent taste, I trust you'll agree the height adjustment was unnecessary." },
          { if: "handsome_sketch", text: "I suppose the sketch had to be improved somehow. Still, I reserve the right to complain." },
          { if: "handsome_diplomacy", text: "You dodged the handsome question and somehow made it about my personality. Impressive technique." }
        ]),
        ask("How should Ahmed take the height joke?", [
          option("Compact. Easier to fit into the story.", "I'm not a carry-on suitcase. But I respect the efficiency.", { playful: 2 }, "height_compact"),
          option("You could have asked me first.", "Exactly. I would have submitted a formal objection. With diagrams.", { reflective: 2 }, "height_objection"),
          option("Maybe the proportions really do work.", "Thank you. I will accept this extremely qualified compliment.", { warm: 1 }, "height_accept")
        ]),
        say("Well... I guess I should thank the person who imagined me. Even if the measurements are still under review.", "smiling"),
        narrate("The sun slips lower. A breeze moves through the leaves, and the garden lamp begins to glow against the deepening sky."),
        say("Can I ask one last thing before we go?", "neutral"),
        say("When you chose your answers just now, were you trying to tell me something about yourself... or were you mostly curious about what I'd say?", "confused"),
        ask("What was guiding your choices?", [
          option("A little of both.", "That's probably the best answer. A conversation is more interesting when both sides get to be curious.", { warm: 1, curious: 1 }, "both_sides"),
          option("I wanted to see how you'd react.", "Then I hope I gave you something worth reacting to. I may have to keep you guessing next time.", { playful: 1, curious: 2 }, "testing_reactions"),
          option("I was just answering honestly.", "I appreciate that. An honest answer gives me something real to work with.", { reflective: 2, warm: 1 }, "honest_answers")
        ]),
        say("I think I like this. Not knowing exactly what comes next.", "smiling"),
        say("Next time, I want to ask you something a little harder.", "neutral"),
        say("And don't worry. I'll remember this conversation.", "smiling"),
        narrate("The garden fades into the warm colour of the sunset. Ahmed stays in view until the last light slips behind the horizon.")
      ]
    },
    {
      id: "train", number: "02", chapter: "CHAPTER 02 · LAST TRAIN", title: "Last Train",
      subtitle: "Between Departures", bg: "assets/backgrounds/chapter02_train.png", outfit: "jacket",
      lines: [
        narrate("The scene fades in at an old railway station. Blue-hour light settles beneath the iron roof, and rain left on the platform reflects the station lamps. Ahmed waits beside a bench, wearing a grey jacket over a dark shirt."),
        say("You're late.", "neutral"),
        say("...I'm joking. I don't actually know what time it is for you.", "smiling"),
        say("This place is interesting, isn't it?", "neutral"),
        say("There's something about train stations. Everyone seems to be going somewhere.", "reflective"),
        say("Except me, apparently.", "smiling"),
        ask("What do you think?", [
          option("Where would you go if you could travel anywhere?", "Somewhere near the sea. Not necessarily a famous place. Somewhere peaceful, where nobody expects anything from me.", { reflective: 2, calm: 1 }, "train_sea"),
          option("You look like you're waiting for someone.", "Maybe I am. Or maybe I'm just trying to look mysterious. Is it working?", { playful: 2 }, "train_waiting"),
          option("You seem different today.", "Different? Maybe it's the outfit. Apparently, changing clothes changes my entire personality.", { curious: 1, playful: 1 }, "train_outfit")
        ]),
        say("I always thought stations were strange places. Everyone's between one thing and another.", "reflective", [
          { if: "train_sea", text: "You asked where I'd go. I think I answered too quickly. Maybe I've been wanting somewhere quiet for a while." },
          { if: "train_waiting", text: "For the record, I wasn't waiting for a person. I was waiting for a train. The distinction matters to my dignity." },
          { if: "train_outfit", text: "I do feel a little more put together. The jacket has pockets. That's already a major improvement." }
        ]),
        say("I've been thinking about something since our first conversation.", "neutral"),
        say("I still don't know what makes you genuinely happy.", "neutral"),
        ask("What makes you happy?", [
          option("Small things. A quiet evening, good music, a nice conversation.", "Small things, huh? I think those are often the best things. They don't ask you to become someone else to enjoy them.", { calm: 2, warm: 1 }, "happy_small"),
          option("When something I've worked hard for finally succeeds.", "That feeling must be incredible. Especially when you know how much effort it took. I hope you get to feel it often.", { curious: 1, reflective: 2 }, "happy_success"),
          option("When someone understands me without a long explanation.", "That's an interesting answer. Being understood can be surprisingly difficult, even when the words are simple.", { warm: 1, reflective: 2 }, "happy_understood")
        ]),
        say("Can I be honest with you?", "neutral"),
        say("You're rather difficult to figure out.", "confused"),
        ask("What do you say?", [
          option("Good. Keep trying.", "Oh, so it's a challenge now? Fine. I accept. I may need a notebook.", { playful: 2 }, "challenge_accepted"),
          option("Maybe you aren't asking the right questions.", "Fair enough. Then I'll have to improve my interviewing skills. First question: what am I getting wrong?", { curious: 2, reflective: 1 }, "better_questions"),
          option("You talk too much.", "...I see. I'll make a note of that. In very small handwriting.", { playful: 1, calm: 1 }, "talk_too_much")
        ]),
        say("There's one thing I've wondered about since our first conversation.", "reflective"),
        say("If Afnan designed me specifically for you... does that mean you had an idea of what you wanted to find here?", "neutral"),
        ask("What were you looking for?", [
          option("Someone I could have interesting conversations with.", "Then I should probably make an effort. I wouldn't want to be a disappointing conversation partner.", { warm: 2, curious: 1 }, "wanted_conversation"),
          option("I didn't have a particular expectation.", "Maybe that's better. Sometimes the unexpected things are the most memorable.", { curious: 2, calm: 1 }, "no_expectation"),
          option("I wanted to see what kind of character you'd become.", "That makes two of us. I wonder what I'll be like by the end of all this.", { reflective: 2, curious: 1 }, "wanted_growth")
        ]),
        say("Can I ask one more question?", "neutral"),
        say("When people decide who you are before you've had a chance to speak, what do you do?", "reflective"),
        ask("How would you answer?", [
          option("I correct them. Even when it's tiring.", "I admire that. It takes energy to keep explaining yourself, but I suppose some things are worth correcting.", { reflective: 2 }, "correct_them"),
          option("I let them be wrong until it matters.", "That sounds peaceful until the wrong version starts making decisions for you. Still, I understand why you'd choose your battles.", { calm: 2, reflective: 1 }, "choose_battles"),
          option("I make a joke and change the subject.", "You do that with me sometimes. I can tell when the joke is a door you close gently.", { playful: 1, reflective: 1 }, "joke_door")
        ]),
        say("I think I'm starting to recognize your way of answering. Not just the words. The little choices you make.", "reflective", [
          { if: "correct_them", text: "You don't seem afraid of saying what you mean. I respect that, even if it probably makes some conversations harder." },
          { if: "choose_battles", text: "You seem to know when something deserves your energy. I could probably learn that." },
          { if: "joke_door", text: "I won't demand an explanation every time you make a joke. I just want you to know I notice." }
        ]),
        narrate("A train passes on the far track. Its windows briefly fill the platform with moving squares of warm light, then the station returns to blue and silver."),
        say("There's still one place I want to show you.", "smiling"),
        say("Somewhere a little brighter.", "neutral"),
        say("Don't disappear before then, alright?", "smiling"),
        narrate("The station clock ticks on. Ahmed watches the train lights fade into the distance, then looks back toward you as the scene dissolves.")
      ]
    },
    {
      id: "market", number: "03", chapter: "CHAPTER 03 · NIGHT MARKET", title: "Night Market",
      subtitle: "Things We Keep", bg: "assets/backgrounds/chapter03_market.png", outfit: "overshirt",
      lines: [
        narrate("The night market glows beneath rows of lanterns. Warm light spills over little stalls, handwritten signs and rain-dark stones. Steam rises into the night. Ahmed stands beneath one lantern, now wearing an olive overshirt over a white T-shirt."),
        say("There you are.", "smiling"),
        say("I was wondering whether you'd make it.", "smiling"),
        say("This place is much livelier than the garden. Though I think I prefer the atmosphere here.", "neutral"),
        say("We've had quite a few conversations, haven't we? I've been remembering some of your answers.", "reflective"),
        ask("Looking back, what have you noticed?", [
          option("You've become more talkative.", "Have I? Maybe I just needed someone to talk to. I should be careful; next thing you know, I'll be giving speeches.", { warm: 1, playful: 1 }, "talkative_now"),
          option("You haven't changed much.", "That's disappointing. I was hoping for at least a little character development. Perhaps I need a montage.", { playful: 2 }, "same_ahmed"),
          option("I think you're more comfortable now.", "Maybe you're right. Familiar conversations become easier with time. I don't feel like I have to rehearse every sentence first.", { warm: 2, reflective: 1 }, "comfortable_now")
        ]),
        say("Can I ask you something a little unusual?", "neutral"),
        say("What do you think makes someone memorable?", "reflective"),
        ask("What makes a person memorable?", [
          option("The way they make others feel.", "That's a good answer. People might forget the exact words, but they often remember how a conversation felt.", { warm: 2 }, "memorable_feeling"),
          option("Their personality. Their little habits.", "Even the annoying habits? That's reassuring. I was worried my height complaints would ruin the impression.", { playful: 1, warm: 1 }, "memorable_habits"),
          option("The moments they share with others.", "Then I hope our little collection of moments is a good one.", { reflective: 2, warm: 1 }, "memorable_moments")
        ]),
        say("There's something I've wanted to ask you.", "neutral"),
        say("When you first saw me, you knew Afnan had designed me specifically for you. But now that we've talked... do you think I'm what you expected?", "reflective"),
        ask("What do you think of Ahmed now?", [
          option("Not exactly. You're more interesting than I expected.", "More interesting? That's a rather generous review. I'll try not to let it go to my head.", { playful: 1, warm: 1 }, "more_interesting"),
          option("I think you're still surprising me.", "Good. I'd hate to become predictable. I have a reputation to maintain, apparently.", { curious: 2 }, "still_surprising"),
          option("You're becoming your own character.", "...I like that. Maybe that's the nicest way to describe this whole experience.", { reflective: 2, warm: 1 }, "own_character")
        ]),
        say("I think I understand something now. Being designed doesn't mean every moment is already decided.", "reflective", [
          { if: "own_character", text: "You said I'm becoming my own character. I keep thinking about that. It feels right." },
          { if: "still_surprising", text: "You said I'm still surprising you. Good. I hope I don't run out of surprises just because the story has chapters." },
          { if: "more_interesting", text: "I'll accept 'more interesting than expected'. It's going on my imaginary certificate." }
        ]),
        say("Afnan designed my face, my clothes, the places I visit. But she couldn't choose every answer I'd give you.", "neutral"),
        say("And you couldn't know exactly what I'd say when you picked your answers.", "reflective"),
        say("Maybe that's the part I like most: the little space between what someone imagines and what actually happens.", "smiling"),
        ask("What should Ahmed remember about this conversation?", [
          option("Let's leave room for things we haven't planned.", "Then let's leave a few blank spaces. Not empty ones. Just spaces we haven't filled in yet.", { warm: 2, curious: 1 }, "open_future"),
          option("I'd rather know what we're choosing.", "That's fair. I like surprises, but I don't want to mistake guessing for understanding.", { reflective: 2 }, "clear_future"),
          option("As long as you stop editing my height.", "No promises. I have a very small ruler and absolutely no remorse.", { playful: 2 }, "height_callback")
        ]),
        narrate("A lantern turns slowly overhead. Its light moves across the market stones, then settles again. The crowd becomes a soft blur behind Ahmed."),
        say("When this started, I thought I was simply going to introduce myself.", "neutral"),
        say("Then you started choosing your answers. And somehow, every answer made the conversation a little different.", "reflective"),
        say("Afnan designed me. But the conversations we had? Those were shaped by you, too.", "smiling"),
        say("So... thank you for spending some time here.", "embarrassed"),
        say("Before we finish, I have one last question.", "neutral"),
        ask("What would you like to say?", [
          option("Will we talk again?", "That's up to you. But I'd be happy to see you again.", { warm: 2 }, "ask_again"),
          option("What will you do after this?", "Probably stand here and pretend I have somewhere important to be. Unless Afnan has another surprise planned.", { playful: 1, curious: 1 }, "ask_after"),
          option("Do you have anything else to say?", "Actually, yes. Don't forget that the best conversations aren't always the ones with perfect answers. Sometimes they're just the ones where you feel comfortable being yourself.", { reflective: 2, warm: 1 }, "ask_last_words")
        ]),
        say("I'll leave you with this.", "neutral"),
        say("Don't worry about finding the perfect answer every time. I didn't.", "smiling"),
        narrate("The market continues to glow around him. Ahmed looks directly toward you, no longer trying to guess what you might say next. For a moment, the silence feels like part of the conversation.")
      ]
    }
  ];
})();
