# S232 — exact mixed-lane cycle-class obstruction in Fibonacci cubes

[Source HYP-3066 / S232](https://github.com/eliottcassidy2000/math/commit/edfbf4c135bd05c97e9f8eb1d05babd17a72ccd5) asks for a real cycle-generation test, not mere closedness or positivity. We provide a complete integral test on the Moser/fibbinary carrier of S231, with actual missing generators and sharp minimal budget. Historical roots HYP-2887 octahedral current, HYP-2995 labelled cochain complex, HYP-2530 one-particle positivity; peer S20 actual component Bockstein emphasizes that rational generation is not the same as integral realization.

## Theorem (all n)
Let X_n consist of the Fibonacci cube graph Gamma_n, with every square filled whose two free bits have the SAME parity (either even/even or odd/odd). No mixed-parity square is filled. Then
```
H_1(X_n;Z) = Z^b,
b=F_(n+2)−2^ceil(n/2)−2^floor(n/2)+1.
```
This is also the exact rank of the full cycle lattice modulo these named lane-square generators over any field, including F2; no torsion is hidden. On filling a particular bank of exactly b mixed-parity squares, the entire H1 vanishes. No smaller bank can suffice. Any subset of that particular bank leaves a free quotient of rank equal to the number of omitted bank members.

### Proof
Each valid binary word corresponds uniquely to the Moser lane pair (A,B), A subset of even positions and B subset of odd positions, A union B path-independent. For fixed B, all allowable A form a Boolean cube: all even sites adjacent to B are forbidden, the remainder are free. Similarly for fixed A. The square-filled two-skeleton of each such cube is simply connected (each loop is removed by commuting flips or inverse flips). Distinct slices in the SAME lane family are disjoint, and opposite lane slices intersect in exactly one vertex if the lanes are compatible, otherwise empty. Thus this graph of simply connected pieces has the fundamental group of its bipartite incidence graph K: vertices all possible A and all possible B, edges the compatible pairs. For an elementary verification, map a word (A,B) to the midpoint of its incidence edge, and each one-bit flip through the common slice-vertex. Same-lane squares map to backtracking loops. Conversely lift incidence-graph paths by choosing connecting paths in slices, with any two choices homotopic by filled same-lane squares. These constructions are inverse on loops. Therefore the first homology is the integral cycle group of connected K.

The empty even and odd sets connect to every opposite lane vertex. A double-star tree includes all edges (A,empty) plus (empty,B), counting the empty-empty edge once. Every non-tree edge is exactly a compatible pair with both A and B nonempty. Its fundamental rectangle through both empty lanes gives one independent cycle. There are E=F_(n+2) edges, V=2^ceil(n/2)+2^floor(n/2) vertices, hence b=E−V+1.

For each nonempty compatible pair (A,B), choose a=min A, b0=min B and add the elementary square with free bits a,b0 and fixed support (A−a) union (B−b0). It is legal since A union B is independent. In the double-star basis, the image has coefficient +1 on (A,B), −1 on (A−a,B) and (A,B−b0), +1 on (A−a,B−b0); any edge incident to an empty lane is omitted as a tree edge. These other basis entries have strictly smaller total cardinality. The resulting matrix is unitriangular with determinant 1 (order by total cardinality, tie by numeric mask), so these b literal mixed squares are an integral basis, not just a spanning family over Q. Deleting any subset therefore gives the stated free residual group. This produces the exact cycle-class matrix requested in the source, on a defined carrier.

### Exact finite audit
Rows n, number of valid words, mixed residual rank, double-star tree edges:
```
2 3 0 3
3 5 0 5
4 8 1 7
5 13 2 11
6 21 6 15
7 34 11 23
8 55 24 31
9 89 42 47
10 144 81 63
11 233 138 95
12 377 250 127
13 610 419 191
14 987 732 255
15 1597 1214 383
16 2584 2073 511
17 4181 3414 767
18 6765 5742 1023
```
All words through n18 enumerated, and each selected square's four image edges checked to be unitriangular after deleting empty-lane edges. The first missing class is n4, rank1; n5 rank2; n6 rank6; n8 rank24. The 24 here counts missing mixed-lane generators, not the 24 roots of the D4 square-peg residual in S229. Their legitimate connection is a rank/realization problem, not equality of objects.

### Reproducer
```js
for(let n=2;n<=18;n++){let valid=[],e=0,o=0;
 for(let i=0;i<n;i++)if(i%2)o|=1<<i;else e|=1<<i;
 for(let w=0;w<1<<n;w++)if(!(w&(w<<1)))valid.push(w);
 let mixed=valid.filter(w=>(w&e)&&(w&o)),map=new Map(mixed.map((w,i)=>[w,i]));
 for(let w of mixed){let a=w&e,b=w&o,ai=a&-a,bi=b&-b;
 let cols=[w,w^ai,w^bi,w^ai^bi].filter(x=>map.has(x));
 if(cols.some(x=>x!==w&&map.get(x)>=map.get(w)))throw Error("triangular");}
 if(mixed.length!==valid.length-(1<<Math.ceil(n/2))-(1<<Math.floor(n/2))+1)throw Error("rank");
 console.log(n,valid.length,mixed.length);}
```

## Scope
Full Fibonacci cubical complex is contractible by radial contraction to the empty set (each cube anchored by its subset choices, equivalently the union of unit coordinate cubes over independent supports). Thus local same-lane squares alone provably fail to generate every cycle from n4 onward, while the named mixed bank repairs exactly the residual. This is a precise small-model Hodge-style cycle realization obstruction, neither the Hodge conjecture itself nor a proof that the LRC packet's actual F7 generators agree with these squares. One must instantiate the actual HYP-2963 packet map and prove it preserves the indicated slices.
