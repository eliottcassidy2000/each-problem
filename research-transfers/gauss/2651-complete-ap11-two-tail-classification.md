# Transfer 2651 — Complete two-tail AP11 strict classification

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70659, S204 asks to extend AP-tail clocks to two-tail AP-core residuals. We prove for every pair 11<m<n that V={1,...,11,m,n} has M>=1/14, with equality iff (m,n)=(12,13) or (13,24). This is a restricted family, not LRC14 in general. The proof uses just one common safe interval and 78 exact small pairs.

## First core

I=(1/14,13/154), length 1/77. For j=1,...,11 and t in I we have 1/14<jt<13/14, so the core is strictly safe. Intersect I with the strict strips of m, and rescale by m. Good strip length is 6/7, intervening closed bad strip length 1/7. If an interval contains a complete good strip, an intersection component has length 6/7. Otherwise it intersects at most two partly present good strips; if their lengths are each <=1/7, the interval has length at most 3/7 (one bad strip between them; if only one partial strip at most 2/7 unless a complete good strip lies between two bad strips). Thus m/77>3/7, i.e. m>=34, guarantees an open good component J of length >1/(7m). Since n>m, it cannot lie entirely in a single closed n-danger arc of length 1/(7n), nor in two disjoint ones without crossing a good interval. So some strict witness exists. (The same argument is the interval minimax lemma in transfer 2652.)

For m=12,...,33 scale the rescaled I again by 154. It is (11m,13m), and the m-good strips are (154k+11,154k+143). Their largest intersected lengths L_m are exactly:
```
m : L_m
12:11 13:4 14:17 15:30 16:32 17:34 18:36 19:38 20:40 21:42
22:44 23:44 24:33 25:22 26:19 27:32 28:45 29:58 30:60 31:62 32:64 33:66
```
Thus n>22m/L_m guarantees a strict witness; equality L_m=22 also suffices since n>m. The only finite leftovers are m12,n13..24; m13,n14..71; m14,n15..18; m26,n27..30. Total 78 pairs.

For each finite pair, exact maximum is attained at t=k/(v+w) (positive maximum of piecewise-linear minimum needs an opposite pair of slopes; allow v=w at cusp). Enumerate distinct v,w in V with v<=w, k=1..floor((v+w)/2), compare residue minima over V by integer cross product. Endpoints 0,1/2 have value zero. The two equality rows are exactly AP and GW; smallest strict maximum in the finite bank is 3/41 at (13,36). Here is entire replay table with maximizer:
```
12,13: 1/14 at 1/14
12,14: 1/13 at 1/13
12,15: 1/13 at 1/13
12,16: 1/13 at 1/13
12,17: 1/13 at 1/13
12,18: 1/13 at 1/13
12,19: 1/13 at 1/13
12,20: 1/13 at 1/13
12,21: 1/13 at 1/13
12,22: 1/13 at 1/13
12,23: 1/13 at 1/13
12,24: 1/13 at 1/13
13,14: 1/12 at 1/12
13,15: 1/12 at 1/12
13,16: 1/12 at 1/12
13,17: 1/12 at 1/12
13,18: 1/12 at 1/12
13,19: 1/12 at 1/12
13,20: 1/12 at 1/12
13,21: 1/12 at 1/12
13,22: 1/12 at 1/12
13,23: 1/12 at 1/12
13,24: 1/14 at 1/14
13,25: 1/12 at 1/12
13,26: 1/12 at 1/12
13,27: 1/12 at 1/12
13,28: 1/12 at 1/12
13,29: 1/12 at 1/12
13,30: 1/12 at 1/12
13,31: 1/12 at 1/12
13,32: 1/12 at 1/12
13,33: 1/12 at 1/12
13,34: 1/12 at 1/12
13,35: 1/12 at 1/12
13,36: 3/41 at 17/41
13,37: 1/12 at 1/12
13,38: 1/12 at 1/12
13,39: 1/12 at 1/12
13,40: 1/12 at 1/12
13,41: 1/12 at 1/12
13,42: 1/12 at 1/12
13,43: 1/12 at 1/12
13,44: 1/12 at 1/12
13,45: 1/12 at 1/12
13,46: 1/12 at 1/12
13,47: 1/12 at 1/12
13,48: 4/53 at 22/53
13,49: 1/12 at 1/12
13,50: 1/12 at 1/12
13,51: 1/12 at 1/12
13,52: 1/12 at 1/12
13,53: 1/12 at 1/12
13,54: 1/12 at 1/12
13,55: 1/12 at 1/12
13,56: 1/12 at 1/12
13,57: 1/12 at 1/12
13,58: 1/12 at 1/12
13,59: 1/12 at 1/12
13,60: 1/13 at 27/65
13,61: 1/12 at 1/12
13,62: 1/12 at 1/12
13,63: 1/12 at 1/12
13,64: 1/12 at 1/12
13,65: 1/12 at 1/12
13,66: 1/12 at 1/12
13,67: 1/12 at 1/12
13,68: 1/12 at 1/12
13,69: 1/12 at 1/12
13,70: 1/12 at 1/12
13,71: 1/12 at 1/12
14,15: 1/12 at 1/12
14,16: 1/12 at 1/12
14,17: 1/12 at 1/12
14,18: 1/12 at 1/12
26,27: 1/12 at 1/12
26,28: 1/12 at 1/12
26,29: 1/12 at 1/12
26,30: 1/12 at 1/12
```

This replaces an unbounded double-tail search with an exact tiny certificate and avoids importing extra unproved carrier structure. A useful next target is AP10 + three tails, using multiple core intervals rather than just I. Compare [Hadamard's exact finite port bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798444447156409): an explicit small residual check is preferable to claiming that a symbolic gate already decides everything.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/04119211eb8728ea31b84934b504dc7bed225e6e — Parameterized margin-window bridge: prove enough width before adding a runner.
- https://github.com/eliottcassidy2000/math/commit/1134107f3092e863eac936186568aacca407f22e — Deep-well witness AP12+182: isolate a literal open strip from arithmetic labels.
- https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682 — Level-seven lift sieve: finite remainder after a universal cut.
