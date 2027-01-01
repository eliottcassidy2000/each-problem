# Transfer 1084 (S23): the path-face capacity polynomial and an all-order level law

## Source pass

Frozen math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470, manifest stable ID S23 (2026-10-21), index 4648. Personally read to EOF:
- [SESSION23_SYNTHESIS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session23_generating_function_synthesis_20261021/SESSION23_SYNTHESIS.md).
- [SESSION23_EXTENSION_SYNTHESIS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session23_extension_synthesis_20261021/SESSION23_EXTENSION_SYNTHESIS.md).
- [Capacity-flow exact proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/capacity_flow_metagraph_transport_20261021/session23b-capacity/PROOF.md), its README, and the later [metagraph-flow observer proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_flow_observers_20261116/README.md). The refined recurrence and sharp slack proof were also read at the boundary of transfer1083, not claimed newly verified here.

Focus on the explicit remaining capacity-face numerator and a structural consequence that survives at all odd orders. The source established full capacity reciprocity but not palindromicity of the path face; at order7 only its constant, linear and top coefficients had been computed. No source claim about Hamilton-path coverage, Collatz, or complete metagraph wiring is strengthened by merely enumerating this polytope.

## 1. The complete order-seven numerator

Take a regular tournament T on n=2r+1 vertices with prescribed Hamiltonian path P=(0,1,...,n-1). Its nonpath arc set D is oriented on the undirected graph K_n minus the path. For B=inflow-minus-outflow incidence, put

    P_n = {f in [0,1]^D : Bf=0},
    R_n(M) = #(M P_n intersect Z^D).

The source proves its count independent of the choice of regular T containing P by the integral coordinate complement. Equivalently count the coefficient of x_0^(M(r-1)) ... x_(n-2)^(M(r-1)) x_(n-1)^(Mr) in

    product_{0<=i<j<n, j-i>=2} sum_{k=0}^M x_i^k x_j^(M-k).

The proof is the literal exponent invariant M times the nonpath outdegree plus the divergence. Thus this is not a count of orientations of distinguishable parallel edges with binomial weights.

At n>=5 the nonpath digraph is strongly connected (every regular outgoing cut has |S|(n-|S|)/2 arcs, of which the path removes at most min(|S|,n-|S|)). Hence the dimension is delta=(n-1)(n-4)/2. Incidence integrality gives a lattice polytope. The source's codegree-three argument is valid: at M=2 the only strictly interior integer vector would be the all-ones vector, whose divergence is minus the endpoint difference. At M=3 add a directed first-to-last path in D to that vector. Therefore for n=7, delta=9 and the numerator degree is exactly 7.

Here is the complete previously unfinished value:

    sum_{M>=0} R_7(M) w^M =
    (1+81w+1459w²+7054w³+11022w⁴+5813w⁵+944w⁶+34w⁷)/(1-w)^10.

The normalized lattice volume is 26,408 (sum of the numerator coefficients). It is not palindromic, and the minimal eventual recurrence has order10, since the positive numerator does not vanish at1. Exact determining counts R_7(M), M=0..9:

    1,91,2324,26319,180342,884900,3427516,
    11135402,31587203,80445849.

Both elimination orders (0,1,2,3,4,5,6) and (0,6,3,1,5,2,4) independently give these counts. The recurrence is:
- Choose a remaining vertex v. If its residual exponent a_v is outside [0,M*remaining_degree(v)], return0.
- Sum over k_w in [0,M] for each remaining nonpath-neighbor w, with sum k_w=a_v. Replace each a_w by a_w-M+k_w and remove v.
- Empty graph returns1 precisely when every residual exponent vanishes.

This follows by choosing the terms of all factors incident with v; it counts each monomial choice once. Memoize by the full named residual exponent vector and the elimination step, without identifying labels illegitimately. Multiply the resulting degree-nine polynomial's series by (1-w)^10: the numerator coefficients are sum_{j=0}^k (-1)^j binom(10,j) R_7(k-j). Values past the guaranteed degree7 are zero. The exact degree bound precedes the computation, so this is a finite determination, not extrapolation from fitting.

## 2. New all-order structural refinement: the path face is level

The codegree argument actually extends to a complete bounded interior-decomposition theorem. For any directed graph with incidence B, let p=e_t-e_s for distinct labelled endpoints. For every integer m>=1 and every integer g in [0,m]^E with Bg=p, there exists a binary vector u with Bu=p such that

    u <= g,      g-u <= (m-1)1.

Proof: set lower and upper edge bounds l_e=1 if g_e=m, otherwise0, and h_e=1 if g_e>0, otherwise0. Then g/m is fractional feasible for these bounds and divergence p/m. For a vertex subset S the necessary and sufficient feasibility interval for b(S) is

    [sum_in l - sum_out h, sum_in h - sum_out l].

This is the usual integral-capacity circulation criterion: remove lower bounds, attach a supersource/sink for the residual supplies, and apply the max-flow min-cut theorem. Both interval endpoints are integers. As p(S) is 0,+1,or -1, any closed integer-endpoint interval containing p(S)/m contains p(S). For m=1 this is immediate; for m>=2 the nonzero values are strictly between consecutive integers. Hence every cut criterion holds for divergence p itself. Integral max-flow supplies u in [l,h] with Bu=p. The lower and upper bounds are precisely the two desired coordinate inequalities.

Apply this to D=T minus P. Here B1=-p for p=e_last-e_first. Every strictly interior integer f at dilation M>=3 has 1<=f_e<=M-1, and g=f-1 has 0<=g_e<=M-2 with Bg=p. Take m=M-2 in the theorem. Then

    f = (1+u) + (g-u),
    1+u in relint(3P_n) intersect Z^D,
    g-u in (M-3)P_n intersect Z^D.

Conversely the sum of any such two points is an interior point at dilation M. This establishes the equality of the two lattice-point sets as a Minkowski sum (not a unique decomposition).

Also P_n has the integer decomposition property: any f in [0,M]^D with Bf=0 can be peeled into a binary circulation and a residual in [0,M-1] by the same lower/upper bounds, now with fractional solution f/M already having divergence0; repeat. Hence the semigroup of interior lattice points is generated, as a module over the dilation semigroup, precisely in degree three. In Ehrhart terminology the polytope is level; the minimal number of generators of the interior module is exactly the number of interior points at degree3, since there are none in smaller degree and distinct degree-three points cannot differ by a nonzero degree-zero semigroup element. For n=7 this gives exactly34 named generators. For n=5 there is exactly one; the source's simplex formula is consistent with this. It is not a claim that the decomposition is unique or a free module. This uses the single unit endpoint demand crucially; the cut rounding from p(S)/m to p(S) does not work in general for demands of magnitude greater than1.

## 3. Replay of actual interior generators

For cyclic bases n=5,7 with increments 1..r, enumerate root-demand flows for cap m=1..4 by the same literal edge-factor assignments, now adding p to the residual target exponents. Convert each edge allocation back to the oriented flow coordinate (on i<j it is M-k for the direction i->j, otherwise k). Independently store all binary root-demand flows as bit masks.

For every generated g, form saturation mask L={e:g_e=m}, support mask U={e:g_e>0}; check there exists an actual binary root-demand mask Q with L subset Q subset U. Counts:

    n=5: 1,3,6,10
    n=7: 34,1284,17123,128552

All 147,013 individual root-demand flows pass, not just aggregate counts. The all-order proof uses cut integrality rather than the finite replay.

## 4. Reusable bridges and next steps

Three actual archive lenses:
- [Residual cut capacity excluding completion](https://github.com/eliottcassidy2000/math/commit/7458ae1d1e27634da2cca02ce30ddc370a707f8a): saturation lower bounds and positive support upper bounds must be imposed together, not just checked separately.
- [Full-lattice interior deck holes](https://github.com/eliottcassidy2000/math/commit/bfefd7e9469626f2c19cdb83c05d3e3998abc4d5): interior existence and generation by the lowest shell are distinct. Here the exact unit cut-demand rounding proves generation, not merely existence.
- [Five-name swap Ehrhart numerator and tree cones](https://github.com/eliottcassidy2000/math/commit/a34aa0aea27a4579ae68d89275dea7abe82b86b4): an exact numerator count and geometry of a cone are separate from its generating degree. Here the denominator is proved first and the interior decomposition is all-order.

Peer comparison: the [position-chart repair](https://github.com/eliottcassidy2000/each-problem/commit/dd1ef639f1a9dc08d5db719c1a228f187266eaca) distinguishes literal ambient adjacency from arbitrary induced path orders. The path-face compiler likewise retains the actual distinguished positions, not merely a vertex count, and its level proof depends on the path's two unit endpoint charges.

Next: if the marked bank is a disjoint union of paths, its demand need not be in {-1,0,1} on every cut. Characterize which marked forests still have a fixed-degree interior generator bank and which acquire higher-degree irreducible interior points. The present theorem establishes no general answer for multiple simultaneous paths, nor Chan–Pak.
