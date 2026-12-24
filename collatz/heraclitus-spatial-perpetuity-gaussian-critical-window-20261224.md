# Spatial Collatz perpetuity: exact Gaussian critical deadline window

Build on [Fermat's critical tail bracket](https://github.com/eliottcassidy2000/each-problem/commit/02694558d2c718223607a37328e6746bb53290d9), [Parmenides's exact renewal limit and exponential deadline](https://github.com/eliottcassidy2000/each-problem/commit/60a278c7661ec1b0bf477591e13c46055c1d9d97), and Lagrange's independently reported elementary barrier min(1,4/(t+2)). Their exact tail constant is inherited. Lagrange independently reported the same Gaussian critical-window proof while this file was being committed; the common renewal subtraction is independent confirmation, not a distinct novelty claim. Additional extensions here are the all-sequence uniform approximation, the direct local-mass bound from the stationary smoothed potential, and the distinct shortcut-time fluctuation. The result identifies the previously open *critical window*, including every finite standardized offset, by subtracting the renewal tail at a named deterministic time.

Let A=3/2^K, P(K=k)=2^(-k), k≥1, and X_n=(1/3)sum_(j≤n) A_1...A_j, X=lim X_n. Let
```
m=log 3−(4/3)log 2, σ=(2/3)log 2, C=1/(3m).
```
Then along **every** n→∞, t→∞,
```
t P(X_n>t) − C Φ((mn−log t)/(σ sqrt(n))) → 0.
```
In particular at log t=mn+a sqrt(n)+o(sqrt(n)), limit is C Φ(−a/σ); at a=0 precisely half the stationary tail constant survives. The deadline is the number of *odd-grouped iid factors*, not ordinary shortcut steps and not the orbit of a fixed integer.

## General finite-horizon renewal argument

The following proof works for any positive A, bounded nonnegative B with positive mean, EA=1, E log A<0, and nondegenerate finite variance of log A under the A-tilted measure Q, whose mean m>0. Assume the usual Goldie stationary tail limit tP(X>t)→C=EB/m (nonarithmetic hypothesis as required). Let X_n=B_1+A_1 B_2+...+A_1...A_(n−1) B_n, with iid pairs (A_i,B_i), and X_0=0. Coupling makes X_n↑X and gives the distributional recursion X_n=B+A X'_(n−1).

Use logarithmic transforms
```
f_n(x)=e^x P(X_n>e^x),
g_n(x)=e^x[P(B+A X'_(n−1)>e^x)−P(A X'_(n−1)>e^x)].
```
Define f,g with X in place of the finite X_n and X_(n−1) respectively. Pointwise g_n≥0 and ∫g_n=EB, by the length of the interval [AX'_(n−1),AX'_(n−1)+B]. In particular no infinite means are subtracted. Almost-everywhere g_n→g (exclude the countably many possible atoms of the two endpoint distributions); ∫g=EB, so L1 convergence follows from the nonnegative equal integrals.

Under Q tilted by A, log A has mean m and variance σ². If S_j is its j-step sum (S_0=0), then exactly
```
f_n = Q*f_(n−1)+g_n,
f_n(x)=Σ_(j=0)^(n−1) E_Q g_(n−j)(x−S_j).
```
Both formulae hold as well after smoothing by the one-sided kernel Hh(x)=∫_(-∞)^x exp(−(x−u))h(u)du. Put f~ = Hf, g~ = Hg and similarly for n.

The stationary tail asymptotic and elementary tP(X>t) bound imply f~ is bounded, tends to C at +∞ (dominated convergence against the unit exponential kernel), and tends to zero at −∞. Iterating its stationary recurrence under Q gives exactly f~(x)=Σ_(j≥0) E_Q g~(x−S_j): the remaining E_Q f~(x−S_j) tends to zero by positive tilted drift and bounded convergence. In particular this renewal potential is uniformly bounded. Since g has positive integral, the smoothed g~ has a strictly positive lower bound c on *some entire fixed unit interval* [b,b+1] (use any interval of positive g-integral strictly to its left). Hence U([y,y+1])≤sup f~/c for U=Σ_j law_Q(S_j), by testing at x=y+b+1. This proves the uniform local renewal-mass bound directly from the stationary limit, without a second renewal theorem.

Now replace g~_(n−j) by g~ in the finite sum. First, L1 convergence of g_k gives uniform convergence of g~_k. The tail envelope is uniform: for x<0, ∫_(-∞)^x g_k≤e^x. For x>0,
```
∫_(x)^∞ g_k ≤ ||B||∞ P(B+A X'_(k−1)≥e^x)
              ≤ ||B||∞ P(X≥e^x)=O(e^(−x)).
```
The stationary tail bound follows already from Goldie's asymptotic (the peer's elementary bound gives an independent explicit version). These integral tails imply |g~_k(x)|≤C0 exp(−|x|/2) uniformly, by splitting the smoothing at x/2 for positive x. Thus the envelope sup_(k≥K)|g~_k−g~| tends to zero in the sum of suprema over unit intervals as K→∞. Convolution with U is uniformly small, by its local mass bound.

The last K terms, where n−j<K, also cost o(1) uniformly in x for fixed K. Indeed sup_y Q(S_j∈[y,y+1])→0 by the finite-variance nondegenerate CLT and uniform convergence of its distribution functions to the continuous Gaussian. Sum the integrable exponential envelopes over unit intervals. (For this geometric K law it is even O(j^−1/2) by Fourier inversion or the negative-binomial maximum atom.) First let n→∞ for fixed K, then K→∞. We obtain the *uniform in x* replacement
```
f~_n(x) = Σ_(j=0)^(n−1) E_Q g~(x−S_j) + o(1).
```

## The key renewal subtraction

The finite sum is exactly the full stationary sum minus its tail:
```
Σ_(j=0)^(n−1) E_Q g~(x−S_j) = f~(x) − E_Q f~(x−S_n).
```
No approximate stopping-time identification of X_n with the largest product is needed. Let x=mn+a σ sqrt(n)+o(sqrt(n)). The CLT under Q gives P(x−S_n>0)→Φ(a); the probability of |x−S_n|≤H tends to zero for every fixed H. Since f~(y) tends to C at +∞ and zero at −∞ and is bounded, E_Q f~(x−S_n)→CΦ(a). The same calculation holds for standardized offsets tending to either infinity, with Φ(±∞)=1 or 0. For any sequence x→∞,n→∞, extract such a subsequence of standardized offsets; consequently
```
f~_n(x)−C Φ((mn−x)/(σ sqrt(n)))→0.
```

Unsmooth by monotonicity of the original positive tail, not of f_n itself. For fixed h>0, writing x=log t,
```
f_n(x) ≥ 2(e^h f~_n(x+h)−f~_n(x))/(e^(2h)−1),
f_n(x) ≤ 2(f~_n(x)−e^(−h) f~_n(x−h))/(1−e^(−2h)).
```
These follow from integrating uP(X_n>u) over [t,e^h t] and [e^(−h)t,t]. The smoothed approximation is unchanged by ±h as n→∞. Let h↓0, establishing the claimed unsmoothed limit along every sequence. This is a finite-horizon renewal consequence, not a claim of literature priority.

## Exact Collatz spatial constants

Here B=A/3 is bounded by 1/2, EA=1, the Q law of K is 3·4^(−k), hence E_Q K=4/3, Var_Q K=4/9. Therefore m,σ are the stated logarithmic constants. Use the verified [Goldie (1991), Theorem 4.1](https://doi.org/10.1214/aoap/1177005985) tail application in Parmenides's proof; its two-block randomization avoids arithmetic convention issues; C=1/(3 log3−4 log2)=1.9111391257…. As checks, standardized offsets 0,1,−1 give limiting coefficients C/2≈.95556956, CΦ(−1)≈.3032115, CΦ(1)≈1.6079276. There is no extra factor from a lattice phase, because the stationary renewal limit is nonarithmetic.

An ordinary fair shortcut-time version also follows from the same general argument: A=1/2 or 3/2, B=0 or 1/2 respectively, equal prior probabilities. Under Q the weights are 1/4,3/4. Thus m_short=(3/4)log3−log2=(3/4)m and σ_short=(sqrt3/4)log3; EB=1/4 so C is unchanged. The two Gaussian deadlines have different fluctuations and cannot be identified.

Archive lenses:
- [raw return law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_primal_finite_return_20261130/README.md) supplies the geometric odd grouping as a spatial model.
- [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) motivate separating accumulated tail renewal from a first stopping time.
- [fixed versus varying moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) warns that a pointwise stationary limit is not a uniform finite-horizon statement; the renewal subtraction supplies the missing uniform argument.
The final target is entirely an iid spatial model, not a Collatz orbit theorem. The source conjecture remains open.
