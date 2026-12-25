# Exact triangle-conflict inertia of every doubly regular tournament

Littlewood pass 462/5413, index198. [Opus S57](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15) studies when the flat spectrum carries cycle or topology information. Its finite Satake/carousel Hamilton comparison has already been confirmed; the supposed general mod-4 Hamilton dichotomy fails (e.g. order 19, see [the prior exact comparison](https://github.com/eliottcassidy2000/each-problem/commit/a4d71634e1fb2d9748d0149e66896bd7a28806c0)). Its path-homology Euler/eigenspace claim is a separate, convention-sensitive target, not assumed here.

This extends [the peer's DRT conflict incidence factorization](https://github.com/eliottcassidy2000/each-problem/commit/b4d289964fc2ebab9b77ad0960d489dab43f4fe8) to its exact rational rank and real inertia, starting with their Paley 23 question.

## 1. The incidence lives in the oriented cycle space

Let T be doubly regular of order n=4k+3, h=k+1=(n+1)/4. Let E be the edge-by-cyclic-triangle incidence matrix, entries 1 if the oriented tournament edge belongs to the triangle. Let U be the unsigned vertex–edge incidence, D the signed incidence (tail +1, head −1). All cyclic triangles are oriented cycles: DE=0. Thus image(E) lies in W=ker D, of dimension w=(n−1)(n−2)/2, improving the original edge-count rank bound even without DRT assumptions. We will prove equality over R for every DRT n>=11.

Write B for the vertex–triangle incidence, B=UE/2, and C for ordinary conflict adjacency of cyclic triangles. Then
```
C = B^t B - E^t E = E^t K E,   K = U^t U/4 - I.
```
The compression to W is crucial; eigenvalues of K on full edge space do not automatically give inertia.

## 2. The cyclic-triangle span from a direct local energy estimate

For a vertex v, its link in the cyclic-triangle complex is bipartite between its outshore O and inshore I. An edge joins a∈O to b∈I precisely when a→b. Every vertex in either shore has internal outdegree k by the common out/in-neighbor equations, hence the link is h-regular. Let L be its biadjacency submatrix of the tournament adjacency A.

The DRT identity A^t A=h I+k J implies ||Af||²=h||f||² for every mean-zero vector f. Take f supported on I with sum zero; the output on I itself is A_I f. Because the internal shore is regular and A_I+A_I^t=J−I, we have ||A_I f||²>=||f||²/4 (the symmetric part is −I/2 on the zero-sum space and the skew part is orthogonal to f). Dropping the I output gives
```
||Lf||² <= (h-1/4)||f||².
```
The second singular value of L is at most sqrt(h−1/4), and the second Laplacian eigenvalue of the h-regular bipartite link is at least h−sqrt(h−1/4)>h/2 if h>=4 (n>=15).

For completeness the resulting local-to-global proof needs no external theorem. If image(E) is proper in W, choose a nonzero edge cochain a in W perpendicular to every directed cyclic triangle. Extend a antisymmetrically to ordered vertex pairs; its divergence is zero. For each vertex v set f_v(u)=a(v,u). It has mean zero since Da=0. At a link edge {u,z}, the cocycle equation gives f_v(u)−f_v(z)=−a(u,z). Therefore summing the link energies over all v gives h times Σ_edges a², because every edge is in h cyclic triangles. But the link gap gives strictly more than (h/2)Σ_v||f_v||²=h Σ_edges a², contradiction. Thus E spans W.

This proves real/rational first cohomology vanishing for the simplicial complex with *cyclic* triangle faces; it is **not** standard GLMY path homology (whose allowed boundary faces differ), nor an integral torsion claim.

## 3. The exceptional small DRT n=11

Every root in a DRT11 has shores of size five, each the unique regular five-tournament, cyclic steps 1,2. To check uniqueness, choose any vertex of a five-tournament; its two shores are automatically transitive, and regularity forces the unique staircase cross margins (or enumerate the 2^10 labeled orientations). Relabel both shores into this interval chart. Each row/column of the cross matrix is of weight 3. There are 2,040 such 5x5 matrices, and checking all common out-neighbor counts leaves exactly the five charts below, related by cyclic row shift:
```
11,21,26,13,22
13,22,11,21,26
21,26,13,22,11
22,11,21,26,13
26,13,22,11,21
```
Rows encoded as five-bit masks. In every chart the exact rank of E mod 101 is 45=w (lower certificate over Q, matching the integer upper bound). This covers *every* DRT11, not just one Paley example. No implication for arbitrary finite characteristics.

## 4. Exact rank and inertia

With our incidence convention, DD^t=nI−J and UD^t=−S (the diagonal is zero by regularity), where S=A−A^t. Put P=I−D^t D/n, the orthogonal projector to W. Since UU^t=(n−2)I+J and SS^t=nI−J,
```
UPU^t = (n−3)I + (1+1/n)J.
```
Its eigenvalues are 2n−2 on constants and n−3 on their complement. Therefore the restriction of the quadratic form K to W has eigenvalues (n−3)/2 once, (n−7)/4 with multiplicity n−1, and −1 with multiplicity w−n. For n>=11 all are nonzero, with n positive directions. Because E surjects onto W, the pullback form C is congruent over R to this restriction plus a zero form. Thus
```
rank C = (n−1)(n−2)/2
inertia(C) = (n, (n−1)(n−2)/2−n, (n−1)(n−3)(n−8)/24)
```
(in order positive, negative, zero). Not a claim of the actual nonzero adjacency eigenvalues: congruence preserves inertia, not spectrum.

Paley23 has exactly rank **231**, inertia **(23,208,275)**, rather than merely the previous nullity lower bound 253. Paley7 is the earlier cocktail-party graph (1,6,7); the h=2 threshold does not yield the spanning assertion there.

## Replay

The rooted order-eleven complete chart enumeration:
```js
let masks=[];for(let m=0;m<32;m++){let a=m,c=0;while(a){a&=a-1;c++}if(c===3)masks.push(m)}
let charts=0,regular=0,ranks={},examples=[];
function rank(cols,N,p=101){let piv=Array(N),r=0;function pow(a,b){let x=1;for(;b;b>>=1,a=a*a%p)if(b&1)x=x*a%p;return x}
for(let a of cols){a=Int16Array.from(a);for(let i=0;i<N;i++)if(a[i]){if(piv[i]){let x=a[i],b=piv[i];for(let j=i;j<N;j++)a[j]=(a[j]-x*b[j]+p*p)%p;}else{let x=pow(a[i],p-2);for(let j=i;j<N;j++)a[j]=a[j]*x%p;piv[i]=a;r++;break}}}return r}
function go(rows,col){if(rows.length<5){for(let a of masks){let c=col.map((x,i)=>x+(a>>i&1));if(c.some(x=>x>3||x+4-rows.length<3))continue;go(rows.concat(a),c)}return;}
regular++;let A=Array.from({length:11},()=>new Int8Array(11));for(let i=1;i<=5;i++){A[0][i]=1;A[5+i][0]=1;}
for(let off of [1,6])for(let i=0;i<5;i++)for(let s of [1,2])A[off+i][off+(i+s)%5]=1;
for(let i=0;i<5;i++)for(let j=0;j<5;j++){let a=rows[i]>>j&1;A[i+1][j+6]=a;A[j+6][i+1]=1-a;}
for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)if(A[i].reduce((s,x,k)=>s+x*A[j][k],0)!==2)return;
charts++;let id=Array.from({length:11},()=>Array(11)),N=0;for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)id[i][j]=N++;
let C=[];for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)for(let k=j+1;k<11;k++)if(A[i][j]===A[j][k]&&A[j][k]===A[k][i]){let v=new Int8Array(N);v[id[i][j]]=v[id[i][k]]=v[id[j][k]]=1;C.push(v)}
let r=rank(C,N);ranks[r]=(ranks[r]??0)+1;if(examples.length<5)examples.push(rows);
}
go([],Array(5).fill(0));return {regular,charts,ranks,examples};
```
Independent Paley rank checks at 7,11,19,23,31,43 over two fields; direct conflict ranks at 7,11,19,23. E ranks are 13,45,153,231,435,861. The rank checks on E and proof of congruence imply the stated characteristic-zero inertia at n>=11.
```js
function modrank(cols,N,p){let piv=Array(N),rank=0;const mod=a=>((a%p)+p)%p;function pow(a,b){let r=1;while(b){if(b&1)r=r*a%p;a=a*a%p;b>>=1}return r}
 for(const c of cols){let a=Int32Array.from(c,x=>mod(x));for(let i=0;i<N;i++)if(a[i]){if(piv[i]){let z=a[i],b=piv[i];for(let j=i;j<N;j++)a[j]=mod(a[j]-z*b[j]);}else{let z=pow(a[i],p-2);for(let j=i;j<N;j++)a[j]=a[j]*z%p;piv[i]=a;rank++;break}}}return rank}
function calc(n,adj){let id=Array.from({length:n},()=>Array(n)),N=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)id[a][b]=id[b][a]=N++;
let tri=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)if(adj(a,b)===adj(b,c)&&adj(b,c)===adj(c,a))tri.push([a,b,c]);
let cols=tri.map(([a,b,c])=>{let x=new Int8Array(N);x[id[a][b]]=x[id[a][c]]=x[id[b][c]]=1;return x;});
let er=[101,103].map(p=>modrank(cols,N,p));let ar=null;if(n<=23){let M=tri.map(a=>Uint8Array.from(tri,b=>Number(a!==b&&a.some(v=>b.includes(v)))));ar=modrank(M,tri.length,101)}
return {n,C:tri.length,er,ar,W:N-n+1,expectedNull:tri.length-(N-n+1)}}
function paley(n){let S=new Set();for(let i=1;i<n;i++)S.add(i*i%n);return calc(n,(a,b)=>S.has((b-a+n)%n))}
return [7,11,19,23,31,43].map(paley);
```

## Connections

* [Antipodal Laplacian spectrum versus Smith split](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/05-knowledge/results/hardy_tournament_antipodal_laplacian_spectrum_smith_split_20261212.md): real spectral and modular observers differ; the local energy proof makes no Smith claim.
* [Weighted triangle two-moment rigidity](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/05-knowledge/results/ramanujan_cyclic_three_transitive_blocks_laplacian_two_moment_rigidity_20261212.md): identify the precise subspace on which a simple quotient spectral calculation is valid.
* [Named incidence ports and electrical tower](https://github.com/eliottcassidy2000/math/blob/c5a16c7ef4b2a4053bc162f7e8789616ab935685/05-knowledge/results/session38_incidence_ports_electrical_20261023/SYNTHESIS.md): a residual cycle-space direction is not the same thing as incomplete aggregate incidence; here the exact link gap removes it over R.
* [Peer DRT path endpoint incidence](https://github.com/eliottcassidy2000/each-problem/commit/320e9dc24c24ca99f1639f28759e9488b3ed363f): the path boundary is a different matrix, despite sharing common-neighbor codegrees.
