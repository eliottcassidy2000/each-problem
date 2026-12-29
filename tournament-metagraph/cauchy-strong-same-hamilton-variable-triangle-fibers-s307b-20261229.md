# S307b: strong equal-Hamilton families with unbounded triangle width and exponentially large joint fibers

Source [S307b](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a) samples (H,c3) scatter and suggests constant small width per Hamilton count. We construct an explicit all-order counterfamily even inside strong tournaments; both coordinates can be held fixed while the number of ordinary classes grows exponentially.

Use lexicographic unordered pair bits (i,j), 0≤i<j<8, sign bit 1 means i→j, least-significant bit corresponds to (0,1). Two distinct strong founders X,Y have decimal masks

X=100715538, Y=1151040.

They satisfy H(X)=H(Y)=345, B(X)=B(Y)=5640, c3(X)=16,c3(Y)=15, where B(T)=Σ_{S⊆V} H(T[S])H(T[V\S]), with H(empty)=1. Exact subset-DP enumeration over the 6880 eight-site classes found this collision. Independent permutation replay over 8! orders checks H and B: for each order count its disallowed consecutive arcs (backward relative to the order). An order with zero disallowed arcs contributes 1 to H and n+1 to B (any split), one with exactly one contributes 1 to B, and all others contribute nothing. Both founders have 345 zero-bad orders and 2535 one-bad orders, hence B=9·345+2535=5640. Both reachable from every vertex by direct BFS. Triangle counts are computed by checking all 56 triples. The differing c3 already proves that X,Y are neither isomorphic nor converse-isomorphic.

## Strong closure

For r≥1 choose a word T₁...T_r with letters X or Y; create the ordered sum a→T₁→⋯→T_r→b with singletons a,b, all arcs across components forward, and reverse just the outer arc to b→a. This is strong (each vertex has a route to b and from a, and b→a). There are exactly two types of Hamilton orders:

1. Do not use b→a. Then a (only incoming arc is from b) must be first and b (only outgoing arc goes to a) last. The middle blocks appear in order and contribute ∏H(T_i).
2. Use b→a, splitting the order into an initial path ending b and final path starting a. For every middle block choose freely the subset before return; the chosen vertices are traversed as a Hamilton path of that induced subtournament, and the remaining as a Hamilton path after return. Both sides use ascending component order; every cross arc needed is forward. Thus ∏B(T_i) orders.

Consequently the resulting strong tournament has exactly

H=345^r+5640^r,
c3=8r+Σ c3(T_i)=23r+j,

where j is the number of X letters. The only new triangles created by reversal b→a are the 8r triples containing both a,b and one middle vertex; all ordered-sum triangles prior to reversal were internal. This gives strong boards of order 8r+2, same H, whose c3 values cover every integer from 23r through 24r, width r without bound.

Moreover both a and b are intrinsic: a has indegree one, b outdegree one; internal vertices have each indegree and outdegree ≥2 because X,Y strong and because of the arcs from a and to b. Removing a,b recovers the ordered SCC word, and X,Y distinct. Thus all 2^r binary words give distinct ordinary classes. At any fixed j there are exactly binom(r,j) constructed ordinary classes with both H and c3 identical. Converse merge loses at most a factor two. In particular the central joint fiber has size at least binom(r,floor(r/2))/2, exponential in r. This refutes any bounded-width or injectivity inference from the small-order two-dimensional scatter, in the strong subclass itself.

## Replay code fragment

For a founder mask, decode upper-triangular bits in increasing lexicographic (i,j) order. Compute h(S) by Hamilton subset DP and B=sum_S h(S)h(V\S). Independent check over every permutation p counts bad arcs by
```
bad = sum(not A[p[i]][p[i+1]] for i in range(7))
if bad == 0: H += 1; B += 9
if bad == 1: B += 1
```
The exact H/B/triangle triple and connectivity were checked directly, not inferred from a search hit.

Three archive lenses: [two-port path convolution](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e), [named endpoint-sensitive apex](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361), [paired cycle signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126). The [peer's one-return SCC score decoder](https://github.com/eliottcassidy2000/each-problem/commit/87b1babc5f59325a5269965aaf6551115d117c72) likewise retains named ordered cuts; here the unique outer degree marks recover the blocks directly. This extends the [scalar fiber packing](https://github.com/eliottcassidy2000/each-problem/commit/504997485b94f09879fdfa045d92b4d50251280d) by giving explicit strong constructors and a literal variable second coordinate. No Hamilton-height coverage or Chan–Pak theorem follows.
