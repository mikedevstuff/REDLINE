# Redline: the brief

This is the owner's brief, word for word. It outranks everything else in this repository.
Current status and next actions live in PLAN.md. Decisions live in DECISIONS.md.

---

Build "Redline", a 3D strategy game set on Mars that runs in my browser, where the enemy commander is a language model running on my own computer.
WHO IT'S FOR Me. I love local LLMs, strategy games, pushing the boundaries of science, and the fine detail of car mechanics. I love learning and figuring things out. I want to be stunned when I first open it and still be discovering things next week. I'm new to this, so explain anything I need to do in plain words.
WHERE THINGS RUN (important)

* You are building and testing on a cloud machine. My own computer is busy running a local model, with no RAM or video memory to spare, so do all building, testing and reviewing here. Never ask me to run something to check it for you.
* You can't reach my local model from here. Build a stand-in server that speaks the same API as Ollama, LM Studio and llama.cpp, and test against it. Make it give good replies, slow replies, broken JSON, illegal orders and no reply at all.
* Assume this machine has no graphics card, so 3D will render slowly here. Don't judge smoothness by the frame rate you see. Use still screenshots to judge looks, and keep strict budgets for triangles, draw calls, texture memory and simulation time per frame.
* Work on this machine can be lost if the session goes idle. Commit and push after every step, and before any long pause.

BUILT FOR A BUSY GRAPHICS CARD When I play, the local model will be using most of my video memory. So:

* Make a "Shared GPU" graphics setting the default. Aim for under 500 MB of video memory, with small textures, instancing, and resolution that adapts to the frame rate. It must still look striking, through light, color, dust and composition rather than heavy textures. Offer a "High" setting too.
* While the model is thinking, drop the game to a low frame rate so the model gets the hardware.
* Add an optional, clearly explained command that lets me open the game from another device on my home network, so that device draws the graphics while the model stays on my main computer. Keep it off by default.

THE GAME

* Two rival expeditions fight for control of a crater basin. A match lasts about 12 turns.
* Turns are simultaneous. I give orders while the enemy plans in secret, then both sets of orders play out together as a real-time 3D battle I can orbit, pause and replay. My planning time hides the local model's thinking time.
* The economy is real chemistry: mine water ice, split it by electrolysis, and combine the hydrogen with atmospheric CO2 in a Sabatier reactor to make methane fuel. Power, heat and fuel are always scarce.
* Terrain, line of sight, supply and dust storms should all create real decisions, with more than one way to win.
* The first match should be fair: beatable, but not a pushover. Offer easier and harder settings.

THE ENEMY MIND (the heart of the game: if anything has to be cut, protect this)

* On startup, look for Ollama (port 11434), LM Studio (1234) and llama.cpp (8080), and let me pick a model. Route calls through the game's local server to avoid browser CORS problems.
* Each turn, send the model a compact summary of only what its side can see. Ask for JSON containing its orders, its prediction of my next move, and one short radio message to me. Keep the summary short enough for small models with small context windows.
* Check every order against the rules. Retry once if invalid, then let a built-in AI fill the gaps. A bad reply must never break a turn.
* After each turn, a "Mind" panel shows what it planned and predicted beside what I actually did. Its radio messages should remember earlier events in the match.
* With no local model running, a strong built-in AI plays instead, so the game is always complete.

THE GARAGE

* I design rovers in an exploded 3D view, part by part: methane piston engine with carried oxygen, or battery-electric; bore, stroke, compression ratio, gear ratios, final drive, tires, armor, radiators and weapons.
* Show live torque and power curves computed from real formulas. Hovering over a number shows the formula and what it means on the battlefield.
* Thin Martian air cools things poorly, so heat is a central trade-off. My design must visibly change how the rover drives: wheel slip, hill climbing, overheating.

THE MODEL LAB

* Run fast matches without graphics between any two local models, or a model and the built-in AI, using the same seeds and swapping sides for fairness.
* Chart win rate, Elo, illegal-order rate, prediction accuracy and tokens per second. Show sample sizes, and export to CSV.

LOOK AND SOUND Cinematic: low sun, long shadows, blowing dust, tire tracks that stay, a camera that finds the best shot of each battle. Restrained, instrument-like interface. Engine sound should follow actual RPM and load. No generic neon sci-fi look.
BEFORE YOU WRITE CODE

* Save this whole brief to CLAUDE.md.
* Write a short PLAN.md with the five steps below, what "done" means for each, and the biggest technical risks.
* Check what is installed on this machine, including Chrome.
* Then start building without waiting for my approval.

HOW TO BUILD

* Use Vite, TypeScript and Three.js. Generate all art and sound in code: no downloaded assets, paid services or API keys.
* Keep the game rules separate from the graphics, seeded and tested, so the Model Lab can run the same rules.
* Build in this order, leaving a playable, committed and pushed game after every step:
   1. World, turn loop and a full match against the built-in AI
   2. Enemy Mind
   3. Garage
   4. Model Lab
   5. Sound, cinematic camera and a five-minute guided first match
* After each step, run the tests, open the game in a real browser here, play some turns and look at screenshots yourself. Fix what is obviously broken, then send it to review.
* Make decisions yourself and note them in DECISIONS.md. Don't wait for me.
* Update PLAN.md after every step, so a new session could pick up exactly where you left off.

INDEPENDENT REVIEW AFTER EVERY STEP

* Start one fresh subagent as the reviewer, using Sonnet. Give it CLAUDE.md, the step just finished and how to open the game. Don't tell it what you think went well or defend your choices.
* The reviewer acts as a demanding strategy gamer and a careful engineer. It must actually run the tests, play the game in a real browser and take screenshots. It does not edit code.
* It returns at most five problems, most serious first. Each needs evidence (a screenshot, an error, or steps to reproduce it) and a label: "must fix" or "nice to have". It also says whether the step meets its definition of done, and names the least impressive thing on screen.
* Fix every "must fix", then have the reviewer check those fixes once. If something still fails, log it in PLAN.md and move on, unless it stops the game being playable.
* Keep a short record of each review in REVIEWS.md.
* Run only one reviewer at a time and use no other agents. I'm on a Pro plan and want most of my usage to go into the game.

FINAL REVIEW After step 5, start a new reviewer on the same model as you. It plays three full matches as someone seeing the game for the first time and lists the ten weakest things. Fix the five that matter most.
KEEPING ME POSTED After each step, tell me what's new, what the reviewer caught, and what you're doing next. Save your three best screenshots of that step in a "screenshots" folder and push them, so I can look at them on GitHub without running anything. If I give you feedback, it outranks the reviewer's.
WHEN YOU FINISH You're finished when a whole match can be played from start to finish, both you and the final reviewer have done it, and no "must fix" problems remain. Then write a README for a beginner: how to download the game, start it, connect my local model, and open it from another device. Say honestly what you could not test from here, such as real frame rates and a real local model.
OPTIONAL DETAILS (use your own judgment for anything blank)

* Strategy games I love, and why:
* A car or engine I know well, as a reference for Garage detail:
* The local model I most want to fight, and how much video memory it uses:
