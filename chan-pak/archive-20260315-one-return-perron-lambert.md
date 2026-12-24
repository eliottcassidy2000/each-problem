# The one-return Perron root is n/(2 log n), not n/3

Source: [S90b](https://github.com/eliottcassidy2000/math/commit/dc318274e8a5c263daf5a09b47364407144b79fa). Let d=n−2, and let λ be the positive Perron root for the full endpoint reversal. The exact equation is 1+λ²=(1+1/λ)^d. There is a unique positive solution since the left side increases and the right side decreases. As d→∞ it tends to infinity. Taking logs gives 2λ log λ=d(1+O(1/λ)), using log(1+λ²)=2 log λ+O(λ^−2) and log(1+1/λ)=λ^−1+O(λ^−2). In particular λ log λ∼d/2, so λ∼d/(2 log d). Substitution back yields 2λ log λ=d+O(log d), because d/λ=O(log d). The derivative of 2z log z is of order log d in this neighborhood, so the solution of the exact leading equation differs from λ by O(1). With W the positive inverse of w↦we^w this reads
`λ=d/(2 W(d/2))+O(1).`
This also exhibits the slow log-log correction and explains why small-order quotients can look approximately linear.

A short sign bracket improves the error without numerical eigensolvers. Let x=d/(2W(d/2)), so d=2x log x. Expanding the exact equation at λ=x+c with bounded c gives a residual in log form
`d log(1+1/λ)−log(1+λ²) = −[(2c+1)log x+2c]/x+O(log x/x²).`
The root therefore has c=−1/2+1/(2(log x+1))+O(1/x), by the mean-value estimate on the derivative, which is of order log x/x. The archived n/3 heuristic is false asymptotically. Singleton padding outside the reversed interval does not alter this nonzero root, so d, not the ambient vertex count, is the natural parameter.
