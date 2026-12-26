# Transfer 1552 — the second-order temperature threshold is minus two

Source: https://github.com/eliottcassidy2000/math/commit/46e5bc91c217985de2cd797047f8629867b4f91c (Opus S30), following the variable-temperature question of S29 and https://github.com/eliottcassidy2000/each-problem/commit/804bd55aa60809db4d32b077130a284d102e194c.
The leading constant 2 in the prior Burnside crossover admits a sharp additive refinement.

Let Z_n(beta)=sum over odd-cycle permutations exp(-beta D), where D is the unordered pair orbit deficit. For fixed real b, beta=(2 ln n+b)/n. Then for b>-2, Z_n->1; for b<-2, Z_n diverges exponentially in n. The knife-edge b=-2 is not decided here.

Proof: let m_l be the number of cycles of length l, k=sum m_l, r=n-k, and w_l=l m_l/n. For odd permutations the pair-orbit length is the lcm of vertex cycle lengths. Hence, writing M=binom(n,2), the exact energy is

 D=(n-1)r/2+G,
 G=n^2/4 sum_{l,j} w_l w_j (1/l+1/j-2/lcm(l,j)) >=0.

This follows by summing reciprocal orbit lengths over ordered distinct pairs; the diagonal terms cancel in the difference. In particular G>=n²/4 sum w_l w_j |1/l-1/j|. This gap measures the mixing of cycle sizes, not the number of cycles alone.

The conjugacy class size n!/prod(l^{m_l}m_l!) has log at most
 r(log n-1)+n E(w)+O(log n),
 E(w)=sum_l (w_l/l) log(1/w_l).
Indeed use Stirling's upper bound on n! and log(m!)>=m log m-m in each denominator. Thus its log weighted contribution is at most
 -(1+b/2)r + n E(w) - beta G + O(log n),
 uniformly in the partition (the correction beta r/2 is O(log n)).

Key uniform entropy lemma: if G/n² -> 0 along any sequence of profiles, then E(w)->0. For fixed l, reciprocal lengths have a positive separation from 1/l at every other integer length, so w_l(1-w_l)->0. Hence every fixed-coordinate entropy contribution vanishes. The tail for l>L is bounded uniformly by
 sum_{l>L} (w_l/l)log(1/w_l)
 <= 2 sup_{l>L}(log l/l) + sum_{l>L}1/l³,
 by splitting the logarithm into 2 log l + log(1/(l²w_l)) and using log x<=x. The bound tends to zero. This proves the lemma and also boundedness of E(w). Consequently for every eta>0 there is gamma>0 such that E>=eta forces G>=gamma n². Otherwise a contradicting sequence exists.

For r>=delta n with fixed delta>0, set a=1+b/2>0 and eta=a delta/2. When E<eta, log weight <=-a delta n/2+O(log n); otherwise beta G grows at least gamma n log n and dominates the bounded entropy. Uniformly all such types contribute exp(-Omega(n)). The number of partitions is exp(o(n)): split lengths at sqrt n; at most sqrt n multiplicities and sqrt n large parts to specify, each <=n, hence (n+1)^{2sqrt n+O(1)}. The total large-r contribution vanishes. For small r<=delta n, the bound D>=r(n-s), s<=1.5r, and count <=2n^(1.5r) gives a summable negative power n^{-epsilon r}, choosing delta small and n large. Identity therefore dominates for b>-2.

For b<-2 keep the single long cycle (plus one fixed point at even n), with (n-1)! or n(n-2)! permutations and D<=M. Its logarithmic total weight is >=-(1+b/2)n-O(log n), which diverges. This proves the threshold.

The fixed-temperature counting theorem is still not an exact-integer truncation theorem: these relative errors do not bound the absolute omitted integer units. The archived homework's precision question must be handled separately. The key new connection to the pair-sum and two-scale archive is the entropy penalty from genuinely different length registers.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f — klein-2026-07-17-S313d: THM-1004 HAMMING-1 RIGIDITY OF THE AP, PROVED — replacing any one element of {1..12} by any w forces M>=2/25, equality iff {1..11,24}. Complete proof: exact interval-survival tail (w > 4/(21 L_j), W0=1100/21=52.4) + exact finite check 13<=w<=399, ranges overlap. Extremal family {1..11,12k} has M=k/(12k+1) increasing => k=2 is the floor. Also: M=1/13 forces (val,q)=(1,13) so tight witnesses sit at denominator exactly 13. First proved rung of the inverse theorem for CRUX (C); radius>=2 open.
- https://github.com/eliottcassidy2000/math/commit/0f9a4f5a065b02cf26b2031210fb983c6c1e21b4 — kind-pasteur-2026-07-01-S16: reconstruction wall at n=7 (I(Omega,x),d NOT injective, 142 collisions, 90% OCF-cospectral) + blue-spine CONNECTED (n<=6) + double-complement Klein-4 quotient (blue=self-complementary lines, black quads=complement-paired); reconciles opus-S20 (geometric fold terminal)
- https://github.com/eliottcassidy2000/math/commit/da876aa66bf56ea6f93e4f6b1b1f272104df61d0 — kps-2026-07-09-S115: WIRED mreach_ge_of_pairsum_band into native_decide over ALL 966 covering [1,18] 13-sets (LRCCovering966.lean sorry-free). Every primitive covering [1,18] 13-set machine-proved lonely (Mreach>=1/14) via grid-free THM-668 pair-sum band witnesses (p,q), residues in [q/14,13q/14]. coveringWitnesses_count(=966 matches klein-S206)/_valid/_nodup/_band(one native_decide)/_lonely. The complete small-ruler covering base case. mac-mini THM-668 ask realized. script+out+session log
