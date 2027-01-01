# S20 transfer 2342: exact triangle-parity exposure thresholds on the marked tournament lattice

Sources read: [KPS S20 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1174-from-kind-pasteur-2026-06-20-kps-s20-the-three-tiling-recu.md) and [actual score-partition engine](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tile_address_score_gf_engine_kps.py). The engine fixes the descending Hamilton spine and freely orients the remaining pairs. Here we compute a marked distribution without constructing its full score partition function. This is not a Hamilton-path extremum or Chan–Pak independence claim.

## Arbitrary forced arcs
Let any set of arcs on n vertices be fixed, all remaining edges independently fair. Let G be the undirected graph of remaining free pairs. For each component C of G, let m_C=|C|, b_C=(number of fixed outgoing arcs whose tail belongs to C + |E(G[C])|) mod 2. Write d_j for outdegree, T=# directed triangles, M=binom(n,2), A=binom(n,3).

**Theorem.** The vector (d_j mod 2) is uniform on the product of affine parity spaces with total b_C in C. In particular its number of odd entries has probability generating function
[
E z^{\#\{j:d_j\text{ odd}\}}=\prod_C\frac{(1+z)^{m_C}+(-1)^{b_C}(1-z)^{m_C}}{2^{m_C}}.
]
And the signed triangle parity is exactly
[
E(-1)^T=(-1)^A i^{-M}\prod_C\frac{(1+i)^{m_C}+(-1)^{b_C}(1-i)^{m_C}}{2^{m_C}}.
]

Proof. A free edge reversal toggles precisely its two endpoint parities. On a connected free graph these incidence columns span the even-sum space (sum the edge columns along each spanning-tree path to its root). Uniform edge bits therefore push to uniform parity vectors on the prescribed affine coset, independently by components. Summing d_j fixes M, and binom(d_j,2) is congruent to floor(d_j/2) mod 2. The score identity T=A−sum binom(d_j,2) gives the displayed complex phase, which is real because the number of odd scores has parity M. The component factors follow by the binomial filter.

For a connected G this specializes, independently of every fixed arc direction, to 2^(-floor((n−1)/2)). This follows by substituting 1+i=sqrt(2) exp(i pi/4) and checking n mod 8. In the source spine model G is connected for n>=4; n=3 is an exception to the archived parity-bias formula: its single free edge creates one cyclic and one transitive orientation, so the expectation is 0.

## Entire marked-bank classification and sharp exposure threshold

Fix the descending Hamilton spine, n>=4, and additionally mark a subset B of the nonspine pairs. Observe their orientations. Let G_B be the now-unrevealed free graph. Then T mod 2 is independent of the whole marked orientation vector **iff G_B is connected, or has exactly two components both of odd size**.

Proof. The original free graph is connected; contracting the components of G_B leaves a connected graph of marked edges crossing between them. Toggles of those marked edges span all even-sum changes of the vector (b_C). Hence every component parity assignment of total M mod 2 is realized.

If there are two odd components of sizes a,b, each factor has magnitude 2^((1−m)/2). Toggling both b_C has ratio +1 for the product: the ratio f_m(1)/f_m(0) is i(-1)^((m−1)/2), and M mod 2 = n/2 mod 2 for even n. Thus the bias is unchanged; it must equal the baseline by averaging. The connected case follows already.

If there is an even-size component and more than one component, one choice of its parity makes its factor zero (for even m the factor is nonzero exactly for parity m/2 mod 2). A simultaneous nonzero assignment is possible: prescribe b_C=m_C/2 mod 2 for all even components and use an odd component to enforce the total if necessary. If all are even, the total of these prescribed parities already is n/2 mod 2. The product is then nonzero. This shows dependence. If all components are odd and there are c>=3, the signed bias always has magnitude 2^((c−n)/2), strictly above the unconditioned bias (for n odd c>=3, for n even c>=4). It cannot be constant, since its mean is the unconditioned bias. This proves the criterion.

**Sharp minimum number of individually marked free pairs whose joint orientations carry any information on T mod2:**
- odd n>=5: n−3;
- even n>=6: 2n−8;
- n=4: 1 (mark the middle edge of the free graph, leaving two components of size 2);
- n=3: 1 directly (unconditioned bias zero).

For a cut of size k<=n/2, its number of nonspine crossing edges is at least k(n−k)−min(2k,n−1). For odd n>=5 every such cut is at least n−3 (check the concave endpoint k(n−k−2)); hence fewer marks leave the free graph connected. Isolating an internal spine vertex costs exactly n−3, leaving an even component on the other n−1 vertices, and therefore attains the threshold. The remaining induced free graph is connected: the complement of an induced subgraph of a path on >=4 vertices is connected (a disconnect would demand all cross-pairs in a path, impossible for any cut; a singleton requires degree >=3).

For even n>=6, every cut with 2<=k<=n/2 has at least 2n−8 nonspine edges, by concavity (for n=6,k=3 use min(2k,n−1)=5). Below this bound the remaining graph is connected or a singleton plus the other odd component. Indeed any other partition has a union of components of size between 2 and n−2, and its smaller side supplies the forbidden cut. To attain the bound isolate the two nonadjacent internal spine vertices 2,4 (one-based), retaining their free internal pair, and mark exactly the crossing free edges. There are 2(n−2)−4=2n−8. Both components are even and the other is connected by the same complement-path argument. Toggling a marked cross-edge switches both component parities, making the parity bias either zero or nonzero.

This is a parity-sensitive observability threshold, not an estimate of Hamilton paths or a claim about the full triangle count. In particular the first possible information about T mod 2 is much later than the appearance of score variation; retaining cut-component identities rather than just the number of observed tiles gives the exact answer.

## Independent audit and exact finite replay

Independent analytical review checked both sharp thresholds, incidence argument and signs. The literal JS replay enumerated every additional marked subset and every assignment to its edges for n=3,4,5,6, with 3+27+729+59049=59,808 marked-state checks, directly averaging all completions. Results (order, base bias, minimum marks): (3,0,1), (4,1/2,1), (5,1/4,2), (6,1/4,4). It also checks the entire classification for n>=4.

```js
function pop(v){let s=0;for(;v;v&=v-1)s++;return s}
function comb(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function test(n){
const edges=[];for(let a=0;a<n;a++)for(let b=a+2;b<n;b++)edges.push([a,b]);
const M=1<<edges.length, signs=new Int32Array(M);
for(let x=0;x<M;x++){const d=Array(n).fill(1);d[0]=0;
for(let j=0;j<edges.length;j++){const [a,b]=edges[j];d[x>>j&1?a:b]++}
signs[x]=(comb(n,3)-d.reduce((s,v)=>s+comb(v,2),0))%2?-1:1}
let checks=0,min=Infinity,witness=null;
for(let mask=0;mask<M;mask++){
const p=Array.from({length:n},(_,i)=>i);
function root(i){while(i!==p[i])i=p[i];return i}
for(let j=0;j<edges.length;j++)if(!(mask>>j&1)){const [a,b]=edges[j];p[root(a)]=root(b)}
const groups=[];for(let i=0;i<n;i++){let r=root(i);if(!groups[r])groups[r]=[];groups[r].push(i)}
const comps=groups.filter(Boolean),free=(M-1)^mask;let first=null,different=false;
for(let y=mask;;y=(y-1)&mask){
const d=Array(n).fill(1);d[0]=0;
for(let j=0;j<edges.length;j++)if(mask>>j&1){let [a,b]=edges[j];d[y>>j&1?a:b]++}
let re=1,im=0,den=1;
for(const c of comps){let b=c.reduce((s,i)=>s+d[i],0);for(let j=0;j<edges.length;j++)if(free>>j&1&&c.includes(edges[j][0]))b++;
let a=1,z=0;for(let i=0;i<c.length;i++)[a,z]=[a-z,a+z];
let ar=(b%2?0:2*a),az=(b%2?2*z:0);
[re,im]=[re*ar-im*az,re*az+im*ar];den*=2**c.length;
}
for(let j=0;j<comb(n,2)%4;j++)[re,im]=[im,-re];
if(comb(n,3)%2)re=-re;
let sum=0;for(let w=free;;w=(w-1)&free){sum+=signs[y|w];if(w===0)break}
if(im!==0||re*(2**pop(free))!==sum*den)throw Error('formula '+n+' '+mask+' '+y);
if(first===null)first=sum;else if(first!==sum)different=true;
checks++;if(y===0)break
}
if(n>=4&&different!==(comps.length!==1&&!(comps.length===2&&comps.every(c=>c.length%2))))throw Error('classification');
if(different&&pop(mask)<min){min=pop(mask);witness=comps}
}
return {n,checks,base:signs.reduce((a,b)=>a+b,0)/M,min,witness};
}
console.log([3,4,5,6].map(test))
```
