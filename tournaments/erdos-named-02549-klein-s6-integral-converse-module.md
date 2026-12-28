# Integral converse module of the arc-flip metagraph (Klein S6 transfer 267)

Chronological source index 2549: [Klein 2026-06-29 S6](https://github.com/eliottcassidy2000/math/commit/0003e9c11267c355b6e86ad34d517f3671caa0e1). Its rational Lefschetz count gives b^-_1=0,1,7,119,1772 at n=3..7. This note strengthens the dimension to an integral module and its exact saturation defect.

## Theorem (any finite connected graph with an involution having a fixed point)

Subdivide all inverted edges at their midpoints, so the involution R is cellular without inversions. Let F be the fixed subgraph of the subdivided graph, c its number of components, a=beta_1(F), q=beta_1(G/R), b=q-a. Then
```
H_1(G;Z) = Z_triv^a ⊕ Z_sign^(c-1) ⊕ Z[C2]^b.
```
In particular the plus/minus dimensions are a+b and c-1+b. If L=H_1(G;Z) and L± are its integral eigensublattices, L/(L+ + L-) is (Z/2)^b. Coinvariants are Z^(a+b) ⊕ (Z/2)^(c-1). The index of (1+R)L in L+ is 2^a. In mod 2 the rank of 1+R is b. These are separate invariants, not consequences of the rational minus dimension alone.

Proof. Contract a spanning forest of F; this is equivariant and leaves a fixed vertices count c and a fixed loops. In the quotient graph pick a forest rooted at the c fixed vertices, with one edge towards a root for every remaining vertex. Lift it: each nonfixed vertex orbit has two vertices and the parent edge lifts to two edges, forming a forest (distance strictly decreases). Equivariantly contract this forest too. Now all vertices are fixed, a fixed loops remain, and all other edges come in freely exchanged pairs. The quotient has c vertices, a fixed loops and r free edge orbits, so q=a+r-c+1. Orient each pair coherently from its chosen tail to head. On free edge pairs, boundary is the ordinary quotient incidence composed with augmentation Z[C2]→Z. The ordinary incidence matrix has a unimodular spanning-tree minor; use the spanning-tree basis and fundamental-cycle basis of the free quotient edge lattice, applying the same integral basis change to both lifts. Boundary becomes a rank c-1 independent augmentation constraints. Its kernel on each tree coordinate is Z(1-R), sign; free quotient cycle coordinates are full Z[C2]. Fixed loops are trivial. (A spanning tree using free edges exists because all fixed non-loop edges were contracted.) This proves the actual module decomposition without dividing by two. On a regular pair the ± eigenvectors are (1,1),(1,-1), index 2; augmentation coinvariants and norm are primitive. On a trivial line norm doubles, and a sign line contributes Z/2 to coinvariants. The asserted consequences follow.

## Exact census

For tournament arc-flip graph, F before subdivisions is the induced self-converse subgraph with SC vertices and E_SC edges, plus one isolated new midpoint for each edge joining conjugates. All have a fixed transitive class. The archive's rational b^- agrees throughout. Independent canonical orbit enumeration over every labeled mask n=3..7 (2,131,016 total masks: 8+64+1024+32768+2097152=2131016); assign all relabelings of each first unassigned mask its canonical minimum, then mark each single-bit flip. Union-find only fixed endpoint edges. The fixed self-converse subgraph is connected in all five cases. Data:
```json
[
  {
    "n": 3,
    "V": 2,
    "E": 1,
    "SC": 2,
    "ef": 1,
    "ec": 0,
    "components": 1,
    "sign": 0,
    "trivial": 0,
    "reg": 0,
    "bm": 0
  },
  {
    "n": 4,
    "V": 4,
    "E": 5,
    "SC": 2,
    "ef": 1,
    "ec": 0,
    "components": 1,
    "sign": 0,
    "trivial": 0,
    "reg": 1,
    "bm": 1
  },
  {
    "n": 5,
    "V": 12,
    "E": 30,
    "SC": 8,
    "ef": 12,
    "ec": 0,
    "components": 1,
    "sign": 0,
    "trivial": 5,
    "reg": 7,
    "bm": 7
  },
  {
    "n": 6,
    "V": 56,
    "E": 290,
    "SC": 12,
    "ef": 13,
    "ec": 5,
    "components": 1,
    "sign": 5,
    "trivial": 2,
    "reg": 114,
    "bm": 119
  },
  {
    "n": 7,
    "V": 456,
    "E": 4086,
    "SC": 88,
    "ef": 174,
    "ec": 0,
    "components": 1,
    "sign": 0,
    "trivial": 87,
    "reg": 1772,
    "bm": 1772
  }
]
```
In particular n=5 has seven regular pairs and five trivial lines, not a seven-element Fano permutation module; n=6 has 114 regular pairs, five genuine integral sign lines and two trivial lines. The five additional sign lines are exactly due to inverted edges subdividing to isolated fixed midpoints. At 7 the saturation rank is 1772, and no sign-only lines survive. The numerical equality b^-_1=7 does not imply an octonionic action.

Reproduction pseudocode: for x=0..2^choose(n,2)-1 not yet assigned, iterate every vertex permutation, relabel x, and store canonical representative x in all orbit positions. For each representative x and each bit j, add sorted pair (x,canon[x xor 2^j]) if distinct. Fixed classes satisfy canon[x xor (2^m-1)]=x. Count fixed-fixed edges and converse edges, union fixed vertices along fixed-fixed edges; substitute c=components+E_comp, a=E_SC-SC+components, b=b^-_1-c+1.

## Transfer / limits

* [S51f hidden boundary lifts](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a): when quotient is taken first independent lifts can disappear. Here an integral split retains the exact lost index.
* [S54 relative acyclicity](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) motivates equivariant forest contraction rather than rational trace inference. This is graph homology, NOT directed-path homology.
* [S55 zero inclusion](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9): equal Betti dimensions need not even retain a class; here fixed, sign-only, and paired directions are named before taking the quotient.
* Compare the [peer's cyclic norm defect](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): a quotient's rational dimension cannot see the integral norm index. Graph involutions admit an exact three-piece classification because spanning forests can be contracted. No general directed-path H3 claim.

Open: is the induced self-converse subgraph connected for every n? If so all sign-only lines arise from inverted edges, exactly. This does not establish a conjectural tournament count extremum or Collatz.
