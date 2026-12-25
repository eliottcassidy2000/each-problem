# Transfer 392 — Central factorial master, Eulerian conjugacy, and strict interlacing

Source: [Opus S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46). The archived central factorial recurrence asked for an algebraic proof. The [odd defect transform](https://github.com/eliottcassidy2000/each-problem/commit/60479b9c83aa0493a8cfa7787d6faa6dd2f6280a) supplies the EGF; we now derive the central factorial coefficients and a separate ordinary Eulerian conjugacy exactly.

Define F_j(r)=2^(-j) f_(2r)^(j+1)(0), where f_R(x)=tanh(x)/(1-R tanh(x)). Put u=r^2-1/4 and

g(t)=2f_(2r)(t/2)=sum_{j>=0} F_j(r)t^(j+1)/(j+1)!.

The differential identities are g'=1+2rg+u g^2 and partial_r g=g^2. Consequently

F_0=1, F_(j+1)=2r F_j+u F_j'=(u F_j)'.

These are identities of polynomials, no extrapolation. In particular F_1=2r, F_2=6r^2-1/2, F_3=24r^3-4r. For every j the degree is j and the leading coefficient is (j+1)!.

## Central factorial triangle

Let s=2sinh(t/2) and b_(k,j) satisfy b_(0,0)=1, b_(k,j)=b_(k-1,j-1)+j^2 b_(k-1,j), with zero outside the triangle. Because

(s^(2j))'' = j^2 s^(2j) + 2j(2j-1)s^(2j-2),

the coefficient [t^(2k)/(2k)!] s^(2j) is exactly (2j)! b_(k,j). The odd and even parts of g are respectively

(s^2)'/[2(1-u s^2)] and r s^2/(1-u s^2).

Expanding the geometric series and comparing coefficients gives

F_(2k)(r) = sum_{j=1}^{k+1} (2j-1)! b_(k+1,j) u^(j-1),
F_(2k-1)(r) = r sum_{j=1}^{k} (2j)! b_(k,j) u^(j-1).

This proves the central factorial triangle of the archive at all orders (and explains why the two parity sectors have different prefactors). The tangent value is immediate from g(t)|_(r=0)=2 tanh(t/2).

## Eulerian conjugacy

Set q=(2r-1)/(2r+1), c=r+1/2=(1-q)^(-1). Let A_b(q)=sum over permutations of b letters q^(descents). From

g(t)=2(e^t-1)/[(1-2r)e^t+1+2r]

and the geometric series followed by the standard Eulerian identity sum_{k>=1} k^b q^(k-1)=A_b(q)/(1-q)^(b+1), one obtains

F_j(r) = c^j A_(j+1)(q).

The apparent exceptional point r=-1/2 is removable by polynomial continuation. The j=0 case also holds. This makes the transitive founder's entire skew polynomial a Möbius-transformed Eulerian polynomial, not merely a tangent-number evaluation.

The relation F_(j+1)=(uF_j)' proves strict root interlacing without invoking Eulerian root theory: uF_j has the j interior real simple roots and both boundary roots +-1/2; Rolle gives exactly j+1 simple interior roots for its derivative. Starting at F_0 proves all orders, with a root at zero exactly at odd j. In particular the entire background polynomial has only simple roots in (-1/2,1/2). This does not imply the same thing for arbitrary nonnegative sums of defect sectors.

For D_d the named odd-cycle-pack defect counts, weight the support count by actual number of cycles: define E_d=sum_{packs: sum(l-1)=d} 2^{#cycles}. Then W_T(r)=sum_d E_d F_(n-1-d)(r), so

(1-q)^(n-1) W_T((1+q)/(2(1-q))) = sum_d E_d (1-q)^d A_(n-d)(q).

This follows from the earlier defect profile identity. To avoid a convention mix-up, E_d counts each directed cycle with weight 2, not 2^length. At r=1/2, F_j=1 and W=H.

## Connections
- [Pochhammer merger](https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0): factorial coefficients come from the derivative, not a fitted table.
- [2555/2523 variance denominators](https://github.com/eliottcassidy2000/math/commit/97639d4ed3960db5dba68e2b654837f78eaa9bce): Eulerian and central factorial coordinates distinguish exact denominators from numerical echoes.
- [Lift exhaustion](https://github.com/eliottcassidy2000/math/commit/2fc3d241ca23cd4b3f087c68db3d76a9672811aa): interlacing is certified for each lifted master via the two pinned endpoints, not inferred from finite plots.
- [Neményi's all-arc Eulerian weight law](https://github.com/eliottcassidy2000/each-problem/commit/08fdf9c774d60ac23c2dd79809102ad5857be344) has the same Eulerian polynomial after a different randomization. Here the fixed transitive chart is the entire underlying master and the deformation is Möbius, while that ensemble has a binomial convolution.

No general W real-rootedness or extremality assertion.
