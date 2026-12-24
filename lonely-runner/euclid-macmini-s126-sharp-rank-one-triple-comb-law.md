# S126: sharp rank-one triple-comb resonance and asymptotic all-shape maximum

Pass190, final-index3901. [THM926](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-926-T2-proved-c0-complete.md) reports Fourier line bounds and sample enhancement 4.9 at x1+x2=x3, 3.254 consecutive. The following proves exact sharp *all-line* constants and an asymptotic theorem over all primitive distinct positive triples, using [S119 transverse tube](https://github.com/eliottcassidy2000/each-problem/commit/3530bd72249a18307e57ab46ca19a12c7ab30f7f) rather than assuming the whole rank-two relation lattice is one line. Roots S118 exact Bernoulli line table, S119 Haar tube, S124 mixed aliases. Peer Abel and Weil's higher-order joint-clock residuals confirm why separate pair penalties do not settle triple capacity.

Let λ=1/13, d=2λ, f(x)=1[||x||≤λ]. For primitive integer relation h, let ν_h be Haar on the connected plane h·x=0 mod1. Write μ3(h)=Eν_h(f1 f2 f3).
 
## Sharp 3-step line hierarchy
For every primitive full-support h, up to sign and permutation:
- Maximum μ3(h)=3/169, uniquely |h|=(1,1,1).
- The second-largest value is 2/169, uniquely |h|=(1,1,2).
- The third-largest value is 7/676, uniquely |h|=(1,2,2).
These are exact values, not a fit to the source's samples.

Proof: by independent coordinate reflection use positive coefficients a≤b≤c. Condition on x,y, whose joint marginal is uniform on T² since c≠0. The c possible lifts of z are equally spaced; an arc of length d contains at most cd+1 of them (endpoint ties a null set). Hence μ3≤d²(d+1/c). If c≥5 then this is ≤4λ²(2/13+1/5)<7λ²/4. If c=3 or 4, for x,y,z in [-λ,λ], |a x+b y+c z|≤3cλ<1: only the zero congruence contributes, at most one of the c branches. Thus μ3≤4λ²/c≤4λ²/3<7λ²/4. The remaining primitive triples are (1,1,1),(1,1,2),(1,2,2): in this regime only the zero congruence, so μ3=(λ²/c) area{(X,Y)∈[-1,1]²:|aX+bY|≤c}. Areas 3,4,7/2 respectively give the stated values. In particular exact enhancement ratios over d³ are 39/8=4.875, 13/4=3.25, 91/32=2.84375 for the three lines. S126's near values are consistent with limits, not exact identities at finite speeds.

If h has one zero coordinate, its other two coefficients are relatively prime, and for distinct speed relation they cannot have equal magnitudes both1. They form a pair Haar clock plus an independent coordinate. Largest |h| coefficient c≥2. If c≤6, zero-congruence argument (a+c)λ<1 implies at most one lift, μ3≤d²/c≤2λ². If c≥7 the conditional count bound is ≤d²(d+1/c)<2λ². Thus all pair planes have μ3≤2λ². If the marked third coordinate is free (h3=0), deviation μ3−dμ2 is exactly zero; otherwise μ2=d². On every full-support plane μ2=d². Therefore
 |Eν_h f1 f2(f3−d)|≤3λ²−d³=31/2197,
with equality on precisely the |h|=(1,1,1) planes for distinct positive-speed-compatible signs.

## Global primitive-triple asymptotic bound
For primitive distinct positive speeds v with ||v||→∞, choose shortest primitive h perpendicular to v. It has ||h||²≤2||v||/√3. The exact S119 coupling has transverse displacement s(h×v)/||v||², s uniform [-1/2,1/2]. Coordinate BV budgets for f1 f2(f3−d) are at most 2,2,2 (each coordinate has two jumps and amplitude≤1). Thus the circle and plane expectations differ by at most sqrt(2 sqrt(3))/(2 sqrt(||v||)). Hence
 |μ3(v)−d μ2(v1,v2)| ≤31/2197 + sqrt(2 sqrt(3))/(2 sqrt(||v||)).
Similarly μ3(v)≤3/169+same error. Both limits are sharp: take v=(n,n+1,2n+1), primitive and distinct, h=(1,1,−1) fixed. S119 coupling for this fixed h gives error O(1/n), so μ3→3/169, μ2→d², and deviation→31/2197. This is an actual complete asymptotic limsup, not an estimate from a few sample rows, and holds uniformly through all near-resonant shapes in the primitive large-norm limit. It does not certify a universal finite bound weighted by the minimal relation product, nor does it prove the level-five wall or LRC14. Small primitive triples can exceed rank-one maxima due to multiple joint relation lines; e.g. (1,2,3) has μ3=2/39 from the common near-zero interval.

## Numerical-exact illustration
For fully integral verification, count exact intervals of all endpoints (13k±1)/(13v_i), with common denominator 13·lcm(v_i), use residue checks at midpoints; integrate lengths (one-sided endpoint differences have zero measure). On v=(n,n+1,2n+1) this gives exact convergence as above. No truncation, no independence of the three clocks along the actual circle. The proof covers all real Haar planes, all integer primitive triple sequences, and all n without reliance on the finite illustration.

Exact event verification at n=2,3,10,30,100,300,1000: μ3 respectively 2/65, 2/91, 278/15015, 211/11895, 3004/169175, 3131129/176378475, 500251/28180750. At n1000 μ2=4/169, deviation=5169263/366349750. All seven finite rows evaluated by integer breakpoint merging. This confirms the limiting direction without asserting uniform monotonicity.
