---
title: Holdout method
topic: Model evaluation
type: concept
status: draft
tags: [model-evaluation, data-splitting]
aliases: [Holdout validation, Train-test split]
lesson: static/lessons/data-science-ml/model-evaluation/holdout-method.html
---
> [!tip] Interactive lesson
> [Open the interactive lesson](/static/lessons/data-science-ml/model-evaluation/holdout-method.html)

> [!abstract] Summary
> The holdout method splits a dataset once into a training set and a held-out test set. The model is fitted only on the training set, and its performance on the test set estimates how it will perform on new data.

## How It Works
- **Mechanism**:
	1. Shuffle the data (unless the order matters, see below).
	2. Split it into a training set (for example 80%) and a holdout set (the remaining 20%).
	3. Fit the model on the training set only.
	4. Measure the chosen metric on the holdout set and report that score.
- **Three-way variant**: when you also tune hyperparameters, split off a validation set from the training data. Tune on the validation set and keep the test set untouched until the final evaluation.
- **Key assumptions**:
	- The holdout set is representative of the data the model will meet in use.
	- The holdout data was not used in any way while the model was built, including preprocessing and feature choices.

## Mathematical Foundation
For a holdout set of $m$ examples $(x_i, y_i)$ and a model $\hat{f}$ trained only on the training set, the holdout estimate of the expected loss is

$$
\hat{R}_{\text{holdout}} = \frac{1}{m} \sum_{i=1}^{m} L\big(y_i, \hat{f}(x_i)\big)
$$

where $L$ is the loss, for example squared error or 0/1 loss.

## Implementation Example
```python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y  # stratify only for classification
)
model.fit(X_train, y_train)
score = model.score(X_test, y_test)
```

## When to Use and When to Avoid
- **Use when**:
	- The dataset is large enough that a single split gives a stable estimate.
	- You need one quick, simple estimate of performance.
- **Avoid when**:
	- The dataset is small. The score then depends heavily on which examples land in the holdout set. Cross-validation is the usual alternative; there is no note on it yet.
	- The data has a time order. Split by time instead of at random, so the model never trains on the future.
	- You keep tuning against the holdout set. It then stops being an unbiased estimate.

## Interactive Lesson

**What to try**
- Move the holdout share slider and watch how the holdout error changes.
- Change the seed and see how much one split can mislead you.
- Switch to the three-way split and see why the test set is reported only once.

<iframe src="/static/lessons/data-science-ml/model-evaluation/holdout-method.html" height="600" width="100%"></iframe>

## Related
- Hub: [[Home]]

## References
- [scikit-learn: Cross-validation and model selection](https://scikit-learn.org/stable/model_selection.html)
