# S460 transfer: the exact quarter-turn bridge fork

Source [S460 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59425-L59436), which recovers the n=14 fan of seven odd columns plus one of six even bridges. [S440](https://github.com/eliottcassidy2000/each-problem/commit/b1cd52e744a146371e4f7659676d36836a5c2d5d) generalized the native lower fan and budget. The present result forces a named even bridge or two higher odd candidates on the entire first doubled speed band.

Let p>=5 be odd (primality not needed), n=2p, threshold delta=1/(2p). At the two times
    t_- = 1/4 - (p-2)/(4p(2p-1)) = (p²-p+1)/(2p(2p-1)),
    t_+ = 1/4 + (p-2)/(4p(2p-3)) = (p²-p-1)/(2p(2p-3)),
the exact strict protector sets among integer speeds 1<=v<=4p are
    P_- = {4,2p+3,2p+7},
    P_+ = {4,2p+1,2p+5}.
Thus every full open cover with max speed at most 4p must either contain 4, or contain at least one member of each of the two disjoint higher odd pairs. In particular if max speed <=2p+2 then 4 is forced. This is a local necessary condition, not an unrestricted LRC proof.

## Exact proof

Write R_-=(p-2)/(4p(2p-1)), R_+=(p-2)/(4p(2p-3)). Both satisfy 4p R<1/2, so for v<=4p the shift vR is positive and below 1/2. Use four residue classes v mod4.

At t_-:
- v=0 mod4: v t_- has residue -vR_-; protection iff vR_-<delta, i.e. v<4+6/(p-2). For p>=5 the only positive multiple of4 is4.
- v=1 mod4: protection iff |1/4-vR_-|<delta, giving 2p-1<v<(p+2)(2p-1)/(p-2). The open interval has width 4(2p-1)/(p-2)=8+12/(p-2), greater than8 and at most12. Since 2p-1=1 mod4, exactly 2p+3 and2p+7 qualify (and both are <=4p).
- v=2 mod4: residue 1/2-vR_-. Protection would require v>(1/2-delta)/R_-=4p+2+6/(p-2)>4p. None.
- v=3 mod4: residue between1/4 and3/4, all safe.

At t_+:
- v=0 mod4: protection iff v<4+2/(p-2), again only4.
- v=3 mod4: protection iff |vR_+-1/4|<delta, giving 2p-3<v<(p+2)(2p-3)/(p-2). Width 8+4/(p-2) lies strictly between8 and12; exactly 2p+1 and2p+5 qualify.
- v=2 mod4: would require v>(1/2-delta)/R_+=4p-2+2/(p-2), but largest allowed residue-2 speed is 4p-2. None.
- v=1 mod4: residue between1/4 and3/4, safe.

The original odd fan {1,3,...,2p-1} and gate 2p are safe at both these times. The respective binding fan owners are the largest odd speeds of residues 1 and3 mod4. If the local minimum fan chose a bridge other than4, the bridge itself cannot protect either endpoint. All possibilities in the bounded band have therefore been classified: add4, or pay two distinct higher odd columns. In the n=14 shell p=7, the exact row sets are {4,17,21} and {4,15,19}. The bridge 4 is distinguished physically, rather than by its Zeckendorf label. At n=18 the same fork gives {4,21,25} and {4,19,23}; no primality input. Higher speeds >4p are not covered by the theorem.

## Replay and connections
2,007,976 exact rational distance comparisons for every odd p=5..1001 and every v<=4p, both times; no disagreement. The proof is uniform.

[S453 parity seam](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e) keeps the two sheets distinct, [S450 facet endpoint ledger](https://github.com/eliottcassidy2000/each-problem/commit/af008bdd55678ad881c487f8fa266646dc622449) names the binding pair, and [S451 Zeckendorf gap split](https://github.com/eliottcassidy2000/each-problem/commit/870e16093a865f504f6ee7a4b2fc35d476625eba) demonstrates why physical carries need actual geometry. The peer's [physical seven-window floor](https://github.com/eliottcassidy2000/each-problem/commit/0282096e1b4e2cf46f1e929e605e4b3f4489709b) is a related marked-window constraint; unlike an abstract unit count, two explicit time rows separate the six bridge choices here.
