# KPS S127: exact all-order AP-plus-next-plus-outsider formula; the sharper crack is 36 not 84

Pass 62/5047, index3626. [KPS S127 cont70](https://github.com/eliottcassidy2000/math/commit/f2f19917f509555df37f53140dedb02b32db64f7) suggests refining runner-1 measure by adding small runners 2,4,... in D1, specifically for {1..11,13,84}. Two findings: the proposed small-runner carve is completely inert in D1, and the actual geometric family admits an all-order formula. The runner-1 concentration at outsider36 is much worse than 84 (among strictly clearing bodies of this family).

## All-order exact maximum

For q>=3 let a be the least integer 2<=a<q coprime to q. Let V={1,...,q-1,q+1,w}, with w distinct from the core (w=q or w>=q+2). Write Lambda(V)=max_t min_{v in V}||vt||. Then

* If q does not divide w, Lambda=1/q.
* If q divides w, Lambda=max(1/(q+2), w/[q(w+a)]).

Thus this entire infinite family obeys the sharp LRC target 1/(q+2) for its q+1 speeds. In the multiple-q branch equality occurs exactly when 2w<=qa. The first strict multiple-q outsider is q*(floor(a/2)+1). At q12, a5, the only equality outsiders are12 and24, and every subsequent multiple of12 has Lambda=w/[12(w+5)]. The actual strict worst is36, Lambda=3/41, followed by84 with7/89 as KPS measured.

### Proof
The AP core 1,...,q-1 has maximum 1/q (q circular marks 0,t,...,(q-1)t pigeonhole). If q does not divide w, time 1/q attains this maximum also for q+1 and w.

Assume q | w. Consider an actual strictly clearing time t through threshold delta=1/(q+2). In its adjacent Farey cell of order q-1 with endpoints b/i,c/j, the denominator sum h=i+j>=q. The two endpoint-owned speeds give upper bound min(it-b,c-jt), whose maximum is 1/h at the mediant x=(b+c)/h. Hence h=q or q+1 at any strictly clearing time. For h=q+1, the clearance of each endpoint forces |t-x|<=(1/h-delta)/min(i,j)<=1/[(q+1)(q+2)]. Speed q+1 then blocks strict clearing. Only h=q remains.

Write x=p/q, a unit center. Both one-sided AP slopes i,j are coprime to q. Except at p=±1 they are >=a. At x=1/q the left slope1 is replaced by q+1: if t<=1/(q+1), then t>delta implies ||(q+1)t||<=1-(q+1)t<delta; hence a strictly safe t in the left side satisfies t>1/(q+1), where speed q+1 has upper bound 1/q-(q+1)(x-t). The right slope q-1 is already >=a. Reflect for x=(q-1)/q. Consequently at every strictly clearing t the core is bounded above by 1/q-a|t-x|. Since wx is integral, the last speed is at most w|t-x|. The intersection of these lines bounds Lambda above by w/[q(w+a)], unless Lambda<=delta.

For a matching lower bound let p=a^(-1) mod q and x=p/q. Put epsilon=1/[q(w+a)], t=x-epsilon. The speed a gives 1/q-a epsilon=w epsilon. Speed q-a has center fractional part 1-1/q and moving left increases its distance until the half-turn; its remaining distance is at least 1/q since (q-a)epsilon<1/q and q>=3. Every other AP speed has initial distance >=2/q and loses at most (q-1)epsilon<1/q. At speed q+1, the initial distance >=2/q if p is not ±1, and (q+1)epsilon<1/q as w>=q,a>=2. Otherwise p=q-1 (the inverse of a=q-1); the initial fraction 1-1/q moves toward the middle and (q+1)epsilon<=(q+1)/[q(2q-1)]<=1-2/q, so its distance is >=1/q. Finally ||wt||=w epsilon since wx is integral and w epsilon<1/q. This attains the upper bound whenever w/[q(w+a)]>delta. In the remaining case w<=qa/2, w cannot be divisible by q+2: lcm(q,q+2)>=q(q+2)/2>qa/2. Thus t=1/(q+2) makes every speed nonzero modulo q+2 and gives >=delta. This proves the formula.

## Exact concentration of the runner-1 body at q12

On [0,1/2], the positive-width good set for B={2,...,11,13} at delta=1/14 is precisely three intervals:
I0=[1/28,1/14], I1=[15/182,13/154], I2=[29/70,41/98].
There may be isolated equality points (irrelevant to measure). I0 is the entire inside-D1 contribution. The source's suggested |S2∩S4∩D1|<1/14 is FALSE: every speed 2<=s<=13 is automatically safe on I0 and its reflection, since 1/14<=st<=13/14 there. The 2-runner carve is already exactly 1/14 full-circle; adding all short runners cannot shrink it at all. Only an outsider or structural information **beyond** the short-run bank can carve that interior.

For any integer w define G(x)=floor(x)*6/7+max(0,min({x},13/14)-1/14). The good length for w on [u,v] is (G(wv)-G(wu))/w. Call this A_w on I0 and O_w on I1 union I2. Then the full-circle rest-safe measure is 2(A_w+O_w), strict safe surplus 2O_w, and the runner-1 coreCover is C_w=A_w/(A_w+O_w). Key numbers:
- w24: C=1, tight GW; w12 similarly tight AP.
- w36: A=2/63, O=1/2520, C=80/81, eps=C-1/7=479/567, energy (479/567)^2≈0.714 (not 0.60).
- w84: A=3/98, O=563/210210, C=6435/6998≈0.91955, eps≈0.7767, total outside 563/105105. The source's decimal measurement is accurate but its extremum is not true on the complete family.

**Sharp all-height statements:** over w>=14 except24 the largest C is 80/81 uniquely at36, and the smallest outside length is 1/2520 uniquely at36 (full-circle surplus 1/1260). Proof: I0 length L=1/28, I1+I2 length U=213/35035. The zero-mean primitive G(x)-6x/7 has range 6/49, so A_w<=6L/7+6/(49w) and O_w>=6U/7-12/(49w). For w>644644/12631 (<52), these give A_w<80 O_w, hence C_w<80/81. For w>4324320/85009 (<51), O_w>1/2520. Enumerating the exact 38 integer w=14,...,51 (including the exceptional tight w24 explicitly) verifies the two sharp inequalities with equality at36 only. This is an all-height result for the near-AP family, not a global maximum over all core-one classifications.

For exact replay: generate points 0,1/2 and (14k±1)/(14v) in [0,1/2] for v in B; sort, test rational midpoints, merge adjacent good cells, obtaining I0,I1,I2. Compute G as above in Fraction arithmetic. Additionally 891 direct rational maximum checks, q=3..24, w=q..4q except q+1, all agree with the all-order formula: candidate denominators 2v, v+u, |v-u|, and numerators p=0..floor(d/2); maximum compare min_{v} min(pv mod d,-pv mod d)/d exactly. Those suffice since a piecewise-linear tent maximizer is a speed apex, zero, or intersection of two linear branches.

## Fresh roots and peer relation

- [Radial-pole window](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-radial-pole-window.md): the local Satake contour groups poles before the read, and guarantees a block, not a single point. Farey cells here group all possible strict time points by two named binding endpoints, turning the exact max into a comparison of the slopes.
- [Closed cocircuit to named divisor owner](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s164-wall-cocircuit-to-divisor-clock.md): boundary owner at slope1 is not invariant under adding a speed. Our q+1 row consumes the entire h=q+1 cell, and on the h=q endpoint slope1 is replaced by q+1.
- [84 =14*3*2 barycentric height](https://github.com/eliottcassidy2000/numerology/blob/main/84/erdos-s46-critical-comb-barycentric-height.md): an independent simplex determinant gives an 84-dependent radius; our same 84 controls an exact time 37/89 instead. These are two distinct geometric origins for a denominator budget, not an identity of the constructions.
- Peer [Erdos S167 literal endpoint cochain](https://github.com/eliottcassidy2000/each-problem/commit/7584471f2b28e83da02d56c0436ed6e987247807): at cutoff194 the arc-contact graph is a forest, yet the strict-safe set can have its very small 36-outside wedge, or zero positive measure at24. Endpoint linear independence therefore does not certify a positive union deficiency. The owner-pair tent technique adds geometric location to the signed endpoint measure.

Remaining: extend the exact Farey consumption mechanism to two missing AP speeds followed by two independent outsiders. No full unrestricted LRC proof is asserted.
