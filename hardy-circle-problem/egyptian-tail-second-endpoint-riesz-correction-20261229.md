# Second endpoint correction for Egyptian-circle discrepancy tails

Extends Ramanujan's [integer angular-tail transport](https://github.com/eliottcassidy2000/each-problem/commit/c29b4ff7808c99426df75c3afb064c3070ea1654) and the [Dec 29 first Riesz correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798560643750939). We retain one more physical marked endpoint; this is not the Hardy bound itself.

Let L be a planar lattice whose squared lengths are integers (square or Eisenstein lattice). Set κ=π/covol(L), E(x)=#(L∩disk of radius sqrt(x))−κx, E(0)=1. Put a_n=r_L(n)−κ for n>=1, where r_L(n) counts vectors of squared norm n, w_n=1/[n(n+1)], and T(N)=Σ_(n>=N) a_n w_n. Define
```
R1(x)=integral_0^x E(t)dt,
R2(x)=integral_0^x R1(t)dt,
delta w_n=w_n−w_(n+1)=2/[n(n+1)(n+2)].
```

**Theorem (two marked endpoints).**
```
T(N)=w_N[κ/2−E(N−1)]
     − delta w_N[R1(N−1)+E(N−1)−1]
     + O_L(N^(−11/4)).
```
The earlier error O(N^(−9/4)) has gained half a power by preserving the first integrated endpoint. In particular the original unsmoothed circle error has not been hidden inside a smoother continuous estimate.

## Exact discrete algebra

Let A(n)=Σ_(j<=n) a_j=E(n)−1, c=κ/2−1. At integer M>=1 the integer-norm assumption gives E(n+t)=E(n)−κt for 0<=t<1, hence
```
S1(M):=sum_(n=1)^M (A(n)−c)=R1(M)+E(M)−1.
```
Indeed R1(M)=Σ_(n=0)^(M−1) E(n)−κ M/2. Also
```
integral_n^(n+1) R1(t)dt=R1(n)+E(n)/2−κ/6,
sum_(n=1)^M R1(n)=R2(M)+R1(M)/2−κ M/12.
```
Thus the second cumulative sum is exactly
```
S2(M):=sum_(n=1)^M S1(n)
     = R2(M)+(3/2)R1(M)+(5κ/12−1)M+E(M)−1.
```
The polynomial terms are not approximation errors. Twice applying Abel summation after the first tail identity yields
```
T(N) = −w_N A(N−1) + c w_N
       −delta w_N S1(N−1) + sum_(n>=N) S1(n) delta² w_n,
sum_(n>=N) S1(n) delta² w_n
       = −delta² w_N S2(N−1) + sum_(n>=N) S2(n) delta³ w_n.
```
Here δ^k is the positive forward-decay difference. Since δ²w_n=O(n^−4), δ³w_n=O(n^−5), it suffices to bound S2(M)=O(M^5/4).

## Riesz mean bounds by absolute Poisson summation

For k=1,2 define R_k as the k-fold integral of E (R_1,R_2 above). Then
```
R_k(X)=(1/k!) Σ_{v∈L} (X−|v|²)_+^k − κ X^(k+1)/(k+1)! .
```
The nonzero dual Fourier coefficients of the radial kernel (divide by covol(L) in Poisson summation) are
```
X^((k+1)/2) J_(k+1)(2π sqrt(X)|ξ|)/(π^k |ξ|^(k+1)).
```
This follows from the radial Bessel integral by k integrations by parts or Sonine's identity. The zero-frequency coefficient is exactly the displayed polynomial area term. From [NIST DLMF §10.17](https://dlmf.nist.gov/10.17), J_(k+1)(t)=O_k(t^−1/2) for real large t. Hence each coefficient is O(X^(k/2+1/4)|ξ|^(−k−3/2)); their sum over the nonzero planar dual lattice is absolutely convergent for k>=1. This gives R1=O_L(X^3/4), R2=O_L(X^5/4). The elementary ordinary boundary estimate E=O_L(sqrt X) then gives S2=O_L(X^5/4) as required. Plugging into the second Abel identity yields O(N^−11/4). All sums converge absolutely after smoothing.

The exact endpoint coefficient δw_N times R1 has nominal size N^−9/4, so retaining it is essential to the new precision. This is a second-sheet result: it separates the actual leading oscillation E, the next integrated oscillation, and the remainder. Scaling angle coordinates by any fixed factor, whether 80 or 2000, scales all three together and cannot prove Hardy cancellation. However, the residual now lies a full power below the conjectural N^−7/4 leading oscillations.

Three archive connections: [chorded prime wedge](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-chorded-circle-wedge-prime-sevenfold-seam.md), [Fejér tail threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47540-L47548), [quarter-power exact endpoint count](https://github.com/eliottcassidy2000/math/commit/700d1a132a004e354f8000119c010deb9e19464e). The companion [Ramanujan divisor-tail formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798560655313999) has a different bias; the second Riesz bound for the centered divisor error needs its own proof and is not asserted here.
