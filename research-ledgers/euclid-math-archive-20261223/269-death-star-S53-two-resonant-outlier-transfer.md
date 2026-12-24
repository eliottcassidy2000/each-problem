# Pass 269 — The two-circle census with two arbitrary resonant outliers

Source [Death-star S53 / THM-982](https://github.com/eliottcassidy2000/math/commit/28eadead8e885f09493534336f4190592d0da8f5) closes canonical deep equivalence. [Pass 268](https://github.com/eliottcassidy2000/each-problem/commit/9b00eccdb6898bcc18cc0269cdc092c8f8c0cb24) adds one arbitrary outlier. Here two outliers may have large common factor and fixed reduced ratio, so their events need not become independent.

Base speeds 1,...,h-1, threshold 1/h. Add distinct v=G a,w=G b >=h, a<b coprime, G=gcd(v,w). Let E_k be old depth >=k; on k>=3 it is exactly the disjoint rational-centered arc union. Put T_k=measure E_k or grid count; denote U_k the intersection of E_k with the union of new bad bands, J_k its intersection with both. For k>=5,
`T'_k=T_k+U_{k-1}-U_k+J_{k-2}-J_{k-1}.`
The two terms correspond to old depth k-1 needing at least one, and old depth k-2 needing both. Exact for real and finite grids, no independence.

## Finite-grid transfer, independent of the common factor

For the two reduced speeds, let k=a*w_b-b*w_a be the determinant of the two witnesses. By strict cross bound |k|<(a+b)/h. For every candidate k choose w_a ≡ -b^{-1}k mod a, in [0,a) (if a=1 use 0), and w_b=(k+b*w_a)/a. The allowed y=Gx interval is
`max((w_a-1/h)/a,(w_b-1/h)/b) < y < min((w_a+1/h)/a,(w_b+1/h)/b)`.
Empty intervals are suppressed; translate by integers or reduce modulo one. Distinct k classes are disjoint by witness uniqueness. Count grid residues r=G p mod q in each interval by strict floor/ceil endpoint conversion, reducing the resulting integer interval modulo q (includes residue 0 if the original open branch crosses zero); split at 0. Each integer range [l,u] inside [0,q-1] is counted using
`1[l<=r<=u]=floor((G p-l)/q)-floor((G p-u-1)/q)`.
On each old integer interval sum the two floors using Euclidean reciprocity. Compute U as two single-band counts minus J. This is O((number old arcs)*(1+(a+b)/h)*log q) floor-sum steps at fixed h; no dependence on the magnitude of G. The entire high-depth bank can be evaluated this way. Arbitrary ratios are allowed, but the complexity depends on the reduced ratio, not just h.

## Continuous limit retains the actual pair correlation
Write p0=2/h, μ=measure of reduced simultaneous bad pair (given by the exact pair branch widths). The new pair mask J=1[D_a∩D_b] has mean μ, union mask U has mean u0=2p0-μ. The oscillation of a periodic primitive of an indicator minus its mean z is <=z(1-z): total positive variation per unit period equals z(1-z). Thus integrating that mask at scale G against any interval of the old shells has error <=z(1-z)/G. If A_1 and A_2 are counts of the connected pieces of the shells E_{k-1}\\E_k and E_{k-2}\\E_{k-1}, respectively, then
`|T'_k - [(1-2p0+μ)T_k+(2p0-2μ)T_{k-1}+μ T_{k-2}]| <= [A_1 u0(1-u0)+A_2 μ(1-μ)]/G.`
This is an actual two-mark convolution, with correlated probabilities (1-2p0+μ,2p0-2μ,μ), not the binomial probabilities unless μ=p0².

Example h=14, a=1,b=2: μ=1/14 (common narrow band), p0=1/7. Probabilities are (11/14,1/7,1/14), not (36/49,12/49,1/49). At depth k=6, old denominators <=3 occur in E4, <=2 in E5 and E6; the d=3 chambers are activated only by two outliers. The old shell at depth4→5 has 4 pieces from d=1,2 plus two d=3 arcs =6; depth5→6 has four pieces. Hence explicit error <=[4*(3/14)*(11/14)+6*(1/14)*(13/14)]/G= (210/196)/G. This retained correlation explains why separate single-outlier errors would miss the d=3 contribution.

## Exact controls
h=5..14, q=2..50, reduced pairs and scale (1,2,h),(3,5,2h+1),(7,9,100h+1),(5,13,h+3). For each compute all strict branch residue intervals and compare to direct joint modular badness, then compare every new depth tail k=5..h+1 with the formula above: 12740 exact tail checks, zero errors. Direct control uses the following identity on each old E_k: S_k=I_k(v)+I_k(w), U_k=S_k-J_k, so T'_k=T_k+S_{k-1}-S_k+J_k+J_{k-2}-2J_{k-1}. This independently checks signs of the shell additions.

The method resolves a strong resonant two-outlier obstruction on a *fixed bounded normalized carrier*, not a fully general runner census or lonely runner conjecture.
