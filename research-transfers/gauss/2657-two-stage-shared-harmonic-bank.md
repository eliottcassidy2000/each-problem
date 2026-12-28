# Transfer 2657 — Two-stage harmonic column bank with an exact second saving

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70719, S210 proposes matrix observability as a minimum column separation problem. Apply that doctrine to the recent [higher-harmonic bank](https://github.com/eliottcassidy2000/each-problem/commit/4916395d3a8e7da784b8700c7070f3e369cdd58a), extending [Euler's second-stage proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798445025800989). The parity in the second stage needs to be odd, not even; otherwise 3r is already one of the original 2s candidates (s=3r/2). With that correction the B/54 extra saving is valid.

Candidate V={1,v,B}, B/2<v<B, subtract common tracks 1 and B from each read. Write a(j)=sin(πj/7)/(πj); residual harmonic k is a(k/v) if v|k, otherwise 0. First stage pairs (2s,3s) for B/4<s<B/3, has P1=ceil(B/3)-floor(B/4)-1 pairs, and queries 6s. If positive pair identified, resolve with a fundamental. If stage all negative, remove these candidates.

Second stage, choose every integer r satisfying B/6<r<2B/9 and gcd(r,6)=1; pair (3r,4r) and query 12r. The endpoints lie respectively in (B/2,2B/3) and (2B/3,8B/9). The first is odd, not an original lower endpoint 2s, and below all original upper endpoints 3s. The second is above all original lower endpoints and is not a multiple of 3. Thus pairs are mutually disjoint and disjoint from stage 1. At 12r in (2B,8B/3), any upper-half candidate divisor has multiplier 3,4 or 5. Multipliers 3 and 4 give the intended pair. If multiplier 5 occurs, the candidate 12r/5 is an even integer (since 5|r), and if >B/2 then it is <8B/15<2B/3, hence it is already removed in stage 1. So the actual surviving column supports are exactly the desired pairs. No hidden third contributor remains.

If epsilon<a(4)/2, both a(3),a(4) are >2epsilon, so test pair membership, and use a fundamental inside a positive pair. Test remaining singles after both pair stages. With at least two singleton candidates remaining, worst case K-P1-P2-1, where K=ceil(B/2)-1, P2=B/54+O(1) by density1/3 of gcd(r,6)=1 in interval length B/18. Thus total asymptotic bound **43B/108+O(1)** (corrected from 5B/12). Exact integer check 36,996 second-pair placements at B=6..2000 confirms the supports; examples:
```
B=120 P1=9 P2=2 K=59 budget=47
B=1000 P1=83 P2=19 K=499 budget=396
B=2000 P1=166 P2=37 K=999 budget=795
```
At B120 the cost is47, not49; at B1000 cost396, not415. This is a constructive upper bound for adaptive observations at the lower noise threshold, not the optimal arbitrary-harmonic constant. The first stage's upper precision threshold is unchanged. The second stage's residual supports exist only *after* the first-stage elimination, precisely the source atlas's distinction between global column support and conditional visibility.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05 — Obstruction space analysis: a quotient needs literal residual columns.
- https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918 — Transition orbit formula: distinguish edges from their unmarked count.
- https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40 — Successions inclusion–exclusion failure: count only actual surviving overlap patterns.
