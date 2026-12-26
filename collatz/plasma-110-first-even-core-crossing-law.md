# The first even division after a rising 110 rail: exact core-crossing density

Use the ordinary shortcut T, and compare the ordered pair (odd part of x+1, v2(x+1)) at odd states as in [the critical gauge](https://github.com/eliottcassidy2000/each-problem/commit/7db28314e56de82f69ed5841bbd37af7f8e5b59e). Extend the peer's marked spill calculation following the [110-rail analysis](https://github.com/eliottcassidy2000/each-problem/commit/67da5c084640325054c1aaedb4a5e78a9813eb1d). This is an exact integer population at the specified event, not a fixed-seed descent theorem.

Take l>=1, a a positive odd integer, X=8^l a, Y=9^l a. The start 4X-5 has core X-1. The rising 110 blocks take it to x=4Y-5. Before that spill all later cores are larger than X-1: block starts have core X_j-1 with X_j=8^(l-j)9^j a, and the first and second substeps have core 3(X_j-1) and 9(X_j-1), since X_j is even inside an uncompleted block.

At the spill write Y-1=2^d m with m odd, d>=1. The spill gauge strictly drops iff m<X-1, as ties lose on the larger trailing valuation. Let L=l log_2(9/8), and k=floor L. In the limit of large odd a at fixed l the spill drops precisely for d>=k+1, except finitely many starts: write the inequality (2^d 8^l-9^l)a>2^d-1, and use strict coefficient sign (no equality between nontrivial powers of two and three). For d>=k+2 it holds for all a>=1 since 2^d>2(9/8)^l, so only finitely many exceptions in the d=k+1 class. The spill density is 2^-k.

If no drop occurs at spill, the next d+2 shortcut steps are odd and multiply the marked core by 3 each time, since T(x)+1=3(x+1)/2 on odd x. The output of the *first even division* after this run has x'+1=(3^(d+2)m+1)/2. Put e=v2(3^(d+2)m+1). The new core is (3^(d+2)m+1)/2^e. For fixed d<=k, the sign of its leading comparison with X-1 is decided by
```
e > L + (d+2) log_2 3 - d.
```
Equality in the coefficient is impossible by prime factorization. This criterion agrees for all sufficiently large a in each d class uniformly in e: for large e the strict drop holds automatically, leaving only finitely many e comparisons. A successful crossing has e>=4, so x' is odd and is a valid gauge test. At the same event the physical height is larger than the spill: x' + 1 = (3/2)^(d+2)(x+1)/2 and d+2>=3. Thus it cannot be a first ordinary height drop.

Uniform odd a at fixed l gives P(d=j)=2^-j, and conditional on d the value m=(9^l a-1)/2^d is Haar odd (parametrize its one congruence class, with odd step after dividing by 2^d). Then e has geometric law P(e>=E|d)=2^(1-E), because multiplication by 3^(d+2) permutes the odd residue classes. Consequently the density of a new first core drop right at this first even division is
```
rho_first_even = sum_(d=1)^k 2^(-d-floor(L+(d+2) log_2 3-d)).
```
No independence model on a perturbed orbit is used. Examples for l=6,7,8 are respectively 1/32,1/32,1/64, with spill density 1/2 in each case. BigInt replay on the first 32,768 odd a for each l=1,...,8 gave exactly the displayed densities on those windows.

After dividing by spill density, set theta={L}. The ratio is the first k terms of the uniformly convergent series sum_(d>=1)2^(-d-floor(theta+(d+2)log_2 3-d)). Its first term alone jumps down from 1/16 to 1/32 at theta=5-3 log_2 3, and every other term moves only downward with theta. Thus the coefficient is genuinely phase-dependent as l grows; L modulo one is dense because log_2(9/8) is irrational. This resolves the next marked stopping cylinder, not subsequent cooling or eventual return.

Archive connections: [folded-tube boundary cancellation](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/heraclitus-erdos935-folded-tube-linear-cancellation.md) distinguishes a normalized phase correction from the leading power; [golden nested recursions](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/golden_nested_trees_20261013c.md) retain the root through two successive embeddings; [Haar terminal tails](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/kaczynski_haar_edge_exact_polynomial_minus_terminal_tails_20261211.md) give a different geometric rounding mechanism, whereas here the mark is an actual integer core.
