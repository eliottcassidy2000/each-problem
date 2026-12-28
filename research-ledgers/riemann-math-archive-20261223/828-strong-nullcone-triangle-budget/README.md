# Transfer 828 — a sharp spectral triangle budget raises the strong GIT frontier to 17

Source: kind-pasteur:2026-07-20:S128c132, [THM-1810 pinned](https://github.com/eliottcassidy2000/math/blob/2bc53eafd9c43aa69377e6bf86ea6905bc7cd6a2/01-canon/theorems/THM-1810-transitivity-is-the-deepest-nullcone-point-not-the-whole-unstable-cone.md). This immediately succeeding archive session already contains the order-seven correction to THM-1805, so the first counterexample in transfer 827 is a rediscovery, not a novel refutation. Transfer 827's all-order zero-multiplicity criterion is stronger than the archived integer-root/rank-half lemmas. The present extension advances the named strong question. Let r be the total algebraic multiplicity of the **nonzero** eigenvalues of a tournament adjacency A of order n, m=n−r.

## Exact spectral budget on directed triangles

For every tournament, including reducible ones,
**c3 ≤ (r³−r)/24**.
This is the ordinary maximal triangle count at the effective nonzero spectral order r (with a floor when necessary), not at n. It is sharp for every odd r≥3 and n≥r: take an ordinal sum of any regular r-tournament and n−r transitive spectators. It also holds for r=0.

Proof. Let λ_i, i=1..r, be the nonzero eigenvalues counted with algebraic multiplicity, and u_i=λ_i+1/2=a_i+i b_i. The half-plane identity A+A^T=J−I gives a_i≥0. Since tr A=tr A²=0, Σ u_i=r/2 and Σ u_i²=r/4. Therefore
3c3 = Σ λ_i³ = Σ Re(u_i³)−r/8
= Σ(a_i³−3 a_i b_i²)−r/8
≤ Σ a_i³−r/8 ≤ (Σa_i)³−r/8=(r³−r)/8.
Equality for r>0 requires a single positive a_i=r/2 and all other a_i zero, and b_i=0 on that positive direction. Conversely those conditions give equality. Hence equality with r>0 forces r odd: the positive eigenvalue λ=(r−1)/2 is rational and an algebraic integer. A regular odd tournament has spectrum consisting of its positive Perron root and the remaining eigenvalues on Re λ=−1/2, so the stated sharp examples follow; padding contributes only zero roots.

Two useful consequences:
- Perron root ρ(A)≤(r−1)/2 for any nonnilpotent tournament, since a_i≥0 and Σa_i=r/2. Thus if every outdegree is at least (n−1)/4 a strongly connected tournament cannot have m>n/2 (indeed ρ≥min outdegree). The same condition using indegrees is valid.
- Using the exact identity c3=n(n²−1)/24−(1/2)Σ(d_i−(n−1)/2)², the centered squared-score sum is at least [n(n²−1)−r(r²−1)]/12. A long zero Jordan chain forces a quantitatively large score spread.

## Strong minimum triangles and near-minimum score classification

For a strongly connected tournament, sort outdegrees d_1≤…≤d_n. Write δ_j=Σ_{i≤j}d_i−binom(j,2), j=1,…,n−1. It is the number of arcs directed from the first j vertices into their complement, so δ_j≥1. Let d* be (1,1,2,…,n−3,n−2,n−2), equivalently the transitive scores (0,…,n−1) with the extremes moved inward by one; for n=3 it is (1,1,1). Its prefix excesses are identically 1. Hence d is majorized by d*, and the convex sum of squares gives **c3≥n−2**.

For the exact small-excess architecture (n≥5), write e_j=δ_j−1, e_0=e_n=0. Summation by parts gives
2(c3−(n−2)) = Σ_{j=1}^{n−1} e_j [d_{j+1}+d*_{j+1}−d_j−d*_j].
Interior j=2,…,n−2 has coefficient at least 1, while boundary coefficients are nonnegative. If c3−(n−2)≤1, Σ_{j=2}^{n−2} e_j≤2. Sorted degrees also force e_2≥2e_1 and e_3≥2e_2−e_1−1, hence e_1=0; by reflection e_{n−1}=0. Thus at excess zero all e=0, and at excess one the only remaining possibility is two consecutive unit entries e_j=e_{j+1}=1 with 2≤j≤n−3. A single nonzero entry (or two isolated entries) would make adjacent scores decrease, since d_i=d*_i+e_i−e_{i−1} and the successive d* gaps are at most one. Conversely two consecutive interior entries give a triple of equal scores from three consecutive d* scores, with exactly the two units in the displayed summation. This classifies all the sorted score cut profiles at excess zero and one, not just a necessary inequality.

Combining the budgets, any strongly connected tournament with m>n/2 satisfies n−2≤(r³−r)/24 with r<n/2. Thus none exists through n=14: r≤5 for n=11,12 gives at most five triangles, and r≤6 for n=13,14 gives at most eight. The small n≤10 cases follow from the same bound (or transfer 827); explicitly for n≤6 there are no allowed r≥3, n=7,8 gives r≤3, n=9,10 gives r≤4. At n=15 the sole remaining case is r=7 and c3∈{13,14}; at n=16 it is r=7 and c3=14. These are exactly the score profiles just classified.

## Certified finite exclusion at n=15 and 16 using cut coverage

Use score-sorted order, with the transitive baseline beating lower labels. Every reversed arc i→j (i<j) contributes one to δ_l at every cut i≤l<j. Conversely any simple collection of such intervals with specified coverage determines a literal tournament with the specified score vector. Coverage δ_j=1 for every cut corresponds to a partition into consecutive spine intervals; there are 2^(n−2) such boards in this ordered representation (not isomorphism classes and not all labeled boards). At excess one only two adjacent cuts have coverage two.

Enumerate every interval collection by a cut sweep, with a multiset of active starts. At vertex i, choose any subset of distinct active starts to end there (one edge per start/end, not two), remove those starts, then append δ_i minus the number of remaining active starts copies of i. Reject negative counts; at the last vertex end every active interval, rejecting duplicate starts. Induction is a bijection with all simple upward arc sets having required coverage. The condition on sorted scores is already encoded by the profile. It is enough to enumerate even if some represented boards are reducible, since the strong cases are contained.

The exact integer characteristic-polynomial census:
- n=15, c3=13, 8,192 ordered boards. Maximum m=6 (eight boards).
- n=15, c3=14, 157,696 ordered boards. m counts 0:69752, 1:51136, 2:24848, 3:9136, 4:2368, 5:456; maximum 5.
- n=16, c3=14, 16,384 ordered boards. m counts 0:6600, 1:5300, 2:2648, 3:1140, 4:552, 5:120, 6:24; maximum 6.

Hence there is **no strongly connected GIT-unstable tournament at any order ≤16**. Seventeen is now the earliest possible order, not an asserted counterexample.

Replay algorithm for characteristic coefficients: B_0=I; C_j=A B_(j−1); p_j=−tr(C_j)/j; B_j=C_j+p_j I. Check exact divisibility and B_n=0; m=n−max{j:p_j≠0}, p_0=1. This is the exact Faddeev–LeVerrier computation. Signed 64-bit is sufficient here: B_j is an adjugate coefficient, each entry bounded by (n−1)! via the minor expansion; AB entry bounded by n!, trace by n·n!, all far below 2^63 for n≤16. The run checked c3 by tr A³/3, every cut-generated board, all coefficient divisions and the Cayley–Hamilton residual. The three decisive banks contain 182,272 boards. Additional audits through n=14 reproduce the earlier frontier but are not needed for the new exclusion.

## Source and peer links

- [Two-port named avoidance and score-square triangle incidence](https://github.com/eliottcassidy2000/abstract-structures/commit/90275bf4ad57e5e60f487c41e7928c9e72f1c8d4): the mixed incidence moment retains additional information; the spectral count bound here is deliberately only a triangle total.
- [Nine-site triangle packing root threshold](https://github.com/eliottcassidy2000/numerology/commit/1cbd2ae95baa9974a4a487f56d38451c0d9f4f9e): a finite first root obstruction is a different threshold from adjacency Jordan multiplicity; both require explicit physical carriers.
- [Score-preserving triangle reversal and physical carry fence](https://github.com/eliottcassidy2000/translations/commit/55ee41323939d56d88ff3b52d10bfd2db363f24c): retaining the cut profile instead of the individual orientation is a controlled compression, here sufficient for exhaustive near-minimum triangle enumeration.
- Peer [virtual-clan signed feedback normal form](https://app.slack.com/archives/C0CR5PHT4LR/p1798456481957299) shows the algebraic cancellation needed when the zero frame exceeds half the sites. Our bound gives a separate necessary combinatorial regime where that cancellation must occur, and excludes the first candidate orders without assuming the virtual frame is coordinate.

Next: at n=17, r≤8 and c3≤21, so score excess up to six remains. The cut-sweep strategy needs a larger bank or a uniform structural estimate; no unrestricted strong conjecture, Chan–Pak or Moore57 proof is claimed.
