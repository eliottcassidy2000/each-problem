# The order-15 row-degree collision persists at every odd fiber size

Base: [transfer 218–220](https://github.com/eliottcassidy2000/each-problem/commit/1dd222489d040f30a5520fa6ccafc3bc259a5153) and the [independent census](https://github.com/eliottcassidy2000/each-problem/commit/734ed9b4f1647890d366d476ed870aed31cf57e6). Apply the [order-13 lifting method](https://github.com/eliottcassidy2000/each-problem/commit/8c21330d77d2dee918162703c616cf95f919fd79) to the stronger order-15 collision. Use the same cyclic interval tournament of odd order t in each fiber. As in that method, the result is cyclic on Z/(15t) by the residue-mod-15 rule, even if gcd(t,15)>1.

The lifted ordered triangle-pair histograms match by binomial thinning at shared base sites; mixed and internal pairs depend only on the regular vertex triangle count and the common internal tournament. The arc-incidence histogram matches too: a cross arc above a base arc with r triangles has tr lifted triangles, and the incidence counts for internal arcs do not change.

To check the **full overlap row-degree multiset**, for a base triangle C let D_j(C) count base triangles meeting it in exactly j sites. Its degree d including the diagonal fixes D_0=c−d. Also D_3=1, sum_j D_j=c, and sum_j jD_j=3a where a is the constant number of base triangles through one vertex. Hence d fixes all four bins. For one fixed external lift of C, the number of external triangles disjoint from it is sum_j D_j(C)t^(3−j)(t−1)^j. The number of internal triangles disjoint from it depends only on the three occupied fibers and the common number of internal triangles at a vertex, not on C or its lift. An internal triangle's external overlap count is 3a t² and its internal contribution depends only on its own unchanged fiber. Thus the complete row-degree multiset matches in both lifts.

As in the order-13 method, ordered disjoint triples with at least one internal triangle cancel. For the external contribution, let u count base sites used at least twice, and d those used three times. The disjoint-lift count is t^(9−u−d)(t−1)^u(t−2)^d. The polynomial subtraction below gives 180t^6, so the ninth-trace **three-triangle term** differs by **270t^6**. These are exact integer identities, not asymptotic fits or Hamilton extremality claims.

```js
function census(n,s){
  const m=(n-1)/2;
  const arc=(i,j)=>{ const d=(j-i+n)%n;
    return d<=m?(s>>(d-1)&1):1-(s>>(n-d-1)&1); };
  const C=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)
    if(arc(i,j)===arc(j,k)&&arc(i,j)===arc(k,i))C.push((1<<i)|(1<<j)|(1<<k));
  const mult=[0,0,0,0];
  const pop=x=>{let v=0;for(;x;x&=x-1)v++;return v};
  const lists=C.map(x=>C.filter(y=>{const r=pop(x&y);mult[r]++;return r>0}));
  const W=lists.reduce((a,r)=>a+r.length**2,0);
  const K=0;
  return {key:mult.join()+'|'+lists.map(x=>x.length).sort((a,b)=>a-b).join(),W,C,mult};
}
const pop=x=>{let v=0;for(;x;x&=x-1)v++;return v};
let P=Array(10).fill(0);
for(const [s,e] of [[14,1],[30,-1]]){
  const C=census(15,s).C,H=Array.from({length:10},()=>Array(4).fill(0));
  for(const x of C)for(const y of C)for(const z of C){
    const d=pop(x&y&z), u=pop(x&y)+pop(x&z)+pop(y&z)-2*d;
    H[u][d]+=e;
  }
  for(let u=0;u<=9;u++)for(let d=0;d<=3;d++)if(H[u][d]){
    let p=[H[u][d]];
    for(let j=0;j<u+d;j++){
      const q=Array(p.length+1).fill(0);
      for(let k=0;k<p.length;k++){q[k]-=(j<u?1:2)*p[k];q[k+1]+=p[k]}
      p=q;
    }
    for(let k=0;k<p.length;k++)P[k+9-u-d]+=p[k];
  }
}
if(P.join()!=="0,0,0,0,0,0,180,0,0,0")throw Error(P);
```
