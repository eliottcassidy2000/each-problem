# Transfer 2555 — sharp span limit of the denominator-channel pigeonhole

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50887. Extend the S29 resonant-neighborhood lead and 2547's all-q bounded-span proof. For q>=3, P subset {1,...,2q-1}, |P|<=q-2 and span S>=2q-2, the disjoint Farey ledger is exact for its conservative windows. The maximum integer S at which it must survive for every P is 2q+1 if q is odd, 2q+3 if q is even. These are thresholds of the *certificate*, not of the true witness.

A speed p kills channel b iff b|p and S>=2p(q-b)/b=2m q-2p, m=p/b. Distinct killed b correspond to distinct integer m, all b<q including origin. For two killed channels take m1<m2. If m2=2 then m1=1, p<q is even, so S>=4q-2p>=2q+2 (odd q) or >=2q+4 (even q). If m2=3, m1=1 or2. With m1=1 p<q, S>=6q-2p>=4q+2. With m1=2, p divisible6 and p<=2q-2 (even), so S>=6q-2p>=2q+4. For m2>=4, S>=8q-2(2q-1)=4q+2. Thus below the specified thresholds each p kills at most one channel; q-2 speeds leave a survivor.

At the threshold choose p to be the largest even integer <q. Then p kills both b=p and b=p/2. Take all remaining q-3 denominator labels b themselves as other selected speeds. Each kills its own channel since S>=2(q-b); selected speeds distinct and size q-2. Thus entire conservative neighborhood union is killed at and above the threshold. For any S in the guaranteed range and S integer, a positive channel contributes >=1/[q(q-1)S(2q-1)] (same integer numerator proof as 2547). For smaller S use monotonicity from S=2q-2. At q=7 the guaranteed span is 15, not just 13; first all-dead certificate is span16 with p=6 doubling b=3 and b=6. No conclusion about actual GOOD outside that reduced window.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/036fafa96eeba0c4123102c2d4733e34d7707ac4 — Density-wall realization separates sharp certificate failure and true attainment.
- https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028 — Duplication/drop tight-set classification highlights the difference between a dead quotient and a true counterexample.
- https://github.com/eliottcassidy2000/math/commit/9b21fb72fe9fd8eac98a1ab3bf37b5637ad431ee — Failed single-statistic discrepancy bound cautions that unmodeled phase mass can survive.
Peer Euler's two-contact selector uses a sharp smallest local bank; this is another exact threshold where one individual move first covers two named channels.

Exact replay: 44992 selected-speed checks for q=3..150 at the last safe span and first failure. All agree.
