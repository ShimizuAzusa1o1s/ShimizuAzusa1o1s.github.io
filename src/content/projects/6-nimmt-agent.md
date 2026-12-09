---
title: 6 Nimmt! AI Agent
summary: A pure-Python agent for a four-player card game, with a 1-second inference limit.
date: 2026-06-30
stack: [Python, C, Monte Carlo, MLP]
featured: true
---

Final project for Foundations of Artificial Intelligence, Feb 2026 – Jun 2026.

This page is a short summary. A refined version of the project and the full design are
planned for 2027.

## Task

Build an agent for a four-player, simultaneous-move card game. Each move must finish
within 1 second on a single thread, and the agent must run in pure Python.

## Approach

The final agent uses Flat Monte Carlo with an MLP opponent model. A C-based agent
generated the training data offline. Then three rounds of self-distillation trained the
opponent model on that data.

## Result

| Metric       | Value              |
| ------------ | ------------------ |
| Final rank   | 23rd of 150 agents |
| Average rank | 2.30 → 2.05        |

<!-- TODO: Add the design details, a diagram of the pipeline, and a link to the source. -->
