---
title: KMP string search
description: Find every match of a pattern in linear time with the prefix function.
date: 2026-12-01
tags: [algorithms, strings]
---

This is a sample note. It shows how prose, math, and code look on the site.

## Prefix function

For a pattern $p$ of length $m$, the prefix function $\pi[i]$ is the length of the
longest proper prefix of $p[0..i]$ that is also a suffix of it.

$$
\pi[i] = \max \{\, k < i + 1 : p[0..k-1] = p[i-k+1..i] \,\}
$$

The search uses $\pi$ to skip comparisons, so the total time is $O(n + m)$.

## Implementation

```python
def prefix_function(p: str) -> list[int]:
    pi = [0] * len(p)
    for i in range(1, len(p)):
        k = pi[i - 1]
        # Fall back until the next character extends the border.
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]
        if p[i] == p[k]:
            k += 1
        pi[i] = k
    return pi
```

## Example

| `p`      | `pi`           |
| -------- | -------------- |
| `"abab"` | `[0, 0, 1, 2]` |
| `"aaaa"` | `[0, 1, 2, 3]` |
| `"abcd"` | `[0, 0, 0, 0]` |
