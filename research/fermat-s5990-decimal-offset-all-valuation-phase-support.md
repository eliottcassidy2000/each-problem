# S5990: complete decimal-offset phase support at every total valuation

Source [DECIMAL.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_decimal_core_selection_20261117/DECIMAL.md). The physical binary-apex seam realizes 10^(a+b)+q_a q_b where q_j=F(5^j−1), and the source proves q_j/5^j has the nested digit-reversal phase law plus O(j/5^j). It derives a gap for a+b≡2 mod4. We give the complete support for every fixed valuation of the total exponent, with exact limiting density under size-weighted exponent pairs. This is about the offset normalized by 5^(a+b), not about primes or all decimal-centered integers.

## Complete finite interval law

Fix ν>=0, put Q=2^(ν+1), M=4Q=2^(ν+3). For each r=0,...,Q−1 let

    d_r = M−1−rev_(ν+3)((5^r−1) mod M)

using exactly ν+3 binary digits. Define s(r)=(Q/2−r) mod Q. Then the set of all accumulation points of q_a q_b /5^(a+b) along min(a,b)→∞ and v₂(a+b)=ν is EXACTLY

    union_(r=0)^(Q−1) [d_r d_s/M², (d_r+1)(d_s+1)/M²].

All gaps and endpoints are genuine; no independence assumption about the two arms is made. Each interval corresponds to one named residue pair, not merely two separately selected valuation bands.

Proof: v₂(a+b)=ν iff a+b=Q/2 mod Q, so b residue is exactly s(r). The decimal source's exact phase recurrence gives q_a/5^a=Σ_i (1−bit_i(5^a−1)) 2^(−i−1)+O(a/5^a). Since ord_(2^m)(5)=2^(m−2), the exponent residue r fixes precisely the first ν+3 binary digits of this reverse-complement number, yielding interval [d_r/M,(d_r+1)/M]. Any finer dyadic refinement of that interval is attainable by a congruence on a modulo a larger power of 2: the subgroup of powers of 5 is all residues 1 mod4, and each admissible refinement belongs to a unique exponent class extending r. Independently refine b within s(r); their sum stays Q/2 mod Q. Arbitrarily large positive representatives exist in each class. Let refinement depth grow to infinity and min(a,b) grow enough to kill the recurrence error. Thus every point in the product of the two positive intervals is attainable as a limit. Conversely every convergent sequence has a subsequence with fixed r,s, whose limit is in the corresponding closed product interval. QED.

Computed exact merged intervals (numerators over the displayed denominator):
- ν=0, denom64: [42,56].
- ν=1, denom256: [144,196] ∪ [210,240], giving the source gap exactly (49/64,105/128).
- ν=2, denom1024: [648,702] ∪ [784,900] ∪ [930,992].
- ν=3, denom4096: [2496,2700] ∪ [2750,2860] ∪ [3248,3480] ∪ [3600,3844] ∪ [3906,4032].
At ν=4,5,6,7 there are respectively 7,11,14,20 components rather than a single coarse phase gap. This finite calculation uses only the integer-power modular recurrence and interval merge.

## Exact averaged phase density

Take uniform ordered pairs (a,b) of positive integers with a+b<=T, conditioned on v₂(a+b)=ν. For any fixed finer phase modulus, each compatible residue pair occurs equally often asymptotically: counting lattice points of a translated square sublattice inside the triangular region gives equal main area plus O(T) error (modulus held fixed). In particular the Q coarse phases are uniformly weighted. Within each selected rectangle of normalized offsets, every dyadic subrectangle has the corresponding area fraction by the finer CRT congruence and the order law. The pairs with min(a,b) bounded are O(T), negligible against the conditional Theta(T²) population; the phase approximation error therefore tends to zero in probability. Hence the limiting joint law of the two normalized offsets is the equal mixture of Q product-uniform rectangles above.

For fixed r put L=d_r/M,R=(d_r+1)/M,l=d_s/M,u=(d_s+1)/M. The exact limiting density of the product is

    f(z) = (M²/Q) Σ_r max(0, log( min(R,z/l) / max(L,z/u) )).

Indeed on the rectangle the density of xy is M² integral dx/x for x in [L,R] intersect [z/u,z/l]. This gives the whole distribution, not just its support. Averaging ordered pairs over total exponent <=T is essential; a fixed sequence of individual totals imposes finer correlated phases and need not have this law.

## Transfer

The coarse total-valuation bit produces exact dyadic intervals, and the next named residues split them again: a direct structural analogue of overlap/phase gluing, not an inference of an absolute shtuka. Three source roots: literal equal-P₂=10000 core stock and prime 100098587; Cantor product of (11,100) apex-contact blocks; signed decimal stock repair divisible by 11^min(j,k). Neményi's nonlattice 25/49 renewal uses a genuine size-weighted population, while Hadamard's four-clock repair requires named compatible phases. Here both the conditional geometric measure and exact support are elementary, yet neither gives prime attainment.
