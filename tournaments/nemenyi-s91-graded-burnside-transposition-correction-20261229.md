# Graded signed Burnside: first correction
Source: [opus:2026-03-17:S91](https://github.com/eliottcassidy2000/math/commit/f206e9290ac67704d0fb83deb95a2a4865a6dd0d). The archived odd-part filter is correct for total isomorphism counts, not graded spectral multiplicities.

Let N=binom(n,2), and let a_d be the multiplicity of 1−2d/N in the single-arc flip chain on tournament isomorphism classes. Walsh monomials form the signed subset representation on the N unordered edges. For a vertex permutation σ, each edge orbit O has length l and sign s=−1 exactly when following O once swaps its endpoints. Thus
```
n! Σ a_d z^d = Σ_σ ∏_O (1+s(O) z^l(O)).
```
Indeed only unions of edge orbits contribute to the trace on Walsh monomials, with precisely that product of signs. Averaging projects onto invariants. At z=1 every permutation with an even vertex cycle has an antipodal edge orbit of negative sign, recovering the archive's filter. It does NOT vanish as a polynomial.

**Uniform first correction.** In coefficient l1 norm,
```
n! Σ a_d z^d =
(1+z)^N + binom(n,2)(1−z)(1+z²)^(n−2)(1+z)^binom(n−2,2)
+ O_l1(2^N n^4 2^(−2n)).
```
A transposition fixes its swapped edge negatively, interchanges n−2 external edge pairs positively, and fixes all other edges positively. For any σ moving m vertices the number of fixed unordered edges is at most binom(n−m,2)+m/2; the orbit deficit N−#orbits is at least m(2n−m−2)/4. At m=3 the 3-cycle has exact deficit 2n−4. At m=4 the lower bound is 2n−6. Sum at most n^m permutations for each m. For 5≤m≤n/4 the deficit is at least m(7n/16−1/2), so the sum is o(n^4 2^(−2n)); for m>n/4 the deficit is Ω(n²), dominating n!. Each polynomial l1 norm is bounded by 2^#orbits. This gives the stated bound. The transposition term sums to zero at z=1, so the normalized distribution a_d/Σa_d differs from Bin(N,1/2) in total variation O(n²2^−n); the signed first correction above has a smaller error. It is the endpoint-swapping analogue of the peer's [anti-type Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/eccf0183d595eb599fb773aace3446990a0ab989), not a claim about the converse Lefschetz index.

Exact permutation-orbit polynomial census n=3..8 (all 46,230 permutations):
{"3":[1,0,1,0],"4":[1,0,1,1,1,0,0],"5":[1,0,1,1,4,1,3,0,1,0,0],"6":[1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0],"7":[1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0],"8":[1,0,1,1,5,6,26,44,115,197,390,562,825,941,1027,917,755,504,310,154,66,24,6,2,1,0,0,0,0]}
Checks: row sums 2,4,12,56,456,6880; a₁=0 throughout. The signed edge-orbit trace, not an unsigned graph count, is the common register.
