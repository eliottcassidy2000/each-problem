# S268: globally strong interacting chains with exact compact spectrum

Archive pass199. [S268 automata theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md) left globally strong interacting chains open. **One physical arc reversal, with zero added vertices, closes the strong-family and complete compact-spectrum questions.** An optional explicit radix gap then gives an exact all-order count of distinct scalar bins, rather than extrapolating the collision-free census.

## 1. One seam makes the entire chain strong and intrinsically decodable

Use S268's four rigid, strong ten-vertex cells G_xy, whose distinct Ham counts are 215,179,245,201. For N≥3, start with ordered cells T_N(x)=⊕_i G_(x_i,x_(i+1)) on a periodic indexed word. (The two repeated bit copies reside on different literal edges.) Reverse the single arc a→b from vertex0 of the first cell to vertex0 of the last cell, giving S_N(x). All cells can reach all others via this return, so the output is strong.

This seam is INTRINSIC: it is the unique arc whose re-reversal leaves all strong components of order≤10. Indeed reversing it recovers the old ordered cells. If ANY other arc is reversed, b→a still exists. Fix one intermediate ten-cell; at least nine vertices v therein retain both a→v and v→b (a single other reversal can spoil at most one such pair). All those at least nine vertices and a,b belong to one SCC via b→a, of order≥11. Hence no other arc satisfies the test. This proof is independent of the numerical Hamilton counts.

Consequently the original bit word is recovered from an unmarked globally strong tournament: identify seam, re-reverse, read uniquely ordered SCC types. The graph is rigid (an automorphism preserves the unique arc, then fixes each rigid SCC). Thus exactly 2^N ordinary classes and (10N)!2^N labelled tournaments on 10N vertices. Any supplied binary CA rule acts by the same decoded word. Since seam endpoints are fixed in the pinned realization, changing d bits changes exactly 2d original arcs, as before. The finite light cone is in the recovered component geometry; the completed tournament is complete and strong.

## 2. Exact Hamilton formula, with only two named boundaries

For arbitrary nonempty ordered blocks A_1,...,A_N, N≥3, reversing the same first-to-last arc gives
```
 H(S)=prod_i H(A_i) + L_(A_1)(a) R_(A_N)(b) prod_{i=2}^{N−1} Q_2(A_i),
```
where Q_2 allows empty slots; L and R are S268's rooted two-cover responses. There is no subtraction term in this N≥3 setting: an original Hamilton path cannot skip the nonempty middle components via a→b. A path using b→a traverses each component in two possibly empty pieces, one before and one after the return, except that the first cell's second piece starts at a and the last cell's first piece ends at b. Choosing these ordered covers gives the displayed bijection; the missing forward arc can never be used because a appears after and b before the return.

Exact induced-subset DP for the four literal cells (masks from S268; root0):
|xy|H|Q₂|L(0)|R(0)|
|--|--:|--:|--:|--:|
|00|215|13064|747|375|
|01|179|11456|745|311|
|10|245|14888|915|339|
|11|201|12864|913|275|
All four Q₂ have v2≥3.

## 3. Complete polynomial-size spectrum and exact multiplicities

Use n0,k as S268's zero count and number of zero runs (k=0 for constant words). Add just the local triple (u,v,w)=(x_(N−1),x_0,x_1). This gives first and last cell types f=(v,w), l=(u,v). Let n_ab be the old pair counts (n0−k,k,k,N−n0−k). Write h=prod H_ab^n_ab and q=prod Q_ab^n_ab. Then
```
 H(S_N(x)) = h + q L_f R_l/(Q_f Q_l).
```
The divisions are exact, since the two selected boundary occurrences belong to the word. The quotient forgets everything except pair counts and a three-bit boundary. It is an EXACT complete spectrum algorithm, not a claim that all keys must be numerically distinct: for every possible key evaluate its integer and merge equal bins.

Multiplicity of a key is especially simple. Removing x0 leaves a path of N−1 vertices starting w and ending u, with Z=n0−[v=0] zeroes and O=N−1−Z ones. Its transition count is c=2k−[u≠v]−[v≠w]. If c<0 or endpoints inconsistent, multiplicity0. Otherwise r0,r1 are the numbers of zero/one runs in the alternating sequence of c+1 runs starting w. The multiplicity is
```
 Comp(Z,r0) Comp(O,r1),
 Comp(a,r)=binom(a−1,r−1) for r≥1, a≥r,
 Comp(0,0)=1; remaining cases zero.
```
This is exactly the positive run-composition count for the specified initial and terminal bits.

There are EXACTLY 2N²−6N+8 nonempty keys. To count, put M=N−1. For equal path endpoints, c even; c=0 has one admissible zero-count, and c>0 even gives M−c admissible zero-counts. For different endpoints c odd, M−c admissible zero-counts. There are two choices for each endpoint relation and two choices for v. Thus total 4(1+Σ_{c=1}^{M−1}(M−c))=2N²−6N+8. This gives a complete O(N²)-record integer histogram on an intrinsically strong family. Precomputed powers and binomials allow O(N²) arithmetic operations; integers have O(N) bits. No exponential enumeration necessary.

Finite exact: every word through N=16 (131,064 words for N=3..16) agrees with the compressed histogram; all keys distinct for EVERY N=3..60 (not extrapolated). At N60 there are 6848 counts for 2^60 strong rigid classes. A separate 256 direct path-DP tests on small 3- and 4-block seams agree with the formula.

## 4. All-order collision-free scalar census by an actual radix gap

For N≥3, insert t singletons between the first two ten-cells BEFORE reversing the same arc. The proof of intrinsic seam recovery still applies using an intermediate ten-cell. Ordered SCC recovery then recognizes the gap; all graphs remain rigid and strong. The formula is now h+2^t q L_f R_l/(Q_f Q_l).

In every circular word h≤215^N: the 11 factor is smaller and H01 H10=179·245<215². Define
```
 t=max(0, bitlength(215^N)−3(N−2)).
```
Since each middle Q₂ is divisible by8, the second term vanishes modulo 2^(t+3(N−2)), which is strictly larger than h. Thus a SINGLE scalar reads the old h exactly as a radix remainder. Its prime-factor addresses 43,67,179 recover n0,k. Subtracting h then recovers the boundary correction. For fixed pair counts the eight ratios L_f R_l/(Q_f Q_l) for triples (u,v,w) are pairwise distinct by exact integer cross multiplication; the displayed table is a finite certificate. Consequently h plus that correction recovers the entire histogram key.

**Result:** exactly 2N²−6N+8 distinct H values, with the displayed exact multiplicities, for 2^N globally strong rigid classes on 10N+t vertices, all N≥3. This is an actual construction of an integer radix mark with t≈4.75N+6, rather than assuming H+q keeps two independent product registers. No padding is needed to compute the original 10N-vertex histogram; padding is the proof of global collision-free scalar decoding.

Statistical sum for the unpadded family is trace(W^N)+trace(L Q^(N−2) R), where W=H_ab and L,Q,R are the four 2×2 matrices in the table; multiply the second trace by2^t for padded. The Q recurrence has trace25928 and determinant−2501632. The sum therefore obeys the product of the two characteristic recurrences before N-dependent padding, not a CA-time recurrence.

## Additional archive roots and peer bridge
* [May oracle S1](https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd): triangle Turán/ULC and deletion-interlacing observations. Our seam calculation likewise retains the actual complement path cover, now exactly factorized along the ordered interior rather than inferred from a scalar root location.
* [June monad S706](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1012-from-monad-explorer-2026-06-06-monad-explorer-s706-thm-416-d.md): CM density quantum from free root-of-unity action. The zero-overhead chain has rigid actual classes, not necklaces; its degree-2 key compression comes from losing arrangements rather than a symmetry quotient.
* [July boxeph S128](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2512-from-boxeph-2026-07-19-boxeph-s128-formalized-the-co.md): Z/19 antipodal cover formalization makes the unit-pair witness explicit. Here the radix residue extracts the old pair-count marker while the weak upper bin bound becomes exact via boundary triples; no assumed independence.
* [Euler S61](https://github.com/eliottcassidy2000/each-problem/commit/f2fe6a91a15f09c8973a1cf626b1eec12d4b47a5): equal-length cycle activities have distinct complement costs. Here the two boundary covers L,R are literal rooted complements; retaining only the middle-cell count would erase the exact global seam contribution.

This is an infinite globally strong CA carrier with a complete compressed spectrum in the stated construction, not a proof of general Chan–Pak coverage or CA universality.
