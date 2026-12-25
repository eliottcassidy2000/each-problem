# The two-Fano compatibility trichotomy in seven-site tournaments

Chronological transfer 598, [Opus S89b](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59). Distinguish a Fano triple decomposition of the *undirected* edges from the actual orientation that makes each prescribed triple cyclic.

## Exact compatibility bank

There are 30 labelled Steiner triple systems STS(7) (Fano planes) on a fixed labelled seven-set. For any two distinct systems F,G, their number of common lines is 0,1 or 3. The following table gives the complete unordered-pair census and the number of common cyclic orientations on the underlying complete graph:
```
common lines   number of pairs   common cyclic orientations per pair
     0             120                         2
     1             210                         0
     3             105                        16
```
Every tournament containing a cyclic Fano plane contains **exactly two** cyclic Fano planes. There are 1,920 such labelled tournaments: 240 with disjoint Fano systems, and 1,680 with three shared lines. All are regular because each vertex lies in exactly three Fano lines and each cyclic line contributes one outgoing arc at that vertex. The remaining regular class (720 labels) contains no cyclic Fano system; this agrees with the S87b regular-class census and provides a genuine geometric separator.

A cyclic orientation of one Fano system is an arbitrary choice of clockwise/counterclockwise on seven disjoint edge triples, giving 128 orientations. For a pair, impose one signed equality between the corresponding line variables for every common physical edge. The common orientation bank is either empty due to a negative sign-cycle, or has size 2^c for c connected components of this signed constraint graph.

For explicit representatives, set
```
F = 012,034,056,135,146,236,245
G0= 013,025,046,126,145,234,356
G1= 012,035,046,136,145,234,256
G3= 012,034,056,136,145,235,246
```
They represent the three pair orbits under the full symmetric group S7; direct 5040-permutation orbit generation gives orbit sizes 120,210,105 (sum=435), so there are no additional cases.

- G0: the 14-line shared-edge graph is connected 3-regular bipartite; it is the Heawood graph (common-neighbor pair count one on either shore). The linear equality system is consistent, as can be exhibited by relabelling the cyclic difference-set planes {i,i+1,i+3} and {i,i+2,i+3} of Paley7. Hence exactly two orientations for each pair, converse to each other. There cannot be two opposite orientations of the *same* directed triangle inside a tournament. The resulting 240 boards are exactly the labelled Paley7 class (two disjoint systems on each). 
- G1: use reference cyclic ordering i→j→k→i for i<j<k. Along line-constraint circuit 034→046→146→136→135→035→034 the mandated relative signs for shared edges 04,46,16,13,35,03 are −,+,+,+,+,+. Product −1 forbids a simultaneous orientation. This is a literal obstruction, not merely a missing numerical count.
- G3: common lines form a pencil through 0 with opposite pairs (12)(34)(56). The four non-pencil lines of each plane are one parity of the transversal cube. Together all eight transversals must be cyclic. As in [594](https://github.com/eliottcassidy2000/each-problem/commit/a37f8c6416c78a9a48180c8542a4777f81174dc9), connected cube signs force one uniform cyclic orientation between the matched pairs. The three pencil lines can independently choose either cyclic orientation; hence 2·2³=16. This is exactly a six-site Pasch switch with the seventh center retained.

The final assertion of exactly two Fano realizations per oriented board is an exhaustive finite certificate below: generate every system by branching on the least uncovered undirected edge, then all 2^7 orientations of its lines. Count the actual orientation mask multiplicity and intersection profile. All 3,840 oriented-plane flags are accounted for by the stated 1,920 boards; there is never a third plane. A complete replay:
```js
const n=7,trip=[],edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let s=0;for(let a=0;a<edges.length;a++)if(edges[a].every(x=>[i,j,k].includes(x)))s|=1<<a;trip.push({v:[i,j,k],s})}
let ST=[];function go(mask,L){if(mask===(1<<21)-1){ST.push(L);return}let e=0;while(mask>>e&1)e++;for(let i=0;i<trip.length;i++)if(trip[i].s>>e&1&&!(trip[i].s&mask))go(mask|trip[i].s,[...L,i])}go(0,[]);
let B=new Map;for(let i=0;i<ST.length;i++)for(let m=0;m<128;m++){let A=0;for(let k=0;k<7;k++){let t=trip[ST[i][k]],v=t.v,x=edges.findIndex(e=>e[0]===v[0]&&e[1]===v[1]),y=edges.findIndex(e=>e[0]===v[1]&&e[1]===v[2]);let s=(1<<x)|(1<<y);if(m>>k&1)s=t.s^s;A|=s}if(!B.has(A))B.set(A,[]);B.get(A).push(i)}
let pairStats={},boardStats={};for(let i=0;i<ST.length;i++)for(let j=i+1;j<ST.length;j++){let c=ST[i].filter(t=>ST[j].includes(t)).length;pairStats[c]=(pairStats[c]||0)+1}
for(let [A,F] of B){if(F.length!==2)throw Error("multiplicity");let c=ST[F[0]].filter(t=>ST[F[1]].includes(t)).length;boardStats[c]=(boardStats[c]||0)+1}
console.log(ST.length,pairStats,B.size,boardStats)
```
The pair-orbit and sign-compatibility proof supplies the per-pair counts; direct verification also enumerated each of the 435 pairs with all 128 orientations of its first system.

## S89b's missing all-order formula, with the correct convention

This formula is already known from Grinberg–Stanley. Here is a short independent derivation in the commutative squarefree site algebra x_i²=0. Let A be the ordinary adjacency and X=diag(x_i). The all-support path polynomial is
```
H(X)=1+1^T X (I−AX)^(-1)1
    = det(I−AX+JX)/det(I−AX)
    = prod_i(1+x_i) det(I+AX)/det(I−AX).
```
First equality uses the vanishing of repeated-site monomials. The second is the matrix determinant lemma. For the third use J−A=I+A^T for a tournament; since X(I+X)^(-1)=X in this algebra, factor I+X on the right and use det(I+A^T X)=det(I+AX). Taking the formal logarithm of the determinant ratio leaves twice the odd-degree traces divided by their lengths, which are precisely the named directed odd simple cycles after the squarefree reduction. Exponentiation selects disjoint cycle sets with coefficient 2 per cycle, and prod(1+x_i) fills unused vertices by singleton sites. Extract the coefficient of the full product. This proves H(T)=I_Ω(2) for the **intersection/conflict graph** Ω of directed odd cycles (not the disjointness graph unless using clique polynomial). The two-Fano calculation above is a new finite structural read of the three-cycle component, not a new proof priority claim for the published identity.

It follows H mod4 is 1+2 times the number of directed odd cycles mod4, but H mod6 is not determined by the total number of cycles mod3: two ordinally joined cyclic triangles have exactly two cycles and H=9≡3, rather than the naive 1+2·2≡5. The higher packing terms matter. All labeled H sums n!2^(binom(n,2)−n+1) follow independently by counting all ordered Hamilton words and free nonpath edges.

## Archive lenses
- [S23 Grinberg–Stanley determinant/permanent and Hopf transfer](https://github.com/eliottcassidy2000/math/commit/a10c38083fa0c72d56165cf1a7b9abb613807058): the named site algebra supplies the actual denominator and the proof that the archive had not yet integrated.
- [Pasch trade invisible to pair shadows](https://github.com/eliottcassidy2000/math/commit/493124e0d811fb1f3f6689883c3fd55ea8849029): the 3-common-line branch is a realized oriented trade, while the 1-common-line case has obstructed sign gluing.
- [Fano/Hamming/E8 reflection](https://github.com/eliottcassidy2000/math/commit/7207e482906555e51f7315f95ef5b63c5349bb62): correct its wording that each of seven lines appears in both orientations. In fact the two seven-line systems are distinct; the Heawood sign circuit distinguishes their simultaneous orientations.
- [Peer Baer kernel geometric basis](https://github.com/eliottcassidy2000/each-problem/commit/b55752a30ae030d9c4f772b7d32539e84b99a0e4): two named planes may complete a lattice only after a mark is retained; here the compatible pair is geometrically unique after an actual orientation is fixed.

This does not prove a general Chan–Pak spectrum theorem or identify the Fano trade with a Golay or absolute-shtuka object.
