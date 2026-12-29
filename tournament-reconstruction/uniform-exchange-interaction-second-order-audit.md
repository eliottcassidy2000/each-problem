# Independent audit of the second-order uniform tournament exchange coefficient

Transfer 1494 defined the [uniform labeled regression](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae). After the [leading coefficient calculation](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50), a collaborator supplied the second-order motif expansion. The following derives and checks its counts and signs. Let m be the old order, n=m+1, and mu=mu_m; retain D', the old Hamilton deviation P', and residual Z from the leading proof. Then
```
a_int = 4/m - 112/(9m²) + O(m^(-5/2)).
```

## Numerator

New degree two is exactly annihilated by residualization. A degree-2k marked new-vertex projection has L² norm O(mu_n n^(-(k+1)/2)); the old normalized Hamilton tail from degree 2j has L⁴ norm O(m^(-j/2)), by Bonami level by level and the factorial energy bound. D' has L⁴ norm O(m). So new degree >=8 with old degree >=4 and new degree >=6 with old degree >=6 both contribute O(mu² m^(-3/2)). Old degree >=6 cannot reach new degree four: D' shares at most one old edge with an old monomial. The following list contains all terms through order 1/m after dividing the numerator by mu².

1. New H4, old P2. Vertex-disjoint wedge pairs give (3/4)(m-3)(m-4)/(m(m-1)) by the leading proof. A pair intersecting at one vertex is nonzero in degree four only if both meet there at endpoints, forming one length-four path. A new triple has four old-endpoint incidences across its three wedges, so there are 4 binom(m,2)(m-2)_2=2(m)_4 ordered pairs. In those oriented wedge coordinates the sign from a directed length-four path is +, and its coefficient has magnitude 2 mu_n/(n)_4. This gives (m-3)/(m(m-1)). Two distinct wedges sharing an edge fall to degree two; if they share two vertices but no edge their four-edge support has at most four vertices and cannot be a path forest. Sum: 3/4-7/(2m)+O(m^(-2)).
2. New H4, old P4. One edge must cancel, so D' must contain one old edge and one new edge. Two disjoint old wedges give (m)_6/8 supports. For each of their four edges, the new edge must attach at the old wedge center to keep that wedge; attaching at the other end would leave two isolated one-edge components. The new D' wedge sign is negative, and the old and new disjoint-wedge coefficients are positive with magnitude 4 times their respective factorial factors. This gives -1/m+O(m^(-2)). The alternative old length-four path has one fewer free old vertex and only a bounded number of replacements per path.
3. New H6, old P4. Maximum old support comprises two vertex-disjoint old wedges disjoint from the two old sites of D'; there are 3(m)_8/16 pairs. Their new forest comprises three disjoint wedges, with negative coefficient of magnitude 8 mu_n/(n)_6. Combined with D's negative sign and the positive two-wedge coefficient this gives +3/(4m)+O(m^(-2)). All other supports lose an old vertex.

Here (m)_j is a falling factorial. The aggregate numerator is therefore mu²[3/4-15/(4m)+O(m^(-3/2))].

## Denominator

Let Q be the old sum of squared signed scores, W=Q-EQ, and p=P'/mu; p2=-W/(m)_2. From E[D'^2|old]=(binom(m,2)+Q)/16, the cross correction is E[Wp²]/16. In W³ only triples of wedge supports with empty XOR survive. They are triples of pairwise incident edges: stars have positive product, triangles negative, and each choice contributes magnitude 2³ with all 3! orders. Thus E W³=48[m binom(m-1,3)-binom(m,3)] and E[W p2²]=8+O(1/m). For E[W p2 p4], W² has signed coefficient 8 on a disjoint-wedge support, whose p4 coefficient is +4/(m)_4 in those coordinates. These (m)_6/8 supports give 2 E[W p2 p4]=-8+O(1/m); old length-four paths are O(m^5) supports with bounded W² coefficients, and cost O(1/m). W p2 has degree at most four, so higher cross terms with p2 vanish. The remaining E[W p_(>=4)²] is O(m^(-1/2)) by ||W||₂=O(m^(3/2)) and the L⁴ tail bound. The two constants cancel.

The independent variance product contributes 3m/16-3/16+O(1/m) after dividing by mu². The exact regression subtraction is Cov(D'P',D')²/Var(D'), which equals mu² (m-2)²/[12 binom(m,2)] and contributes a limiting 1/6. Hence the denominator divided by mu² is 3m/16-17/48+O(m^(-1/2)). Dividing confirms -112/9. This is the raw population coefficient only, not a claim about fits over classes.
