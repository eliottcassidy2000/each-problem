# S290: exact signed ancestry for the marked recurrence transport

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/README.md).

In the archived transform B(y)=(1−qy)^−1 A(y/(1−qy)^2), put a_n=[t^n]A and b_j=[y^j]B. Then a₀=b₀ and for n≥1,
```
a_n = Σ_(j=0)^n b_j (−q)^(n−j) [j binom(2n,n−j)+(j+1) binom(2n,n−j−1)]/n.
```
The bracket divided by n is a positive integer for every listed pair n,j. Thus the inverse has a strict alternating sign across every row when q>0. Proof: solve y=t(1−qy)^2 and apply Lagrange inversion to (1−qy)y^j, whose derivative is j y^(j−1)−q(j+1)y^j. The displayed coefficients result. Independently, at q=1 the recursion for y builds integer coefficients, proving integrality; positivity is immediate from the two binomial terms.

In particular no nonzero polynomial B with nonnegative coefficients can have a nonnegative inverse for q>0: the first positive coefficient of a nonnegative A contributes positively to every subsequent b_n by the forward transform. This extends the source's constant counterexample to every finite nonzero nonnegative output, without identifying formal positivity with a physical tournament. The exact signed coefficients can certify a forbidden scalar ancestry, whereas constructing a graph still needs the marked transfer.
