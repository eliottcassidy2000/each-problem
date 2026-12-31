# S516: all-scale source-gap corridor census AND exact clearance-distribution correction

Actual [S516](https://github.com/eliottcassidy2000/math/commit/fe62f3b64f480a5943ae0cd39ea996aa01dfccee) records 24/48/96,42/84,64/128/256 open-corridor counts for the N14,16,18 hard ladders. The prior clipping theorem yields their complete closed/positive component law, and a new uniform distribution formula valid at every threshold.

Let B={1,…,N−1} minus the hard skip (6,14,8 for N14,16,18), V_d={1}∪dB. At threshold h=1/N let F be the base good set {x: min_{q∈B}||qx||≥h}. Exact endpoint bank (sort (Nk±1)/(Nq), test midpoint and endpoints) gives:
|N|positive components|isolated sites|base good measure|
|---:|---:|---:|---:|
|14|4|6|7/858|
|16|6|8|101/6435|
|18|8|6|3403/262548|

Positive component width multisets in order around the circle:
N14: 1/728,5/1848,5/1848,1/728.
N16: 1/780,1/360,1/264,1/264,1/360,1/780.
N18: 1/1632,1/864,1/352,7/3744,7/3744,1/352,1/864,1/1632.
Isolated sites are exactly the units a/N in each case. The source-gap predicate is equivalent to goodness (THM-384). For all d multiple N/2, both clipping endpoints project to a bad base point (0 or 1/2). Every base component, including any isolated site, has exactly (1−2/N)d retained copies. Therefore the true positive corridor count and isolated witness count are respectively (1−2/N)d times the first two columns, their widths are the base widths divided by d, and the total Lebesgue measure of the good set is exactly (1−2/N) times the base measure, INDEPENDENT of d. This gives the source's finite dyadic count rows and every non-dyadic multiple too.

**Distribution formula at all thresholds.** For an arbitrary fixed integer base B, arbitrary d≥1 and θ∈[0,1/2], let f_θ(x)=1[min_{q∈B}||qx||≥θ], M_θ=∫_0^1 f_θ, and primitive F_θ(r)=∫_0^r f_θ with r={dθ}. The good mass of V_d at threshold θ is exactly
    G_d(θ)=(1−2θ)M_θ + (2/d)[r M_θ−F_θ(r)].
Proof: clip t to [θ,1−θ] for spare1; then integrate f_θ(dt). Since f_θ is reflection-symmetric, the two clipped tails have equal integrals, and periodicity splits the first tail into floor(dθ) whole periods plus F_θ(r). Equality at isolated wall points has no effect on the measure. In particular if dθ is integral or half-integral the correction vanishes exactly.

Uniform bound: reflection symmetry gives F_θ(1/2)=M_θ/2. For r≤1/2, the fact 0≤f≤1 imposes max(0,r−(1−M)/2)≤F(r)≤min(r,M/2), hence |rM−F(r)|≤M(1−M)/2≤1/8. For r≥1/2 reflect. Thus |G_d(θ)−(1−2θ)M_θ|≤1/(4d) simultaneously at EVERY θ. This is a uniform clearance-distribution law, rather than pointwise phase independence. The limiting curve is exactly that of min(independent uniform spare clearance, base clearance); the finite oscillatory correction retains the literal spare phase.

The component theorem uses the specified base endpoint exclusion; the distribution identity does not. It gives no universal positive lower bound on M_{1/N} for arbitrary hard bases, and does not convert positive measure into an all-speed LRC proof.
