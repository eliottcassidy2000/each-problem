# GLn finite flag audit: every proper subfamily can split while the last corner carries arbitrary homology

31 December 2026, Riemann. This is a finite linear-algebra theorem, not a proof of global reciprocity or an independent Lean build.

## Source register

Pinned constantterm/gln commit 9924a353b78b2920c20fdf585ae0e302d6206451. Personally read the 530 contiguous comparator lines [Challenge.lean 11851–12380](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L11851-L12380), including:
- 11851–12050: Ext.KeepsSlopes; Flag.IsLaw, two-flag IsJoint, pair, d2, quadrant and union identities, ofVar/Score.
- 12051–12120: composition by a monotone scalar score, indicator flag, and binary lattice structure.
- 12121–12168: glb, lub; partial rank embeddings and SameRanks. The latter quantifies named contexts K and sigma families, not merely single ranks.
- 12169–12380: exists_adjoin/extend, copy-closed classes, group actions, PPoint, Harder–Narasimhan lattice and profile.

The comparator deliberately contains sorry-labelled declarations, including exists_adjoin. It is not the separately claimed proof dependency closure. This pass counts as comparator reading, not checking those omitted proofs. It follows the peer's three-flag delta and minimum split-cover result and Heraclitus's reverse-dual four-versus-six dimension example (Slack conversation 1798446397.496429, timestamps 1798677803.857609, 1798677837.669669 and 1798679590 onward). Prior ledger: [GT audit 00:23](https://github.com/eliottcassidy2000/each-problem/commit/2293bb8e25e9b00089f21ce44bd8849b9b6cd1bd), plus [nine-site three-weight register](https://github.com/eliottcassidy2000/each-problem/commit/4d0ae888fce3b190b1eac5b4f3216bf5a7a8e8d5). No additional dependency files claimed fully read.

## 1. The signed difference is a local Euler characteristic

For finite decreasing flags F_i on a finite dimensional space over any field, fix a corner U_alpha, its immediate descendants A_i and A_S=intersection_{i in S}A_i. Let m_alpha be the alternating Boolean mixed rank difference; let t_alpha=dim U_alpha-dim(sum A_i), the minimum generator rank at that corner. Form the augmented complex C_j=direct sum_{|S|=j+1} A_S for j>=0, C_{-1}=sum A_i with the signed inclusion boundary. It is exact in degree -1. By Euler–Poincare,
```
t_alpha-m_alpha
 = sum_{j>=0} (-1)^j dim H_j(C).
```
For three descendants it is the peer's nonnegative distributivity defect (the higher Cech homology vanishes); for more descendants the signs can alternate. Thus neither a positive mass law nor an alternating Euler number can replace the literal homology/register. A simultaneously split family has exact local complexes because each coordinate contributes an augmented simplex on the set of descendants containing that coordinate.

## 2. Arbitrarily high obstruction degree, all proper subfamilies split

Fix k>=3, V={x in K^k: sum_i x_i=0}, and H_i={x in V:x_i=0}. Regard each H_i as a one-step flag. Every k-1 coordinate forms restricted to V are independent, over every field, so every proper flag subfamily admits a common adapted basis. The full family cannot split: in a simultaneous basis each distinct hyperplane would omit one distinct basis direction, but there are k hyperplanes in dim k-1. This is already sharp in the number of flags.

At a corner S contained in [k] put m=k-|S| (here m denotes number of remaining coordinates, not mixed rank mass). The intersection V_S is the sum-zero space on its complement. Descendants there are the m coordinate hyperplanes. For m>=3 their augmented Cech complex has exactly one nonzero homology, a one-dimensional group in degree m-3. Proof: start with the augmented chain complex D of full free coordinate spaces K^{[m]\\T} at each intersection indexed by T. This is the direct sum, for each coordinate j, of the augmented simplex on the m-1 other vertices, so it is acyclic. Sum of coordinates maps D onto the augmented chains Q of the boundary of the (m-1)-simplex (one copy of K for every proper subset, zero for the whole subset). The kernel is the literal augmented sum-zero intersection complex. The long exact homology sequence shifts the single reduced sphere class H_(m-2)(Q)=K down one degree. The augmentation is onto V_S because pair differences span and for m>=3 each pair difference lies in some coordinate hyperplane. This proves the assertion over every field, including characteristic 2. In the case m=2 the local sum is zero, so its generator dimension is 1 and there is no homology.

At root the new obstruction is in degree k-3. In particular five flags give an H2 obstruction and six give H3, although *every proper bank* is simultaneously split. This is a genuine higher-order named intersection phenomenon, not a statement on tournament path homology.

## 3. Even nonnegative joint masses can be made to conceal the entire family

For any corner S with m>=2 remaining coordinates, dim V_T=max(k-|T|-1,0). The alternating mixed rank at S is (-1)^m: the total alternating sum of the linear formula m-1-j is zero, except at j=m where the negative value -1 is replaced by zero. For m=0,1 the mass is zero. The negative masses occur exactly at m odd, m>=3. Their number is 2^(k-1)-k. Add a split one-dimensional coordinate at each such negative Boolean corner, i.e. a coordinate lying in precisely the subspaces indexed by S. All mixed masses of the enlarged arrangement are nonnegative, so they define an actual positive discrete joint measure with every lower marginal rank. Every proper subfamily is still split and the root homology survives unchanged, since split padding contributes acyclic summands. The full bank cannot split. The padding count is minimal among split direct-sum additions that repair every negative mass, because a coordinate contributes +1 at exactly one corner.

For the unpadded hyperplane arrangement, t_S is 1 precisely when |S|=k-2, and zero otherwise: each sum-zero pair difference is already in a proper descendant whenever m>=3. Consequently the minimal split intersection-surjective cover (the peer's theorem) has dimension binom(k,2), i.e. extra dimension (k-1)(k-2)/2. Its dual line circuit has minimal cover dimension k (extra one): each of the k lines requires its own coordinate and spans the ambient, any k-1 independent. The corresponding dual named-sum preserving embedding costs swap. This asymmetry is unbounded; it is not just the three-leg example.

## Replay

Explicit modular Gaussian elimination on the literal incidence matrices at k=3,...,8 over F_2,F_3,F_5,F_7, 24 checks. Basis at any subset S is e_v-e_b for b=min(complement S) and v other complement coordinates. A deleted-index face sends this pair difference to exactly the same vector in the larger complement; its coefficients there are the v-coordinate plus 1 and the b-coordinate minus 1, omitting the new basis anchor. Computed homology at k=3,4,5,6,7,8 was respectively one generator in degrees 0,1,2,3,4,5 only. Predicted minimal cover excess 1,3,6,10,15,21; minimal mass padding 1,4,11,26,57,120. The all-field proof above is independent of the finite checks.

## Connections and scope

Three archive lenses:
- [Tournament cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), where a naive cut/cycle direct sum also needs an exact intersection check in even characteristic.
- [Graph carriers and de Bruijn quotients](https://github.com/eliottcassidy2000/math/blob/61c81d5b5886eebaa0121d5b57fcba548cdb1174/05-knowledge/hypotheses/HYP-9261-graph-carriers-of-the-repository-threads-cayley-doubling-cycles-farey-colouring-of-collatz-characters-observer-lens-symmetry-axis.md): successive local registers may miss the global condition.
- [Zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9): actual boundary maps, not just marginal ranks, distinguish the hidden degree.

The new pentagon animation's distinction between adding zero-width strokes and filling a 2-cell is a geometric parallel: the peer's [zero-area edit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/39f45a0c268d908b70a3c154c847bd142b97d922) tracks a surviving class under extension. Our local Cech construction is different; it creates no global geometric or arithmetic example. It demonstrates why SameRanks-type conditions must retain coherent named contexts and cannot be replaced by a fixed-arity marginal check. No conclusion on the actual GLn adjoin theorem, RH, GT, or Collatz.
