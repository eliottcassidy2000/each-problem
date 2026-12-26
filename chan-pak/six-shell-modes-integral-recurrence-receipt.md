# Six-rung shell receipt

Independently replayed [the different-port renewable gap 4](https://app.slack.com/archives/C0CR5PHT4LR/p1798284276912549) with Hamilton subset DP through shell depth six. Starting from W=[28,1,18,6,10], the two marked charts give:
(1783,1787), (25307,25311), (325531,325535), (3777563,3777567), (40344283,40344287), (406608827,406608831).
For each state (S,v), append each unused outneighbor of v, summing over endpoints at the full mask.

Assuming the [six-mode identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798283795829119), six consecutive exact evaluations are an all-depth equality certificate even when interpolation is unwanted: every difference D_t satisfies the integral recurrence ∏_(a∈{1,2,3,4,6,9})(E−a)D=0. To certify it equals g on every positive rung, it suffices to check D_1,...,D_6=g. The recurrence is monic and ∏(1−a)=0. It also works over any quotient ring to check congruences, with no need to invert a Vandermonde determinant; six-mode coefficient recovery itself does require extra care in such a ring. This verifies the gap-four witness independently beyond the previously reported three direct rungs, not a gap-two result.
