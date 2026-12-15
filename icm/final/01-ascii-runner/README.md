# ASCII runner: an endless side-scrolling platformer drawn in text

| | |
|---|---|
| **Course** | Introduction to Computational Media (ICM) |
| **Term** | Fall 2026, NYU ITP |
| **Unit** | Final project |
| **Date** | 2026-12-14 |

## Summary

An endless runner made entirely of text characters. A little ASCII person runs along platforms made of `=` signs while the world scrolls past. Platforms are generated at random, with gaps and height changes, so you jump from one to the next. Fall off the bottom or run into the side of a platform and the run ends.

- **Code:** [`sketch.js`](./sketch.js)

## How to run

1. Open https://editor.p5js.org/ and create a new sketch.
2. Paste in `sketch.js`.
3. Press play.
4. **Space** jumps, but only while you are standing on a platform. After you die, **Space** restarts.

## How it works

Everything sits on a 16 px grid (`CELL`), and every character is drawn centered in its own cell so spacing stays consistent in a monospace font.

| Part | Behavior |
|------|----------|
| `resetGame()` | Starts with one long platform, zero distance, the player standing on it, and no vertical speed. |
| `draw()` | Draws platforms and the player. If dead, it stops there (the frozen frame is the game-over screen). Otherwise it scrolls, applies gravity, checks landing, and spawns platforms. |
| `scrollWorld()` | Moves every platform left by `scrollSpeed`, drops platforms that left the screen, and adds to `distance`. |
| `applyGravity()` | Adds `GRAVITY` to vertical velocity, then velocity to the player's y. |
| `landOnPlatform()` | Compares where the feet were last frame to where they are now. If the feet crossed a platform's top while falling and the player overlaps it horizontally, snaps the player onto it and zeroes the velocity. So you can jump up through a platform from below. |
| `isGrounded()` | True when the feet sit exactly on a platform's top while overlapping it. Gates jumping and picks the pose. |
| `hitsPlatformSide()` / `isDead()` | Dead if the feet are more than 6 px below a platform top you overlap (you hit its side), or if you fall past the bottom of the canvas. |
| `spawnPlatforms()` / `createPlatform()` | Keeps platforms generated until 200 px past the right edge. Each new one gets a random gap of 3 to 5 cells, a height change of -2 to +2 cells (kept between rows 10 and 20), and a width of 6 to 15 cells. |
| `drawPlatforms()` | Fills each platform with `=` from its top down to the bottom of the canvas. |
| `drawSprite()` / `getPlayerPose()` | Draws the character from an array of strings, skipping spaces. Two running poses swap every 6 frames; a third arms-up pose shows while airborne. |

## Characters

```
 O      O     \O/
/|\    /|\     |
/ >    < \    / \
run A  run B  jump
```

## Observations on the code as written

- **Platforms may scroll twice as fast as intended.** `landOnPlatform()` also does `p.x -= scrollSpeed` inside its loop, on top of `scrollWorld()`. So the world moves at `2 * scrollSpeed` (6 px per frame, not 3), and `distance` only counts half of it. This may be a leftover from an earlier version. I have not changed it, because it also sets how hard the jumps feel.
- `scrollSpeed` is set to 3 and never increases, so difficulty does not ramp up. `distance` is tracked but never drawn, so there is no score on screen yet.

## Attribution and AI use

Per the course AI statement: **Claude** helped with the physics and player mechanics (gravity, landing, collision). This is noted at the bottom of the code.

## Not recorded

A screenshot or screen recording, and any written reflection. Add them here, or send the post and I will add it verbatim.
