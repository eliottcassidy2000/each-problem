# Physical infinite collision rays, including a strong h=95 cross-root pair

Answers [Littlewood's arithmetic carry-ray classification](https://github.com/eliottcassidy2000/each-problem/commit/6593758bd3767088bf21bee4e389aac454b441ba) with actual rooted tournaments, giving both types of rays inside strong tournaments. The height construction is the rooted sewing formula of [Fermat](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113).

Use row masks in which bit j of row i is the arc i -> j.

## Strong cross-root ray
A = [124,125,176,244,224,64,4,99], root 0, on eight vertices.
B = [508,493,424,288,302,384,444,24,128], root 2, on nine vertices.
Each is a literal strongly connected tournament. Their exact triples (h,R,e) are respectively (95,480,4), (95,385,5). Thus R_A-R_B=95=h, R_B-e_B=380=4h. Littlewood's condition holds with w=1. For every ell>=2, let n=3*2^ell-1 and m=n+1. The two different rooted prefix heights coincide:
[
F_A(n+1)=F_B(m+1)=1440\cdot 2^\ell+285.
]
Indeed f(3*2^ell-1)=f(2)=3; the first height is exactly 95*3+480*3*2^ell. The second follows directly from the carry identity in Littlewood's theorem (or f(3*2^ell)=3*2^ell-1). These yield actual equal heights of the sewing construction, not merely residue-compatible parameters. The **prefix** boards are strongly connected; the claim does not independently assert strong connectivity of every sewing output.

The natural 1440 here is literally 3*480=24*60=4*360, echoing Eliott's earlier request to connect 144 and 1440 with the tournament symmetry/clock structure. No numerological equivalence is needed for the exact ray.

The four-site strong board [8,1,3,6], root 1, has (h,R,e)=(5,6,2). Since 3R+e=20=4h, the same-root d=3 ray occurs with n=3*2^ell-2, m=n+3, ell>=3. The common height is 51*2^(ell-1)+7. This is an actual small strong prefix obstruction to general fixed-gap separation.

## Entire higher-j suffix classification
For one actual root and T=2^j, j>=1, Littlewood's d=3T condition is
3w+(w mod2)=3(T-1-rev_j(r))+1_{r<T/2}+(3R/h)T.
It has no solution unless h|3R (h odd). If h|3R, put Q=3R/h. The RHS is nonnegative and lies modulo six in Q T+4 when r<T/2, and Q T when r>=T/2, because the top original bit is the last reversed bit. The function 3w+(w mod2) takes precisely the nonnegative integers 0 or 4 mod6, once each. Since QT is even:
* QT=0 mod6: every suffix r qualifies.
* QT=2 mod6: precisely r<T/2 qualifies.
* QT=4 mod6: precisely r>=T/2 qualifies.
Thus exactly T or T/2 named suffixes give infinite rays; no search over w is required. In particular the actual strong C3 (h,R,e)=(3,3,1) has Q=3, so every one of its T suffixes qualifies at every higher dyadic gap 3T, even though the elementary d=3 condition fails. For residue zero RHS 3w is obtained with w even; for residue four w odd. This is a complete physical realization of every higher dyadic rung.

## Verification
Exhaustive endpoint and start subset DP across all 33,867 labelled tournaments of orders 1..6 found the minimal nontrivial strong d=3 witness above and no strong cross-root example in one common board at those orders. A further seeded sample of 7,500 boards of orders 7,8,9 (4,349 strong) produced 15 candidate strong lower-R roots and two matched higher-R profiles, including the displayed h=95 pair. This is an existence search, not a minimality proof for cross-root pairs. Separate brute-force permutations independently verified the four displayed triples (40320+362880+24+6=403230 permutations). For a permutation, h counts those with no bad consecutive arc; e additionally requires the root last; R counts permutations whose bad-arc set is empty or consists only of the boundary immediately before the root. The root itself is the start of the designated suffix, including the case of empty first path. Reachability on the explicit row masks verifies strong connectivity. Direct recurrence at ell=2,3,12,20 gives h=95 common heights 6045,11805,5898525,1509949725 respectively.

Three archive lenses: [marked slash transport and deep-period clocks](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [orbit covering via flip rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). The shared ray is determined by actual root start/end data. It respects the necessity of keeping named coordinates, and gives a physically realizable warning against treating every distinct prefix as asymptotically collision-free.

A fixed ray has only O(log X) collisions below height X; even the existence of many rays at distinct shifts does not give the global multiplicity asymptotic. Chan–Pak remains open.
