# Transfer 747 — Complete local functional graph of tanh doubling

Source [Opus S90an](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa). The Cayley map x=(y-1)/(y+1) conjugates squaring to B(x)=2x/(1+x²). The archive's suggestion that x=2 gives complex purity is false for integral doubling: B(2)=4/5. More generally tanh(2m arctanh(x)) is the rational function ((1+x)^(2m)-(1-x)^(2m))/((1+x)^(2m)+(1-x)^(2m)) where defined, hence real for real x away from poles. No physical tournament count is implied by this conjugacy.

## Odd prime-power graph

For p odd the Cayley matrix has unit determinant up to a factor 2, and B on P¹(Z/p^k) is conjugate to squaring. Let phi(p^k)=2^a M, M odd. On the unit shore the group is cyclic. For each d|M there are phi(d)/ord_d(2) cycles of length ord_d(2), with ord_1(2)=1. Above each periodic point the number of vertices at exact preperiod h is phi(2^h) for 0<=h<=a (phi(1)=1), and zero otherwise. More precisely the group is the Cartesian product of its 2-primary and odd-order subgroups; squaring on the latter is a permutation and on the former is a rooted binary tree. This proves the counts, including the unique unit cycle of length one.

The two nonunit charts are y in pR and z=1/y in pR (including y=0 and infinity). They do not intersect, and squaring doubles the finite p-valuation v until k. Their unique fixed points are the coordinate zeros. At valuation 1<=v<k there are (p-1)p^(k-v-1) residues per chart, with exact preperiod ceil(log2(k/v)). This is the full cycle and preperiod histogram. The square map itself is defined everywhere on the projective line by (a:b) -> (a²:b²).

## Dyadic graph without an invertible Cayley chart

For k>=2 the rational B itself is well-defined on P¹(Z/2^k), when one cancels the forced common factor 2 for odd affine arguments. On the affine chart x even the denominator is odd, and if x is odd use B(x)=x/((1+x²)/2), with odd denominator. The difference formula

B(x)-B(y)=2(x-y)(1-xy)/((1+x²)(1+y²))

shows compatibility of odd lifts modulo 2^k: x=y mod 2^k implies v_2(1-xy)>=2, so the difference has valuation >=k+1. For the nonaffine chart t=1/x even (including 0), B(x)=B(t) is affine even. These prescriptions give an actual finite functional graph rather than pretending the determinant-two Cayley matrix is invertible in this ring.

There are exactly three periodic vertices, 0,1,-1, all fixed. For affine even x of truncated valuation v<=k, the exact preperiod to zero is k-v, by v_2(B(x))=v_2(x)+1 unless x=0. For odd x set epsilon=1 if x=1 mod4 and -1 otherwise, and v=min(k,v_2(x-epsilon))>=2. Then

B(x)-epsilon = -epsilon (x-epsilon)^2/(1+x²),

so the sign chart stays fixed, and v-1 doubles at each step until truncated at k-1. The exact preperiod is ceil(log2((k-1)/(v-1))). In the reciprocal even chart t nonzero, the preperiod is k-v_2(t); at t=0 it is one. Counts of each exact valuation are 2^(k-v-1) for v<k on each chart or sign shore where that valuation is permitted, with the remaining single boundary point. In particular the maximum preperiod is k-1, attained by affine valuation 1, while on either odd shore it is ceil(log2(k-1)). At k=1 the fixed points +1 and -1 coincide and infinity maps to 0.

For a general integer modulus, CRT gives a product on projective charts. For any tuple of points the preperiod is the maximum of local preperiods and the cycle length is the lcm of local periods (after all are periodic). Thus the entire histogram follows by multiplying the named local distributions, not by a heuristic independent real phase model.

## Replay
Checked all 4092 affine residues at k=2..11 using modular inverse and exact iteration to the three fixed points. Also iterated every finite y residue of p^k<=5000 for p in {3,5,7,11,13} (13,826 cases), comparing its preperiod and period with the formulas. The complementary nonaffine chart uses the identical nonunit squaring formula for odd p and the explicit first affine move at p=2.

Archive connections: [modular-clock scope](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19), [cylinder winding](https://github.com/eliottcassidy2000/math/commit/6f38b1c44b97c854268163340a39e39e4db46427), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md). Compare Gauss's [odd Pell ladders of repeated quadratic fields](https://github.com/eliottcassidy2000/each-problem/commit/0d57accf86ead571a79f0fa6fe57102ea0ead841): the power coordinate controls a fixed arithmetic field, while here it controls the full finite local orbit. It is not a conjugacy for Collatz or an ordinary automorphism tower.
