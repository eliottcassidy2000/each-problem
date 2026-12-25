# A multiprime extension of Plasma's natural-boundary clock criterion

This is an abstract generating-function theorem, not an orbit-convergence claim. It extends the one-base geometric slope argument of [Plasma's natural-boundary section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/natural_boundaries.tex#L496-L678).

Let p_1,...,p_r be distinct primes and suppose 0<c<=b_j<=C for j>=0. Assume the exact adjacent ratios are
```
b_(j+1)/b_j = (product_i p_i^(e_ij))/alpha,
```
where alpha>0 is fixed and e_ij are nonnegative integers. Suppose each prime clock has a uniform interval frequency lambda_i, meaning
```
sup_(s>=0) |sum_(j=s)^(s+L−1) e_ij − L lambda_i| = o(L).
```
If at least one lambda_i is irrational, the generating series sum b_j z^j has the unit circle as a natural boundary. There is no assumption that alpha itself is irrational or transcendental. Boundedness implies log alpha=sum_i lambda_i log p_i.

## Proof

If there is continuation through an open arc, apply the source's binomial-weighted right-limit selection lemma on that arc. Because the original b_j lie in [c,C], the resulting two-sided normalized limit B_j is bounded above and bounded strictly away from zero. Its Fourier distribution vanishes on the arc. Pass to a further diagonal subsequence for the letter vectors: the ratio bound and nonnegativity make their alphabet finite. Normalize B_0=1, and write for j>=0
```
B_j = alpha^(-j) product_i p_i^(L_ij).
```
Each L_ij differs from j lambda_i by o(j): for each finite interval the original uniform discrepancy bound survives the right limit. Consequently M_i(n)=max_(0<=j<2n)|L_ij−j lambda_i|=o(n).

For the size-n Hankel determinant D_n=det(B_(a+b))_{0<=a,b<n}, multiply rows and columns by the appropriate powers of alpha. The resulting determinant alpha^(n(n−1)) D_n is an integer. Every permutation term is divisible by p_i to an exponent at least floor(n(n−1) lambda_i−n M_i(n)), or zero if this lower bound is negative. Since the primes are distinct these divisibilities multiply. Thus if D_n is nonzero, log|D_n|>=−sum_i(n M_i(n)+1)log p_i=−o(n²). The equality for log alpha follows either from the original bounded b_j and interval frequencies or from bounded B_j. The source's Fourier-gap Hankel upper bound |D_n|<=exp(−c_0 n²) therefore forces D_n=0 for every sufficiently large n.

The largest nonzero Hankel determinant is then finite, so the nonnegative-index B_j satisfy a constant-coefficient linear recurrence: the source's monic-polynomial/first-nonzero anti-diagonal argument applies without alteration. The rescaled sequence u_j=alpha^j B_j also satisfies such a recurrence. Divide its order-d recurrence by u_(j+d−1). The previous d−1 ratios determine the next ratio, and their alphabet is finite, so the ratio sequence is eventually periodic. Unique prime exponents of the integer numerator identify the full vector e_ij from each ratio. All its frequency coordinates are then rational, contradicting the surviving irrational coordinate. No open arc allows continuation.

## Explicit bounded example

Take lambda_1=sqrt(2)/4, lambda_2=sqrt(3)/4, alpha=3^lambda_1 5^lambda_2, and
```
b_j = 3^floor(j lambda_1) 5^floor(j lambda_2) alpha^(-j).
```
It lies in (1/15,1], and each prime's interval discrepancy is less than one. Its allowed ratios belong to {1,3,5,15}/alpha. It has the natural boundary above. The theorem only uses separate interval frequencies, and does not require two mechanical codings in the same phase or a joint distribution for the prime letters. Conversely, a periodic letter sequence with a bounded positive b_j gives an eventually periodic b_j and a rational generating function. This does not realize the example as an integer Collatz orbit or estimate the size of any orbit's singularity set at a finer scale.

Reading parallels: [Pochhammer ladder](https://github.com/eliottcassidy2000/math/commit/c852b9fb7b006907191b440d1cea24d80f9a1db0) keeps the exact successive ratio when passing from one representation to another; [lift exhaustiveness](https://github.com/eliottcassidy2000/math/commit/2fc3d241ca23cd4b3f087c68db3d76a9672811aa) warns that a fixed-window test is not uniform over all translates; [symmetry-line geometry](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2) separates distinct algebraic constraints before taking their joint restriction. Here uniform interval discrepancy is exactly what survives the selected right limit, and separate divisibilities are combined only afterward.
