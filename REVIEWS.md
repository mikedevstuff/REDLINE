# Reviews

One fresh reviewer after each step. It runs the tests and plays in a real browser, and does not edit code.

## Step 1: world, turn loop, full match

**Definition of done:** met, once problem 1 was fixed.
**Least impressive thing on screen:** the planning map, "a busy, mottled orange sheet where sites and rovers are tiny specks".

| # | Label | Problem | What was done |
|---|---|---|---|
| 1 | must fix | The planning view hid the enemy half of the map, and pressing C did not help | The camera now works out a view that holds all 15 sites clear of the panels, at any window size |
| 2 | nice to have | Labels piled up on the home base | Labels shrink to a number when far away and move out of each other's way |
| 3 | nice to have | Defeat came without warning, and losses were not explained | The top bar says who leads and how much more wins. The report warns when a claim win is a sol or two away, and lists who was destroyed, where and by what |
| 4 | nice to have | The Read was easy to miss | It now asks "Where will Karst strike?" and says what a right guess is worth |
| 5 | nice to have | The other ways to win rarely happened | The rocket needs 160 kg instead of 200. In 48 AI matches rockets went from 2 wins to 13 |

Also changed because of the "least impressive" note: while planning, the ground is calmer and each side's land is tinted and outlined.

**Recheck of the fixes:** all five fixed, nothing newly broken, no page errors. All 15 sites can be seen and clicked at 1440×900 and 1280×720.
In the reviewer's own 14 AI matches, 7 ended on claim, 5 by rocket and 2 by rout. No match ended by taking a base, and it did not watch a launch in the browser.

## Step 2: Enemy Mind

**Definition of done:** met. Full matches finished with good, illegal, stubborn, garbled and broken-JSON stand-ins, slow and silent ones were played for a few sols, and no turn broke.
**Least impressive thing on screen:** see-through report sheets and a cramped Mind log.

| # | Label | Problem | What was done |
|---|---|---|---|
| 1 | must fix | The Mind panel credited the model with the built-in AI's work | The panel says when the model played no part, and names who made the guess, the plan and the radio message |
| 2 | must fix | Replays ran at full frame rate while the model was thinking | 15 frames a second while a replay plays, 8 while paused, with a note saying why |
| 3 | nice to have | llama.cpp was hidden at the bottom of the picker | All four choices sit side by side |
| 4 | nice to have | A dead or silent model was tedious, with no way to change it mid-match | A clock and token count on the Play button, a "Choose another commander" button after two failed sols, and a menu entry |

Sheets are now solid and the Mind log shows question and answer side by side.

**Recheck of the fixes:** all four fixed. It found one new must-fix, caused by the fix for problem 4, and two smaller things. All three were then fixed and checked by the builder in a browser, not by the reviewer:
- *Must fix:* a slow model that missed one sol was cut to a one-minute limit from then on. The shortcut is gone, so the limit you choose always holds. Words written before a cut-off are now counted.
- The warning contradicted itself when only part of a reply was usable. It now says exactly which part was.
- The Back button sat far down the Mind log. It now stays in view.

Not checked by the reviewer: a real model, a real one-minute timeout, home-network mode.
