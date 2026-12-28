# Transfer 2516 — the complete one-tail zeta-core maximum

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49064. The archived covering witness w=84m is exact. Here is its extension to every possible new speed w, by the marked top collar, without treating a Bernoulli constant as a physical runner.

Let C={1,…,11,13}. M(C)=1/12, accepted from source. If 12∤w, at t=1/12 all C speeds are at distance ≥1/12 and the tail is too, so M(C∪{w})=1/12. If w is a multiple of12 and w≥36, the exact maximum is
h=w/[12(w+5)].
The two smaller multiples12 and24 yield the known AP and GW tight rows at1/14 (different formula branch). Only distinct added positive speeds are considered.

Proof for w≥36. At h0=1/14 the base safe intervals in [0,1/2] are exactly [15/182,13/154] and [29/70,41/98], with reflected copies. This is an accepted prior exact clipping result; it can also be obtained by intersecting intervals [(14j+1)/(14s),(14j+13)/(14s)] for every s∈C. On the first interval around 1/12, the active upper bounds on each side are 1/12−13|ε| to the left (runner13) and 1/12−11|ε| to the right (11). On the second around5/12 they are 1/12−5|ε| to the left and 1/12−7|ε| to the right (5 and7). In fact the base clearance equals these piecewise affine caps throughout the safe intervals: both endpoints and central phase have the required clearance and there is no intervening integer crossing by any runner, so the minimum of affine distances on each segment is concave. The active runner gives the matching cap. In particular at any t with base clearance z≥1/14, for some peak a/12 with gcd(a,12)=1, z≤1/12−5|t−a/12|. Because 12|w the tail distance≤w|t−a/12|. Optimizing their minimum gives w/[12(w+5)]. This is >1/14 for w>30, so phases outside the base safe intervals cannot beat it. Equality at t=5/12−1/[12(w+5)] on the left of second collar, since w≥36 keeps that time inside and both caps agree. For w=84m it simplifies to archive t=(35m+2)/(84m+5).

Thus the full positive new-speed maximum law is exactly one residue test plus two exceptional multiples and a rational tail; its limit from below is 1/12 with first deficit 5/(12w). The regularized −1/12 is a thematic echo only. This result is specific to this core, not the two-tail or unrestricted conjecture.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a819623feabc44a7715a8986148c835e4a14fa70 — three-gap reframe: literal short arc endpoints carry the equality
- https://github.com/eliottcassidy2000/math/commit/b3f0a795fc3de91dd8eda824e5b4aa0ba6bd7309 — tame/exotic sheet decomposition: different residue fibers obey distinct formulas
- https://github.com/eliottcassidy2000/math/commit/677edc012fe6ac2684accf0cf0cf95dd6be525c4 — covering-bound sample: exact restricted family avoids relying on random margin
