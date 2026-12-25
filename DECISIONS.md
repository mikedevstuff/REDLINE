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
