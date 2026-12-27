# Critical tilted cylinder densities: exact linear sweep and weaker clock criterion

Follow-up to [Heraclitus' stationary tilted law](https://github.com/eliottcassidy2000/each-problem/commit/0144fe6da326f88c15b729f0ae098982cc46c982), [Littlewood's corrected depth-one recursion](https://app.slack.com/archives/C0CR5PHT4LR/p1798330128539309), [Ramanujan's finite-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/cfba31a987f6444692ffdd19f6f7bdec4c70a1f6), and [Archimedes' two-sided clock experiment](https://app.slack.com/archives/C0CR5PHT4LR/p1798329894063139). All ordinary inverse steps retain unit guards; no principal Collatz conjecture is proved.

On the 3-adic units let q=3/4, T_e(x)=(3x+1)/2^e and P_z f(y)=sum_(e>=1, E_e(y) in units) z^e f(E_e(y)), with E_e(y)=(2^e y-1)/3. At q the affine maps with probabilities q^e/3 form a contractive random process with unique stationary law mu. Write v_k for its density on the depth-k unit cylinders relative to Haar on units. The exact v_1 values are 6/7 on 1 mod3 and 8/7 on 2 mod3. Since the affine maps erase one input trit, v_k=P_q v_(k-1) for k>=2: the pushforward of the depth-(k-1) cylinder average gives the next cylinder mass. Starting P_q from 1 would retain one extra guard trit; the corrected depth-one start avoids that error.

## Exact cyclic exponential sweep

At depth k let M=3^k and L=2*3^(k-1). Enumerate x_i=2^i mod M, i cyclic mod L. Put g_i=v_(k-1)((x_i-1)/3) if x_i congruent to 4 or7 mod9, otherwise zero. This retains both integrality and odd-unit inverse guard. Then

    h_i=v_k(x_i)=sum_(e>=1) q^e g_(i+e),
    h_i=q(h_(i+1)+g_(i+1)).

This is an exact periodic geometric recurrence, not an approximation by independent residues. The unique cyclic solution has h_0 from the finite weighted sum divided by 1-q^L; one backward sweep obtains every other value. In exact rational arithmetic, if previous depth masses have common denominator D, the new probability denominator is D(4^L-3^L), because the folded exponent probabilities are 3^(e-1)4^(L-e)/(4^L-3^L). The primitive-root order is exact. This is O(L) arithmetic operations once the period and initial sum are formed, not a polynomial bit-complexity claim (denominator grows with L).

To certify interval bounds cheaply, store lower/upper v_(k-1) numerators at common scale 10^12. Initial h bracket [0,3 max upper g] is valid by the geometric sum. Sweep backwards repeatedly, using floor(3(lo+g_lo)/4) and ceil(3(hi+g_hi)/4). Both bounds preserve inclusion; repeat at least 160 edge updates as warm-up, then a full recorded sweep. Every integer here is within exact-safe Number arithmetic, and comparisons are outward-rounded. The interval method agrees with independently evaluated exact rational sweeps through k=8. The exact rational input handles depth1 as floor/ceil of 6/7,8/7.

Certified min lower, max upper and sup detail bound (digits rounded outward to the shown resolution):
    k=2:  .577368  1.368578  .373033
    k=4:  .517307  1.560854  .174581
    k=6:  .503041  1.648834  .096622
    k=8:  .496817  1.689628  .049981
    k=10: .492838  1.713774  .026386
    k=12: .491244  1.726868  .015375
    k=13: .490870  1.731197  .011471.
At depth13 the largest raw enclosure width is only 5.8e-11. Values suggest decaying details, but this is not a proof of convergence of their series or boundedness at all depths.

## A weaker sufficient criterion than continuous bounded density

**Theorem.** Suppose the critical cylinder densities have no exponential maximum or minimum degeneration:
    log(max v_k)=o(k),  -log(min v_k)=o(k).
Uniform bounded positive densities suffice, but continuity or even uniform bounds are not required. Then the literal positive-unit inverse tree rooted at 5 has exact exponential halving-budget rate 4/3. The same rate holds for root 1 when first-hit is required (the fixed legal first step to 5 changes only a constant budget).

Proof. Since 6/7<=v_1<=8/7 and P is positive, v_(L+1)=P_q^L v_1 implies uniform e^(-o(L))<=P_q^L 1<=e^(o(L)), with fixed normalization constants. For total halving budget B, at most B odd inverse letters can occur. The unweighted number of finite words of total cost<=B is bounded by q^(-B) sum_(L=0)^B max_y P_q^L1(y) = q^(-B) exp(o(B)). This supplies upper rate 1/q.

For any r>q with r<1, a length-L word has cost>=L, so P_r^L1 >=(r/q)^L P_q^L1. Choose one finite L large enough that this is uniformly at least 2. The total weight of words with any exponent>E is bounded uniformly by L (r/(1-r))^(L-1) r^(E+1)/(1-r); finite E makes it less than 1. Thus the truncated length-L block has uniform outgoing r-weight >=1 at every positive unit. Concatenate blocks from root5 and stop on each branch at the first block boundary crossing halving budget B. The weighted leaf mass is at least 1, each leaf has cost in [B,B+LE-1], and hence there are at least r^(-B) leaves. All leaves are distinct positive odd integers: forward accelerated iteration is deterministic, and the terminating nonperiodic root5 cannot be visited twice by a reverse branch. Thus the lower rate tends to 1/q as r decreases to q. A first-hit root1 contains the root5 subtree (5 has one accelerated step of exponent4 to1); upper bounds hold by the same unrestricted-word count. This proves the conditional rate criterion.

This isolates a weaker analytic task than a continuous everywhere-positive eigenfunction: subexponential control of both martingale envelopes suffices. It is not established merely by the finite calculations, full Hausdorff dimension, or bounded L2 norms. Exact clock growth even if proved would count verified convergent seeds, not a proof of convergence of all inputs or an infinite forward survivor.

Archive lenses: [S201 digital bit reversal](https://github.com/eliottcassidy2000/each-problem/commit/66c005f026b6c7c233477628ec7607cf259252d) separates coarse independent endpoints from exact digit occupancy; [S200 punctured parity bank](https://github.com/eliottcassidy2000/each-problem/commit/8f10fa21fe9596405a610b5f3e6c33db2a0e434d) retains literal coordinate selections; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) distinguish clock crossings from ordinary height. No Collatz universality or Turing-completeness claim.
