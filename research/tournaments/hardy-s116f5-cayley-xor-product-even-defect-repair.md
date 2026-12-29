# Transfer 567 — Cayley coordinate product, XOR defects, and minimal regular repair

Source: [kind-pasteur S116f5](https://github.com/eliottcassidy2000/math/commit/419d629d987d26f9e32419861d061a9f67ab3e06). The odd Cayley address x_n=(n−1)/(n+1) reduces to a/b, a=(n−1)/2,b=(n+1)/2. Its numerator+denominator is n and denominator−numerator is 1 for every odd n; this alone cannot explain special unattainable Hamilton heights such as 7 or 21.

## Literal tensor XOR and the obstruction

Take regular tournaments T_i on odd n_i, i=1,...,r. Let A_i be their zero-diagonal directed adjacency over F₂. On N=∏n_i named tuples let X(u,v)=Σ A_i(u_i,v_i) mod 2. This is the literal directed binary XOR product (not the lexicographic product).
For fixed u, the zero and one choices in coordinate i number b_i and a_i. Consequently the counts of parity-one and parity-zero outputs are precisely (N−1)/2 and (N+1)/2 by the elementary multiplication law (b+a,b−a)→(products). Thus the source's Cayley addition formula really compiles degree arithmetic: (a,b)⊛(c,d)=(ad+bc,bd+ac) and b−a=d−c=1. But row degree alone does not make X a tournament.

Let J(u,v) denote the active set of coordinates where u_i≠v_i. Reversing u,v flips one bit for each active coordinate; hence X(u,v)+X(v,u)=|J(u,v)| mod2. For nonempty even J both arcs either occur or are absent. Let E be the physical undirected graph of these offending pairs. Its degree and edge number are
d_E=½(N+∏(2−n_i))−1,
e(E)=N·d_E/2=N(N+∏(2−n_i)−2)/4.
This follows by extracting the even subsets from ∏(1+(n_i−1)t), subtracting the empty set. Every offending pair costs at least one ordered-bit edit and every valid pair costs zero. Therefore e(E) is the exact minimum Hamming repair to an adjacency of a tournament, with loops remaining zero.

Moreover the same bound is attainable with a regular repaired tournament: in each nonempty even active set orient by the first active coordinate's tournament, and preserve odd active sets unchanged. Indeed a fixed row has ∏_(i∈J)(n_i−1) candidates, exactly half of them outgoing for each J (XOR parity on odd J, first active direction on even J). Every minimum *regular* completion is exactly an Eulerian orientation of E, since the fixed good sector already contributes half its degree. The original diagonal-same fibers are preserved; the zero and one entries on a defective pair determine which one bit must change, not which direction is selected. If equal factors are required to admit the full coordinate-swap symmetry, no tournament can do so: the involution interchanges (u,v) and (v,u) with u≠v, which would reverse the arc between them.

## Exact binary defect rank including all coordinate counts

This part needs only odd sizes, not regularity. Write U_i=F₂^{n_i}=<1_i> ⊕ W_i where W_i is the zero-sum subspace, possible because n_i is odd. The all-ones matrix J_i projects onto <1_i>. Then D=X+X^T is
D=Σ_i (I_i+J_i) ⊗ (⊗_(j≠i) J_j)
in the natural factor order. It is the projector onto the direct sum of tensor sectors with exactly one W_i. In particular rank D=R=Σ_i(n_i−1), and D²=D. The physical defect adjacency satisfies E=J_N+I_N+D in F₂. Thus E projects onto sectors with at least two W factors, so rank E=N−1−R, while rank(I_N+E)=R+1. This explicitly realizes the parity correction in [Shannon's paired-defect rank law](https://github.com/eliottcassidy2000/each-problem/commit/22ec2957ed028256c7c4e5662fccf73b494ee33f): rank D=2 floor(rank(I+E)/2). Unlike a generic paired board the rank is now read directly from factor sizes, despite quadratically many physical defects.

## First 3×3 repair count

For two three-cycles the nine-site defect graph has 18 edges, degree four, and 148 labeled balanced completions. Identify the coordinates with F₃²; changing coordinates by (x+y,x−y) turns the defect graph (both old coordinates differ) into the rook graph (one new coordinate differs). Its row and column triangles partition the edges. A cyclic triangle contributes outdegree 1 at all three vertices, and has two orientations; a transitive triangle contributes deviations −1,0,+1, each exactly once. Let s be the number of transitive rows. The same number of columns must be transitive because every active row/column contributes two nonzero entries to the deviation matrix. s=0 gives 2^6=64. s=1 is impossible. s=2 selects two rows and two columns in 3² ways, gives two alternating checkerboards, and two independent orientations on the remaining cyclic row and column: 72. s=3 has a zero permutation in 3! ways and an alternating six-cycle with two signs: 12. Sum 148. Independent exact enumeration of all 2^18 edge directions gives 148.

The factor swap symmetry obstruction survives even in this first case: a scalar Cayley product would hide it. The 3×3 count is not a count of nine-vertex tournament isomorphism classes.

## Replay and scope

21,496 ordered tuple contacts across factor lists (3,3),(3,5),(5,5),(3,3,3),(3,3,5),(3,3,3,3),(1,3,5),(3,5,7) verified the rank, defect edge count and regular first-active repair with cyclic interval factors; 262,144 labeled repair orientations checked separately on 3×3.
```js
let edges=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)
 if(Math.floor(i/3)!==Math.floor(j/3)&&i%3!==j%3)edges.push([i,j]);
let count=0;for(let mask=0;mask<2**18;mask++){
 let deg=Array(9).fill(0);edges.forEach((e,i)=>deg[e[(mask>>i)&1]]++);
 if(deg.every(x=>x===2))count++;
}if(count!==148)throw Error("repair");
```

Three archive lenses: [diagonal seam cost for two tilings](https://github.com/eliottcassidy2000/math/commit/9ee5fc27a8c9aebfdaad09a2d17977c1333cc4e7) separates physical defects from rank, [two overlapping perpendicular tile charts](https://github.com/eliottcassidy2000/math/commit/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a) keeps frame registration, [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/commit/484e61c81f70e3a2a9fbfed08d68f6807c394ff5) motivates integral versus binary repair (the archive's blanket equivalence is not used). Lagrange's [all-order fixed Hermite modes](https://github.com/eliottcassidy2000/each-problem/commit/62cce70b623ce359d2d628a6458a673bcccc7655) likewise keep physical vertex-disjointness rather than just algebraic coefficients; here it is support parity of active coordinates that determines the exact repair, not a probabilistic expansion.

Scope: all-order finite arithmetic and matrix theorem for the specified product chart, not universal tournament equivalence, Chan–Pak or a circle error estimate.