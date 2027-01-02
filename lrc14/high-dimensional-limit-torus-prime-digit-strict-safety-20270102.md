# S160 — Prime-digit strict safety of high-dimensional physical limit tori

Read the two actual S160 [history miner](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_holistic_history_miner_codex_s160.py) and [lineage synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_holistic_lineage_synthesis_codex_s160.py), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-holistic-lineage-synthesis-codex-s160.md), log L47636–47707. Its proposal to glue the counting, modular, physical and harmonic charts becomes concrete here. A single named prime-digit certificate settles every high-dimensional connected subgroup carrier, with explicit margin stronger than 1/14. This complements the height-free Fourier-support and limit-subgroup approach: it is a new sufficient geometric condition, not an assumption of independent runner phases.

## Theorem

Let H be a connected closed subgroup of (R/Z)^13 of dimension d≥7. Suppose each coordinate character is nonzero on H (equivalently, each coordinate projection is onto R/Z). Then
```
max_{x∈H} min_i ||x_i|| ≥ 1/13 > 1/14.
```
Thus a physical limit subtorus of such dimension cannot be a zero-strict-clearance obstruction for thirteen moving runners, regardless of prime divisibility of its coordinate characters.

### 1. Named integral character coordinates

Use an isomorphism H≈T^d. The thirteen coordinate characters are integer row vectors a_i∈Z^d, each nonzero. They generate Z^d: the restriction of the ambient character group to H is surjective, or equivalently the integer matrix of the embedding has all nonzero Smith factors one. Reducing mod13, the thirteen rows span F_13^d.

For p=13 write a_i=p^{e_i} b_i with b_i nonzero modp and e_i the minimum valuation of the coordinates. Put E=max e_i, and seek y=Y/p^(E+1) in T^d by choosing the digits of Y starting at the least significant digit. The coordinate for row i is
```
a_i·y = b_i·Y / p^(E+1−e_i).
```
Choose the digit at position h=E−e_i to control the highest numerator digit of that phase. All earlier chosen digits give a fixed offset, all later digits do not affect this coordinate. As the h-th vector digit u varies over F_p^d, the phase takes p equally spaced values, determined by the nonzero functional b_i modp.

At threshold 1/p, the open forbidden arc has length 2/p. Among p equally spaced values any translate has at most two values in that open arc. At h=0 its offset is zero, so the only forbidden value is zero. Hence each row in a digit layer forbids at most two affine hyperplanes, or one homogeneous hyperplane at the first layer.

### 2. High rank provides the needed slack

Let s be the number of rows divisible by p (e_i>0). Their reductions vanish, but the remaining 13−s rows span dimension d, so s≤13−d≤6.

If s=0, all constraints occur in the first digit: at most thirteen homogeneous hyperplanes over F_13 cannot cover the whole vector space. Indeed each has size p^(d−1) and all contain zero, so their union has size at most 1+13(p^(d−1)−1)<p^d. Choose a digit outside and all phases are at least 1/13 from the integers.

If s>0, every digit preceding the final digit has at most s≤6 constraints. At most 12 affine hyperplanes are forbidden, fewer than p; their union has measure ≤12/13, so a feasible next digit exists. Empty layers are free. These choices satisfy every positively divisible character.

At the final digit the 13−s unit-character forms span F_13^d. Pick d independent rows; their linear values form independent coordinate parameters for the digit. For each selected row exclude at most two values, leaving a set of at least eleven permitted values. Sample uniformly from their product. Each other unit-character form is a nonzero linear combination of these d values. Conditional on all but one variable having nonzero coefficient, at most two values of that remaining variable are forbidden, so its failure probability is at most 2/11. There are only 13−s−d≤5 such remaining constraints. Union bound gives total failure probability ≤10/11<1, yielding a feasible final digit. All earlier layer constraints remain satisfied. This proves the theorem with a finite physical p-power chart and no real approximation.

## A broader valuation-layer gate

The same digit argument works at threshold 1/14 for any prime p in {2,3,5,7,11,13}. For p≤7 each layer phase grid can have at most one weak-or-strict forbidden value: its closed forbidden arc has length1/7≤1/p, and equality at both endpoints is impossible on a p-power grid (denominator14 is never a pure p-power). At the first digit only zero is forbidden. Therefore:
* highest-content layer of at most p rows is always satisfiable, by the homogeneous hyperplane count;
* every lower layer of at most p−1 rows is satisfiable by affine union bound. If exactly p single forbidden hyperplanes occur but two normals are nonproportional, their intersection makes the union bound strict, so that layer also passes;
* for p=11 or13 the lower-layer straightforward cap is floor((p−1)/2), with the same highest cap p. The strong 1/13 threshold and d≥7 improve this by independent-coordinate conditioning as proved above.

The content depths here refer to divisibility of the actual named characters in the marked dual lattice, not an arbitrary displayed basis: a unimodular change preserves each depth. This supplies a checkable extension to rank-one physical speed sets as well, though many difficult rows fail these sufficient layer conditions.

## Exact finite replays and scope

A literal digit search tested 360 coefficient banks (60 per prime, d=2 or3) satisfying the broad layer caps; every final phase passed integer threshold tests at all 13 named positions. Also 280 generated full-rank banks (40 per dimension d=7,...,13, including varied contents e≤4) passed the strong 1/13 threshold, with smallest margin exactly 1/13 and denominators up to 13^5=371293. These are illustrative exact replays of the proved digit construction; the rank theorem is analytic and finite for arbitrary integer coefficients, not inferred from the tests.

The result narrows a limiting-subgroup strategy: if an unbounded primitive sequence were to approach a connected zero-clearance limit with distinct nonzero coordinate characters, that limit would have dimension at most six. The lower-dimensional obstruction still requires actual geometry; this does not establish that all dimension2,...,6 subtori are safe, or even that such bad limits cannot occur. It does provide a uniform explicit clearance margin 1/182 above 1/14 in every dimension≥7 carrier, making the recently developed height-free sparse harmonic localization applicable there. This is a glueing theorem for a specified part of the physical carrier space, not an unrestricted LRC14 proof.
