# Transfer 2489 — logarithmic dyadic phase bank recovers the physical differences

Source https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b (mac-mini S41, three observer categories). The categories are not a total fineness order: a raw difference metric loses absolute anchor, while scale-invariant clearance loses scale. We can recover the actual bounded labeled speeds using only binary winding observations at a logarithmic number of deliberately chosen phases.

Assume integer speeds 1≤s_i≤V, distinct, and a stationary marked vertex 0. Let k=ceil(log2 V) (V=1 trivial). Choose rational 0<ε<1/(2^k V); for j=0,...,k−1 use
   t_j=1/2^(j+1)+ε.
Use the winding orientation from i to j iff the fractional part of (s_i−s_j)t is in (0,1/2). For a positive difference d≤V,
   {d t_j}∈(0,1/2) iff the jth binary digit of d is zero.
Proof: {d/2^(j+1)} is a grid multiple of 2^(-j-1), lying below 1/2 exactly when that digit is zero. Adding dε, strictly between zero and 2^(-k), does not cross any noncoincident wall and places ties 0 and 1/2 on their correct open sides. Thus a named arc from each positive runner to the zero anchor gives the kth low-bit residue of its speed. The interval 1..V contains no two integers congruent modulo 2^k, even when V=2^k (the zero residue then denotes V). Recover all speeds exactly, hence any metric function in the archive. The bank size k is optimal for one unknown positive speed with V possibilities, because each phase gives one bit on the marked pair. No assertion of optimality for joint multivertex inference. 

Without the stationary mark, one additional tiny positive phase t<1/(2V) reveals each pair's sign. The same dyadic bank then reads its absolute difference from the corresponding oriented pair. All differences recover the ordered set up to translation but not absolute origin. This proves the sharp distinction underlying transfer 2481's homometric collision: the unmarked pair-distance histogram is insufficient, while a named dyadic read restores every difference with logarithmic phase count. Weil's diametral triple slice is an alternative complete observer with a different query cost. For an unknown absolute scale V there is no fixed finite dyadic read guarantee; the height bound is an actual input, not an arithmetic proof of it.

For sampled phases involving only unsigned isomorphism types rather than named arcs this proof does not apply. It is an information-theoretic reconstruction result, not a witness to loneliness.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05 — anamnesis: the data are already in the choice of observer, but must be read
- https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f — H achievable lattice: scalar evaluations discard physical coordinates
- https://github.com/eliottcassidy2000/math/commit/dba7414451e33fb77a9aa922bd63b4148b547964 — finite Dedekind reciprocity: a logarithmic arithmetic register can replace an amplitude sweep
