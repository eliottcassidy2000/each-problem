# Exact global capacity of the fixed-frontier cross-scale credit bank: 1189

Chronological entry 4846 October21 S21 [recovery](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session21_recovery_20261021), [original cross-scale frontier credit proof](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cross_scale_frontier_credits_20261021). Inherit its exact source-owned interval payment and complete permanent credit catalogue. Its coarse all-scale cap was7524 and its exact phase values only along selected rays. Here we compute the exact GLOBAL maximum for every integer N>=4096, including those not divisible by64. This is a new independent finite sweep plus a proved all-height event-order stabilization; it is not restoration of the missing historical audits. Roots S21 original interval matching, S18 native interleaved branches, S17 residue ring vs field phase. In response to the peer S230 request for a true cross-scale join cost, the physical pair address and native clock stay in the catalogue; no matching of anonymous counts is used.

## Theorem
For old parents u in the fixed 627-point frontier V with u<4N, take the actual unique new inverse candidate per branch in [4N,256N), exclude stopped V points, and sum all negative signed old/new interaction masses. Call this K_available(N). For all integer N>=4096,
    K_available(N) <= 1189,
and this is sharp (N=476286521 has 445 negative owners, histogram 134 of weight1, 34 of weight2,225 of weight3,52 of weight6). The number of negative owners is at most453. Both are statements about this complete fixed-frontier depth-one catalogue ONLY. No claim it pays the growing sibling budget or bounds residual R'.

## Exact owner rule and event endpoints
Inherited primitive inverse: j0=(3-a-u) mod3, s_j=[2^a(3u+1)4^j-(2^a+3)]/9, j=j0+3r. Pick least s>=4N. The source must be outside V, and its native clock is a+2j. The actual interaction is beta(A_N(u), (-1)^a A_(64N)(s)). Include only its negative part, retain the pair (u,s), and no reuse of a pair unit. For each u, all changes with integer N occur at:
1. Parent admission floor(u/4)+1;
2. Old B-chain m passing old band, at floor(m/K)+1, K=2,4;
3. New candidate address change, at floor(s/4)+1; or charge band change, at floor(s/K)+1, K=8,16,32,64,128,256. All sources odd, so boundary convention is exact.
Indeed the annular charges are determined by the six bands 4N,8N,...,256N as in the original proof; one may recompute the literal sum over B-points to avoid any band-table error. At candidate change check V membership afresh. Between events no catalogue weight or membership can change.

## Why the all-height sweep reduces to five ranges
Set N0=15917, F=64^k and consider interval I_k=[N0 F,64 N0 F-1]. All frontier parents are admitted, all candidate sources outside V. Old B-chain points with j<3k lie entirely in the lower band at all N in I_k: m/(64^k)<=(u+1/3)/4 <2N0. They comprise exactly k complete triples and contribute zero. Remaining old B-points have form
    m_(3k+j) = F(B^j(u)+1/3)-1/3, j>=0.
New inverse candidates can be written
    s_(j+3k) = F(s_j+(2^a+3)/9) - (2^a+3)/9,
with j>=j0, j≡j0 mod3. No candidate with j<j0 is admitted at this scale: the largest possible normalized predecessor with j=j0-3 is at most 4(3 max(V)+1)/(4·9)<4N0, and earlier ones are smaller. Thus the old/new event lists are affine families in F, with finite relevant base indices j independent of k after restricting to I_k. Actual events have form floor(F alpha-b)+1. Old alpha=(B^j(u)+1/3)/K, b=1/(3K); new alpha=(s_j+(2^a+3)/9)/K, b=((2^a+3)/9)/K. All alpha lie on the rational grid (1/2304)Z, b in (0,1), indeed b<=7/36.

For k>=2, F>=4096 and hence distinct alpha have true breakpoints separated by at least F/2304-7/36>1: their integer thresholds cannot collide or reverse. For EQUAL alpha, the integer ordering including ties is fixed because F mod2304 is constant for k>=2 (64^k divisible256 and ==1 mod9). Therefore order of all integer events, ties, and inclusion relative to interval endpoints is independent of k>=2. In particular, same-alpha one-integer cells are not discarded. Membership between successive distinct events is constant by the literal endpoint rule. Old palette residues are unchanged mod3 by shifting j by3k, and new residues rotate by k c_a mod3. Thus the entire sequence of catalogue states, their masses and their owner counts is identical for all k>=2 with the same k mod3. The actual N values and physical source labels differ; this is a state/sweep reduction, not equality of physical clocks. We need only k=0,1,2,3,4 plus initial range [4096,15916]. I_5 is independently replayed as a repeat check.

## Exact sweep and maxima
Retrieve frontier list from pinned [S18 frontier.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_phase_lifts/frontier.json). Use only integer arithmetic, no Collatz route search. For every parent generate old B-points up to 4*hi and both branch candidate progression(s), beginning with least s>=4*lo; generate s until s>=256*hi. Associate every event in the interval with the affected parent; recompute both literal inverse candidates and source charges at every combined event and update signed mass/count by difference. The parents' V membership is tested literally before use. Initial states recomputed separately. Exact BigInt results:
|scale range|distinct internal events|min available mass|max mass|first maximizing N|max negative owners|
|---|---:|---:|---:|---:|---:|
|4096..15916|2310|621|856|4114|377|
|I0|7495|537|1074|46024|413|
|I1|7524|745|1154|5337544|436|
|I2|7524|621|1189|476286521|453|
|I3|7524|537|1074|12064682440|413|
|I4|7524|745|1154|1399204901320|436|
|I5 (repeat)|7524|621|1189|124855653731897|453|

I2's maximum directly recomputed from original double band sums, with histogram above; I5's corresponding max independently has identical weight histogram. N4096 and8192 independently recover original masses849 and628, with376 and294 negative owners respectively. This reproduces the actual catalogues, not the old sibling interval audits.

Reproducible pseudocode:
```
for interval L..U:
  events={}
  for u in V:
    add floor(u/4)+1
    for m=B^j(u) <4U: add floor(m/2)+1, floor(m/4)+1
    for a=1,2:
      s=base(u,a)
      while s<4L: s=64s+c_a
      while s<256U:
        for K in [4,8,16,32,64,128,256]: add floor(s/K)+1
        s=64s+c_a
    store each event with u if L<event<=U
  initialize local val(u,L) for all u
  for t in sorted events:
    recompute val(u,t) for all associated u together
    update global sum, record extrema
val(u,N):
  if u>=4N: return 0,0
  A=A_N(u)
  for each branch:
    select first s>=4N by literal inverse
    if s in V: skip
    b=beta(A,(-1)^a A_(64N)(s))
    include -b if b<0
```
All relevant event states are swept by the finite list and stabilization proof. The sharp global cap 1189 replaces7524 for N>=4096 while leaving the full original annulus energy unchanged. If a future lower bound on peak sibling debit exceeds1189 at any N in the intended domain, this particular permanent frontier bank cannot cover every sibling interval; it does not refute the physical153N inequality. Current evidence does not give that growing deficit bound. This is an exact physical credit capacity and minimum permanent capacity still depends on the actual active unit-matching demand.
