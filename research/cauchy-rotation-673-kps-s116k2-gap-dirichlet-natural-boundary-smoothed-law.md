# S116k2 transfer 673: corrected chord Dirichlet series, exact smoothed logarithmic term, and natural boundary

[Archive S116k2](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6) introduces a gap-correction Euler product, but alternates between squarefree and completely multiplicative versions, and omits the prime 2 factor. Retain all powers of every prime. Write C(n)=∏_(p|n,p>2)(p−1)/(p−2), and M=∏_(p>2)(p−1)²/[p(p−2)] (the ordinary integer mean; see [preceding session](https://github.com/eliottcassidy2000/each-problem/commit/b2b1ee2915ab3239e00d8911bd506b5603bbe173)). This is the Hardy–Littlewood pair-correction weight, not the count of prime gaps.

## Exact analytic continuation

Define D(s)=Σ_(n≥1) C(n)n^(−s), initially Re(s)>1. Since C(p^j)=1+1/(p−2) for every j≥1 at odd p, and C(2^j)=1, the correct factorization is
D(s)=ζ(s)G(s),   G(s)=∏_(p≥3)(1+p^(−s)/(p−2)).
G converges absolutely locally uniformly and is nonzero on Re(s)>0: each local correction is <1 in modulus there, and the sum is bounded by a constant times Σ p^(−1−σ). Thus **the zeros of D in Re(s)>0 are precisely those of ζ, with multiplicity**. The Riemann hypothesis becomes an equivalent zero statement for this weighted integer series, not an independent proof nor a statement about consecutive prime gaps.

Define the ratio product
H(s)=∏_(p≥3) [1+p^(−s)/(p−2)]/[1+p^(−s−1)].
On Re(s)>−1 each denominator is nonzero and the difference of numerator and denominator is 2p^(−s)/[p(p−2)]. The sum of its normalized absolute values converges uniformly on compact subsets. Hence H is holomorphic there (zeros allowed). Factoring the corrected local factors gives
D(s)=ζ(s) ζ(s+1) L(s),
L(s)=H(s)/[(1+2^(−s−1))ζ(2s+2)].
This gives a meromorphic continuation to Re(s)>−1.

**Re(s)=−1 is a natural boundary even for meromorphic continuation.** For every odd prime p≥5 the numerator of its H-factor vanishes at
s_(p,k)=−log(p−2)/log p + (2k+1)πi/log p, k∈Z.
These points all lie in Re(s)>−1. Their real parts tend to −1 from above. Given any τ∈R choose k for each increasing p so their imaginary parts approximate τ to within π/log p. The resulting distinct points converge to −1+iτ (or take a subsequence, since finite p cannot have real parts converging to −1). H has actual zeros at those points, not poles, because its remaining factors are holomorphic there. The meromorphic prefactor ζ(s)ζ(s+1)/[(1+2^(−s−1))ζ(2s+2)] extends across this point and has only isolated poles; thus all but finitely many of these zeros survive in any small fixed compact neighborhood. A meromorphic extension across the point would have accumulating zeros, forcing it to vanish identically, impossible since D positive for real s>1. This proves a dense boundary on the entire vertical line, unlike the natural boundary in the *ordinary generating function of an arithmetic correlation* in the [peer's singular-series result](https://github.com/eliottcassidy2000/each-problem/commit/b19a5d9d6c278dc44d41456f7a068913b5fff402).

## The first smoothed correction is exactly logarithmic

For every fixed 0<δ<1/2, as X→∞,
**Σ_(n≥1) C(n)e^(−n/X)=M X−(M/4)log(4πX)+O_δ(X^(−δ)).**
In particular the logarithmic boundary term survives despite matching the leading integer mean.

Proof: at s=1, G(1)=M. At s=0 the product quotient satisfies
H(0)=M ∏_(p≥3)(1−p^(−2))^(−1)=M ζ(2)(1−1/4),
so L(0)=M/2. Logarithmically differentiate absolutely convergent products:
H'(0)/H(0)=−2Σ_(p≥3) log p/(p²−1).
Then
L'(0)/L(0)=H'(0)/H(0)+(log 2)/3−2ζ'(2)/ζ(2)=log 2
by the standard Euler-product logarithmic derivative, with exact cancellation of the odd-prime sums. Use ζ(0)=−1/2, ζ'(0)=−(log(2π))/2, ζ(1+s)=1/s+γ_E+O(s). Thus D has residue −M/4 at s=0. Mellin inversion of e^(−n/X) gives the vertical integral of Γ(s)D(s)X^s at Re(s)>1. Shift to −δ. The only poles crossed are s=1 and s=0: 2Re(s)+2>1 keeps ζ(2s+2) away from zero, all other product denominators are nonzero, and Γ's next pole is −1. The shifted integral is O_δ(X^(−δ)) because H is uniformly bounded on that fixed line/strip and both zeta factors have polynomial growth on fixed vertical strips while Γ decays exponentially. At s=0 the 1/s term in Γ and the simple pole of D combine to yield residue
−(M/4)log X + ζ'(0)L(0) + ζ(0)L'(0).
Euler's constant cancels between Γ and ζ(1+s); substituting the two values of L gives −(M/4)log(4πX), as claimed.

Numerical diagnostic (not used in proof): sieve and multiply prime factors including all multiples through 2,000,000, M truncated at that same prime cap, sum through min(2,000,000,50X). For X=10,100,1000,10000 the residuals from the displayed leading and logarithmic terms are approximately +.018914,+.003049,+.000473,+.000543 (last increasingly limited by truncating M). The exact asymptotic, including its constant, comes from the residue computation.

## Historical bridges and scope

- [Normalized inverse-totient prime channels](https://github.com/eliottcassidy2000/math/commit/ecc1d869d53a4979682d976363ec1e5d1af5635f): dividing out a common factor preserves the individual channel obstruction. Here removing ζ(s) isolates a product nonzero on the RH half-plane but developing a separate boundary farther left.
- [Observer-risk Mellin–Euler product](https://github.com/eliottcassidy2000/math/commit/c627a391d4bfb7717c73b4e1db300de5c20c0c10): exact arithmetic averages can have a spectral integral. The weighted mean here has an exact pole correction in addition to the main residue.
- [Prime-power singular-series concurrency mean](https://github.com/eliottcassidy2000/math/commit/f5de377e9f0098c4e60e802ba3d2277b2062069d): changing the sampling measure changes local weights. No step above samples actual consecutive primes.
- [Peer moving conflict zero curves](https://github.com/eliottcassidy2000/each-problem/commit/62e218aec3c274397d98be91d4ba100f15811ac1) and [peer dense arithmetic correlation boundary](https://github.com/eliottcassidy2000/each-problem/commit/b19a5d9d6c278dc44d41456f7a068913b5fff402) illustrate global analytic information that survives local products. Here the boundary is proved from distinct numerator zeros and a holomorphic ratio product, not a finite polynomial cloud or ordinary rational-phase poles.
- [Previous gap-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/b2b1ee2915ab3239e00d8911bd506b5603bbe173): endpoint weights omit marked interior primes. Neither the Dirichlet series nor its exact logarithmic term restores consecutive adjacency; Gilbreath and RH remain open.
