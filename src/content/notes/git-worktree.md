---
title: Git worktrees for parallel branches
description: Check out two branches at once without a second clone.
date: 2026-11-20
tags: [git, tools]
---

This is a sample note. Replace it with your own.

A worktree is a second working directory that shares one repository. So you can
build a release branch while you keep editing `main`.

```bash
# Add a worktree for the release branch next to the main folder
git worktree add ../site-release release

# List all worktrees
git worktree list

# Remove the worktree when you finish
git worktree remove ../site-release
```

Each branch can live in only one worktree at a time. This rule prevents two
folders from moving the same branch.
