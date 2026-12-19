---
title: Linear regression
topic: Linear regression
category: Supervised learning
type: concept
status: draft
tags: [linear-regression, supervised-learning]
aliases: [Ordinary least squares, OLS]
lesson: static/lessons/data-science-ml/supervised-learning/linear-regression.html
---
> [!tip] Interactive lesson
> [Open the interactive lesson](/static/lessons/data-science-ml/supervised-learning/linear-regression.html)

> [!abstract] Summary
> Linear regression models a numeric outcome as a straight-line function of an input. The line is chosen to make the squared gaps between the points and the line as small as possible. This is ordinary least squares.

## How It Works
- **Mechanism**:
	1. Collect pairs of input and outcome values $(x_i, y_i)$.
	2. Choose a line $\hat{y} = \beta_0 + \beta_1 x$.
	3. Pick $\beta_0$ and $\beta_1$ to minimise the sum of squared residuals $\sum_i (y_i - \hat{y}_i)^2$.
	4. Use the fitted line to predict $\hat{y}$ for new inputs.
- **Residual**: the gap $y_i - \hat{y}_i$ between an observed outcome and the fitted line.
- **Key assumptions**:
	- The relationship between input and outcome is roughly linear.
	- Residuals have similar spread across the range of inputs.
	- Observations are independent of each other.
	- Large outliers can pull the line strongly, so check them.

## Mathematical Foundation
For $n$ examples, the slope and intercept that minimise the squared error are

$$
\hat{\beta}_1 = \frac{\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y})}{\sum_{i=1}^{n} (x_i - \bar{x})^2}, \qquad \hat{\beta}_0 = \bar{y} - \hat{\beta}_1 \bar{x}
$$

where $\bar{x}$ and $\bar{y}$ are the sample means. The training error is the mean squared error

$$
\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} \big(y_i - \hat{y}_i\big)^2
$$

## Implementation Example
```python
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1.0], [2.0], [3.0], [4.0]])
y = np.array([2.1, 3.9, 6.2, 7.8])

model = LinearRegression().fit(X, y)
print(model.intercept_, model.coef_)  # beta_0 and beta_1
print(model.predict(np.array([5.0]).reshape(1, -1)))  # prediction for a new input
```

## When to Use and When to Avoid
- **Use when**:
	- The outcome is numeric and the relationship with the input is roughly straight.
	- You need an interpretable model: each coefficient says how much the outcome changes per unit of an input.
- **Avoid when**:
	- The relationship is clearly curved. Add transformed inputs or use a different model.
	- Outliers dominate the fit. Check residuals before trusting the line.
	- You are judging the model on the same data it was fitted to. Use a [[Holdout method]] split to estimate how it will do on new data.

## Related
- Hub: [[Home]]
- Evaluate a fitted model on unseen data: [[Holdout method]]
- Fit the same model iteratively: [[Gradient descent]]

## References
- [scikit-learn: Linear models](https://scikit-learn.org/stable/modules/linear_model.html)
