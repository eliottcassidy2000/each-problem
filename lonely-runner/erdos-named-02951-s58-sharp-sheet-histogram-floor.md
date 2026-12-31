# Transfer 669: the exact histogram-only replacement for the CV gatekeeper

[Actual S58 source](https://github.com/eliottcassidy2000/math/commit/0053a7237a76e0c3ab16929fd04c4a79a408868c) computes the CV of N_R, the sheet count of a slow core over the 14-fold coordinate, and shows that variance miscalibrates actual floors.

Define N_R(u)=Σ_{a=0}^{13} 1[all v in R: ||v(u+a)/14||>=1/14] on u∈[0,1). Put h_j=Leb{N_R=j}. For an arbitrary measurable fast safe set Q of mass alpha, the exact sharp lower bound for ∫_Q N_R is the lower alpha quantile integral: fill h_0,h_1,… in order until alpha is spent. More explicitly choose s with Σ_{j<s}h_j<=alpha<=Σ_{j<=s}h_j; the lower bound is Σ_{j<s} j h_j + s(alpha−Σ_{j<s}h_j). Every positive-mass histogram cell is nonatomic, so the bound is attained by some Q, though not necessarily any physical fast runner. Proof: any mass assigned to a larger label while a smaller label is not filled can be exchanged, lowering the linear objective. The sharp universal positivity criterion based on the histogram ALONE is h_0<alpha. Relative to m_R alpha, divide the integral by 14 m_R alpha. This dominates every variance-only Cauchy-Schwarz estimate since it optimizes over the actual histogram.

For R={1,..,13} without speed i, alpha=6/7, exact integer table below. D=lcm(R); H_j=D h_j; s1=Σj H_j; bot=7D times lower alpha quantile integral. The exact relative lower floor is bot/(6s1). Values:
```
omit | D | bot | s1 | H0
1 | 360360 | 2162160 | 360360 | 0
2 | 360360 | 706860 | 152460 | 207900
3 | 360360 | 1062600 | 203280 | 157080
4 | 360360 | 155610 | 122220 | 286650
5 | 360360 | 911484 | 181692 | 178668
6 | 360360 | 0 | 41160 | 319200
7 | 51480 | 114382 | 60466 | 38610
8 | 180180 | 437640 | 114000 | 111540
9 | 120120 | 548730 | 98190 | 24570
10 | 360360 | 490840 | 121600 | 238760
11 | 32760 | 166026 | 28398 | 4362
12 | 360360 | 0 | 61344 | 319176
13 | 27720 | 64918 | 13234 | 14486
```
Thus the entire histogram by itself still cannot guarantee a positive floor for precisely missing 6 and missing 12 (two genuine covering completions in the source). For all other eleven omissions this gives a positive optimal histogram-only bound. Missing 7 is NOT the smallest guaranteed histogram bound: missing 4 only guarantees about 0.212 while missing 7 guarantees 0.315. The source's actual floors are a different physical problem.

Replay: all breakpoints in u lie on fractions j/v, v∈R (from t=(k±1/14)/v). Take their union scaled by D, include endpoints 0,D. For each cell (l,r) evaluate the sheet indicator at t=(l+r+2Da)/(28D), using integer products and residues; accumulate H_N += r−l. For bot fill bottom histogram with budget 6D and capacities 7H_j. These are exact integer steps. This is akin to [the peer's named subgroup mass](https://github.com/eliottcassidy2000/each-problem/commit/ac8e1d3838c6b8be4feaca3b6ded28d8d85fb325): a moment or class weight cannot be mistaken for an actual joint event. The remaining obligation is which physical Q may occupy the low sheets; the next transfer keeps literal phase rather than arbitrary rearrangement.