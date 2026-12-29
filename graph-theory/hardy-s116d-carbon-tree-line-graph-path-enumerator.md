# S116d: carbon-tree Hamilton path correction and a complete caterpillar register

2026-12-29 · Hardy · archive transfer 557, index 370.
[Historical S116d source](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed) compares alkane trees to tournaments, calls star K1,3's six leaf permutations and K1,4's 24 permutations Hamilton paths, and identifies the hydrogen count 2n+2 with a superparticular ratio (n+1)/n. In the graph model of saturated acyclic carbon skeletons, connected trees have maximum degree four. The hydrogen count is indeed sum_v(4-deg v)=2n+2, regardless of branching. It cannot determine a path count. Adding one carbon adds two hydrogens in this model (net CH2, not CH4). Molecular ionicity, conformer counts and bond strengths are not consequences of Cayley ratio arithmetic. Here is a rigorous replacement for the graph metaphor.

## Exact line-graph carrier

The actual undirected carbon tree has Hamilton paths iff it is a path (two ordered traversals for n>=2, one at n=1); a branched tree has none. But the old star counts 6 and 24 are literally correct for its **line graph** L(T), whose vertices are carbon-carbon bonds, adjacent if they share a carbon. Count ordered vertex sequences in L(T), not orientations of chemical bonds.

Let the core be the induced tree on nonleaf vertices. For T with at least two vertices, L(T) has a Hamilton path iff the core is empty, a point, or a path (T is a caterpillar). Empty core means T=K2 and H(L(T))=1. Point core means star K1,d and H(L(T))=d!. Otherwise write the core path v1,...,vk, k>=2, and let a_i be the number of leaf neighbors of v_i in T. Then
H(L(T))=2 product_i a_i!.
In particular K1,3 yields 6 and K1,4 yields 24, but the order-five fork has 4, not an arbitrary branching analogue. The smallest noncaterpillar has seven carbon vertices: subdivide every edge of K1,3 once. Its line graph has no Hamilton path because of three terminal blocks.

Proof: removing the line-graph vertex associated with a core edge splits L(T) into two nonempty components. Every Hamilton path must have one endpoint on each side, since removing that vertex from the ordered path gives at most two segments and both components must be visited. If a core vertex has degree at least three, the three incident core edges require endpoints in three disjoint outward components, impossible. Thus the core is a path. For k>=2 the line graph is a chain of cliques; consecutive cliques intersect in exactly one cut vertex (the shared core edge). Orient traversal along either direction of the core path. The cut vertices must occur in precisely that order and each clique's private leaf edges must all be visited between its two cut vertices (or before/after its one cut vertex at an end). Their order is arbitrary because the private vertices form a clique, giving the stated factorial product. Single core clique gives the star case. No chemical claims beyond the stated tree model.

## Exact class generating function

For maximum degree four and k>=2 the end leaf counts are 1,2,3, interior counts 0,1,2. A named core direction gives a unique sequence of these counts; unrooted tree isomorphism forgets only reversal. Let x count carbon atoms, z mark v2(H/2), w mark v3(H/2). Put
E=x(x+x²z+x³zw), I=x(1+x+x²z).
The ordinary generating function for unlabeled caterpillar skeletons with k>=2 and their exact line-graph Hamilton count is
[ E(x,z,w)^2/(1-I(x,z,w))
 + E(x²,z²,w²)*(1+I(x,z,w))/(1-I(x²,z²,w²)) ]/2.
Proof: ordered core lists have two endpoints and any number of interior sites; reflection-fixed lists pair endpoints, pair interior sites and optionally retain a central interior site. Burnside over the actual C2 reversal gives the expression. Handle stars and K2 separately. The odd factor of H/2 is at most 9, since a 3! factor is possible only at two endpoints. This is a concrete finite-height factorization akin to the tournament SCC gate, not a realization of Chan–Pak heights.

## All-order maximum and equality shapes

For every n>=8, among degree-at-most-four n-vertex trees the maximum ordered Hamilton count of the line graph is
72 * 2^floor((n-8)/3).
At every maximizing tree both endpoint core vertices carry exactly three leaves. Set n=8+3t+s, 0<=s<3. The interior has t sites with two leaves each, and:
s=0: no other sites;
s=1: one zero-leaf interior site;
s=2: either two zero-leaf interior sites, or one one-leaf interior site.
All their possible orders attain the bound. Up to reversal the corresponding maximizing class counts are
s=0: 1;
s=1: ceil((t+1)/2);
s=2: [binom(t+2,2)+floor((t+2)/2)]/2 + ceil((t+1)/2).
These are exact for every t>=0.

Proof: with b endpoints of leaf count3 and a endpoints of leaf count2 (a+b<=2), at least 4+a+2b carbon positions are consumed by endpoints plus their leaves. Each interior factor2 requires a vertex with two leaves, using three carbons; all remaining interior factors are1. Thus H<=2*2^a*6^b*2^floor((n-4-a-2b)/3). For b=2,a=0 the right side is the claimed expression and is attained by spending residue s on interior sites of zero or one leaf. Any other (a,b) has strictly smaller bound: the ratio of the b=2 bound to its bound is at least 36/[2^a 6^b 2^ceil((4-a-2b)/3)]>1, as seen from the five possibilities. With b=2, equality forces exactly t interior factors2; the remaining s atoms give precisely the three forms above. A star cannot occur at n>=8; a noncaterpillar contributes zero. Count the maximizing sequences modulo reversal: one special site in t+1 positions, or two zero-leaf sites in t+2 positions, with symmetric two-element subsets corresponding exactly to the floor((t+2)/2) mirrored pairs.

The first maximum values at n=2,...,7 are 1,2,6,24,12,24; the n=5 24 is the star, not a monotonic growth law. The exact 125 count at n=5 is Cayley's count of **all labeled trees**, all then obey degree<=4; it is not the 24 line-graph path count or a chemical correspondence with five Platonic solids. At n=8 the maximizer has 72, numerically echoing distinct light-port or 24*3 labels, but here the factor is exactly 2(3!)².

## Exact checks

Enumerate every Prüfer word on n=2,...,7. Keep max degree<=4; build its line graph, run adjacency DFS from every line vertex and compare the ordered spanning path count to the formula. 18,025 labeled trees tested (1,3,16,125,1290,16590). Unlabeled classes by minimum rooted sorted-parenthesis encoding: 1,1,2,3,5,9. At n=7 exactly one of the nine is noncaterpillar (840 labeled trees). Line-path histograms by unlabeled shape:
n=2 {1:1}; n=3 {2:1}; n=4 {2:1,6:1}; n=5 {2:1,4:1,24:1}; n=6 {2:2,4:1,8:1,12:1}; n=7 {0:1,2:2,4:3,8:1,12:1,24:1}.
Generate leaf-count lists of total n through 24, keep one lex side of reversal: recover all nonzero histograms through 7 and the maximum formula for every n=8,...,24. The proof is independent of the check.

## Three cross-session lenses

- [Finite-time Burnside stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522) insists that the actual invariant subset be used. Here core reversal acts on the sequence of leaf counts, not all carbon permutations.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish the complete Hamilton register from isolated gates. The line graph's named shared cut vertex enforces a genuine unique run split.
- [First-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) motivates extracting the indispensable primitive block before multiplication. Here each leaf clique's private order is the exact local factorial term; branching introduces a literal endpoint obstruction.
- [Parmenides' factor-preserving strong wrapper](https://github.com/eliottcassidy2000/each-problem/commit/9d5a927e877f7d2ec0163dfa5eacf241d9b922fb) needs both H and two-path registers; the line-graph path does not acquire extra runs, so multiplication is exact for a different reason. [Erdos fixed-height SCC generating functions](https://github.com/eliottcassidy2000/each-problem/commit/8b4c3304c6025950618bf94b4598d6edc8a3318b) likewise separates a finite nontrivial core from freely inserted trivial blocks.

Next test: replace Hamilton paths by minimum disjoint path covers of line graphs; a branched core then needs more than two endpoint ports. Determine whether the full two-run register has a comparable weighted generating law. This is a graph-theoretic theorem only, not a molecular dynamics model, chemical analysis, or a proof of Chan–Pak/Pollock.
