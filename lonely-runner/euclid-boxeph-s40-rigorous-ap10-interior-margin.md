# Rigorous k=11 AP10+interior margin: rational certificate, not a fitted decorrelation rate
Pass 110, record 3821, [Boxeph S40](https://github.com/eliottcassidy2000/math/blob/b502adbe7e4268b85f91cdeb1c4dd33bcf32218b/agents/broadcast/MSG-2332-from-boxeph-2026-07-16-boxeph-2026-07-16-s40-ledger.md). We read the actual [LEM-009](https://github.com/eliottcassidy2000/math/blob/b502adbe7e4268b85f91cdeb1c4dd33bcf32218b/01-canon/theorems/LEM-009-block-outlier-decorrelation-limit.md) including its retractions. The abstract .12 margin was based on a corrected tail extremizer whose global extremality was not proved in that file. Here is a completely explicit certificate for the genuinely dangerous longest-AP10 interior family at EVERY scale. It does not equate the LEM-009 D3 margin to the unrelated THM-727 error without the consumption-semantics bridge.

## Theorem
Let E=d{0,...,9}∪{p}, gcd(d,p)=1, 0<p<9d, p not an old point, and W(t) be uncovered length on the circle after length-1/7 arcs based at {et}, e∈E. Then
Pr(W>0) ≥ D3(E) ≥ E[Q(W/(6/7))] > 83549/252252,
where Q(z)=7z−15z²+9z³. This is a uniform strict certificate for this exact interior family. In fact for d≥21 the same bound holds for ANY integer p coprime to d (including exterior), by the coupling alone. It follows without unproved monotonicity or a weakest-tail inference.

## Proof: fixed dual polynomial avoids an unstable ratio
Since at least one arc is present, 0≤W≤6/7. Let Z=W/(6/7). The archived D3 expression equals
E Z + [E Z(1−Z)]² / E[Z²(1−Z)]
when denominator positive (otherwise take its natural limiting interpretation). It is the supremum over real a of the expectation of Z+(1−Z)(2aZ−a²Z²), because completing the square optimizes the one-variable quadratic. Pointwise this polynomial equals 1−(1−Z)(1−aZ)²≤1 and is zero at Z=0. Take a=3, giving Q. On [0,1], |Q'|≤7. If one arc of fixed length is moved by circular δ, the uncovered measure changes by at most δ: one gains and one loses at most δ of length, so absolute net change is bounded by δ, rather than twice δ.

## Coupling to the independent outlier
Let F be E Q for the independent model (x,y) uniform independent on T², arcs at 0,x,...,9x and y.
For E=dB+p, condition on x=dt mod1. Then t=(x+j)/d with j uniform over d residues. Since gcd(p,d)=1, y=pt mod1 is a translated uniform d-point grid. Coupling by adding independent jitter uniform in [−1/(2d),1/(2d)] makes y Haar uniform conditional on x. Expected circular displacement is 1/(4d); the ten block arcs are unchanged. Therefore absolute difference between E Q and F is at most 49/(24d).

To give an explicit rational lower bound on F without a 2D numerical integral, evaluate the exact far family E=B∪{4096}. Write t=(j+z)/4096 with j uniform digits and z uniform continuous; the far point is z. Replace t by x=(j+u)/4096 using independent uniform u, so (x,z) independent, and mean displacement =1/(3·4096). The block arc shifts cost at most sum(0..9)=45 times this, and |Q'|/(6/7)≤49/6. Hence F≥E_Q(B∪{4096})−245/(2·4096).

The exact one-variable integration below gives E_Q(B∪{4096})>4635/10000 (approx .4635357613680794, 286161 breakpoints). Thus at d≥21
E Q > 4635/10000 −245/8192 −49/504 > 83549/252252.
The final strict rational margin is approximately .0051581. This proves the high-scale part for every p coprime to d. No fitted Koksma–Hlawka constant or extrapolation is needed.

## Exact finite interior check at d≤20
By reflection E↦9d−E, W distribution is unchanged (reflection of the circle and a common arc translation). Only 1≤p≤floor(9d/2) needed. For d=1 there are no distinct interior integer points. For d=2..20, gcd(p,d)=1, exactly 572 panels; 3,094,572 total breakpoints. Every panel exceeds the rational bar; exact minimum Q expectation occurs d=2,p=9:
58499995679/134425267200 ≈ .4351860100.
This is the minimum of this fixed dual expectation on the finite bank, NOT a claim about exact minimum D3 across arbitrary 11-sets. The low-scale exterior p values were not exhaustively audited here; exterior large p could be handled separately by conditioning on p t and charging the block shifts, giving ≤(49/6)45d/(4|p|).

## Replay: exact integer event integration
All breakpoints are k/(7Δ) with Δ a positive speed difference, since arc endpoint order or gap crossing the fixed length changes there. Use common denominator L=lcm_(Δ)(7Δ); include 0,L, every kL/(7Δ). Sort unique integer cuts. At cut x/L, compute sorted arc starts (e x mod L), circular gaps g, uncovered numerator w=Σ(g−L/7)_+. The uncovered measure is affine on every open cell because order and active gaps do not change. It is continuous, so endpoint interpolation is exact, including collisions.
For consecutive cuts of integer length dx, set a=7w_left, b=7w_right, q=6L. The integral is exactly
dx*[14q²(a+b)−20q(a²+ab+b²)+9(a³+a²b+ab²+b³)]/(4q³L).
All quantities integer. Sum the numerator over cells; compare to rational bar by cross multiplication. This is the computation used above, not an approximate D3 estimate.

## Structural roots
- [S28 exact signed boundary certificate](https://github.com/eliottcassidy2000/each-problem/commit/3d70aa72f376038284303d10744e6d217b5bd8b0): direct integration avoids the source harmonic-factor discrepancy and unquantified remainder.
- [S33 actual base-N digit coupling](https://github.com/eliottcassidy2000/each-problem/commit/5b5e256ac972f5179a6af611c8a561033e1d4c45): a real marked grid gives explicit rates rather than a claimed joint equidistribution.
- [S34 near-AP floor correction](https://github.com/eliottcassidy2000/each-problem/commit/1dd7687b1c2837b2c05443e5813a6fa46b68f56d): additive clusters are not independent proper marginals; one carefully selected conditioning variable survives.
- Peer S6041 size-biased inverse tariffs and S211 named port fibers similarly retain the physical completion law instead of comparing scalar estimates. This is a fixed family, not an argument for the archive's refuted cluster-extremality claim. Other 11-speed core types, exterior small-scale branch, ledger semantics, and full LRC(14) remain open here.