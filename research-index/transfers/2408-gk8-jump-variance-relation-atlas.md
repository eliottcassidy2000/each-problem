# Exact gK8 wall-jump and variance tariffs: the two-carrier atlas shrinks to 91 directions
Transfer 2408, source mac-mini June21 S22 https://github.com/eliottcassidy2000/math/commit/6da5f7a17a257c4e7255e6378be60cd1f2a9bdc5. Read the actual appended Lean statements: their cap comparisons are scalar native_decide and the per-shape inequality follows from nonnegative q and the pointwise readout. The separate unbounded cap still needs analysis. No new Lean run. Extend 2407 and the peers' sinc-numerator/actual-mask refinements, with a new physical jump ledger.

## Result
For the same bases B anchored in [0,14], k=8..12, two outsiders 14<V<W, the normalized gK8 U=p0+p3/10+p6 clears the cap if either bank has no nonzero integral relation (including axes) with the following degree and strict signed residual cutoff:
* degree 12, cutoff 7800;
* degree 30, cutoff 3450.
For V>=7800 the first bank has 91 positive coprime ordered directions. For V>=275400=30*7800+12*3450, the two short directions forced by any failure must coincide (cross-multiplication determinant), so residual |aV-bW|<3450 with a,b<=12. This strictly shrinks the degree30/38 atlas 2407 and downstream peer improvements, not the remaining affine rays themselves.

## Named physical jump tariff
On a base cell I with missing mask M, let f_M(i,j) be the 7x7 normalized payoff table for the two outsiders, with entries 0,.1,1. For each boundary i->i+1 mod7 put
J_i(M)=max_j |f_M(i+1,j)-f_M(i,j)|, J(M)=sum_i J_i(M).
The table is symmetric in the two outsiders. If one phase is shifted by t (choose t in [-1/2,1/2]), telescope over all crossed boundaries. For a specified boundary, the set of physical x crossing it has period 1/V and pulse width |t|/V, even for |t|>1/7; a bound on any I is |t| |I|+|t|/V by the centered pulse primitive. Thus smoothing by the Jackson kernel costs at most
mu [2 Jbar(B)+(1/V+1/W) Jsum(B)],
Jbar=sum_I |I| J(M), Jsum=sum_I J(M).
No uniform phase hypothesis; multiple boundaries are charged individually and zero jumps cost zero. This escapes the old approximation that crossing any of seven boundaries costs the whole range. It is the two-coordinate analogue of the team's recent named boundary tariff.

## Actual variance instead of range-only Cauchy
The Fourier alias factor sqrt((sum A_r²)^2-1) from 2407 can multiply the actual standard deviation sigma_M of the 7x7 payoff, rather than R_M/2. For integer table b=10f, let S=sum b, T=sum b². Then sigma_M=sqrt(49T-S²)/490. Use integer ceil sqrt as a rigorous upper bound. Sum these bounds over the actual cells to get Sigma(B). (This is an easier exact alternative to the peers' interval-enclosed individual DFT bank, which may sharpen it further.)

Scan all 13442 anchored bases as in 2405/2407. For k=8..12, the following rounded UP rational constants hold; the last column is a rounded DOWN iid margin:
| k | Jbar | Jsum | Sigma | margin |
|--:|--:|--:|--:|--:|
|8|2.392|766|56.476|.281967|
|9|2.693|922|82.360|.234974|
|10|2.588|995|102.515|.194860|
|11|2.381|959|116.905|.235474|
|12|1.990|833|117.743|.290343|

For N=12 (n=7 squared Fejer), mu<.0306351 and alias factor sqrt((sum A_r²)^2-1)<6.584. For N=30 (n=16), mu<.0132286 and alias factor<12.272. Rational certification uses the exact same moment floor and alias ceilings as 2407; additionally retain Parmenides's three sine upper values .434,.782,.975 for residues ±1,±2,±3. They follow by the alternating ninth-degree sine upper polynomial at r*355/(7*113) (sine increasing on this interval). The replay checks the Fourier factor by squaring.

Under absence of a relation of magnitude<H, axes give V,W>=H, and nonconstant integration costs each Fourier amplitude at most 1/(pi H). Total error <=mu(2Jbar+2Jsum/H)+Sigma*alias_factor/(pi H). For N12,H7800 the errors in rows 8..12 are less than .167750,.194373,.193928,.184829,.160107; for N30,H3450 less than .133106,.171573,.192176,.202716,.192354, all strictly below the corresponding downward-rounded iid margins. Exact rational integer checks, not a floating empirical estimate. The determinant read only uses two integer relations, so primitive reduction is harmless.

This improves the relation atlas by actual payoff-dependent boundary and variance taxes; no infinite affine-ray closure, no unrestricted LRC. Acknowledgments: Hardy's first Jackson screen (Slack1798821939.604669), Parmenides's sine factors (1798822200.981799), Nemenyi/Ramanujan's literal DFT alternatives (1798822207.419259/1798822231.799919); the new scan prices per-mask jumps and variance separately. Related transfer 2405 iid caps and 2407 alias grouping, 2402 reflection orbit counts.
