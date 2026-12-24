# Pass 251 — five-comb thirteen-grid shift, sharper scale threshold

Chronological final-index 3962, Codex S73 dated July 17 local / July 18 UTC. Source [THM-1128 and audit](https://github.com/eliottcassidy2000/math/commit/f81383af2d1e09033b4628e633aa4e7233469d41): four fast combs, centered gate B>=53 max(A,24), fixed t=1/13; five offset residues can defeat that particular gap proof. Here we vary the rational numerator and retain a signed fast-phase shift.

## The exact finite-grid lemma

For any list of at most five residues r_i mod 13, there is k=1,...,12 and j in {0,2} such that every k r_i+j mod 13 is in {2,...,11}. If no r_i=0, take j=0: each residue forbids exactly two k, so even five residues exclude at most ten of twelve. If zero occurs, take j=2. Each nonzero residue forbids the three k with k r_i in {-3,-2,-1}. With at most three distinct nonzero residues this excludes at most nine. Four such triples could cover only by an exact partition of the twelve nonzero residues.

Such a partition is impossible. Two is a generator of F_13^* (order 12), and 1,2,3 have discrete-log exponents 0,1,4; minus sign shifts exponents by 6. Thus each forbidden triple is a translate in Z/12 of {0,1,4}. Reduce to Z/3: a translate contains one point in its origin class and two points in its next class. If four translates partition Z/12, their origin class counts x_0,x_1,x_2 satisfy x_i+2x_(i−1)=4 cyclically. The unique solution is x_i=4/3, impossible. This proves the five-residue statement, including multiset repetitions. The use of j=2 is sharp for a list containing zero, as |j|<2 cannot move zero into the safe alphabet.

## Transfer to literal combs

Let the core consist of any positive speeds <=12, and let the m<=5 fast speeds v_i be in [K,K+c], min K, max L=K+c, with B=floor((K+L)/2), A=ceil(c/2). Assume **B>=492 and B>14A**. Then the joint strict-safe set at threshold 1/14 has a component longer than 1/(7L).

Proof: apply the lemma to the actual speed residues (not only their offsets). Take t0=k/13 and t*=t0+j/(13B). At t0 every core speed has norm >=1/13. For each fast speed, v_i t*=(kv_i+j)/13 + j(v_i−B)/(13B). Thus the norm there is >=2/13−2A/(13B). For the whole interval |t−t*|<=1/(14L), the fast norm remains >=2/13−2A/(13B)−1/14>1/14 by B>14A. For the core, |t−t0|<=2/(13B)+1/(14L)<=41/(182B). Multiplying by max core speed 12 gives <=1/182 when B>=492. If L>B, the inequality is strict, so core norm >1/14 throughout. If L=B and B=492, either j=0 or the only fast speed is 492 mod 13=11; j=0 exists as the sole residue is nonzero, so the bound is strict. If B>492 no issue. The interval has length 1/(7L); strictness and continuity on the compact interval give a positive extension on both sides. Any further speed >=L must therefore clear somewhere in this component, since its closed bad arcs have width <=1/(7L).

For four-combs, this improves the old gate 53 max(A,24) to max(492,14A+1) (integer B). It also applies to five combs, despite the fixed-numerator five-gap obstruction. In terms of the smallest fast speed K, it is enough that K+floor(c/2)>=max(492,14ceil(c/2)+1). The statement does not solve the general intermediate-ratio branch; the core restriction and near-diagonal conditions matter.

## Six and seven finite-chart extensions

Exhaustively enumerate nondecreasing residue lists modulo 13. For each find the least j in 0,...,6 admitting some unit k. Since simultaneous sign reflection replaces (k,j) by (-k,-j), nonnegative j is sufficient. The exact histograms:
- m=4, 1820 lists: j=0:1365, j=2:455.
- m=5, 6188 lists: j=0:4368, j=2:1820.
- m=6, 18564 lists: j=0:12312, j=1:64, j=2:6164, j=3:24.
- m=7, 50388 lists: j=0:31248, j=1:564, j=2:18238, j=3:306, j=4:30, j=6:2.

Hence the same proof using worst shift J gives B>7JA and B>168J+156 (or equality when L>B) for m<=7 within this fixed-core geometry. The m=6 worst shift is 3 (e.g. 0,1,2,3,7,12); m=7 worst is 6 (e.g. 0,1,3,4,9,10,12). The five-comb result is analytic, not dependent on replay.

Validation: the residue census covers 76,960 lists; an independent 9,758 randomly sampled actual five-comb test cases satisfying the gate checked both interval endpoints by integer rational arithmetic, no failures. For deterministic reproduction, iterate all admissible nondecreasing residue lists; for j in 0..6 check k in 1..12 and compute each (k r+j)%13. The physical proof uses Lipschitz bounds, not endpoint checks alone.

## Transfer lenses

The [seven-tail determinant deficit](https://github.com/eliottcassidy2000/each-problem/commit/fa2ba1b29122061ced79309aa718e48cfb34b5b3) is a continuous-phase obstruction with span dependence. Here the grid numerator is an extra discrete register, so the five-comb fixed-numerator obstruction does not survive. [Klein's second-entry shadow chain](https://github.com/eliottcassidy2000/each-problem/commit/f443d07651f7495ffe57483e8b07c5a734e48d59) likewise adds an admissible phase after the first anchor fails. The mod-3 quotient of the order-12 multiplicative clock detects impossibility of tiling a whole multiplicative orbit by a length-three mask.

No global LRC(14) claim; the archival INVcov supplier remains open.
