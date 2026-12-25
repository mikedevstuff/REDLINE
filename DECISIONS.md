# Decisions

Newest at the bottom of each section. One or two lines each.

## Product
- **Named sites, not a grid.** Orders are "send R2 to Bitterwell, sneak". Small language models handle names far
  better than coordinates, and a player can read the map. Movement between sites is still free over real terrain.
- **The Read.** Each turn both sides name one site where they expect the enemy. Guess right and your rovers near it
  shoot better. That makes the model's prediction part of the game, not just a statistic.
- **The map is rotationally symmetric** so sides are fair, which the Model Lab needs too.
- **Battles are worked out in full before they play.** That gives perfect replay and scrubbing, and lets the camera
  know what is about to happen.
- **Time is compressed.** One battle second stands for about one minute of driving, for fuel and heat.
- **Rovers are drawn larger than life** (about 2x) so they read from command height.
- **Staff advice.** The model is shown the built-in AI's two best plans and may use, mix or ignore them. Small models
  then put up a fight, and the Mind panel marks which orders were the model's own idea. It can be switched off, and is
  off in the Model Lab, where the point is to measure the model itself.
- **Karst starts thinking while you read the report,** not when planning begins. That hides more of the wait.
- **The first commander is the built-in AI** until you pick a model, but the title screen says when models are found.
- **Commanders have a temperament,** chosen by the match seed, so the radio does not always sound the same.

## Technical
- **The built game is committed in `dist/`** and the server has no dependencies, so playing needs only Node.js: no
  install or build on a computer whose memory is already full.
- **No UI framework.** Plain TypeScript and CSS.
- **Terrain shadows are baked on the CPU** when the sun moves (once per turn), so map-wide long shadows cost the
  graphics card almost nothing. Only rovers and structures use a live shadow map.
- **Two sets of wheels.** Detailed wheels only near the camera; plain drums cast the shadows and stand in far away.
  That took the busiest frame from 446,000 triangles to about 330,000.
- **Hard polishes its plan.** Trying more random plans did not make the AI stronger (10 wins in 20). Improving its best
  plan one rover at a time did: 20 wins in 32 against Normal, and 15 in 16 with the 15% extra power Hard also gets.
- **The model is asked for JSON that fits a schema** listing only real rovers and sites. If the program refuses schemas
  or thinking switches, the server asks again without them. The reply reader also copes with broken JSON.
- **Context size is left alone.** Setting it could force a reload and take more video memory. The briefing is about
  1,100 to 1,600 tokens instead, by the stand-in's estimate.
- **Giving up really stops the model.** Closing the page or not waiting drops the connection, so the graphics card is freed.
- **The local server only answers this computer** unless started with `npm run lan`, and then only to devices with the code.
- **The rocket needs 160 kg, not 200.** At 200 it almost never flew. In 48 AI matches at 160: claim 20, rout 14,
  rocket 13, time 1.
- **Planning camera fits the map to the window.** It tries a few slants and keeps the closest that shows all 15 sites.

## Garage
- **Designs are charged against the starting parts.** A dearer first four leaves fewer parts, a cheaper four leaves more, so
  matches stay even.
- **Thin plate lets splinters in:** up to 45% more damage, fading out by 16 mm. Without it, bare rovers with railguns won
  18 of 24 AI matches. With it, 22 of 48.
- **Speed on a 35% hill replaced top speed.** Every design had about the same top speed, so the number taught nothing.
- **The test drive is a real battle run** on a fixed course against the stock design, using the same rules as a match.
- **Neither side is favored:** 144 AI matches with stock rovers ended 70 to 74.
