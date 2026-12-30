# S450 transfer: exact marked zonotope facet-to-gap ledger

Read [S450 source](https://github.com/eliottcassidy2000/math/commit/16b884fb6f302abc772538ba2f2c3dca413946d4), its HYP-1901, reflection, and exact output. This supplies its requested physical correspondence between the projected cube, the endpoints and the marked finite incidence problem. It does not prove the unrestricted Lonely Runner conjecture. The archived status of preprints is not a claim about their current acceptance.

Let v=(v_1,...,v_k) be positive integer speeds, 0<delta<1/2, c=m+(1/2,...,1/2) for m in Z^k, and R=1/2-delta. Safe times in the named lift m satisfy |v_i t-c_i|<=R for all i. Write pi for projection modulo the real line Rv. The quotient lattice for primitive v is pi(Z^k), and pi([-R,R]^k) is its projected box (zonotope).

## Exact marked support and width
For an arbitrary box with half widths R_i>=0, the projected membership pi(c) in pi(product[-R_i,R_i]) holds iff
    |v_j c_i-v_i c_j| <= v_j R_i+v_i R_j for all i,j.
Indeed the intervals [(c_i-R_i)/v_i,(c_i+R_i)/v_i] have common intersection iff pairwise intersect, by one-dimensional Helly. The displayed conditions are exactly those pairwise interval inequalities, giving the two-coordinate facet normals.

In the uniform case define L_i=(m_i+delta)/v_i and U_i=(m_i+1-delta)/v_i. Let L=max L_i,U=min U_i. The signed length of the common interval is
    U-L = min_(i,j) [ (v_i+v_j)R - |v_j c_i-v_i c_j| ]/(v_i v_j).
Include i=j; this detects a width limited by a single coordinate. The formula is exact even when negative. To obtain it, take all ordered differences U_i-L_j, then combine the two orientations for each unordered pair. With positive width, the pair of attaining inequalities is a *named* left/right endpoint certificate. With zero width it gives an isolated safe time. With negative width the pair is a separating facet certificate that this lift cannot be safe.

Equivalently a safe interval of length at least ell>=0 exists in this lift iff pi(c) lies in the projected box of half widths R_i=R-ell v_i/2. These must be nonnegative; the pair conditions are exactly the displayed weighted slack inequality. This is an anisotropic erosion of the original box, rather than simply its scalar covering radius.

## Recovering the endpoint incidence and mass
For each m with U>=L, record the left owner set {i:L_i=L} and right owner set {i:U_i=U}. Every unprotected boundary endpoint is one of these two ends of an actual feasible interval; the endpoint at L=U is one *physical* point with both owner sets. At a positive interval no interior point can meet any original boundary, since every interval constraint is strict there. At a singleton all active owners appear in its two sets. Thus the total number of unprotected labelled rows is the sum of the two active-set sizes over feasible lifts, while the number of distinct physical exposed points is 2 times the count of positive feasible lifts plus the count of zero-width feasible lifts. The safe mass is the sum of positive widths; its maximum positive component length is their maximum (zero for a singleton-only set). Distinct lifts cannot share a safe point because at delta>0 each floor(v_i t) is unique. Quotienting m by addition of v is period-one translation; if v has gcd d>1, a primitive quotient must also retain the covering degree d. Distinct point and labelled row counts multiply by d under uniform speed dilation, while maximum width divides by d and mass stays fixed. Hence the scalar zonotope radius cannot itself recover the full marked ledger.

The ordinary protected incidence at an individual endpoint t=(m_i+s)/v_i, s=delta or 1-delta, is also directly readable by interval comparison: lower-owner boundary t=L_i is protected by j precisely when t<L_j or t>U_j in its actual lift m_j=floor(v_j t) (and likewise for an upper owner). Strictness is essential. At integer-crossing times the relevant coordinate is forbidden directly; choose its actual floor, with t=0 mod1 handled the same way. All of this uses only the marked coordinate normals and affine positions, not generic graph coloring.

## Exact archived replay
Enumerate the floor-change cells t in [0,1] where m=floor(vt) is constant. For every nonempty interior cell compute L_i,U_i and compare the weighted pair slack. Independently construct the set of all boundary events then test every endpoint and intervening midpoint. 3,039 exact speed/threshold cases (all increasing subsets of 2..5 speeds from 1..11 at thresholds 1/3,1/(k+1),1/(k+3), plus 3 archived length-13 cases) agree for total safe mass, longest component and labelled rows. Integer time grid Q=denominator(delta)*lcm(v_i); the pair test can also be done by exact numerator multiplication.

| Archive row, n=14 | Positive intervals | Isolated safe points | Physical exposed endpoints | Labelled endpoints |
|---|---:|---:|---:|---:|
| initial 1..13 | 0 | 6 | 6 | 12 |
| seven-ladder | 24 | 36 | 84 | 120 |
| S380 gate ladder | 48 | 72 | 168 | 240 |

All feasible lifts in these three rows have one left and one right owner. For the seven-ladder and S380 the mass is 1/143; the maximum lengths normalized by threshold are respectively 5/924 and 5/1848, matching the archive. The new distinction is physical point count versus labelled owner count and isolated versus positive components. The total counts double in the exported-debt ladder, but the maximum width halves; it is not merely a density change.

The [S440 budget curve](https://github.com/eliottcassidy2000/each-problem/commit/b1cd52e744a146371e4f7659676d36836a5c2d5d) resolves individual inverse-residue owner labels; [S431 neighboring cuts](https://github.com/eliottcassidy2000/each-problem/commit/0eb4100667ca68a8e5e3858410d9e3981e0408b1) preserves ordered geometry; [S421 primorial sandwich](https://github.com/eliottcassidy2000/each-problem/commit/71633c6d64da88289fae3fbc89e3d622b41cae24) warns against estimating physical gaps by unweighted endpoint counts. The peer's [two-window shared-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3) addresses a different arithmetic correlation. The unresolved step is a uniform nonnegative-slack lift for arbitrary primitive speed vectors.
