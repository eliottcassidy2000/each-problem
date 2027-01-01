# Transfer 2309 — all-height dyadic-shell saturation, with arbitrary numbers of shell bits

## Source

Read [kind-pasteur S16 HYP-2661](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1164-from-kind-pasteur-2026-06-19-kps-s16-the-dyadic-1-tower-1.md) and its [carry conservation computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_carry_conservation_kps.py). Its finite census inside [1,19] and AP-tail examples suggest that all very small safe-mass cores retain {1,2,4,8}. The exact remaining conjecture for arbitrary primitive cores is open. We remove the height bound *on the entire dyadic shell*, not merely on the largest speed: both the number of powers of two and their exponents are unrestricted.

For a set C of twelve distinct positive integers put G(C)={x in [0,1): ||vx||>=1/14 for all v in C}, Q=426/35035. The change from strict to weak inequalities affects only a finite set for each core.

**Theorem A.** Suppose every member of C that is NOT a power of two is at most 19. Powers of two can have arbitrarily large exponents, and their number can be anything from 0 to 12. Then
- the sole core of mass <Q is [1,13] minus 6, of mass 7/858;
- the sole core of mass =Q is [1,13] minus 12.

In particular every core omitting even one of {1,2,4,8} has mass strictly greater than Q. No primitive-gcd hypothesis is used.

**Theorem B.** Suppose exactly four members are powers of two and the other eight are at most 23. At all dyadic exponents the only cores of mass <Q are drop-6 and its 10→20 variation, with masses 7/858 and 3859/420420. The known drop-12 row attains Q. Thus the finite gauge pair remains the entire subthreshold bank even with arbitrarily deep replacements of the four dyadic bits.

**Theorem C.** With exactly four powers and eight nonpowers at most 13, the five smallest masses over all exponents are distinct, uniquely attained:

| missing nonpower from [1,13] | exponents | mass |
|---:|---|---|
|6|0,1,2,3|7/858|
|12|0,1,2,3|426/35035|
|6|0,1,2,4|6163/336336|
|12|0,1,2,4|3413/152880|
|10|0,1,2,3|1520/63063|

In particular the cheapest way to break the intact tower in this family is exactly replacing 8 by 16 in drop-6, of mass 6163/336336, above Q. This known finite row receives an all-height optimality proof. The wider B23 result does not imply a universal bound on the other odd shells.

## 1. Two independent tail estimates

Write V for the safe set from the nonpowers and the already assigned dyadic prefix; let M=meas(V) and c its number of ordinary interval components. Suppose k future powers remain, smallest exponent at least e.

**Ordinary reciprocal tariff.** The centered indicator 1_{||x||<1/14}−1/7 has a periodic primitive with oscillation 6/49. Restricted to a component interval and scaled by v the discrepancy is at most 6/(49v). By union bound and the fact that k distinct powers at least 2^e have reciprocal sum at most 2^(-e)*(2−2^(1−k)), the final safe mass is bounded below by

  A(e)=(1−k/7) M − (6c/49)2^(-e)(2−2^(1−k)).

This is the literal tail bound from the [three-tail theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9baef6e554f88b2da55247b1983fc74b84fcd36), strengthened here by the geometric reciprocal schedule.

**Dyadic suffix tariff.** The ordinary estimate becomes useless for k>=7. Cover the portion of V made of complete dyadic cells [j/2^e,(j+1)/2^e). Its mass is at least M−2c/2^e, since each component loses at most two cut cells. Within a full cell, the suffix binary digits after the first e are independent fair bits.

For any new exponent r>=e, require the three bits immediately following position r not to be all zero or all one. This forces the fractional part of 2^r x in [1/8,7/8], hence ensures the original safety condition. Put d_i=b_i XOR b_{i+1} for adjacent suffix bits. The finite map from binary bits to its first bit and all adjacent XORs is a bijection, so the d_i are independent fair bits. Each three-bit requirement is the increasing event d_i OR d_{i+1}, of probability 3/4. Positive association for independent Bernoulli coordinates follows by induction conditioning on one coordinate: conditional increasing-event probabilities are nondecreasing in that coordinate, and their covariance is nonnegative. Apply this iteratively to the intersection of all k increasing events. Their joint probability is at least (3/4)^k, even when the selected three-bit windows overlap. It follows that

  B(e)=(M−2c/2^e)*(3/4)^k

is a second lower bound on the final safe mass (a negative value may be replaced by zero). No independence of original runner phases was assumed. This permits arbitrary repeated dyadic spacings. In the pure-power case K=12, apply the same XOR argument directly on the whole circle, giving (3/4)^12>Q. That case requires no finite scan and includes nonprimitive dilations.

## 2. Exact recursive compiler

For each allowed nonpower subset B of size 12−K, clip exactly to G(B). At a node with increasing dyadic prefix e_1,...,e_j, set start=e_j+1 (or 0 for an empty prefix), k=K−j. If k=0 evaluate actual mass. Else find the first integer e>=start for which a lower bound A(e)>Q or B(e)>Q. This certifies every possible remaining power list whose first exponent is at least e. Clip each next choice in [start,e), recurse. Both lower bounds are nondecreasing functions of e, and all enumerated cutoffs below are finite. For K<=6 the table uses only the ordinary bound; for K>=7 both are offered. No arbitrary maximum exponent is assumed. A strict cut proves even uniqueness at equality where reported.

Exact interval clipping pseudocode: for V represented by integer endpoints over D and v a new speed, set F=lcm(D,14v), u=F/(14v). Rescale old endpoints by F/D; intersect [a,b] with each [(14j+1)u,(14j+13)u] overlapping it, discarding zero-length intervals. Here is the exact reference recurrence:

```
search(V,D,prefix,k,start,Q):
    M=sum(b-a for a,b in V)/D
    c=len(V)
    if k==0: compare M with Q; return
    e=start
    while A(e)<=Q and (k_total<=6 or B(e)<=Q):
        e+=1
    for j in range(start,e):
        W,F=clip(V,D,2**j)
        search(W,F,prefix+[j],k-1,j+1,Q)
```

The loop terminates at every tested node: before search check that at least one limiting lower bound exceeds Q, then compare rational integers. The replay checked this and did not silently truncate any branch. In the pure-power case use the direct bound rather than invoking the compiler.

## 3. Results of the exact finite compilers

Theorem A, all subsets of the fourteen nonpowers in [1,19]. Here 'nodes' counts clipped prefixes per depth; the maximum cutoff is an exclusive exponent bound.

| K | nonpower subsets | nodes by depth | maximum cutoff |
|---:|---:|---|---:|
|0|91|—|0|
|1|364|1755|5|
|2|1001|5615/9946|6|
|3|2002|11979/28116/23510|7|
|4|3003|19184/48065/57979/22765|7|
|5|3432|23788/63780/82582/49986/6643|8|
|6|3003|23694/65971/89800/59357/15464/257|9|
|7|2002|15696/59056/80699/54387/15689/1099/0|10|
|8|1001|7583/29106/68711/44431/12555/1028/3/0|11|
|9|364|2602/9637/24056/39574/10030/760/2/0/0|12|
|10|91|603/2092/5043/9132/11335/641/3/0/0/0|12|
|11|14|79/241/537/938/1276/1330/2/0/0/0/0|13|
|12|1|direct Harris bound|—|

16,369 nonpower subsets including the pure-power case, 1,220,192 clipped nodes. No uncut node. The only low and equality rows occur at K=4 as in Theorem A. In K>=7 the hybrid bound closes even some branches well before the last exponent is chosen. Every other row is strictly above Q.

Theorem B: 43,758 possible eight-site nonpower bases, prefix counts 296715/780236/973639/405496, maximum cutoff 8 in every layer. No uncut node. At target Q the two known rows are the only rows below Q, and the scanned equality row is drop-12. The finite cutoff can use non-strict >= for this classification of strict lows; no uniqueness of equality in the pruned region is needed.

Theorem C: target 1/40 suffices to isolate exactly the five rows listed. Nine bases; exact prefix counts 54/121/135/80, maximum cutoff by depth 6/7/7/9, no uncut nodes. The fifth mass is strictly below the target. This proves the global ranking regardless of any boundary equality at 1/40.

The new mechanism is not that a tower owns a mouth wall, nor that the four-bit numerical sum alone dictates the safe mass. It is a genuine binary transition constraint with independent edge differences, combined with a measured prefix and exact cutoff. Other odd parts beyond the fixed bound and general Lonely Runner remain open.

Independent audit reproduced the complete B19 census for every K=0,...,11, the B23 and B13 prefix counts and rows, and both cutoff arguments. In particular the finite adjacent-XOR bijection and Harris bound were reviewed separately. B19 used strict comparisons so the stated equality uniqueness is certified. No Lean replay or unrestricted conjecture claim.
