# Cyclic-triangle design as an integral boundary, not a path complex (rotation 250)
The [S5 source](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71) connects doubly regular tournaments to BIBDs and skew Hadamard matrices. The BIBD pair counts do not reveal the integral topology. Form a 2-dimensional simplicial complex X(T) with every vertex, every unordered edge oriented by T, and exactly its directed triangle supports as 2-faces oriented consistently with their three arcs. No higher faces. This is neither path homology nor the directed flag complex.

## Exact integral result
For Paley p=7, H1(X;Z)=Z². For every Paley prime 11≤p≤103, p≡3 mod4, H1(X;Z)=Z/3. The mod-3 obstruction is intrinsic: assign value 1 to every directed arc; every triangle boundary reads 3=0 mod3, so this is a cocycle. A directed 4-cycle reads 1, detecting a nonzero class. In these computed cases p≥11 the group calculation proves this functional detects the whole H1. The exact next question is whether all Paley p≥11 or all sufficiently large DRTs have this same group. No claim about GLMY or distinct-vertex path homology follows.

## Why the calculation is integral
Use the star tree at vertex 0. Projection of the integer graph cycle lattice onto non-tree edge coordinates is a unimodular isomorphism: for each independent non-tree edge, solve uniquely for the tree path returning its boundary (the reduced incidence of a tree has determinant ±1). Thus H1 is the cokernel of the projected 0/1 triangle matrix, since each triangle is oriented cyclically. Use sparse columns with BigInt entries. Every chosen ±1 pivot eliminates its coordinate from all other columns by integer column additions; the pivot vector itself eliminates that coordinate from the ambient lattice, giving a split unit factor. Repeat until no unit remains. On every p≥11 case exactly one row remains, whose entries have gcd exactly 3. On p7, 13 unit pivots in 15 rows leave two zero rows. This is actual Smith information, not a finite-field rank extrapolation. H2 is free of rank #triangles minus the number of nonzero Smith factors.

p / cycle-lattice rank / unit pivots / remaining gcd:
7 / 15 / 13 / zero;
11 / 45 / 44 / 3;
19 / 153 / 152 / 3;
23 / 231 / 230 / 3;
31 / 435 / 434 / 3;
43 / 861 / 860 / 3;
47 / 1035 / 1034 / 3;
59 / 1653 / 1652 / 3;
67 / 2145 / 2144 / 3;
71 / 2415 / 2414 / 3;
79 / 3003 / 3002 / 3;
83 / 3321 / 3320 / 3;
103 / 5151 / 5150 / 3.

## Replay
```js
function triBank(p){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),E=[],idx=new Map(),T=[];for(let i=0;i<p;i++)for(let j=i+1;j<p;j++){idx.set(i*p+j,E.length);E.push([i,j])}for(let i=0;i<p;i++)for(let j=i+1;j<p;j++)for(let k=j+1;k<p;k++)if(+Q.has(j-i)==+Q.has(k-j)&&+Q.has(j-i)!=+Q.has(k-i))T.push([idx.get(i*p+j),idx.get(i*p+k),idx.get(j*p+k)]);return {E,T}}
function rank(p,q){let {E,T}=triBank(p),B=Array(E.length).fill(null);let inv=Array(q).fill(0);for(let i=1;i<q;i++)for(let j=1;j<q;j++)if(i*j%q==1){inv[i]=j;break}let rank=0;for(let t of T){let x=new Uint16Array(E.length);t.forEach(i=>x[i]=1);for(let i=0;i<x.length;i++)if(x[i]){if(B[i]){let v=x[i];for(let j=i;j<x.length;j++)x[j]=(x[j]+q*q-v*B[i][j])%q}else{let v=inv[x[i]];for(let j=i;j<x.length;j++)x[j]=x[j]*v%q;B[i]=x;rank++;break}}}return [p,q,E.length,T.length,rank,E.length-p+1]}

function integral(p){let {E,T}=triBank(p),nonTree=E.map((e,i)=>e[0]!==0?i:-1).filter(i=>i>=0),R=nonTree.length,idx=new Map(nonTree.map((x,i)=>[x,i])),cols=T.map(t=>new Map(t.filter(i=>idx.has(i)).map(i=>[idx.get(i),1n]))),piv=0,max=1n;
while(true){let ci=cols.findIndex(x=>[...x.values()].some(v=>v==1n||v==-1n));if(ci<0)break;let P=cols[ci],r=[...P].find(([k,v])=>v==1n||v==-1n)[0],s=P.get(r);for(let j=0;j<cols.length;j++)if(j!=ci&&cols[j].has(r)){let x=cols[j],a=x.get(r)*s;for(let [k,v] of P){let w=(x.get(k)||0n)-a*v;if(w){x.set(k,w);let z=w<0n?-w:w;if(z>max)max=z;}else x.delete(k)}}cols.splice(ci,1);piv++}
let rem=cols.filter(x=>x.size);let gcd=(a,b)=>b?gcd(b,a%b):a,g=0n,rs=new Set();for(let x of rem)for(let [k,v] of x){rs.add(k);g=gcd(g,v<0n?-v:v)}return {p,R,piv,rem:rem.length,rows:[...rs],g:String(g),max:String(max)}}
for(let p of [7,11,19,23,31,43,47,59,67,71,79,83,103]){let r=integral(p);if(p==7?(r.piv!=13||r.rem):(r.piv!=r.R-1||r.rows.length!=1||r.g!="3"))throw Error(p);console.log(r)}
```
Independent modular rank tests for p≤43 in characteristics 2,3,5,7,101 match the integral result. All-order mod3 mechanism and finite Smith result are distinct.

Three archive lenses: [Golay projective centroids and triangle boundary](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/05-knowledge/results/hardy_golay23_projective_centroids_pants_torsion_20261212.md), [loopless winding](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/research/iterated-loopless-tiling-tensor-winding-cutoff.md), [signed matching obstruction](https://github.com/eliottcassidy2000/math/commit/aa693bb3f3541483eb5ad566e0b9c04e8b59bcbe). Gauss's [finite gauge curvature sidecar](https://github.com/eliottcassidy2000/each-problem/commit/97360925ae61326e0bf6ed05f65c3c66887c3398) likewise retains closed-face constraints rather than merely counts. Can the triangle-boundary module be generated by local four-cycle comparisons uniformly? This is a finite simplicial result, not a proof of any unrestricted homology or Hamilton conjecture.
