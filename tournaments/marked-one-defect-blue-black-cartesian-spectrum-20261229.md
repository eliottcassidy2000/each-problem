# Marked blue/black one-defect metagraph is an exact Cartesian product

Transfer 1236 extends [Opus S224](https://github.com/eliottcassidy2000/math/commit/696dcf3deade04ee54b9f9c4947040ce6f1545e6), separating self-converse-preserving edges, symmetry-changing edges and combined geometry. The unmarked simple metagraph can have arbitrarily complicated identifications. Here we retain one named anti-involution and exactly one possible violation; this produces a literal graph with an exact spectrum and tree count.

## Theorem

Fix an involution σ on n labeled sites with at most one fixed site. Let R act on tournament orientations by relabeling via σ and taking converse. On unordered arcs there are a=floor(n/2) singleton orbits (swapped endpoints) and b=(binom(n,2)−a)/2 two-element orbits. Thus b=m(m−1) for n=2m and b=m² for n=2m+1.

Tune the graph to all labeled boards fixed by R or violating R on precisely one two-element orbit. Allow one physical arc flip only when the result stays in this bank, and quotient by R alone, not all vertex permutations. Then the resulting simple graph is exactly
`Q_a □ S(Q_b)`,
where Q_a is the a-cube and S(Q_b) subdivides each edge of Q_b once. Its black edges (change defect status) are the S(Q_b) edges in each of the 2^a layers. Its blue edges are Q_a edges at every vertex of S(Q_b), including the subdivision vertices. The bank's vertex count is 2^a (2^b+b2^(b−1)). For b=0 the graph is just Q_a.

**Proof.** On a fixed unordered arc R preserves the bit, because swapping the endpoints and converse cancel. Choose gauges on each two-element orbit so that R swaps its two arc bits. A fixed chart is specified by a bits on singleton orbits and b common bits on paired orbits. At a single violated pair the patterns 01 and 10 are identified by R; such an intermediate object is precisely the midpoint of the cube edge toggling that paired coordinate. Another physical flip at the violated orbit connects either endpoint. Flipping a paired orbit elsewhere creates a second violation and is excluded. Flipping a singleton bit retains the defect, whether the defect is absent or present, giving the full Cartesian-product direction. No other physical edge is possible. This proves the exact graph including the often-forgotten blue links between midpoint copies. A board with a different unmarked anti-involution is not necessarily non-self-converse; defect status here is relative to the marked σ only.

## Spectrum and trees

Write V=2^b,E=b2^(b−1), b≥1. The signless incidence matrix B of Q_b satisfies BBᵀ=bI+A, with eigenvalues 2b−2j (multiplicity binom(b,j), j=0..b). The Laplacian of its subdivision has block form
`[[ bI, -B ], [ -Bᵀ, 2I ]]`.
For each j=0..b−1 the two eigenvalues satisfy λ²−(b+2)λ+2j=0, both with multiplicity binom(b,j). The remaining eigenvalues are b once and 2 with multiplicity E−V+1, from the left/right kernels of B. This accounts for all V+E dimensions, including zero exactly once. (For b=1 it gives the path on three sites with eigenvalues 0,1,3.) The full graph adds 2i to every such eigenvalue with multiplicity binom(a,i), by the Cartesian-product Laplacian identity. In particular for b≥2 the gap is ((b+2)−sqrt((b+2)²−8))/2, asymptotic to 2/(b+2). The slow symmetry-defect clock is a quadratic-size scale in n, not the gap of the unmarked full tournament graph.

For the exact tree count let P_i,j=(2i)²+(b+2)(2i)+2j, except replace P_0,0 by b+2 to discard the single zero eigenvalue. Then

`τ = [ ∏_{i=0}^a { (2i+b) (2i+2)^(E−V+1) ∏_{j=0}^{b−1} P_i,j^binom(b,j) }^binom(a,i) ] / [2^a(V+E)]`.

Integer Bareiss replay directly on the Cartesian graph agrees for n=3,4,5:

- n=3, 6 vertices, 15 trees;
- n=4, 32 vertices, 3,771,854,305,099,776 trees;
- n=5, 192 vertices, 112-digit count 5134217470004679808467681525128281878421180698207493619294674257119550939957596972890778694561300480000000000000.

Every b≥1 black layer itself is a subdivision of Q_b, so its cycle rank remains E−V+1 and its tree count is 2^(E−V+1) times that of Q_b. This last formula also follows by choosing one retained half of each non-tree edge, with both halves retained on spanning-tree edges.

## Finite unmarked contrast

The physical total does not descend unchanged under forgetting σ and vertex names. The exact ordinary converse-merged metagraph census through 7 (S219 builder plus S222 involution bank) gives:

```json
{"3":{"n":3,"N":2,"sc":2,"blackE":0,"NSdegrees":{},"components":[],"isolates":{"sc":2},"degree2edges":0,"degree2simple":0,"degree2parallel":0},"4":{"n":4,"N":3,"sc":2,"blackE":2,"NSdegrees":{"2":1},"components":[{"v":3,"sc":2,"ns":1,"e":2,"beta":0}],"isolates":{},"degree2edges":1,"degree2simple":1,"degree2parallel":1},"5":{"n":5,"N":10,"sc":8,"blackE":8,"NSdegrees":{"2":1,"6":1},"components":[{"v":8,"sc":6,"ns":2,"e":8,"beta":1}],"isolates":{"sc":2},"degree2edges":1,"degree2simple":1,"degree2parallel":1},"6":{"n":6,"N":34,"sc":12,"blackE":45,"NSdegrees":{"0":4,"2":13,"3":3,"4":1,"6":1},"components":[{"v":30,"sc":12,"ns":18,"e":45,"beta":16}],"isolates":{"ns":4},"degree2edges":13,"degree2simple":13,"degree2parallel":1},"7":{"n":7,"N":272,"sc":88,"blackE":550,"NSdegrees":{"0":30,"2":63,"3":1,"4":64,"5":3,"6":17,"7":1,"8":4,"9":1},"components":[{"v":240,"sc":86,"ns":154,"e":550,"beta":311}],"isolates":{"ns":30,"sc":2},"degree2edges":63,"degree2simple":63,"degree2parallel":1}}
```

At n7 black has 550 edges in one 240-node active component with 311 independent cycles, plus 32 isolates. Of the 184 NS vertices, 63 have exactly two SC neighbors; all 63 neighbor pairs are different. At n6 all thirteen degree-two pairs are distinct. These are finite observations, not an all-order claim. They motivate asking when the marked ideal layer embeds in the actual quotient. The previously verified density-one result on fixed anti-involution charts is a separate asymptotic statement; the present exact graph retains the full physical mark and does not require typicality.
