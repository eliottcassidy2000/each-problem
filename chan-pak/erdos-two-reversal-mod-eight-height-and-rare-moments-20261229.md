# Exact two-reversal Hamilton heights: a 7-mod-8 obstruction and two-scale moment law

A continuation of [the one-flip S29 theorem](https://github.com/eliottcassidy2000/each-problem/commit/dbd67093bf0fbc94b3ad90068971ed2e6aa2fcbd). This is a restricted construction theorem for the Chan–Pak program, not a claim about all tournaments. The distinct-four-endpoint restriction was previously studied; the shared endpoint cases are explicit here.

## Theorem 1

Start with any transitive tournament, with vertices in increasing order, and reverse at most two arcs. The Hamilton-path counts congruent to 7 modulo 8 are exactly
[
15,\qquad 3\cdot2^x-1,\qquad 5\cdot2^x-1\quad(x\ge3).
]
In particular 31 requires at least three reversals from a transitive tournament, and it requires exactly three: on vertices 0,...,5 reverse (0,2),(0,4),(2,5).

### Complete span table

For four distinct endpoints in increasing order, let x,y,z be counts of intermediate vertices in the three gaps; for three distinct endpoints use x,y. Write I(t)=1[t>0] and T=2·2^(x+z)·3^y.

| Geometry | H |
|---|---|
| disjoint intervals | (2^x+I(x))(2^z+I(z)) |
| crossing intervals | 1+2^(x+y+1)+2^(y+z+1)−1[z=0]2^x−1[x=0]2^z+T |
| nested intervals | I(y)+2^(x+y+z+2)+2^y−2·2^(x+z)+T |
| common lower endpoint (or common upper endpoint after reflecting all labels) | I(x)+2^x+2^(x+y+1)−1[y=0]−2^y |
| touching intervals | I(x)I(y)+2^x+2^y+2^(x+y) |

All sites outside the extreme endpoints occur in forced initial/final increasing order, and in the disjoint case the middle gap is forced as well.

Proof. Each descending arc in a path must be a flipped edge. Splitting a path at the descents gives increasing runs, so assignments of vertices to runs specify the path uniquely. For one descent (j,i), sites strictly between i,j choose the run independently, and sites outside do not. The count is 2^(j−i−1) minus any assignments using the other reversed arc in its now-forbidden ascending direction. Zero descents is possible exactly when no reversed arc joins consecutive labels.

For crossing a<c<b<d, the single descent b→a has 2^(x+y+1) assignments, losing 2^x precisely when the third gap z is zero: c and d must be consecutive in the second run, so all y sites must be in the first and all z sites, which are forced into the second, must be absent. Reflection gives the other single-descent term. For nesting a<c<d<b, the outer descent gives 2^(x+y+z+2) assignments with 2·2^(x+z) forbidden (c,d must share one run, all y intermediate sites in the other); the inner descent gives 2^y assignments with no outer forbidden adjacency. In both four-endpoint overlap cases either order of the descents is possible. Every middle-gap site is eligible for all three increasing runs and each outer-gap site for two, giving T. The endpoints themselves are fixed by the ordered descents and no additional forbidden ascending arc remains.

For common lower endpoint a<b<d, both descending arcs end at a, so cannot both occur. The short descent b→a loses one assignment if y=0 (all x sites first run, so a→d would be forbidden). The long descent d→a loses 2^y assignments (a,b together in its second run, all x sites first). Zero descent occurs iff x>0. This gives the common-endpoint row. Reflection reverses vertex order and takes the converse, preserving H. For touching a<b<d, descending arcs are b→a and d→b. Both descents must be consecutive as d→b→a, with every intermediate site choosing first or last run, giving 2^(x+y). Either single descent contributes 2^x or 2^y, with no forbidden extra ascending adjacency. The increasing path exists iff both gaps are nonzero. Disjoint intervals form ordered independent blocks, so their counts multiply.

### All-height residue reduction

Modulo 8, 2^x is constant (zero) for x≥3; 3^y depends on parity. For each formula substitute representatives 0,1,2,3,4, where 3,4 stand for all larger odd/even gap values respectively. This is exhaustive because all exponents are nonnegative sums of gaps (plus constants). The following complete surviving patterns result:

- disjoint: (x,z)=(1,2),(2,1), arbitrary y, H=15;
- crossing: (x,y,z)=(0,0,2),(2,0,0), H=15; (0,1,1),(1,1,0), H=23;
- nested: (0,1,0), H=15;
- common endpoint: (x,y)=(1,2), H=15; x≥3,y=0 gives 3·2^x−1; x≥3,y=1 gives 5·2^x−1;
- touching: (x,y)=(1,2),(2,1), H=15.

In particular touching DOES contribute 15; excluding it is unnecessary and would be a wrong intermediate claim. Zero or one reversal gives either 1 or 1+2^k, never 7 modulo 8. The value 31 is not in these families. For the six-vertex witness above, exhaustive permutation enumeration by the mask of used reversed arcs gives counts 1,2,5,0,4,7,12,0 for masks 0,...,7, summing to 31. This is a sharp reversal-budget barrier at arbitrary starting order.

## Theorem 2: random marked pair

Let D=binom(n,2), M=binom(D,2), and choose an unordered pair of distinct reversed arcs uniformly. For fixed s>0,
[
\mathbb E H^s\sim \frac{2^{s+1}3^{s(n-4)}}{M(1-3^{-s})^2(1-(2/3)^s)^2}.
]
Thus EH∼3^n/M, EH²∼9^n/(200M), and CV(H)^2+1∼M/200.

Proof. Outside-gap total j and outer-inside-gap total k=x+z give y=n−4−j−k. There are 2(j+1)(k+1) distinct marked pairs with a crossing or nested pattern and these totals. Their common dominant term is T=2·2^k3^y. All other terms in their path counts, and all other pair classes, have absolute magnitude O(2^n), uniformly. For 0<s≤1 error per pair is O(2^(sn)) by Hölder continuity of nonnegative powers; for s>1 use the mean value theorem O_s(2^n(3^n+2^n)^(s−1)). Even the sum over O(n^4) pairs is o(3^(sn)). Summing the geometric double series for T^s, with j+k≤n−4 and an eventually negligible geometric tail, gives the displayed limit.

Under H^s size bias the endpoint deficits j,k converge independently to distributions (r+1)(1−q)^2q^r, r≥0, with q=3^(−s) and q=(2/3)^s respectively. The two overlap types become equally likely. Thus even the second moment is controlled by rare near-full overlap, not the typical pair.

## Theorem 3: typical macroscopic logarithmic law

For contrast, choose pairs without size bias. Four distinct endpoints have probability 3 binom(n,4)/M→1, and the three matchings of those endpoints are equally likely. Let (G0,G1,G2,G3,G4) have the uniform Dirichlet(1,1,1,1,1) distribution, i.e. uniform on the five-part simplex. These are the limiting scaled gaps before, between and after the endpoints, by uniform selection of four order statistics. Then log_2(H)/n converges in law to the mixture
- probability 1/3: G1+G3 (a Beta(2,3) variable);
- probability 2/3: G1+log_2(3)G2+G3.

For overlap, T dominates every other term exponentially at almost every limiting gap vector: a positive G2 gives more entropy than the binary contribution from that gap, while positive outer gaps never decrease T. The disjoint row is the direct binary product. Boundary vectors have simplex measure zero; shared endpoints are O(n^3)/M. Consequently the typical mean logarithmic height divided by n tends to (6+2log_2(3))/15, by boundedness H≤C3^n. The rare-moment and typical-height scales are different, just as in the single-reversal theorem.

## Replay and archival context

Independent subset DP checks all 2,376 marked pairs for n=3,...,10 against the full table. A separate background replay checked n=3,...,12 (6,006 pairs); the six-vertex 31 witness was additionally checked by direct permutation enumeration. The finite bank is a check of the formula, not the proof of its all-height residue theorem.

- [Shared-endpoint pieces indispensable in the G(0,2) grammar](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the two infinite 7-mod-8 families are a concrete example of the strength of shared endpoints.
- [Fibonacci amplification paradox / no-revisit versus mode count](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): explicit increasing-run assignment keeps vertex identity rather than relying on unmarked eigenmodes.
- [Rigid self-converse tower grammar and Narayana law](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): multiplicative ordered blocks give the disjoint row, whereas overlapping arcs need a different rule.
- [Peer two-flip maximum](https://github.com/eliottcassidy2000/each-problem/commit/80b294ac6e5af83ca24846aef56780bdd9306f8d): the moment law describes the full marked shell, rather than just the extremal value.

Neither the restricted missing-height theorem nor the random-pair distribution disproves unrestricted Chan–Pak.
