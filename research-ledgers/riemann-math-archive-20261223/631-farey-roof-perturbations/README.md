# Transfer 631/5047: exact Farey-roof perturbations for the AP and missing-one cores

Source [S128c81-82 / THM-1153](https://github.com/eliottcassidy2000/math/commit/e6ef58e0d2b1134e5d013055b0093514de97541c) observes 7n+1 and 12n+1 on clustered examples, identifies the active pair, but leaves the precise scope and the numerator defect c=3 unexplained. Here are exact arbitrary-height formulas and a sharp extra-killer test, plus a proof of that source's exceptional row.

Write F_V(t)=min_{v in V} ||vt||, M(V)=max F_V. Everything below concerns this standard runner maximum; it is not the four-center largest-gap occupation observable of transfers 626–630.

## 1. Exact Farey roof, with named active slopes
Adjacent fractions A/B<C/D in the Farey sequence of order m have BC-AD=1 and B+D>=m+1. For t inside their interval, F_[1,m](t)=min(Bt-A,C-Dt). Indeed every (p,q) with 1<=q<=m is either at or outside the interval (no other Farey fraction inside). Express (p,q)=u(A,B)+v(C,D) in the unimodular basis. If p/q lies to the left, v<=0,u>=1, giving qt-p=u(Bt-A)-v(C-Dt)>=Bt-A. For a right fraction the reflected argument gives C-Dt. The two endpoint speeds realize equality. Thus the tent peaks at mediant (A+C)/(B+D), value 1/(B+D). This also sees nonreduced fractions (their coefficients are integer). The entire proof is an interval identity.

## 2. AP core: exact least-multiple upper bound and equality test
Let P={1,...,m}, q=m+1, and E any finite set of distinct extras >m. If no extra is divisible by q, time 1/q attains the unchanged core maximum 1/q. Otherwise let K be the smallest extra divisible by q. Then
    M(P union E) <= U=K/[q(K+1)].
For K>q, equality holds iff all extras are good at the single time U, equivalently
    (K/q)e mod (K+1) belongs to [K/q, K+1-K/q] for every e in E.
This is an exact integer residue test. In particular if all extras are divisible by q and max E <= (q-1)K+q, equality holds (the largest possible phase at U is then <=1-U). A single multiple is thus always exactly handled; a single nonmultiple changes nothing.

Proof: on a Farey roof with B+D>=q+1 the core is <=1/(q+1)<=U (strict for K>q). Roofs of sum q peak at t0=p/q. Since K t0 is integer, ||K(t0+tau)||<=K|tau|. The core roof there is exactly 1/q-s|tau| on either side, where s is the declining slope in that direction, s=B or D. Intersection gives K/[q(K+s)]<=U. Equality for K>q requires s=1 at one of the endpoint roofs adjacent to 0/1 or 1/1, and |tau|=1/[q(K+1)]. These yield U or its reflected time 1-U. At U every core speed is good, because jU lies between U and 1-U for 1<=j<=m, so the extra residue test is necessary and sufficient. For K=q the same upper bound holds, and equality is still sufficient by the named test but other maximizers need not be excluded.

## 3. Missing-one core: complete single-killer law
Let P={2,...,m}, m>=4, and K>m. Set Q=m+2, K=Qh+r, 0<=r<Q. The core maximum is 2/Q and the only peak times are 1/Q and its reflection. Its first zero cell [0,1/m] is the tent min(2t,1-mt). All other core zero cells, apart from the reflected last one, have the same endpoint denominators >=2 as the order-m Farey sequence, so their maxima are <=1/(m+1)<2/Q by the preceding argument.

If 2<=r<=Q-2, optimum remains 2/Q at the peak time. Otherwise define the following two nearest straddling contacts:
    r=0 or 1: t_L=h/(K+2),       t_R=(h+1)/(K+m);
    r=Q-1:    t_L=(h+1)/(K+2),   t_R=(h+2)/(K+m).
Then
    M(P union {K}) = max(2t_L, 1-m t_R).
Indeed the phase of K is too near an integer at 1/Q. On the left core branch M_core=2t increases to the peak. If r=0,1 its first admissible contact when moving left comes from h-Kt=2t (cross the nearby integer h); if r=Q-1 it comes from h+1-Kt=2t without crossing. These are the displayed t_L. On the right, M_core=1-mt decreases, and the first contact from Kt-h=1-mt or Kt-(h+1)=1-mt gives t_R. Direct substitution puts the chosen contacts in the interior first zero cell, with nonnegative distances <=1/2; subsequent admissible intervals cannot improve the core roof. The better left/right value is at least 2t_L>1/(m+1) for m>=4, by using h>=1 for r=0,1 and h>=0 for r=Q-1. Thus no other zero cell can compete. More explicitly, to the left of t_L the increasing core bound is at most 2t_L. From t_L to the peak the killer distance either decreases monotonically (toward the upper integer), or decreases to zero and then rises to r/Q<=1/Q for r=0,1. Hence it is at most max(2t_L,1/Q)=2t_L. On the right of t_R the core bound is at most 1-m t_R; before t_R the killer distance increases to the contact, or for r=Q-1 initially decreases from 1/Q to zero and then increases. Thus its bound on the intervening right interval is at most max(1/Q,1-m t_R). Since the left contact exceeds 1/Q, this proves the claimed maximum. This proves all heights, not just a scan.

For m>=10 the left contact always wins. Comparing at r=1 gives numerator difference (m-6)h-3>0 (h>=1); r=0 and r=Q-1 give strictly larger left values directly. In particular for m=12 (the archived core), the exact deficit from 1/7 at a hostile single killer is
    1/7 - M = c_r/[7(K+2)],  c_0=2, c_1=3, c_13=1.
The reduced denominator is 7 times the reduced numerator plus c_r/gcd(n_raw,K+2) where n_raw=2h or 2(h+1), because K+2-7*n_raw=c_r. The observed unit defect is not universal; reduction explains why it is one in the cited rows. For a collection of killers the least of the single-killer maxima is an upper bound; if all extras pass a maximizing contact of one attaining that bound, it is exact. This verifies the four cited missing-one examples directly, with K=169 (r=1) giving 24/171=8/57 and K=182 (r=0) giving 26/184=13/92.

## 4. Resolve source's defect three by a second named contact
For {1,...,11} union {168,338}, q=12,K=168. The single-killer upper U=14/169 fails at 338, because 338U=28. Let W=28/339; exact substitution shows all speeds good there (168W has distance 42/339; 338W has distance 28/339).

No roof of denominator sum>=13 can beat W>1/13. Of the peak times p/12 with p=1,5,7,11, the peaks p=5,7 have declining slopes at least 5 on both sides (the endpoints have denominators 5 and 7), so their single-killer upper is 168/[12(168+5)]=14/173<W. On the p=1,11 roofs the direction with slope 11 also gives lower bound on loss, hence upper 14/179<W. By reflection only the left branch adjacent to 1/12, whose core clearance is t, remains. Any t with F_V(t)>W must have t>W, while 168 bounds t<=U in that branch. But on (W,U] one has 28-338t in [0,W), so the second killer excludes the entire interval. Thus M=W exactly. The defect 3 comes from the second killer 338+1=339=12*28+3, not an unexplained shift in a universal Farey-neighbor law.

## Replay and archive lenses
Run python r631farey.py (standard library). It independently computes the maximum on every zero cell by intersecting affine inequalities and reevaluating the winning time, rather than enumerating arbitrary rational denominator caps. 1,496 missing-one single-killer controls, 880 arbitrary AP mixed-extra controls, and the six source rows pass.
- [S196 analytic sieve-clock bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46511-L46520) separates named residual bands from global analytic shortcuts; here the second named contact is decisive, not an average deficit.
- [S21 block-six interval engine](https://github.com/eliottcassidy2000/math/commit/fb6ef69c1942ea2fb6d7faf7828e99367734967d) tracks teeth and literal endpoint avoidance. The single-killer optimum can be counted exactly, but the next tooth still must be checked.
- [S599h no-multiple clock](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56560-L56570) similarly uses denominator q's exact residues: a zero residue is the only obstruction to keeping the AP optimum.
- [Peer's collective period bound](https://github.com/eliottcassidy2000/each-problem/commit/eb82b60babe7764bc6de7d47835f689697cc4f94) exploits a shared fast gcd and a lower-runner margin. Here the entire AP core roof remains explicitly named, allowing exact equality rather than merely strict clearance.

Next: whether a bounded number of further tooth contacts always determines the result for clustered multi-killers with near-optimal core roofs. No unrestricted LRC theorem.
