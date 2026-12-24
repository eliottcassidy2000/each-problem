# Nov10 KPS S21: third-order relative variance of random extensions of a fixed tournament

Archive pass 134/5413, index 5283. Historical [THM-5126 / S21 close](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806) proves the exact mean of H for k new vertices. Credit the later archive's already-known [even-forest Walsh coefficients and full noise spectrum](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md) and [third-order fluctuation shapes](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/05-knowledge/results/tournament_random_hamilton_paths_third_order_fluctuation_20261210.md). The new result conditions on a specified physical fixed core, not a fresh uniform board or an independent sign approximation.

**Theorem.** Fix any labelled n-vertex tournament T, and uniformly extend it by k vertices with independent fair orientations of all unordered pairs not already in T. Write N=n+k, C3(T) the number of directed triangles of T. Then as k->infinity, with n fixed,

    Var(H | T) / E(H | T)^2 =
      2/N + [8 binom(n,3) - 32 C3(T) - 14/3]/N³ + O_n(N^-4).

In particular the N^-2 coefficient cancels for every fixed T. Dependence on the fixed core first enters at order N^-3, and is entirely its triangle count. Two equal-sized cores have variance difference in this normalization equal to −32 times their triangle-count difference divided by N³, up to O_n(N^-4). This is a probabilistic extension statement, not scalar Chan–Pak occupancy or any claim about dependent prime signs.

## 1. Known even-forest expansion, exact whole-board variance

Normalize X=H/(N!/2^(N-1)). Use one sign per unordered pair, with sigma_uv=+1 for the arc u->v in its listed orientation and sigma_vu=-sigma_uv. Expanding the products (1+sigma_uv) along each ordered Hamilton path gives a Fourier–Walsh expansion. A contributing support must be a forest of vertex-disjoint paths; an odd edge-length component cancels by reversal. For total edge count 2j, c nontrivial components (each even), the coefficient is 2^c/(N)_(2j) times the sign of orienting each path in a chosen direction (unchanged under reversal). Here falling factorial (N)_a=N(N-1)...(N-a+1). This is the inherited Walsh identity; contracting the components and choosing directions also gives a direct proof.

For fixed j,c the number of supports is (N)_(2j+c) binom(j-1,c-1)/(2^c c!), since the c positive half-edge-lengths sum to j, and oriented ordered components have c!2^c representations. Thus the exact variance of X on the uniform full tournament is

    V_N = sum_{j>=1, 1<=c<=min(j,N-2j)}
      2^c binom(j-1,c-1) (N-2j)_c / [c! (N)_(2j)].

For the tail estimate, (N)_a >= (N/e)^a follows by averaging the logs of the largest a integers and N! >=(N/e)^N. Hence level j contributes <= 2*3^(j-1) e^(2j) N^(-j); for any fixed j0 its summed tail is O(N^-j0). Expand terms with j<=3:

* j=1,c=1: 2/N - 2/N² - 2/N³ + O(N^-4).
* j=2,c=2: 2/N² - 6/N³ + O(N^-4).
* j=2,c=1: 2/N³ + O(N^-4).
* j=3,c=3: (4/3)/N³ + O(N^-4), all other c cost at least N^-4.

Therefore V_N=2/N-14/(3N³)+O(N^-4).

## 2. Conditioning on the named core

Let F be its fixed edge set and m=binom(n,2). Define s_u=sum_{v in V(T), v!=u} sigma_uv, and W the sum of directed-wedge signs over all two-edge paths of the core, each unoriented wedge once.

    W = (n(n-1)-sum_u s_u²)/2 = 4 C3(T)-binom(n,3).

Indeed each wedge at u contributes sigma_vu sigma_uw=-sigma_uv sigma_uw. Equivalently a transitive triple has sum −1 and a cyclic triple +3, proving the triangle identity. Conditioning old signs turns each Fourier support into the product over its remaining variable edges, weighted by its fixed signs. The conditional mean is exactly

    E(X|T)=1+2 W/(N)_2+O_n(N^-4),

since only supports entirely within fixed core contribute and the next possible degree is four.

Three corrections to uniform V_N survive through order N^-3. Write A=2/(N)_2 for the ordinary wedge coefficient magnitude.

1. **Removed variable degree-two wedges.** The 2m(N−n) wedges using one fixed edge and one exterior vertex are no longer degree-two; a bounded number of wholly fixed wedges are also removed. Thus the full j=1 term loses 2m(N−n) A²+O_n(N^-4) = 8m/N³+O_n(N^-4).
2. **Added linear variance.** For each variable edge uw with old u, new w, the wedges using any fixed edge incident at u supply one combined signed coefficient of magnitude A |s_u|. No other variable edges have a degree-two source with a fixed edge. Their total squared contribution is (N−n) A² sum_u s_u² = 4 sum_u s_u²/N³ + O_n(N^-4).
3. **Product cross term.** For a variable wedge wholly on new vertices, its degree-two coefficient A times its sign meets the degree-four supports comprising that wedge and any fixed core wedge. The latter have combined coefficient 4W/(N)_4 times its sign. Their cross term is 16W/[(N)_2(N)_4] per variable wedge. There are (N−n)_3/2 such wedges, giving +8W/N³+O_n(N^-4). A variable wedge touching the fixed core has only O_n(N²) locations, yielding O_n(N^-4) cross contribution. A wholly new wedge disjoint from fixed vertices can only pair with a fixed even-path component, necessarily another wedge at degree four; all such terms were counted.

Adding gives Var(X|T)=V_N+[−8m+4 sum s_u²+8W]/N³+O_n(N^-4)=V_N+O_n(N^-4), because 8W=8m−4 sum s_u². **All three core-dependent corrections cancel before dividing by the conditional mean.** Dividing by (1+2W/(N)_2+O_n(N^-4))² gives relative variance V_N−8W/N³+O_n(N^-4), which is the claimed formula. This cancellation is why recording just removed wedges would predict the wrong dependence.

## 3. Rigorous omitted-term budget

For any fixed j<=6, a specified nonempty fixed edge subset P of an even path forest uses v(P)>=|P|+1 distinct core vertices. A support with c<=j nontrivial components has 2j+c vertices, so there are O_n(N^(2j+c-v(P))) possibilities containing P. Squared normalized coefficients are O(N^-4j), giving squared L² norm O_n(N^(-j-v(P))) for the terms with that fixed subset exactly. Empty P uses v(P)=0. There are only a fixed number (depending on n) of P. Outputs of different remaining Walsh degrees are orthogonal. The same original j with any nonempty support P therefore costs O_n(N^-j-2) in each nonzero remaining degree, so j>=2 contributes only O_n(N^-4) there. The removed original square norms satisfy the same bound. For unequal j<j', equal remaining degree requires |P'|−|P|=2(j'−j). Cauchy–Schwarz bounds their cross term by O_n(N^(-(j+j'+v(P)+v(P'))/2)). For nonconstant variable degree this is O_n(N^-4) except precisely j=1,P=empty,j'=2,|P'|=2, which is correction3. (For j=1,P nonempty and positive variable degree, |P|=1; then |P'|>=3 and the exponent is >=4.5.) This accounts for all pairs through j=6.

Finally condition the tail j>=7: its unconditional squared norm is O(N^-7) by section1, so the conditional squared norm is at most 2^m times that, O_n(N^-7). The centered lower degrees conditioned have squared norm O_n(N^-1) by the same conditioning bound on the full nonconstant part. Their cross term is O_n(N^-4) by Cauchy–Schwarz. Constants do not affect variance. This proves the remainder with n fixed, uniformly over the finite set of labelled n-vertex cores. It does not apply with unrestricted growing core.

## 4. Exact finite controls

Literal Hamilton subset DP enumerates every extension of the transitive and cyclic triangles for N=3..6. The total count and sum of squares are integers; relative variances shown below are floating displays of their exact ratios.

[
  {
    "N": 3,
    "cyc": 0,
    "count": 1,
    "sum": 1,
    "sq": 1,
    "mean": 1,
    "rel": 0,
    "scaled": -18,
    "pred": 3.333333333333333
  },
  {
    "N": 3,
    "cyc": 1,
    "count": 1,
    "sum": 3,
    "sq": 9,
    "mean": 3,
    "rel": 0,
    "scaled": -18,
    "pred": -28.666666666666668
  },
  {
    "N": 4,
    "cyc": 0,
    "count": 8,
    "sum": 20,
    "sq": 72,
    "mean": 2.5,
    "rel": 0.44,
    "scaled": -3.84,
    "pred": 3.333333333333333
  },
  {
    "N": 4,
    "cyc": 1,
    "count": 8,
    "sum": 36,
    "sq": 168,
    "mean": 4.5,
    "rel": 0.037037037037037035,
    "scaled": -29.62962962962963,
    "pred": -28.666666666666668
  },
  {
    "N": 5,
    "cyc": 0,
    "count": 128,
    "sum": 864,
    "sq": 8080,
    "mean": 6.75,
    "rel": 0.38545953360768176,
    "scaled": -1.817558299039783,
    "pred": 3.333333333333333
  },
  {
    "N": 5,
    "cyc": 1,
    "count": 128,
    "sum": 1248,
    "sq": 13680,
    "mean": 9.75,
    "rel": 0.1242603550295858,
    "scaled": -34.46745562130178,
    "pred": -28.666666666666668
  },
  {
    "N": 6,
    "cyc": 0,
    "count": 4096,
    "sum": 86016,
    "sq": 2406912,
    "mean": 21,
    "rel": 0.3324829931972789,
    "scaled": -0.1836734693877493,
    "pred": 3.333333333333333
  },
  {
    "N": 6,
    "cyc": 1,
    "count": 4096,
    "sum": 110592,
    "sq": 3469824,
    "mean": 27,
    "rel": 0.16203703703703703,
    "scaled": -37,
    "pred": -28.666666666666668
  }
]

Independent full even-forest enumeration through N=9: choose the least remaining vertex and either leave it isolated or create one even-edge path containing it, with first endpoint less than last. Recurse on remaining vertices, summing signed integer coefficients 2^c (N-2j)! over identical variable edge sets after fixing the triangle. The common denominator for X coefficients is N!; the variance numerator is sum of squared nonconstant coefficients, and conditional mean numerator is constant coefficient. The arithmetic below is exact in integer numerator/denominator. This gives separately 4516,36289,385813 physical forest supports for N=7,8,9, without enumerating all 2^36 tournament boards at N9.

[
  {
    "N": 7,
    "cyc": 0,
    "cnt": 4516,
    "support": 3565,
    "meanNumer": 4800,
    "varNumer": 6640224,
    "rel": 0.28820416666666665,
    "scaled": 0.8540291666666664,
    "pred": 3.333333333333333
  },
  {
    "N": 7,
    "cyc": 1,
    "cnt": 4516,
    "support": 3565,
    "meanNumer": 5760,
    "varNumer": 5797728,
    "rel": 0.1747482638888889,
    "scaled": -38.0613454861111,
    "pred": -28.666666666666668
  },
  {
    "N": 8,
    "cyc": 0,
    "cnt": 36289,
    "support": 29641,
    "meanNumer": 38880,
    "varNumer": 382448640,
    "rel": 0.25300005080526344,
    "scaled": 1.536026012294883,
    "pred": 3.333333333333333
  },
  {
    "N": 8,
    "cyc": 1,
    "cnt": 36289,
    "support": 29641,
    "meanNumer": 44640,
    "varNumer": 348963840,
    "rel": 0.1751185108104983,
    "scaled": -38.339322465024864,
    "pred": -28.666666666666668
  },
  {
    "N": 9,
    "cyc": 0,
    "cnt": 385813,
    "support": 331522,
    "meanNumer": 352800,
    "varNumer": 28000506240,
    "rel": 0.22496177518626498,
    "scaled": 1.9971341107871783,
    "pred": 3.333333333333333
  },
  {
    "N": 9,
    "cyc": 1,
    "cnt": 385813,
    "support": 331522,
    "meanNumer": 393120,
    "varNumer": 26241425280,
    "rel": 0.16979978710747942,
    "scaled": -38.21595519864749,
    "pred": -28.666666666666668
  }
]

The scaled (relativeVariance-2/N)N³ approaches distinct constants slowly; the finite values are not used as evidence for the asymptotic proof. The conditional means match 1+2W/(N)_2 after normalization; transitive W=-1, cyclic W=3.

## Dictionary and boundary

S21 all-extension mean, S230 odd-cycle specialization, S211 attachment budgets and later even-path Walsh forest levels: fixing a core deletes some pair fluctuations, creates linear score-fluctuations and induces a cross-layer interaction; retaining all three reveals an exact cancellation. This is a sharply priced form of conditioning, relevant to the user's desire to distinguish fair-bit baselines from prime-specific sign dependence. It assumes actual fair independent new arcs, not independence of prime gaps. No restriction on prime adjacency or proof of an open conjecture follows.
