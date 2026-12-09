---
title: C++ Danmaku Game Demo
summary: A 2D bullet-dodging game in C++ with SDL2. Dodge the bullets and survive for 50 seconds.
date: 2023-12-08
stack: [C++, SDL2, Make]
repo: https://github.com/ShimizuAzusa1o1s/2023pd-final-project
featured: true
---

Final project for Programming Design, Fall 2023. The game's original name is
「暈到咪咪冒冒小狗的下船大作戰！」.

## Game

The player moves a dog with W-A-S-D and dodges the bullets of an enemy at the top of
the field. The player has 3 hearts, and each hit costs 1 heart. After a hit, the player
is invincible for 2 seconds. The player wins after surviving for 50 seconds.

The enemy uses three attacks.

| Attack   | Period     | Behavior                                                  |
| -------- | ---------- | --------------------------------------------------------- |
| Spread   | Every 3 s  | A fan of $\lfloor t/2 \rfloor$ bullets at time $t$.       |
| Rebound  | Every 15 s | One large bullet that bounces off the four walls.         |
| Tracking | Every 30 s | One slow bullet that turns toward the player every frame. |

## Design

The game uses an _entity component system_ (ECS). An **entity** is an empty game
object, and a **component** gives it data or behavior, such as a position, a sprite, or
a collider. A manager owns all entities and draws them in groups, so the map, the
player, the enemy, and the hearts always appear in the same order.

Each frame runs the same steps at up to 60 frames per second.

1. Handle all queued SDL events, such as key presses and the F11 fullscreen key.
2. Update every component, the timer, and the enemy attacks.
3. Test collisions with axis-aligned bounding boxes, then apply damage and bounces.
4. Draw a 900 × 640 frame and scale it to the window with black bars.

## Later fixes

In 2026 I returned to the project and fixed several bugs. For example, the game
crashed on exit, because it destroyed the window before the renderer. Bullets that
left the screen were never destroyed, and one texture leaked every second. The
README in the repository lists every fix.

## Build

```bash
# Install the compiler and SDL2 on Linux or WSL
sudo apt install build-essential pkg-config libsdl2-dev
# Build and start the game
make run
```

The code follows a YouTube tutorial series on SDL2 game development.
