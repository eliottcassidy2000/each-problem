# S68 transfer: all-order first homology read directly from autocorrelation

Source [opus S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). Its difference-set coverage criterion was observed only at primes 7 and11; we separate the elementary coverage law from any unsupported higher-Betti inference.

Let D be a skew halfset in Z/n for odd n, m=(n−1)/2, r(g)=|D∩(D+g)|. At g=0, r=m. If r(g)=0 with g≠0, D is independent in the disjoint cycles of translation by g. Each cycle of odd length ℓ=ord(g) holds at most (ℓ−1)/2 sites, so |D|≤(n−n/ℓ)/2. Thus ℓ=n. On this single odd cycle a maximum independent set alternates except for exactly one consecutive zero pair. Since −D is also independent, that pair must include 0 (otherwise two sites of −D would be adjacent), so D is the even or odd alternating half relative to g, i.e. a multiplier of the interval. Conversely the interval misses exactly the differences ±m, hence a scaled interval always misses exactly two. There are φ(n) such sets: if a stabilizes the interval under multiplication it stabilizes ±m, hence a=±1, and −1 sends it to its complement. Every other D has full nonzero difference coverage. This also proves that a missing nonzero difference forces a cyclic group even for arbitrary odd finite groups (right-translation cycle count).

At prime p, the [previous all-order canonical carousel quotient H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/108ad29dda0805c2e01786fac757994938c78e73) shows H1 nonzero iff D is a scaled interval, so full difference coverage iff H1=0. The number having full coverage is exactly 2^m−(p−1). The archive's deeper eigenspace-anomaly assertion is NOT inferred. At composite n, full coverage can coexist with H1=Z, e.g. cyclic Z9 with D={1,3,4,7}, the lexicographic C3 quotient with internal C3. It is not an interval multiplier by the profile below.

## Recovering the canonical H1 quotient using only marked r

Assume H1=Z. The cited classification gives a unique subgroup H of order t and a quotient carousel D_Q on Z/d, d=n/t≥3, while the internal directions form any skew halfset D_H. For every g outside H, by coset counting

    r(g)=t r_Q(g mod H)+(t−1)/2.

Indeed uniform full cosets contribute t times the quotient autocorrelation; cross terms with the internal H halfset contribute (t−1)/2 from precisely one of g mod H and its negative. For g∈H instead

    r(g)=t(d−1)/2+r_H(g).

Thus min_{g≠0}r(g)=(t−1)/2, attained on the two missing quotient-difference cosets, exactly 2t sites. This recovers t from the minimum, H from the size, and the quotient unit up to converse from the two cosets. No Smith matrices needed.

Conversely given the marked profile of any D, write t=2 min_{g≠0}r(g)+1. (For n=1 H1 is trivial; assume n≥3.) Require t|n and d=n/t≥3. Let H be the unique subgroup of order t. Then the EXACT decision is

    H1=Z iff Σ_{h∈H} r(h) = ((t−1)/2)^2 + ((d−1)/2)t²,

and otherwise H1=0. Proof of sufficiency: if k_j=|D∩coset j|, the sum on the left counts ordered pairs in the same coset, so equals Σ_j k_j². The central k_0=(t−1)/2; each inverse pair k_j+k_-j=t, with squared sum ≤t² equality iff one coset is full and the other empty. The displayed equality therefore forces a skew quotient D_Q and uniform cross-coset directions. Its outside profile is as above, while inside r≥t(d−1)/2>(t−1)/2. The chosen minimum forces the quotient to miss a difference, hence be a scaled carousel. Apply the cited H1 theorem. Necessity already follows from that form. The test uses the labeled autocorrelation, not just the histogram; it is not a higher-homology theorem.

In particular all composite lexicographic positive H1 cases with t>1 have full difference coverage, and their minimum reveals their hidden fiber size exactly. This is a finite group analogue of retaining a saturation seam rather than asserting that coverage sees all homology.
