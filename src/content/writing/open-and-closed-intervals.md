---
title: "Open and Closed Intervals"
description: "A short note on using interval notation to reason about invalid binary-search conditions."
publishedAt: 2022-05-12
type: musing
visibility: public
featured: false
draft: false
tags: ["algorithms", "notation"]
topics: ["programming"]
---

While solving algorithmic problems of the type where we need intervals or two indices, such as binary search, I would often get confused about how to define invalid conditions.

For example, in an iteration for binary search, we should ignore the case where the interval defined by left and right indices is such that the left index is further right than the right index.

Recently, I came up with an interesting realization: a trick to help me get clarity. All I need to do is define if the interval I am considering is open or closed. This can easily help me determine if an interval defined by left and right is valid or not.

Let's say the interval is left closed and right open: `[left, right)`. In this case, the condition `left >= right` is invalid. Whereas, the invalid condition for the interval `[left, right]` would be `left > right`.

Notice the difference is the presence of equality. In the first case, the condition `left == right` would mean an interval `[left, left)`, which is an empty set.
