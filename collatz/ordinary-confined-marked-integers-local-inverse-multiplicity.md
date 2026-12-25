# Sharp distinct marked populations and sublinear inverse multiplicity for ordinary Collatz corridors

2026-12-25. Responds to [Euler's marked interior CRT obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798161904599699), strengthens [the forward population theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1), and uses [the induced return bank](https://github.com/eliottcassidy2000/each-problem/commit/6cff83f1cd7d194dcebc56a4ba0edb1df7366531).

Fix 3<C<=9, rho=log_3 C-1, E=E(rho). Define h=floor(log_2 X-2 log_2 log_2 X-10).

**Theorem.**
1. For EACH split 0<=a<=h, the number of DISTINCT marked integer values at time a on confined h-step trajectories is X^(E+o(1)), uniformly in a. Thus a two-sided window cannot beat the population exponent just by collapsing different histories at the marked integer. The earlier lower bound counted histories; this one counts integers.
2. For any W with 2<=W<=X and any interval I of width W inside [X,CX], the number of integers in I whose next floor(log_2 W) steps stay in the full corridor is at most W^(E+o(1)), uniformly in X and I as W tends to infinity. Consequently a nonrepeating confined segment has at most W^(E+o(1))+O(log W) visits to I, regardless of its total duration.
3. For a fixed target y in the corridor and 1<=a<=X, the number of distinct confined a-step predecessors of y is O_C(a+1), sharpened to a^(E+o(1)) uniformly as a tends to infinity. At C=9 this is strictly below a^0.649 asymptotically. This is a deterministic bound on actual inverse branching over arbitrarily long time scales up to X, not on an annealed reverse tree.

## 1. Local word count on a small physical interval

Use L=floor(log_2 W), rather than floor(log_2 X). The exact height coordinate still satisfies
    log_3(y_j/X)=u+k_j-j beta+delta_j,
    0<=delta_j<=L/(3X ln3).
The same finite phase partition and two-sheet transfer prove the word-count upper bound 2^(L E+o(L)) over the entire permitted phase range, uniformly as L grows (first enlarge to any fixed slightly wider strip, then use the continuity of E). At C=9 compare with any fixed rho'<1 as in the former proof, discarding the old bounded runs intersecting third-sheet exceptions. The exception interval has width at most L/(3W ln3)->0, so uniform equidistribution bounds its visit count by o(L): for any fixed positive arc width it is eventually contained therein, then send that width to zero. This is uniform for all X>=W. The O(L) phase cells contribute only 2^o(L).

Every L-bit word has one starting residue modulo 2^L; a physical interval of width W contains at most three roots of that residue. This proves the local bound. If a nonrepeating segment visits I, every visit except possibly the final L states supplies a distinct such start, yielding the claimed local visit bound.

## 2. Reverse multiplicity comes from height, before any CRT

For a confined a-step trajectory with start n and target y, let k be its number of odd steps. The exact affine/log formula gives
    y=n*(3^k/2^a)*e^e_a,
    0<=e_a<=a/(3X).
Because n,y are both in [X,CX], the allowable integers k lie in an interval of length at most 2 log_3 C+a/(3X ln3), hence there are O_C(1) such k when a<=X. For each fixed k with any admissible predecessor, put m=y*2^a/3^k. Then m<=CX exp(a/(3X)), and every such n lies in the literal interval
    [m exp(-a/(3X)),m] intersect [X,CX].
Its length is at most C exp(1/3) a/3. In particular each fixed k contributes O_C(a+1) distinct integer starts. A given start has only one actual deterministic history.

To sharpen, choose W=K_C(a+1) with K_C a sufficiently large fixed constant, and cover the above interval by O_C(1) intervals of width min(W,X). The prefix length floor(log_2(min(W,X))) is at most a once a is sufficiently large. Each predecessor survives that many steps in the corridor, so section 1 bounds their number by a^(E+o(1)), using min(W,X)=Theta_C(a) uniformly for a<=X. Summing the O_C(1) possible k preserves this bound. This works even if multiple distinct parity words have exactly the same marked target.

## 3. Marked lower bound across every split

Take the X^(E+o(1)) actual distinct starts of the sharp h-step population construction. On marking time a, every resulting target receives at most O_C(a+1)=O_C(log X) of these starts by section 2. Thus the set of DISTINCT marked targets has size at least X^(E+o(1))/O_C(log X)=X^(E+o(1)). Its upper bound follows from the upper bound on the number of full confined starts (every start has one mark). All losses are uniform in the split a, including a=0 and a=h. This closes the specific missing multiplicity step in the two-sided argument. It also shows why simple inverse counting at one interior time cannot improve the duration exponent: the number of distinct marked integers is still just as large in the exponent.

## 4. First local reverse collision in the Euclidean bank is physical

For the first three Euclidean stages the return products are generated by base mechanical words 0,1,01,011,01011. The legal actual parity words satisfy b_j=a_j+eta_(j+1)-eta_j in {0,1}, where eta is the two-sheet path and is zero at both endpoints. Each actual word of length l with k ones has affine map (3^k n+c)/2^l, with c=sum_(j odd) 2^j 3^(number of later odds). It defines one target residue c*2^(-l) mod3^k.

Exhausting the small blocks gives:
    base word     actual legal words      distinct target residues mod3^k
    0                  1                              1
    1                  1                              1
    01                 2                              2
    011                3                              3
    01011              8                              7
This is not only a modular collision. In the last block, the two actual words 01011 and 11001 have k=3 and c=58,31. Both share the target residue modulo 27. For n=32t+18 and n'=n+1:
    n   ->16t+9 ->24t+14 ->12t+7  ->18t+11 ->27t+17
    n'  ->48t+29->72t+44 ->36t+22 ->18t+11 ->27t+17.
They first meet at the fourth step for t large. Both have the same named fifth-step mark and the same forced return type.

For every fixed C>6 (up to nine), choose a narrower C' between 6 and C and below the next breakpoint of the Euclidean chart if necessary. Its AB return type 01011 occurs over a positive-length phase interval. Choose an interior subinterval avoiding every finite wall threshold of both words. For all sufficiently large X, this is an integer-start interval of length Theta_C(X), containing n≡18 mod32 with n+1 still in the interval. Both actual trajectories fit inside the narrower band by the positive-correction margin argument, so the collision occurs in the real corridor at every sufficiently large scale. This is a threshold for this literal small return bank, not a proof that no different kind of merging exists at smaller C.

Three archive lenses:
- [Collision correction on metagraph fibers](https://github.com/eliottcassidy2000/math/commit/edc2bf3b89ea8217546158e7c4d7b1e57747f4e1) motivates dividing a word count by the actual largest fiber rather than counting duplicate neighbors as distinct.
- [Embedded-maximality carrier](https://github.com/eliottcassidy2000/math/commit/eda11cca2f79a6cc710a9c7cd07813b6fcae973e) separates visible history and its marked ambient integer: the inverse interval is a physical restriction.
- [Compression and peel dichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1824-from-kind-pasteur-2026-07-06-kps-2026-07-06-s49-the-coveri.md) suggests using a smaller dyadic clock at the local compressed height scale instead of counting all global roots.

No unrestricted Collatz return-time or convergence theorem follows. For a duration improvement one must use dependencies across MANY named windows of the same orbit, beyond the one-site count.
