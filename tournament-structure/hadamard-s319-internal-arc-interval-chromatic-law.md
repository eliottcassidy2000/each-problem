# S319 extension: exact interval-graph chromatic law for every marked internal arc family

Source [two/three occupancy clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/TWO_AND_THREE.md) gives the local probability for one internal arc of a transitive inflated chain. The complete joint law turns out to be a product chromatic polynomial of an interval graph, with an exact contact-width threshold and an explicit pair-correlation sign change.

## Arbitrary marked arc set

Let m chain vertices have independent colors 1,..,J representing the labelled visits. Within each visit they occur in increasing order. A chosen internal arc i→j, i<j, occurs exactly when colors of i,j coincide and every strictly intervening vertex has another color.

Fix a set S of desired arcs. If some vertex has two selected successors or two selected predecessors, the event is impossible (the further selected arc forbids the nearer endpoint). Otherwise S forms disjoint increasing paths, including isolated vertices. Contract each such path to a color class and represent it by the closed interval from its first to its last vertex. Each other class has to differ in color if and only if its interval overlaps this interval. Indeed, the selected path's successive arcs span its whole interval, and require all outside vertices strictly inside to avoid its color. If two distinct class intervals overlap, one of their endpoints is strictly inside the other (all chain labels are distinct); hence a required inequality. If they do not overlap, no inequality is imposed.

Consequently the number of J-color fillings realizing every arc in S is exactly the chromatic polynomial chi_I(J), where I is the interval intersection graph of the contracted paths, including point intervals for isolated vertices. Sort intervals by their first vertices, and let a_i be the number of earlier intervals still active at the start of interval i. They are a clique meeting that start, so
```
chi_I(J) = product_i (J-a_i).
```
The minimum number of available visits to realize S is exactly max_i(a_i+1), the maximum depth of overlapping chain spans. Thus the whole marked internal-use feasibility problem is an **interval width**, not a collection of pairwise positive reachabilities. A desired internal arc may be individually positive yet conflict with other marks by raising the width.

## Exact finite physical cover law

In the archived finite quotient layout, c_j is the number of legal layouts with j labelled nonempty chain visits. Forcing surjectivity of the color assignment is precisely inclusion-exclusion:
```
F_j(S) = sum_(k=0)^j (-1)^(j-k) binom(j,k) chi_I(k).
```
If S branches, define F_j(S)=0. This is the number of surjective fillings satisfying all S. Across all physical path covers (or all H paths when there is one slot), the literal probability is
```
P(S) = [sum_j c_j F_j(S)]/[sum_j c_j j! S(m,j)].
```
The occurrence counts of any subset, and therefore their full joint distribution by finite Boolean inversion, are exact. This does not assume independence of marks. A single J with surjectivity is possible iff interval width<=J<=number of path components: first use a proper width-coloring, then split independent color classes until exactly J colors have appeared. At maximal legal visits J the unconditioned-color probability chi_I(J)/J^m differs from the physical law by at most O(((J−1)/J)^m), uniformly for all mark sets by the source's total-variation bound.

## Exact two-arc contact threshold

For J>=2 put u=(J−1)/J and v=(J−2)/J. Single arc of span length L has p(L)=u^(L−1)/J. Two distinct arcs on disjoint spans, or whose spans touch only at a common endpoint, are independent under the iid visit colors. In the touching case they use a shared color, and the number of choices of the remaining vertices gives exactly the product. Two arcs sharing the same left endpoint or same right endpoint cannot both occur (out/in branching respectively).

For two arcs with disjoint endpoints and overlapping spans, write ell for the length of their interval intersection (strictly positive). They may be nested or crossing. Their two endpoint colors must be distinct. Exactly ell−1 sites lie strictly between the overlap endpoints and avoid both colors; outside sites that lie within a span avoid just its own color. The overlap endpoints themselves are required to have opposite colors. In either configuration the ratio of joint probability to the product of individual probabilities is exactly
```
R_J(ell)=1/u * (v/u²)^(ell−1)
        = J/(J−1) * (1−1/(J−1)²)^(ell−1).
```
Use the usual 0^0=1 at J=2, ell=1. Thus covariance is **strictly positive iff ell≤J−1 and strictly negative iff ell≥J**. Here is a purely arithmetic threshold proof. Write a=J−1. At ell=a, Bernoulli's inequality gives (1−1/a²)^(a−1)≥1−(a−1)/a² > a/(a+1), since the cross-multiplied surplus is one. At ell=a+1, inverse Bernoulli gives (1−1/a²)^(-a)>1+1/a for a>1, hence the factor is <a/(a+1); a=1 is immediate. Monotonicity proves the exact cutoff. For J=2, one-step overlap has ratio2 and every longer overlap is forbidden; at J=3, overlaps of length 1,2 enhance occurrence and lengths>=3 suppress it. This is a literal two-to-three contact distinction, not a Moore graph or Collatz equivalence.

## Exact finite checks

All 135,464 subsets/color choices for chain orders 2..6, J=1..4, were verified against exhaustive colorings by first recording the actual used-arc masks and taking the supersets zeta transform. All 840 distinct arc-pair formulas on the seven-chain were checked with 128, 2187, 16384, 78125 words for J=2,3,4,5. No inference from these finite checks enters the proof.

Crosslinks:
- [S17 instant codec switch](https://github.com/eliottcassidy2000/math/commit/45c906494153c34e440aae67b91118469fb9d949): an exact active-interval context computes each next color budget without learning global mixtures.
- [S658 sine/cos parity wall carrier](https://github.com/eliottcassidy2000/math/commit/789ef22ee6b67dd6d5346d9203967bb35dddd5c9): the active intersection width is the missing local geometry in an edge-only read, and the contact sign cutoff is exact.
- [S146 condensation monoid and Keller degree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2570-from-boxeph-2026-07-20-boxeph-s146-the-h-template-h.md): first decompose by physical run classes, then multiply only along an actually proved gluing, here interval starts.
- Shannon's [height-weighted fiber limit](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) and Gauss's [rank-four compiler](https://github.com/eliottcassidy2000/each-problem/commit/26344506305c36f7051e8c19e7e9121dc78ccca7) also distinguish a complete joint register from a marginal. Here the full joint register is a finite chromatic polynomial rather than a mixed rank surrogate.

No implication for the infinite Chan–Pak or Gilbreath conjectures is claimed. This is an exact internal occupancy/arc-use model for transitive inflations with a finite quotient.
