---
title: "Transformers and Inductive Biases"
description: "A short musing on the reversal from domain-specific inductive biases toward architectures that learn more of the bias themselves."
publishedAt: 2022-08-08
type: musing
visibility: public
featured: true
draft: false
tags: ["machine-learning", "transformers"]
topics: ["deep-learning"]
---

With the rise of transformer architectures in deep learning, it is interesting to witness the trend toward relaxing inductive biases in learning.

ML went from MLP to domain-specific architectures such as CNNs and RNNs in order to incorporate inductive biases that led to improved performance. Now we can see a reversal where transformers are built to have relaxed forms of inductive biases, and in a way are expected to learn required biases themselves.
