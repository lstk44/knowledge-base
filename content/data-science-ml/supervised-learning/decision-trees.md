---
title: Decision trees
topic: Decision trees
category: Supervised learning
type: concept
status: draft
tags: [decision-trees, supervised-learning, classification]
aliases: [Classification tree, CART]
lesson: static/lessons/data-science-ml/supervised-learning/decision-trees.html
---
> [!tip] Interactive lesson
> [Open the interactive lesson](/static/lessons/data-science-ml/supervised-learning/decision-trees.html)

> [!abstract] Summary
> A decision tree predicts by asking a series of yes-or-no questions about the inputs, such as "is x1 above 5?". Each question splits the data into two groups, and each end point (leaf) gives a prediction. The tree is grown greedily, one split at a time, choosing the split that makes the groups purest.

## How It Works
- **Mechanism**:
	1. Start with all training examples in one node.
	2. For each feature, try thresholds between neighbouring values and score each split by the weighted impurity of the two children.
	3. Keep the split with the lowest weighted impurity, and divide the examples into a left and a right child.
	4. Repeat on each child until a stopping rule applies, such as a maximum depth, a minimum number of examples, or a pure node.
	5. Predict with the majority class of the leaf an input lands in.
- **Impurity**: how mixed the classes are in a node. A pure node has impurity 0.
- **Key assumptions**:
	- The boundaries between classes can be approximated by axis-aligned splits.
	- The training examples are representative of the data the tree will meet.

## Mathematical Foundation
For a node with class proportions $p_k$, the Gini impurity is

$$
G = 1 - \sum_{k} p_k^2
$$

For a split that sends $n_L$ examples left and $n_R$ right out of $n$, the weighted impurity is

$$
\frac{n_L}{n} G_L + \frac{n_R}{n} G_R
$$

The greedy step picks the split that makes this value smallest.

## Implementation Example
```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=0)

tree = DecisionTreeClassifier(max_depth=3, min_samples_leaf=5, random_state=0)
tree.fit(X_train, y_train)
print(tree.score(X_train, y_train), tree.score(X_test, y_test))
```

## When to Use and When to Avoid
- **Use when**:
	- You need a model whose predictions can be explained as a short list of rules.
	- The data has mixed feature types or interactions that are awkward for a linear model.
- **Avoid when**:
	- The tree grows deep without limits. It then memorises the training examples and does worse on new data. Limit `max_depth` or `min_samples_leaf`, and check the score on a [[Holdout method]] split.
	- Small changes in the data change the first splits a lot. Ensemble methods can reduce this instability; there is no note on them yet.
	- The true boundary is a slanted line. Many small steps are then needed, and a [[Linear regression]]-style model may describe it better.

## Related
- Hub: [[Home]]
- Evaluate the tree on unseen data: [[Holdout method]]
- Compare with a linear model: [[Linear regression]]

## References
- [scikit-learn: Decision trees](https://scikit-learn.org/stable/modules/tree.html)
