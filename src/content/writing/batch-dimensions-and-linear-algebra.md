---
title: "Batch Dimensions and Linear Algebra"
description: "A musing from implementing a neural network from scratch with NumPy."
publishedAt: 2022-05-05
type: musing
visibility: public
featured: false
draft: false
tags: ["machine-learning", "linear-algebra", "numpy"]
topics: ["deep-learning"]
relatedProjects: ["ml-from-scratch"]
---

I am trying to implement a neural network from [scratch](https://github.com/hdidwania/ml-from-scratch). Forward pass, backward propagation, all just using NumPy.

In my implementation, I was trying to use batch size as the first dimension of my vectors, for example an input vector in the form `(b, 128)`. But something seemed wrong with this. After some thought, a realization hit.

Using this format breaks down the general intuition of linear algebra in some sense. This notation treats every sample as a row matrix, rather than a vertical vector. And from here, everything starts breaking down.

Now the weight matrix should be on the right side: `y = np.dot(x, W)`, which does not translate to the view that `W` is *acting upon* `x`. Although some implementation tricks can work with this, I really liked this realization and understood how the index representing batch can make such a difference.
