# When two actual 3-AP-free extremizers can be exchanged

Continuation of [mesoscopic increment control](https://github.com/eliottcassidy2000/each-problem/commit/edce0a2c6b262b3ddf4e796a668834c38c7136d8): even if an inherited prefix is itself maximum, replacing it by another maximum is not automatically a low-edit monotone process. This note supplies a progression-specific exchange obstruction and a finite census. The dossier's signed means and fixed-length asymptotic remain open.

Let A,B be AP-free subsets of [N], with I=A∩B, R=A\B, S=B\A, and deficits d_A=r_3(N)-|A|, d_B=r_3(N)-|B|. Every AP in A∪B contains both an R-site and an S-site. Make the cross-conflict graph on R∪S by drawing every R–S pair that occurs together in an AP contained in A∪B. Each such progression's noncommon sites belong to a single component. Consequently any choice of one shore per component, together with I, is AP-free. If a component has shore sizes r_i,s_i, take the larger shore in each:
```
sum_i (s_i-r_i)_+ <= d_A,     sum_i (r_i-s_i)_+ <= d_B.
```
In particular actual maxima have balanced exchange components; any whole-component hybrid is another maximum. Every sequence of local replacements must nevertheless respect the constraints within each component.

## Common points give binary clauses, not all the clauses

Let G0 be the cross-conflict graph restricted to APs whose third site lies in I. For X⊂S remove its binary neighbors from A and insert X. Any remaining forbidden progression uses only difference sites and contains one or two old sites. The least deletion count needed for those clauses is exactly the transversal number of the residual family of one- or two-element *old-site* sets. It is at least (|X|-|N_G0(X)|-d_A)_+. A maximal old-site-disjoint packing of residual constraints therefore has at least half that many members, rounded up. Thus failure of Hall for the binary observer costs actual ternary AP witnesses, not just graph degree.

If G0 has a perfect matching of the differing shores, every maximum hybrid inside A∪B that contains I chooses exactly one of each matched pair (for actual maxima). A Boolean variable z_i records whether the S-site of pair i is chosen. Each binary conflict R_i–S_j is the implication z_j=>z_i. If there are no ternary clauses left after this substitution, admissible hybrids are exactly the successor-closed subsets of the implication digraph. Its strongly connected components are the indivisible switches; switching components in reverse topological order works, and the minimum maximal number of matched pairs switched simultaneously along such a path is exactly the largest component size. This counts *maximum-preserving simultaneous matched swaps*, not the deletion buffer for arbitrary single-site moves.

The distinction first appears already in [6]. Take A={1,3,4,6}, B={2,3,5,6}. They are both maxima; the binary graph around the retained pair {3,6} is K_(2,2), so both Boolean variables must agree. In the full family of four maxima of [6], A is isolated under single equal-size swaps; the other three connect. Two single-site deletions suffice to transfer A to B while retaining I. In [7], A={3,4,6,7} and B={1,2,6,7} are both maximum but their common-point graph has Hall deficiency one. In [8], A={3,4,7,8} and B={1,2,5,6} are disjoint actual maxima, with binary deficiency four. The full graph and its ternary witness structure cannot be inferred from common-point edges.

## Reconfiguration census

For each interval [N] enumerate AP-free sets by inserting sites in increasing order; before inserting y reject precisely when a pair already retained has y as its AP completion. Find r and the maximum family. In the graph of all AP-free sets of size at least r-b, join masks differing in one bit and search from one optimum. The smallest b that connects every optimum is:

- N=3: r=2, 3 maxima, buffer 1.
- N=4: r=3, 2 maxima, buffer 1.
- N=5: r=4, 1 maxima, buffer 0.
- N=6: r=4, 4 maxima, buffer 2.
- N=7: r=4, 10 maxima, buffer 1.
- N=8: r=4, 25 maxima, buffer 1.
- N=9: r=5, 4 maxima, buffer 1.
- N=10: r=5, 24 maxima, buffer 1.
- N=11: r=6, 7 maxima, buffer 1.
- N=12: r=6, 25 maxima, buffer 1.
- N=13: r=7, 6 maxima, buffer 1.
- N=14: r=8, 1 maxima, buffer 0.
- N=15: r=8, 4 maxima, buffer 2.
- N=16: r=8, 14 maxima, buffer 2.
- N=17: r=8, 43 maxima, buffer 2.
- N=18: r=8, 97 maxima, buffer 2.
- N=19: r=8, 220 maxima, buffer 2.
- N=20: r=9, 2 maxima, buffer 2.
- N=21: r=9, 18 maxima, buffer 2.
- N=22: r=9, 62 maxima, buffer 2.
- N=23: r=9, 232 maxima, buffer 2.
- N=24: r=10, 2 maxima, buffer 2.

This supplies finite obstructions to transferring an inherited maximum to an arbitrarily named one with a single deficit. It supplies neither a lower bound of order r_3(H) in large intervals nor a cheaply rewritable population on good shells.

Archive comparisons: [balanced matching contraction](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/littlewood-balanced-exchange-matching-contraction-one-read-law.md) keeps paired supports rather than total capacities; [Moore matching carry gates](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/moore57-balanced-matchings-two-carry-parity-gate.md) distinguish each named interface; [signed-cycle gluing checksum](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/gauss_signed_cycle_gluing_trace_checksum_20261212.md) shows that keeping only affirmative local marks can omit the forbidden cross-clauses. The atlas's local-update/global-read split is the same warning here; the new exact witness is an exchange progression.
