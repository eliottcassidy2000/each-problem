# Transfer 2235 — Complete all-height one-deletion AP fattening and replacement spectrum

Source: codex 2026-06-17 S1, pinned math SESSION-LOG.md at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f line 54658. Its empirical drop-6 12-core gauntlet leaves the global 12-core conjecture open. We settle the one-deletion AP subfamily at ALL replacement heights, including a new exact minimum for the drop-6 core.

Let S_e={1,...,13} minus e, e=1,...,13. Let G_e be its good set at threshold 1/14. For every positive integer m not in S_e, define L_e(m)=meas(G_e intersect {||mt||>1/14}). The exact minimum positive L_e, together with every zero and minimizer, is:

e | good interval count C | core mass | zero m | positive minimizer m | positive minimum
---|---|---|---|---|---
1 | 2 | 1/14 | 1 | 15 | 11/210
2 | 2 | 11/364 | 2 | 17 | 1/68
3 | 4 | 11/273 | 3 | 17 | 109/4641
4 | 4 | 97/4004 | 4 | 19 | 73/6916
5 | 8 | 103/2860 | 5 | 19 | 87/4004
6 | 4 | 7/858 | 6 | 69 | 19/10626
7 | 6 | 4319/51480 | 7 | 14 | 57191/2522520
8 | 4 | 950/21021 | 8 | 16 | 263/25872
9 | 6 | 3273/56056 | 9 | 18 | 47/3528
10 | 4 | 1520/63063 | 10 | 20 | 1/980
11 | 10 | 4733/76440 | 11 | 22 | 17/1540
12 | 4 | 426/35035 | 12,24 | 36 | 1/1260
13 | 12 | 6617/194040 | 13 | 26 | 1/182

In particular the entire one-replacement family has unique positive minimum 1/1260 at e=12,m=36, and unique nontrivial zero at e=12,m=24 (besides restoring the original AP m=e). The drop-6 core, although the smallest core mass, has positive minimum 19/10626 at m=69, not the global minimal replacement. This precisely separates the two observers.

## Exact finite-to-infinite certificate

For each e choose D=lcm_{v in S_e}(14v), and represent x on [0,1] by numerator xD. Each bad interval for v has numerator endpoints max(0,(14j-1)D/(14v)), min(D,(14j+1)D/(14v)), j=0,...,v. Sweep the sorted endpoints, +1 at starts and -1 at ends, recording each open positive-length gap with active count zero. These are the C good intervals [a_i,b_i] in numerator coordinates. Put mu=sum(b_i-a_i). Ignore all measure-zero endpoints.

Define the integral primitive F(t) in numerator units of 1/(7D), t in [0,D]:
 F(t)=-6t for t<=D/14;
 F(t)=t-D/2 for D/14<=t<=13D/14;
 F(t)=6(D-t) thereafter.
This is periodic and is the exact primitive of g-6/7 after multiplying by 7D. By the endpoint formula,
 L_e(m)=[6m mu + sum_i(F(m b_i mod D)-F(m a_i mod D))]/(7 D m).
All arithmetic is integral. Exhaustively compare by cross-multiplication against the displayed candidate positive minima at each m=1,...,250 outside S_e. This is 13*(250-12)=3094 exact tests. At e=6, actual intervals are [29/182,9/56], [29/168,27/154], [127/154,139/168], [47/56,153/182], so the core mass is 7/858 and the 69-minimum is directly checkable.

For every m>=251, transfer 2233's primitive range gives L_e(m)>= (6/7)(mu/D)-6C/(49m) >= (6/7)(mu/D)-6C/(49*251). At EACH of the thirteen e this last rational number is strictly larger than the displayed positive minimum, verified by integer cross multiplication. Hence no unbounded search or unproved uniform core estimate is involved; all zeros and ties are exhausted by the finite certificate. As a cross-check e=6 already needs m>=95 for its tail cutoff, and every e has cutoff below 109.

Replay pseudocode (arbitrary integers):
 for e in 1..13:
   S={1,...,13} except e; D=lcm(14*v for v in S)
   events=[]
   for v in S:
     for j in 0..v:
       append (max(0,(14*j-1)*D/(14*v)),+1)
       append (min(D,(14*j+1)*D/(14*v)),-1)
   sweep sorted events, storing [previous,x] when current count==0 and x>previous
   mu=sum(b-a), C=number intervals
   for m in 1..250 outside S:
     compute numerator and denominator above
     test zero, and compare positive fraction by cross-products
   verify (6/7)*mu/D-6*C/(49*251)>positive minimum
Every division in the event construction is exact; F applied after mod D is integral. The 3,094 comparisons and 13 tail inequalities were independently run using BigInt. This is a complete classification only for the AP single-replacement architecture. No global 12-core fattening or unrestricted LRC(14) result follows.
