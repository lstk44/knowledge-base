---
title: Gradient descent
topic: Gradient descent
category: Optimizers
type: method
status: draft
tags: [optimisation, gradient-descent, supervised-learning]
aliases: [Batch gradient descent]
lesson: static/lessons/data-science-ml/optimizers/gradient-descent.html
---
> [!tip] Interactive lesson
> [Open the interactive lesson](/static/lessons/data-science-ml/optimizers/gradient-descent.html)

> [!abstract] Summary
> Gradient descent finds parameters that minimise a loss by repeatedly stepping a little way downhill, in the direction of the steepest decrease. It is the standard way to fit many models, including linear regression when a closed-form solution is not used.

## How It Works
- **Mechanism**:
	1. Start with initial parameters $\theta$, for example all zeros.
	2. Compute the gradient $\nabla J(\theta)$ of the loss at the current parameters.
	3. Update the parameters: $\theta \leftarrow \theta - \eta \, \nabla J(\theta)$.
	4. Repeat until the loss stops falling noticeably or a set number of steps is reached.
- **Learning rate** $\eta$: the step size. Too large and the updates overshoot or diverge; too small and training is slow.
- **Key assumptions**:
	- The loss is differentiable, at least almost everywhere.
	- The learning rate is small enough for the loss to fall on average.

## Mathematical Foundation
For linear regression with the mean squared error loss $J(\beta_0, \beta_1) = \frac{1}{n} \sum_{i=1}^{n} (y_i - \beta_0 - \beta_1 x_i)^2$, the gradients are

$$
\frac{\partial J}{\partial \beta_0} = -\frac{2}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i), \qquad \frac{\partial J}{\partial \beta_1} = -\frac{2}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i) \, x_i
$$

so each update moves the intercept and slope in the direction that reduces the squared residuals.

## Implementation Example
```python
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([2.1, 3.9, 6.2, 7.8])

b0, b1 = 0.0, 0.0
eta = 0.02
n = len(x)

for _ in range(5000):
    residual = y - (b0 + b1 * x)
    b0 -= eta * (-2 / n) * residual.sum()
    b1 -= eta * (-2 / n) * (residual * x).sum()

print(b0, b1)  # approaches the least-squares intercept and slope
```

## When to Use and When to Avoid
- **Use when**:
	- The model has no simple closed-form fit, such as most neural networks.
	- The dataset is too large to solve the normal equations comfortably.
- **Avoid when**:
	- The learning rate cannot be tuned, or the loss is badly scaled. Scale the inputs first.
	- A closed-form solution exists and the data fits in memory. For [[Linear regression]], least squares gives the answer directly.

## Related
- Hub: [[Home]]
- Fits the model in: [[Linear regression]]

## References
- [scikit-learn: SGDRegressor](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.SGDRegressor.html)
