# Prime boards with large primitive critical-cochain support

Answers a finite part of the [two-fiber support question](https://github.com/eliottcassidy2000/each-problem/commit/88d764c39bd2509e9ea426339cc6ce460b5ba45b). There are prime boards at orders seven and eight with H1=0, exactly three bad cards, a literal rank-critical transitive-triangle column, and minimum normalized integral cochain support six. In particular, at seven the prime example exceeds n-2 by one. This establishes no all-order prime family.

Number edges (i,j), i<j, lexicographically from bit zero and let bit one mean i→j. The masks are 1038566 and 179546011. For each card, use integral cycle coordinates off the star of its smallest vertex. A triangle is represented by the restriction of e_ij+e_jk-e_ik. The ranks below are all obtained with unit pivots and zero residual rows, so the indicated quotients are torsion-free.

| order | full TT rank | parent rank deleting only the critical column | card ranks in deletion order | critical triangle |
|---|---:|---:|---|---|
| 7 | 15 | 14 | 9,10,10,10,9,10,9 | 046 |
| 8 | 21 | 20 | 15,15,14,15,15,14,15,14 | 257 |

On seven sites a root-0 gauge has +1 on 16,46,56, -1 on 24,34,35, zero elsewhere. It evaluates to +1 on the critical column and zero on all other TTs. On eight sites a root-0 gauge has +1 on 13,23,26,27,46,56 and -1 on 34,35. Its critical value is -1 (negate to normalize). Adding the coboundary with value P_i-P_j for P=(0,0,0,1,0,0,1,0) leaves exactly six nonzero edges.

Reduce these gauges mod 2. Any other normalized integral representative reduces to this cut coset, since the noncritical columns have a unit codimension-one span and the critical class is primitive. Enumerating cuts with the last vertex fixed at zero gives minimum six in both cases, attained by seven cut masks at order seven and one at order eight. Thus no integral gauge can use fewer than six. The module check enumerates every proper nonsingleton subset and finds none whose outside adjacency is uniform. A prime tournament on at least three vertices here is strong, since nontrivial strongly connected components are modules and otherwise a nonstrong tournament is transitive.

## Why the same-cochain blowup repair cannot work

For the original mask-41 two-fiber bank, keep the pulled-back functional on the *same labeled cycle space* and ask for the same distinguished critical triangle and no other nonzero TT evaluations. Write P,Q for the fibers replacing 0,3. The noncritical triples with nonzero evaluation are exactly all copies of (0,1,3),(0,2,4),(0,3,4),(1,2,3), by the three edge coefficients in the source. All must remain cyclic. Each cyclic triple has just two orientations and two such triangles sharing an edge must use the same choice of reversal relative to the old board. The PQ1 copies are connected through their shared P1 or Q1 edges, PQ4 attaches through PQ, P24 through P4, and 12Q through Q1. Together they cover every inter-block edge except 14. The remaining edge 14 is forced by requiring 124 to stay transitive, since 12,24 are its directed two-step path. Hence every inter-block arc is forced up to global converse, and internal changes cannot break either fiber module. Finding larger prime examples needs a different functional or an enlargement of the vertex set.

## Exact replay

```js
function audit({n,M,bad}){
 const N=Array.from({length:n},(_,i)=>i),E=N.flatMap(i=>N.filter(j=>i<j).map(j=>[i,j])),ec=Object.fromEntries(E.map(([i,j],z)=>[[i,j],z]));
 function out(a,b){return ((M>>ec[[Math.min(a,b),Math.max(a,b)]]&1)!==0)===(a<b)}
 const Ts=[];for(let i of N)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!(out(i,j)===out(j,k)&&out(i,k)!==out(i,j)))Ts.push([i,j,k]); 
 function reduce(V, T){const ee=E.filter(e=>e.every(x=>x!==V[0]&&V.includes(x))),w=ee.length,R=T.filter(t=>t.every(x=>V.includes(x))).map(([a,b,c])=>ee.map(([i,j])=>(i===a&&j===b||i===b&&j===c)?1:i===a&&j===c?-1:0));let i=0,piv=[];
 for(let j=0;j<w;j++){let k=R.findIndex((r,k)=>k>=i&&Math.abs(r[j])===1);if(k<0)continue;[R[i],R[k]]=[R[k],R[i]];let d=R[i][j];R[i]=R[i].map(x=>x*d);for(let l=0;l<R.length;l++)if(l!==i){let a=R[l][j];if(a)R[l]=R[l].map((x,t)=>x-a*R[i][t])}piv.push(j);i++}
 const free=ee.map((_,k)=>k).filter(k=>!piv.includes(k));const f=free.length===1?ee.map((_,j)=>j===free[0]?1:piv.includes(j)?-R[piv.indexOf(j)][free[0]]:0):null;
 return {rank:i,zero:R.slice(i).every(r=>r.every(x=>!x)),ee,f}
 }
 const full=reduce(N,Ts),cert=reduce(N,Ts.filter(t=>String(t)!==String(bad))),cards=N.map(i=>reduce(N.filter(j=>j!==i),Ts));
 const f=Object.fromEntries(cert.ee.map((e,i)=>[e,cert.f[i]])); let cv=(f[[bad[0],bad[1]]]||0)+(f[[bad[1],bad[2]]]||0)-(f[[bad[0],bad[2]]]||0);let supports=[];
 for(let m=0;m<1<<(n-1);m++){let c=E.filter(([i,j])=>((f[[i,j]]||0)+((m>>i)^(m>>j)))&1).length;if(!supports[c])supports[c]=0;supports[c]++}
 let min=Infinity,minPot;
 for(let m=0;m<3**(n-1);m++){let a=m,P=[0];for(let i=1;i<n;i++){P.push(a%3-1);a=Math.floor(a/3)}let d=E.filter(([i,j])=>(f[[i,j]]||0)+P[i]-P[j]).length;if(d<min){min=d;minPot=P}}
 let modules=[];for(let m=1;m<(1<<n)-1;m++)if(m&(m-1)){let S=N.filter(i=>m>>i&1);if(N.filter(i=>!(m>>i&1)).every(v=>S.every(i=>out(i,v)===out(S[0],v))))modules.push(m)}
 return {n,full:[full.rank,full.zero],cert:[cert.rank,cert.zero],cv,deleted:cards.map(r=>[r.rank,r.zero]),f:Object.entries(f).filter(x=>x[1]),min,supports,minPot,modules,TTs:Ts.length};
}
for (const v of [{n:7,M:1038566,bad:[0,4,6]},{n:8,M:179546011,bad:[2,5,7]}])
  console.log(audit(v))
```

Historical analogues: [band-edge equality forcing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16129-L16135), [cocycle exactness ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46370-L46376), and [folded core versus residual coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57819-L57825).
