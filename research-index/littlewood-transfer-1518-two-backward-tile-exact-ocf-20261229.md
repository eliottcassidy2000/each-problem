# Transfer 1518 — exact two-backward-tile Hamilton/fugacity formula, every overlap type

Source [Oracle May9 S1 Zeckendorf tournaments](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee), which explicitly leaves the two-term Zeckendorf H formula open. This solves it for ANY two distinct backward tiles, whether or not their indices meet the no-consecutive selection rule.

Start from the transitive tournament on vertices 0,...,n−1, reverse exactly the arcs of intervals e=[b,a], f=[c,d] of ranges a−b,d−c≥2. Every simple directed cycle must use at least one of these two reversed arcs. Thus any pack contains at most two cycles and
I(z)=1+(C_e+C_f+C_{ef})z+D_{e,f}z²,
H=1+2(C_e+C_f+C_{ef})+4D_{e,f},
where C_e,C_f count odd cycles using exactly the respective marked arc; C_{ef} counts odd cycles using both; D counts disjoint pairs with one cycle using each. Here are closed formulas depending only on endpoints and interval sizes.

## 1. Single marked arc counts

Put O(s,ε)= number of subsets of s sites with cardinality ≡ε mod2: it is 2^{s−1} if s≥1, and at s=0 it is 1 for ε even, 0 for odd.

C_e has initial value 2^(a−b−2), from the odd-size interior selections of its strictly increasing return path b→a. If [c,d] is not contained in [b,a], the other reversed arc does not remove any such path. If it is contained, subtract all increasing return paths that would use the forbidden forward c→d step. To use that step both endpoints c,d must be selected if interior (f0=1[c>b]+1[d<a] forced sites), and no interior vertex strictly between them may be selected. This leaves s=a−b−1−f0−(d−c−1) free sites. Hence subtract O(s,1−f0). The reversed arc e itself cannot be traversed forwards by these odd cycles (there is at least one intermediate vertex). This gives C_e; obtain C_f by exchanging intervals.

## 2. Four distinct endpoints

For any allowed pair of ascending paths, exclude all four named endpoints from the interior candidate sets U,V. Let s1=|U−V|, s2=|V−U|, t=|U∩V|. Define
P(x,y)=(1+x)^s1(1+y)^s2(1+x+y)^t.
A candidate lying in only one interval is either unused or assigned to that path; a shared interior candidate can be unused or assigned to exactly one, so P counts disjoint interior assignments with exponents the two lengths of selected interiors. All chosen paths are forced by increasing order.

For two separate cycles, take U=(b,a) minus named endpoints, V=(c,d) minus named endpoints. Each requires odd interior size, so
D_{e,f}=[P(1,1)−P(−1,1)−P(1,−1)+P(−1,−1)]/4.
Both backwards arcs are used once, one per cycle, and neither ascending return path can use the other backward arc's forbidden forward edge because both of its named endpoints are excluded from the return path.

For a single cycle containing both backward arcs, the only possible traversal is a→b, increasing path from b to d, d→c, increasing path from c to a. If b≥d or c≥a, this is impossible. Otherwise choose U=(b,d) minus named endpoints, V=(c,a) minus named endpoints, and use the same P. Since the cycle already has four named vertices, it is odd iff the number of selected interiors is odd; hence
C_{ef}=[P(1,1)−P(−1,−1)]/2.
Both increasing paths are automatically valid with the other named endpoints excluded, and assignments give distinct directed cycles with no rotation ambiguity (anchor at the marked arc e).

## 3. Shared endpoints

If b=c or a=d, both backward arcs cannot occur in one cycle (they would require two incoming or two outgoing arcs at one vertex), nor in a disjoint pair. Thus C_{ef}=D=0, and the single-arc formula remains valid.

If a=c or d=b, the arcs touch end-to-start and the [run theorem](https://github.com/eliottcassidy2000/each-problem/commit/695ec803a1b5e2da4d308de2b1e15bf23de61f88) gives C_{ef}=2^{a−b+d−c−3}, D=0. In particular the Hamilton product holds even across that touching seam.

These formulas cover all possibilities for distinct intervals. They require only constant-size endpoint and interval cardinality calculations, although large powers have nonconstant bit cost. No hidden graph enumeration is needed. They give any two-term Zeckendorf board's exact H once the two Fibonacci indices are mapped to the archive's diagonal tile positions. In contrast, the all-chain theorem covers arbitrarily many windows only when their half-open intervals have disjoint interiors.

## Exact replay

For every n=4,...,9 and every unordered choice of two allowed reversed tiles, independently enumerate all simple odd directed cycles by least-vertex DFS, sum C(U) by support, and count disjoint cycle pairs by support. All **756** choices agree in BOTH α1 and α2 with the formulas. Examples:
- disjoint range2 windows: I=(1+z)^2, H=9;
- touching range2 windows: I=1+4z, H=9;
- crossing range2 windows [0,2],[1,3]: two single odd cycles and one combined odd cycle require checking actual endpoints; the formula gives I=1+2z, H=5 (combined cycle has even length4 and contributes zero).
The equality versus divergence of H is governed by the named overlaps, not merely the numerical tile positions.

Three archive lenses: [May9 two-term Zeckendorf question](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). Peer [five-site overlap count](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) similarly keeps named support and parity rather than assuming independent local weights. No assertion of all-order Chan–Pak or a formula for arbitrary interior-overlapping multi-tile boards.
