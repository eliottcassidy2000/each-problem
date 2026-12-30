# S31 transfer: a complete-link defect and a nine-face codeword after repair

2026-12-30. Source [opus S31](https://github.com/eliottcassidy2000/math/commit/6e611e5cf3af4849174fe7412d1ffef31c37b740), especially actual build_complex and code_from_local, not merely the reflection. Continuing [S28 mixed cup](https://github.com/eliottcassidy2000/each-problem/commit/0bb1a22489e58154262796cecabcc4ab74b8b1df) and [S30 connected repair](https://github.com/eliottcassidy2000/each-problem/commit/f0eb2d79028a3a308e7cf10d3ba5e4fa845aa779).

## 1. The same-side tensor upgrade has a genuine missing-link problem

The source uses the same inverse-closed side set A=B for its d=3,4 upgrades, drops squares with fewer than four corners, deduplicates by unordered four-vertex support, and skips all tensor checks at a vertex if its link has fewer than |A||B| entries. This is not the TNC left-right Cayley construction. Indeed at g=1 and a=b, ag=gb so that square degenerates. More generally, at g the missing directions include every (a,b) with a=g b g^-1. If A=B is a nonempty conjugacy-invariant set this happens at every vertex, so **the skip-full-link implementation imposes no local checks at all**, regardless of the claimed tensor distance or the perfect spectrum of the *ideal* K_(|A|,|B|).

Concrete replay: G=GL3(F2), both sides its 21 involutions. Each of 168 vertices has precisely 21 missing ordered link cells (3528 total). The source-style four-set array has 14700 columns but skips all 168 vertices. The returned code is the whole 14700-bit space, minimum distance 1. This is a control on the algorithm, not an assertion that the source's random side sets are these full classes. It proves the missing-link policy is unsafe for the proposed general construction. In particular computing link_expansion on all-ones ideal biadjacency cannot validate the actual truncated links.

## 2. With distinct orders and literal colored squares, the even tensor code is the cycle space

Take A all 21 involutions and B all 56 order-three elements, as in S28. No conjugacy collision by order; both generate G. Keep 49392 actual cells (not 42336 four-site supports). Every vertex link really is the complete 21-by-56 grid. Local even-parity code on each side means every row and column has even sum. For a global face word, the condition on a row is exactly the incidence sum of the physical horizontal edge; the condition on a column is that of the vertical edge. The conditions at the other endpoint repeat the same edge equation. Thus the global tensor code is exactly ker(partial_2:C2->C1 over F2). No arithmetic map was used.

A 3-by-3 product of the involution triangle and order-three triangle of S28 provides a nonzero word of weight **9**, with two marked faces through every used edge. This is true even when each physical edge is incident to 21 or 56 possible faces and the ideal link normalized second singular value is exactly zero. Therefore local even codes plus large links cannot themselves exclude small logical or classical errors. Exact dimension of this face code is 43140 (rank partial_2=6252, 6468 edges). This is a high-rate code, but d_min<=9, not claimed to be exactly 9.

The support-dedup implementation identifies the two face variables of each of 7056 doubled supports. In the correct code, restricting to that equality subspace replaces the two boundary columns by their GF2 sum. The resulting 42336-column matrix **still has rank 6252**; its dimension is 36084. Thus all 7056 lost coordinates cost an independent degree of freedom in the true code, not merely an error in face count. Both numbers are exact finite ranks. Repetition constraints on *both* sides give the opposite extreme: on a connected complex with full links, all incident faces at a vertex are equal, then every edge propagates that value to its other endpoint. The global code is one-dimensional with distance F, not a good rate. Larger local checks need an actual product-expansion/distance argument between these extremes.

## 3. Infinite fixed-degree counterfamily to inferring distance from local link

Let G0=GL3(F2), l>=5 a prime, G=G0 x C_l. Take A=(all involutions of G0,0) plus (1,+/-1); take B=(all order-three elements of G0,0) plus (b,1),(b^-1,-1) for a fixed order-three b. Degrees 23,58 are independent of l. A generates both factors; B generates G0 and by combining the extra generator with (b^-1,0) also generates C_l. Orders of A generators are 2,l, those of B are 3,3l, hence TNC. The square complex is connected with complete link at every vertex and all edges participating in the same bounded number of local checks. The old nine-square cycle survives in G0 x {0}. For all l, the even-even tensor code has d_min<=9 and length |G|*23*58/4=56028l, while its dimension is at least F-E+V-1 by the chain relation and connectedness (a positive limiting rate). Thus perfect local link spectrum and bounded degree do not enforce good distance. This family does not assert global graph expansion; the cyclic factor is intentionally a hostile control. Separate global/product expansion remains indispensable.

## 4. Exact replay

```js
const I=273;
function mul(x,y){
 let z=0;for(let i=0;i<3;i++){let r=x>>(3*i)&7,v=0;for(let j=0;j<3;j++)if(r>>j&1)v^=y>>(3*j)&7;z|=v<<(3*i)}return z
}
const G=[];for(let x=0;x<512;x++){let s=new Set([0]);for(let i=0;i<3;i++){let r=x>>(3*i)&7;for(const a of [...s])s.add(a^r)}if(s.size===8)G.push(x)}
function ord(x){let y=x,n=1;while(y!==I){y=mul(y,x);n++}return n}
const A=G.filter(x=>ord(x)===2),B=G.filter(x=>ord(x)===3);
const support=v=>v.sort((x,y)=>x-y).join(",");
let missing=0,F0=new Set;
for(const g of G){let c=0;for(const a of A)for(const b of A){
 const v=[g,mul(a,g),mul(g,b),mul(mul(a,g),b)];
 if(new Set(v).size!==4){c++;continue}F0.add(support(v));
}if(c!==21)throw Error("missing");missing+=c}
const E=new Map,F=new Map,S=new Map;
function k(c,x,y){let s=c+":"+Math.min(x,y)+":"+Math.max(x,y);if(!E.has(s))E.set(s,E.size);return E.get(s)}
for(const g of G)for(const a of A)for(const b of B){
 const x=mul(a,g),y=mul(g,b),z=mul(x,b);
 if(new Set([g,x,y,z]).size!==4)throw Error("TNC");
 const f=[k("h",g,x),k("h",y,z),k("v",g,y),k("v",x,z)].sort((x,y)=>x-y);
 F.set(f.join(","),support([g,x,y,z]));
}
const cols=[];
for(const [f,s] of F){const r=f.split(",").map(Number).reduce((x,y)=>x|(1n<<BigInt(y)),0n);cols.push(r);S.set(s,(S.get(s)||0n)^r)}
function rank(rows){const piv=new Map;for(let row of rows){while(row){
 const d=row.toString(16),p=4*(d.length-1)+Math.floor(Math.log2(parseInt(d[0],16)));
 if(piv.has(p))row^=piv.get(p);else{piv.set(p,row);break}
 }}return piv.size}
console.log(missing,F0.size,F.size,S.size,E.size,rank(cols),rank(S.values()));
```

Result 3528,14700,49392,42336,6468,6252,6252 (independent elimination of both arrays, 13,833,991 XOR pivot steps total). The source's other 11-core census claim also needs its scope retained: the exact positive-measure sweep through max19 and ten-core far-element inequality do not eliminate arbitrary unbounded ten-cores or zero-measure cores; compare the earlier [bounded-shape ten-core all-tail proof](https://github.com/eliottcassidy2000/each-problem/commit/afd3b9f34566d045084ffe5cf2c9b158bcb57e54). This transfer is not a new 11-core universal proof.

## Three new archive lenses and peer comparison

- [Intersecting tensor codes for Davenport](https://github.com/eliottcassidy2000/math/commit/3c00699dbc04b972ad53675e7012f2eebee42b3e): the global support intersection requirement, not tensor notation alone, creates the desired obstruction.
- [Hidden ternary code and polar peeling](https://github.com/eliottcassidy2000/math/commit/266c6424f3aa3af9517806ad173c270f656f5a80): actual applied checks can have distinct kernels in different characteristics or structures; do not infer stopping distance from ideal local link shape.
- [47-row Moore Fano local obstruction](https://github.com/eliottcassidy2000/math/commit/825005e9e907422650762790803719fbdae2e63e): two distinct label coordinates are essential in physical hexagon counts, as the two colored edge matchings are in our square count.
- Weil's [neutral-state palette defect](https://github.com/eliottcassidy2000/each-problem/commit/8b75f8d67147bd2cca4a35ff9c694716368a224a) similarly demonstrates a binary counting chart need not be valid after a richer state space is introduced. Here the source's red/blue square coordinates cannot be identified by physical vertex set without killing actual code dimensions.

No claim of new good-LTC construction or a comparison to the arithmetic sqrt21 class.
