# Composite seam moduli localize exterior repair to one dyadic defect

Let A⊂[0,n] and B⊂[x,∞), x=min B>n, be finite AP-free sets. In the [exterior blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/4bae33d6b0ac6388d00bcc3c344669fe3f5efe72), remove the forced old points 2s−t∈A for s<t in B and put an edge a→b on the remaining A' when a<b and 2b−a∈B. Assume all B≡x modulo 2^s q, s≥1, q odd, with even ord_p(2) at each p|q (q=1 is allowed).

**Localization.** Define Z={a∈A':a≡x mod 2^s q}. The graph after dropping just edges of G[Z] is bipartite. Indeed the [odd-modulus doubling split](https://github.com/eliottcassidy2000/each-problem/commit/9ff1d1fd8ea40b36e38ea83a968cb0ab872584dc) makes all nonzero q-orbits exactly bipartite with no edges to zero. On the zero orbit put d_a=(x−a)/q and use color min(v₂(d_a),s) mod 2. An edge has d_a=2d_b+(2b−a−x)/q, and the last term is divisible by 2^s. If v₂(d_b)≤s−2 then v₂(d_a)=1+v₂(d_b). If v₂(d_b)=s−1 then d_a has valuation at least s. Otherwise both have valuation ≥s and the edge is internal to Z. Thus only the one residue class hosts a defect edge. Importantly it is not in general a component.

**Exact weighted repair.** Choose any vertex cover X of the internal graph G[Z], not necessarily optimal. Branch on the 2^|X| possible decisions on whether each X vertex is deleted. When keeping one, force deletion of its neighbors. Discard contradictory branches, and charge fixed deletions literally. Each remaining graph is a subgraph of the bipartite skeleton, so its exact cost is a single weighted min-cut. This parameter is at most |Z|≤r₃(floor(n/(2^s q))+1), but can be far smaller, including zero.

**Fractional gap.** For an optimum half-integral cover of G let W be its half-valued set. If X covers just the defect graph on Z∩W, then τ−τ_f≤w(X)/2. Keep all value-one vertices in the cover and all zero vertices out. Include X and round the residual graph on W using the cheaper color class. The cost within W is at most w(X)+(w(W)−w(X))/2, proving the bound.

**Exact unweighted bipartiteness test.** In the zero q-orbit remove Z and identify any two vertices of Z touching the same component of the complement via a chain of such identifications. Each touching site has valuation exactly s−1, so all those sites have the same color in each component. Hence any bipartite extension assigns equal colors to the touched Z vertices. Conversely any coloring of the resulting quotient of G[Z] extends by flipping each outside component as needed. Thus the original graph is bipartite iff this quotient (including possible loops) is bipartite.

The attachment relation cannot be discarded. At s=1,q=1, take A={0,2,8,9,12}, B={16,18,22}. None are forced; Z={0,2,8,12} induces the path 0–8–12–2. The nonzero-layer site 9 touches both 0 and 2. Their equality closes the five-cycle although G[Z] itself is bipartite. Dilation by 2^(s−1) gives the same obstruction at every s. Thus the min-cut branching is on the internal edge cover of the zero rail, but compatibility still uses its physical attachments.

The replay checks 22,525 edges and the twenty scaled five-cycle cases. This improves exact and approximate costs for a prescribed batch. It does not supply a productive batch for an actual near-extremizer or prove either signed mean in the [fixed-length dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

```js
let seed=1427;const r=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k};
const ap=a=>!a.some(x=>a.some(y=>x<y&&a.includes(2*y-x)));
function test(A,B,q,s){
 const x=B[0],t=2**s,Z=a=>(x-a)%(q*t)===0;
 const c=a=>{let d=x-a,k=0;while(k<s&&d%2===0){d/=2;k++}return k%2};
 const g=A.filter(a=>!B.some(u=>B.some(v=>u<v&&2*u-v===a)));
 const E=[];
 for(const a of g)for(const b of g)if(a<b&&B.includes(2*b-a)){
  E.push([a,b]);
  if(((x-a)%q===0)!==((x-b)%q===0))throw Error('CRT');
  if((x-a)%q===0&&!(Z(a)&&Z(b))&&c(a)===c(b))throw Error('dyadic color');
 }
 return {E,Z}
}
let checked=0;
for(let j=0;j<23648;j++){
 const n=5+r(100),x=n+1+r(18),q=[1,3,5,9,15][r(5)],s=1+r(5),A=[],B=[x];
 for(let a=0;a<=n;a++)if(r(17)<6&&ap([...A,a]))A.push(a);
 for(let i=1;i<=8;i++)if(r(7)<4&&ap([...B,x+i*q*2**s]))B.push(x+i*q*2**s);
 checked+=test(A,B,q,s).E.length;
}
for(let s=1;s<=20;s++){
 const scale=2**(s-1),A=[0,2,8,9,12].map(x=>x*scale),B=[16,18,22].map(x=>x*scale);
 const {E,Z}=test(A,B,1,s);
 if(JSON.stringify(E.map(e=>e.map(x=>x/scale)))!=="[[0,8],[0,9],[2,9],[2,12],[8,12]]"||Z(9*scale))throw Error('C5');
}
text({checked,benchmarks:20});
```
