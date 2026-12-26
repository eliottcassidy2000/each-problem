# The sharp first-hit collision constant at one actual Collatz endpoint

This answers the first-hit multiplicity question raised alongside the [archive's first-drop/ballot bootstrap](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md). The k-charge bound there cannot be reduced to o(k) uniformly per endpoint. Its sharp leading coefficient for the homogeneous first-hit rule is log_3 2. The lower example can use pairwise distinct actual integer states and simultaneous literal height first hits.

Let T be the shortcut positive map, a=ln 2, b=ln 3, α=a/b. Write S_t=b times the number of odd steps up to t, minus at. A source index i charges endpoint j when j is the first t>i with S_t−S_i≤−H, with j−i≤k. Fix H>0. Every charge requires that the last step to j is even (for an odd step the discrepancy increases) and
```
 S_i ∈ [S_j+H, S_j+H+a).
```
All potentially charging indices are in the k preceding positions. The residue S_i mod b is −ia mod b, independent of the parity itinerary. An irrational rotation has uniform interval discrepancy o(k), uniformly also in the initial translate (for example, finite trigonometric majorants and minorants followed by a mesh approximation give this). Reduction modulo b of the displayed interval is an arc of length a. Thus the number of charges is at most αk+o(k) uniformly over all orbits, endpoint and H.

## The lower construction with honest integer states

Let H=H_k→∞ with H=o(k); in particular one may take the logarithmic drop threshold in the ballot bootstrap. Choose ℓ close to k−H/a−4 log_2 k, allowing a bounded reduction. Up through ℓ prescribe the mechanical parity tape whose number of odd steps up through i is ceil(iα). Then S_i∈[0,b), and S_i is the standard representative of −ia mod b. Append r=floor((S_ℓ+H)/a) zeros, ending at L=ℓ+r. Choose ℓ so δ=(S_ℓ+H) mod a lies strictly between 0 and b−a, bounded away from both ends by a fixed constant. Such an ℓ lies in any sufficiently long fixed block of candidate positions uniformly in H: the map s↦(s+H) mod a on [0,a) has an inverse image of a fixed interior subinterval of (0,b−a) which contains an interval of fixed positive length, and S_ℓ is an irrational rotation encountered with uniformly bounded gaps for intervals of that length. Then L≤k−4 log_2 k+O(1) and ℓ=k−o(k).

Now S_L=δ−H and S_(L−1)=δ−H+a. Every i<ℓ with S_i∈[δ,δ+a) has homogeneous first hit exactly at L. During the mechanical prefix all discrepancies are nonnegative, above S_i−H for large k. During the zero tail they strictly decrease, and the last two values straddle S_i−H. There are (α+o(1))k such i by the same uniform rotation estimate. For stability replace this arc by [δ+1/k, δ+a−1/k]; the o(k) error still holds.

The L-bit parity tape is one residue class modulo 2^L, by the usual induction: adding 2^t preserves the earlier t parities and changes the parity at time t, since the affine slope to that time is 3^(number of odds)/2^t. There are ≫k^4 representatives n in [2^(k−4),2^(k−3)]. For each pair i<j≤L at most one such n gives equality at the two sites: along the prescribed word the two affine slopes differ because 3^r=2^(j−i) is impossible. Discard O(k²) bad representatives in total. This produces a pairwise distinct, actual integer segment.

Along the segment write x_i=e^(S_i) E_i, with E_0=n. E only increases at an odd input, by e^(−S_i)/3. Odd inputs occur only in the nonnegative mechanical prefix, so n≤E_i≤n+L/3. Therefore log(x_t/x_i)=S_t−S_i+O(k/2^k) uniformly. The padded arc gives strict margin at all pre-hit times and at L, so all its sources have the same *literal* first time x_t≤e^(−H)x_i. Every charging x_i≤3(n+L/3)<2^k, and the common endpoint is ≤e^(−H+a)(n+L/3). With the bootstrap convention H=(k−j+1) ln 2, this endpoint is ≤2^j.

For H=a times an integer, the physical and homogeneous predicates can both be checked by integer inequalities (multiply by 2^(H/a), respectively cross-multiply powers of 2 and 3). For k=80,128,256,512,1024 and H/a=ceil(log_2(k)/H_2(α))+4, direct parity lifting gave respectively 23,52,129,288,608 common physical first-hit sources, agreeing exactly with the homogeneous count in each replay, and each endpoint was in the required smaller bank.

## Scope and links

The upper assertion is for the homogeneous rule; no analogous global literal-rule upper is asserted for arbitrary starts with large nonhomogeneous carry. The lower bound concerns a finite family of realized positive segments. It does not imply these endpoint collisions are common, nor extend any such segment to a divergent orbit. A new saving in the thin-orbit recursion must average the high-degree endpoints or use additional actual-orbit information; just improving the per-endpoint constant cannot change the logarithmic exponent.

- [Positive-power occupation and marked-origin quantiles](https://github.com/eliottcassidy2000/each-problem/commit/90779489ed61ec13f785b88c1a8342b4541a208c): the distinction between absolute endpoint bank and named relative cutoff is indispensable here as well.
- [Varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): the endpoint quotient forgets the source phase; retaining it recovers the exact leading collision constant.
- [Ghost-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9): a coarse realization may have unwanted identifications; here avoiding the affine equality roots makes the actual trajectory injective.
- [Insertion-response calculus](https://github.com/eliottcassidy2000/math/commit/dfb2ab4239782ecd1c8d80b7b45dfd3a65110238): to count responses at a named site, use exactly the events affected at that site. Here the final step isolates the strip of named sources.
