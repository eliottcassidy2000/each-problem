# S30 transfer: eight tori, the one-generator repair, and an actual soundness criterion

2026-12-30. Source [opus S30 / HYP-3823](https://github.com/eliottcassidy2000/math/commit/2bf3b505155d6404dd89106d2364a6beffd44413). The archived left-right complex has the reported Betti number 16 but is NOT the connected degree-four Cayley graph whose eigenvalues were tested.

## 1. Exact component and soundness law

For elements a,b of respective orders r,s>=3 with gcd(r,s)=1 in a finite group G, use horizontal edges g--ag and vertical g--gb, both directions, and their commuting squares. The action of C_r x C_s on G by (i,j)g=a^i g b^j is free: a^i conjugate to b^-j can only have order dividing gcd(r,s)=1. Each orbit therefore has rs sites and is a product of two cyclic polygons C_r x C_s, with its actual 2-cells. Every connected component is a square torus, and the components are literally the double cosets <a> g <b>. In particular components = |G|/(rs), independent of whether <a,b> as an ordinary left-multiplication subgroup is G.

For the archived a=(0,1;6,2), b=(0,1;6,1) in PSL2(F7), r=7,s=3. There are exactly **eight disjoint tori**, Betti numbers (8,16,8) over every field and free integral homology. The top degree-four adjacency eigenvalue has multiplicity 8, not 1. The spectrum on each torus is 2cos(2pi i/7)+2cos(2pi j/3). The source's gap test was instead on ordinary left multiplication by a and b. That graph is connected but is not the 1-skeleton of the square complex.

Let f be a binary 1-cochain, syndrome T= support(delta f) in the faces, and d=Hamming distance to Z¹. The syndrome has even cardinality in each component. An error correction of least weight is exactly a minimum T-join in the dual graph, since each edge is incident to two faces. Every even syndrome pairs into at most |T|/2 shortest paths of length at most D=floor(r/2)+floor(s/2). Hence d<=D |T|/2; a syndrome of two diametral faces attains equality (a T-join must connect these two vertices). Consequently the exact raw soundness min_(f not in Z¹) |delta f|/d = 2/D, and normalized soundness using fraction of faces violated divided by fraction of edges changed is 4/D. At (r,s)=(7,3), this is exactly 1 (raw 1/2). The fixed small complex thus does have a quantitative finite soundness coefficient; a growing r or s makes the coefficient tend to zero. Local incidence alone is not an asymptotic LTC or a certificate of arithmetic descent. Each torus has the two parity generators and a mixed cup as in [S28](https://github.com/eliottcassidy2000/each-problem/commit/0bb1a22489e58154262796cecabcc4ab74b8b1df).

## 2. A minimum connectivity repair and its full integral homotopy type

Add just one involution t=(0,1;6,0) to the left bank, leaving the right bank unchanged. This is a genuine symmetric-generator addition (t inverse=t in PSL). The left bank {a,a^-1,t} generates G: t^-1 a is the upper elementary transvection (1,-2;0,1), whose powers give every upper transvection in characteristic 7, and conjugation by t gives the lower ones. Elementary row elimination generates SL2(F7). No added generator cannot connect the eight components, so one is minimal in this sense. Orders 7 and 2 on the left are still distinct from right order 3, so every square retains four distinct vertices.

More generally, let Gamma be a connected left Cayley graph for a symmetric bank A, and B={b,b^-1} of order s>=3. Suppose no A generator is conjugate to b or b^-1, and right <b> acts freely on unoriented edges of Gamma (automatic if s odd). Then the left-right square complex is isomorphic, as a cell complex, to (Gamma x C_s)/C_s, where generator of the free diagonal action sends (g,i) to (gb,i-1). The map to original vertices is (g,i)->gb^i. In particular it is a circle bundle over the graph Q=Gamma/<b>, with rotation transition maps. Such a bundle is topologically trivial over a graph: choose a trivialization at each vertex and interpolate the rotations independently over each closed edge; rotations are path-connected. Thus it is homeomorphic to Q x S¹, though not canonically as a marked square complex. The integral homology is free, with Betti numbers (1,1+b1(Q),b1(Q)).

Here Gamma is a connected 3-regular graph on 168 vertices, Q has 56 vertices and 84 edges. Thus b1(Q)=29, and the repaired square complex has (V,E,F)=(168,420,252), Betti numbers **(1,30,29)**. Rank of d0=167, d1=223; edges meet either two or three squares. This is stronger than simply finding a connected example. Its 29-dimensional H² has a product basis of the base graph's 29 one-classes paired with the circle class. There is still no canonical identification of one element with the narrow arithmetic class.

## 3. Actual quantitative testability criterion for the repaired bundle (s=3)

Write h_Q=min_(0<|S|<=|V(Q)|/2) |partial S|/|S| for edge expansion, counting multiplicities, and d_Q for maximum degree. A loop contributes zero to cuts. For a 1-cochain f, let m=|delta f|, with squares grouped into three-square bands above each base edge. Let h(v) be the sum of the vertical bits around the three-edge fiber at v. Summing the syndrome over a band above uv equals h(u)+h(v), as all horizontal contributions cancel, even with the rotation seam.

Make h constant by toggling one chosen vertical edge in each minority fiber. This costs l<=m/h_Q, because every crossing base edge contains an odd number of initial violations. Each such toggle changes at most d_Q square syndromes. Afterward each band has even syndrome; it is either empty or two of the three faces. A horizontal edge flip in that band repairs the latter exactly, since its two incident faces are the endpoints of an edge in a three-cycle. These operations are independent across base edges, and do not change vertical holonomy. Thus
 dist(f,Z¹) <= l + (m+d_Q l)/2 <= m[1/2+(1+d_Q/2)/h_Q].
Conversely choose a cut S attaining h_Q, assign vertical holonomy 1 on S and 0 outside, and use independent horizontal flips in each band to make its syndrome 0 or a singleton according to the parity h(u)+h(v). This costs nothing in the construction of f; it establishes a cochain with exactly |partial S| violations. Any cocycle has constant vertical holonomy on connected Q, so correction must touch at least |S| vertical fibers. Hence
  2h_Q/(h_Q+d_Q+2) <= min |delta f|/dist(f,Z¹) <= h_Q.
For a regular d_Q graph the normalization factor E/F=(d_Q+2)/d_Q. This proves, for this fixed-width family, actual uniform local-testability of the cocycle code iff the base quotient graphs have uniform positive edge expansion (assuming uniformly bounded degree, as in the setup). It does NOT prove good quantum or classical LTC minimum distance: gauge coboundaries already have bounded weight, and a separate quotient/decoder problem remains. This is a concrete Cheeger-to-testability bridge, rather than the source's single-edge proxy.

## 4. Exact replay

```js
const norm=x=>{const y=x.map(z=>(7-z)%7);return x.join("")<y.join("")?x:y};
const mul=(x,y)=>norm([(x[0]*y[0]+x[1]*y[2])%7,(x[0]*y[1]+x[1]*y[3])%7,(x[2]*y[0]+x[3]*y[2])%7,(x[2]*y[1]+x[3]*y[3])%7]);
const key=x=>x.join(""),I=norm([1,0,0,1]),G=new Map;
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)
 if((a*d-b*c+49)%7===1){let x=norm([a,b,c,d]);G.set(key(x),x)}
const arr=[...G.values()].sort((x,y)=>key(x).localeCompare(key(y))),id=new Map(arr.map((x,i)=>[key(x),i]));
const a=[0,1,6,2],b=[0,1,6,1],t=[0,1,6,0],inv=x=>norm([x[3],(7-x[1])%7,(7-x[2])%7,x[0]]);
function rank(rows){let B=new Map;for(let r of rows){while(r){let k=r.toString(2).length;if(B.has(k))r^=B.get(k);else{B.set(k,r);break}}}return B.size}
function test(A,B){
 const E=new Map,F=new Map;
 const k=(color,x,y)=>{let u=id.get(key(x)),v=id.get(key(y)),s=color+":"+Math.min(u,v)+":"+Math.max(u,v);if(!E.has(s))E.set(s,{i:E.size,u,v});return E.get(s).i};
 for(const g of arr)for(const a of A)for(const b of B){
  let h=mul(a,g),j=mul(g,b),l=mul(h,b);
  if(new Set([g,h,j,l].map(key)).size!==4)throw Error("TNC");
  let e=[k("a",g,h),k("b",h,l),k("a",j,l),k("b",g,j)].sort((x,y)=>x-y);F.set(e.join(","),e);
 }
 const inc=Array.from({length:E.size},()=>[]),faces=[...F.values()];
 faces.forEach((f,i)=>f.forEach(e=>inc[e].push(i)));
 const r0=rank([...E.values()].map(({u,v})=>(1n<<BigInt(u))|(1n<<BigInt(v)))),r1=rank(faces.map(f=>f.reduce((x,i)=>x|(1n<<BigInt(i)),0n)));
 const adj=Array.from({length:faces.length},()=>[]);
 for(const row of inc)if(row.length===2){adj[row[0]].push(row[1]);adj[row[1]].push(row[0])}
 let diam=0;if(inc.every(x=>x.length===2))for(let i=0;i<faces.length;i++){
  let d=new Map([[i,0]]),Q=[i];for(let j=0;j<Q.length;j++)for(const k of adj[Q[j]])if(!d.has(k)){d.set(k,d.get(Q[j])+1);Q.push(k)}
  diam=Math.max(diam,...d.values());
 }
 return {V:arr.length,E:E.size,F:F.size,r0,r1,H0:arr.length-r0,H1:E.size-r0-r1,H2:F.size-r1,inc:[...new Set(inc.map(x=>x.length))],diam}
}
console.log(test([a,inv(a)],[b,inv(b)]),test([a,inv(a),t],[b,inv(b)]));
```

Observed (V,E,F;r0,r1;H0,H1,H2)=(168,336,168;160,160;8,16,8) and (168,420,252;167,223;1,30,29). 168 dual BFS checks give old diameter 4.

## Three new archive lenses and peer connection

- [Nonabelian clock retraction double cosets](https://github.com/eliottcassidy2000/math/commit/1c17adcaa8f7f5639200d2390fee4ad0f00c28fe): the orbit denominator is the actual marked double coset, not the aggregate group.
- [Duplicated Pascal comparisons and quotient T-joins](https://github.com/eliottcassidy2000/math/commit/a4c0dd2fb13e80282fab10fc46f6c3719325bf30): the original dual syndrome cost is exactly a physical T-join, not a single-check proxy.
- [Nonorientable same-order T-join class](https://github.com/eliottcassidy2000/math/commit/709392a46a623d0369a15c8c28837dca25294ebe): retaining the orientation/translation seam is what distinguishes the torus product from a twisted bundle like Klein bottle.

Fermat's [named Dynkin seam repair](https://github.com/eliottcassidy2000/each-problem/commit/30658c044eb641723f56c61a2dba5e170a0e46a0) likewise shows that an incidence gluing and a spectral contraction are different claims. Our one added generator restores connectivity, while the new cut/holonomy inequality supplies an actual local-testing criterion. No unproved arithmetic-comparison, LRC, or good-LTC claim.
