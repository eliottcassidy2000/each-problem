# Transfer 1233 — First noninvolutive anti-Burnside correction

Source: https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738 (Opus March22 S189). Let n=2m+f, f∈{0,1}; S self-converse class count and T_a the anti-weighted marked-edge trace from the source. Then

    S0=2^{m²+fm}/(2^m m!)
    ρ=(4/3)m(m−1)(m−2)·2^{−4m+6−2f}
    S=S0[1+ρ+o(ρ)]
    T_a/S=m−3ρ+o(ρ).

In particular the surprisingly accurate T_a/S≈m has an exponentially sharp leading correction, from a 6-cycle rather than a transposition.

Proof. A permutation g can be an anti-automorphism only if every nontrivial vertex cycle has even length L with L/2 odd. For an odd cycle length≥3, an unordered pair orbit inside it has odd length and no reversal when returning, impossible for orientation negation at each step. For an even cycle the antipodal orbit returns after L/2 steps with endpoints exchanged, requiring L/2 odd. The other pair orbits inside it are even and consistent. At most one fixed point is allowed, since two fixed endpoints give an unchanged arc. Between allowed cycles lcm is even unless both are fixed, so no further constraint. Hence write lengths 2a_i with all a_i odd, Σa_i=m, and f singletons. Number of free orientation choices in the anti-fixed board is

    p=m+2Σ_{i<j}gcd(a_i,a_j)+f r,   r=#a_i.

The class contribution is 2^p/[Π (2a)^{μ_a} μ_a!]. The marked anti trace multiplies it by μ_1 (unordered edges fixed under g, i.e. its 2-cycles). All a=1 gives S0. Replacing three 1's by one 3 gives p0−p=4m−6+2f and centralizer ratio (4/3)(m)_3, hence exactly ρ. Mark count drops from m to m−3.

To bound residual, put t=m−r=Σ(a−1), so t is even. Let k=#nonunit parts, A=t+k≤3t/2, u=m−A. The exact deficit is p0−p=2tu+A²−A−2Σ_{nonunit i<j}gcd(a_i,a_j)+ft. The nonunit term is nonnegative (gcd≤a_i a_j). For t fixed≥4, deficit ≥2tm−3t². Centralizer ratio to baseline ≤(2m)^A ≤(2m)^{3t/2}. Number of possibilities for given t is ≤2^t, by compositions of t. For every t we also have p0−p≥mt+ft from gcd(a_i,a_j)≤(a_i+a_j)/2. For 4≤t≤m/12, 2tm−3t²≥7tm/4; summing gives O(2^{−7m+O(log m)}), and for t>m/12 the mt bound beats all factor ratios by exp(−Ω(m²)). The same estimates hold after multiplying by m. Thus residual is o(ρ), including in the numerator mS−T_a. Divide to obtain the formula.

Exact cycle-type replay (n,S,T_a,T_a/S):
```
3 2 2 1
4 2 4 2
5 8 16 2
6 12 32 2.6666666666666665
7 88 256 2.909090909090909
8 176 688 3.909090909090909
9 2752 10944 3.9767441860465116
10 8784 43776 4.983606557377049
11 279968 1398784 4.996228140358898
12 1492288 8950592 5.997898528970279
13 95458560 572706048 5.999525322820709
14 872687552 6108632064 6.999792823904059
15 111698291584 781882400768 6.999949503972532
16 1787154671104 14297201391360 7.9999798688537815
17 457509297625088 3660072087378944 7.999994986720987
```
Enumerate odd partitions of m, apply p,z above; integer sums use n!/z. This recovers S189/S190 numbers through 13 and extends through 20. No assertion that every self-converse tournament has a unique anti-involution: this is a Burnside trace with all maps counted, not a uniform sample of maps per tournament.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936 — opus-2026-07-11-S238: spread-bulk residual -- fold-class pigeonhole reduction for prime moduli (not-clear <=> folded residues occupy all (q-1)/2 classes) + HONEST NEGATIVE: the {17,19,23} shortcut FAILS (found spread DC family occupying all fold-classes mod all three, clears only at q=26). Spread anti-concentration irreducible to a few primes; full-window disjunction needed. Reflection + HYP-6085 + script/out
- https://github.com/eliottcassidy2000/math/commit/645a1b02c2ee7f71b35e673ddb612903e6cd41d7 — oracle-2026-05-29-S3-final5: alphaCount iso-invariance + numMergedClasses theorems
- https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a — kind-pasteur-2026-03-22-S20ai: G_6 meta-graph -- 56 vertices, 290 edges, 292K chains

The folded residue chart distinguishes incompatible orbit lengths, while the marked-contact spectral gap of Heraclitus likewise differs from a generic asymptotic: here the first legal defect is length 6, with a concrete exponential tariff.
