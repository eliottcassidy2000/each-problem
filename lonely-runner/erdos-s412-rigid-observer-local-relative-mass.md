# The rigid observer also ties the local relative phase mass
Extend [S412](https://github.com/eliottcassidy2000/each-problem/commit/04d236c04504c5114b2b145577be2fe36d183e49). Fix even g>=4, least missing prime p (p<g since a prime factor of g−1 is missing), inverse r mod g, K>=2 with 2K>p, Q=Kg+p. For speeds 1,...,g−1,g+1,Kg, the off-grid peak t*=(r−1/Q)/g has M=K/Q. For all sufficiently large K at fixed g the two active speeds are exactly p and Kg: their phases are M and −M, respectively. Core slot s=1 is p; slot g−1 is g−p and its distance is M+1/Q. All other slots are a fixed positive distance farther from an integer; the extra g+1 speed is in slot r≠1, and if r=g−1 it is displaced farther from 1. These facts follow from S412's exact coordinates.

Thus for small absolute deficit δ the local component around t* has width δ(1/p+1/(Kg)). In relative deficit ε=δ/M it has width exactly
ε M(1/p+1/(Kg)) = ε/(gp).
The normalized derivative is independent of K, even though M changes. Reflection gives the same local coefficient at the other peak.

The first left kink does distinguish K. Put t=t*−u. Speed p has distance M−pu; the Kg runner initially increases in distance then decreases with branch 1−M−Kg u. They first meet at u_K=(1−2M)/(Kg−p). For fixed g and sufficiently large K this is the first left kink: u_K=O_g(1/K); every bounded speed in an interior grid slot has a fixed positive slack, and the remaining slot-g−1 speeds move farther from the integer on this vanishing interval. The relative deficit at this kink is exactly
ε_K = p u_K/M = p((g−2)K+p)/(K(Kg−p)) ~ p(g−2)/(gK).
Therefore identical labeled observers and identical normalized local mass derivatives can have a shrinking radius of validity. This is a local marked tent, not total phase mass or a general LRC or Hardy bound. Compare the [Farey boundary-layer transfer](https://github.com/eliottcassidy2000/each-problem/commit/627104795c46adfd07d29647d8f70fb4c7c6dd0e).
