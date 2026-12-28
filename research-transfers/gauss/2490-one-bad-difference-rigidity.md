# Transfer 2490 — one missing directed difference forces a single top hole

Source https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6 (mac-mini S42 checkpoint, quotes the difference-closed rigidity theorem). Strengthen its zero-defect classification to a physical one-pair defect. For a finite positive set S of n≥4 integers let
  B(S)=#{(x,y) in S²:x>y, x−y not in S}.
Then B(S)=0 iff S=d{1,...,n}; B(S)=1 iff S=d({1,...,n−1}∪{n+1}). The definition counts named pairs, not distinct missing values.

Proof: let d=min S. Every element x>d without predecessor x−d in S produces a bad pair (x,d). Connecting by step d decomposes S into chains, the one starting at d and one chain per missing predecessor. If B=0 only d,2d,...,nd remains. If B=1 and S is not a consecutive multiple block, there must be exactly one missing predecessor, so the whole set is the disjoint union A={d,...,rd} and C={b,b+d,...,b+(s−1)d} with b>d and b−d absent. All other positive differences must be in S.
If r=1 and n≥4, C has at least three members and their difference 2d must belong to S; it cannot, since this would either make b=2d and b−d present or contradict its separate residue chain. Hence r≥2.
If b is not a multiple of d and b>2d, then b−2d is a positive difference below the bottom of C in its residue and is absent. If d<b<2d, 2d−b is positive and less than d, also absent. Thus b is a multiple of d. Since b−d absent, b≥(r+2)d; requiring b−2d in S forces b=(r+2)d. If s≥2, the pair (b+d,2d) has the same absent difference b−d, a second bad pair. Therefore s=1 and r=n−1. Conversely the stated shape has exactly one bad pair, ((n+1)d,d), missing nd. This proves the classification.

The size condition matters: n=3 examples {d,b,b+d} with b−d absent have one bad pair at arbitrary aspect ratio. In the n=13 class the unique nonzero-defect primitive shape is {1,...,12,14}; its clearance is exactly 1/13 because it contains consecutive core 1..12 (upper 1/13 by pigeonhole) and t=1/13 witnesses every speed including 14. Thus one named bad-pair difference cannot yield a tight 1/14 sporadic family. More generally any bound B≤r gives at most r+1 step-d chains, but a single *distinct* absent value can arise from many bad pairs and requires separate analysis. This is not a classification of all low-defect shapes or LRC coverage.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/af0ddc66c6dfd239fa605d289f9c30ff73c5ba73 — deletion LES: a missing named incidence is stronger than a scalar gap
- https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb — longest-AP tail classification: actual chain number identifies a subfamily
- https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00 — co-occurrence slope: multiplicity of a distance matters separately from whether it occurs
