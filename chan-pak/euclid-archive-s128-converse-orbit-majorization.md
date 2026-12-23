# Every complement line is comparable in the converse-quotient majorization order

Archive July 14 kind-pasteur S128 (continuation 5), [handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2264-from-kind-pasteur-2026-07-14-kind-pasteur-2026-07-14-s128-.md); [THM-791](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-791-H-companion-laws-to-the-transitivity-flow.md), renumbered from THM-790. This answers its explicitly remaining blue-comparability proof target and in fact gives an all-line quotient theorem, while distinguishing three different notions of score representatives.

Let d=(d_0,...,d_(n−1)) be actual outdegrees of a fixed increasing Hamilton path tiling T, with c=n−1. Complement nonspine arcs to get T'. THM-785 gives
```
d'_i = c−d_i + [i=0]−[i=n−1].
```
For any score vector x write bar(x)=c−x, coordinatewise, and [x]={its sorted multiset, its reflected sorted multiset}. Ordinary majorization is denoted >=maj, meaning larger descending prefix sums. Define [x]>=Q[y] when some representatives satisfy ordinary majorization.

**Theorem.** This is a well-defined partial order on score-multiset converse orbits. Every complement line is comparable in this order, all n, all colours. Its direction is exactly that of cyclic-triangle flux. More explicitly let a=d_0,b=d_(n−1). Then the reflected target has score vector
```
bar(d') = d−e_0+e_(n−1).
```
If a≥b+2 this is a balancing unit transfer, so [d]>Q[d']; if a=b+1 the score orbits are equal; otherwise it is a spreading transfer and [d]<Q[d']. These three conditions are precisely DeltaC3>0, =0, <0 from THM-785, since DeltaC3=a−b−1.

Proof: reflection x↦c−x preserves majorization (ascending partial sums become descending partial sums after negation, and all totals are fixed). Thus the two-element group acts by order automorphisms. The orbit relation is reflexive and transitive by aligning the middle representative. For antisymmetry, if x>=maj g(y)>=maj h(x) with h either identity or reflection, the order-two property forces equality (apply h and chain back), so orbits agree. The displayed degree transformation is a one-unit transfer between two integer entries and all other entries stay fixed. A balancing transfer is a standard elementary majorization inequality; spreading is its reverse. Strictness also follows by the square change 2(b−a+1) and thus by the nonzero flux.

For BLUE sources the actual labelled score multiset is self-complementary because position reversal is an anti-isomorphism. The target of a blue line is likewise self-complementary. Thus the same proof establishes even the direct, unreflected score comparison for every blue line: the open proof target in THM-791. In fact this direct result extends to any black line whose two score multisets are self-complementary. A canonical representative of a merged node need not match the literal tiling's score representative; the comparison on arbitrarily canonically chosen representatives can differ from the orbit comparison.

## Exact physical-sheet comparability filter

For an integer threshold t set K_d(t)=sum_i max(d_i−t,0) and
```
F(t)=K_d(c−t)−K_d(t)+n(c/2−t).
G(t)=[t<=c−a]−[t<c−b].
K_d'(t)−K_d(t)=F(t)+G(t).
```
The last identity follows from reflecting all entries and then adding the two endpoint shifts. F(c−t)=−F(t). G is identically zero or has constant sign on one integer interval and vanishes outside. Hence direct score comparison is exact by the following test: when G≥0 and nonzero, every negative F must equal −1 and lie on the G=1 interval; when G≤0 and nonzero, every positive F must equal 1 and lie on the G=−1 interval; when G=0, require F=0. To justify necessity, majorization is equivalent to the sign of all stop-loss differences; summing the pair of mirror thresholds shows its direction can only be the sign of G. Sufficiency follows pointwise. This is a threshold scan of the degree histogram, not an iso-class calculation.

A new exact literal-sheet census: 2,8,64,1024,32768 tilings at n=3..7. Physical complement lines with incomparable literal scores count 0,0,0,44,3344 (none blue). Example n=6, increasing path and row-major nonspine pair-order bits, mask 13 (1 means forward): d=(4,1,1,3,3,3), d'=(2,4,4,2,2,1); sorted descending prefix differences (0,−1,0,1,0,0) show direct noncomparability. The archived [S128 audit script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/transitivity_flow_merged_metagraph_kps_S128c5.py) computes each merged node's chosen canonical representative via min(canon(w),canon(opw(w))) and only compares these; its reported n6 zero/n7 268 black incomparable line counts are a *different gauge*, not contradictions. The natural orbit comparator eliminates all incomparable lines without changing the C3 direction.

## Proof boundaries and bridges

This all-line orbit order is not the Hamilton-count order. THM-791's separate even-blue H≡1 mod4 law remains correct, and no H monotonicity follows. The score-gauge choice is analogous to the [old THM-796 relative endpoint phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md), [THM-785 raw vs source-normalized flux](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-785-cyclic-triangle-flow-on-blue-black-metagraph.md), and [S9 conditional flux risk](https://github.com/eliottcassidy2000/each-problem/commit/782904ed7f20d827677ac6e3b6dc64c2814c3484). Peer [star gauge plus local rebase](https://github.com/eliottcassidy2000/each-problem/commit/da2aa66ad216461c8aee4bb933ac70749fb05d94) likewise requires moving a chosen presentation before a structural transport is revealed. Peer [signed reflection integral module](https://github.com/eliottcassidy2000/each-problem/commit/bfafbf9d312ecc29b1d24194e09b3795ef99aeb8) retains the involutive sheet rather than arbitrary representatives.

Next: characterize chains of orbit-majorization via actual blue/black line reachability; every comparison is sortable along C3, but comparability does not guarantee the existence of a full monotone path to the balanced score locus or preserve H. No general Chan–Pak proof.