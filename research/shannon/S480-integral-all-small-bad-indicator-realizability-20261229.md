# S480: all small bad deletion sets at unbounded strong orders, integral and all-characteristic

Source [S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) enumerates every <=3 bad pattern at n=5,6 in the transitive-triangle simplicial complex. Extend the existence direction to every n≥6 while requiring strong connectivity and integral H1.

Use increasing arc-lex mask convention: bit for i<j is 1 iff i→j. Four six-vertex strong founders, weights 0,1,2,3:
* mask 83: d=000000;
* mask 18: d=001000;
* mask 20: d=000110;
* mask 152: d=010011.

All parents have integral TT H1=0 and cards have H1=Z exactly at marked ones, zero elsewhere. Exact certificate: write the TT oriented 2-boundaries in the integral cycle basis using all non-root edges (the basis cycles close through a fixed root). Eliminate any coefficient ±1 by column operations, then remove that row and pivot. For all 28 parent/card instances the residual matrix is zero; free rank is cycle basis size minus pivots. This is a unit-pivot proof, not merely a floating-point rank. Graph reachability verified for each founder. For the four parents the pivot rank is 10; for each card it is 6−d_i. Reproducible JS:
```
function board(n,mask){let a=Array.from({length:n},()=>Array(n).fill(0)),p=0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){a[i][j]=(mask>>p++)&1;a[j][i]=1-a[i][j]}return a}
function beta(a,v){let e=[];for(let p=1;p<v.length;p++)for(let q=p+1;q<v.length;q++)e.push([v[p],v[q]]);
let cols=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let k=j+1;k<v.length;k++){
let x=v[i],y=v[j],z=v[k];if(a[x][y]===a[y][z]&&a[y][z]===a[z][x])continue;
cols.push(e.map(([u,w])=>u===y&&w===z?1:u===x&&w===z?-1:u===x&&w===y?1:0))}
let r=0;while(true){let c=cols.findIndex(x=>x.some(z=>Math.abs(z)===1));if(c<0)break;
let row=cols[c].findIndex(z=>Math.abs(z)===1),p=cols[c][row],pc=cols[c];
cols=cols.filter((_,i)=>i!==c).map(x=>x.map((z,j)=>z-x[row]*pc[j]/p).filter((_,j)=>j!==row));r++}
if(cols.some(x=>x.some(z=>z)))throw Error("nonunit residual");return e.length-r}
for(let m of [83,18,20,152]){let a=board(6,m),v=[0,1,2,3,4,5];
console.log(m,beta(a,v),v.map(i=>beta(a,v.filter(j=>j!==i))))}
```

## Inflation proof
Expand one good vertex of each founder into a transitive fiber of t=n−5 vertices; all external arcs are inherited. The TT simplicial complex retracts simplicially onto a chosen representative of each fiber, and inclusion followed by projection is contiguous to the identity: adjoining representatives to any transitive subset is still transitive, because the fibers are uniform modules and each fiber is ordered. Thus homology is integrally unchanged. Deleting one vertex from the large fiber leaves a nonempty fiber if t>1, hence H1=0. A singleton deletion outside the fiber retracts to the corresponding founder card. At t=1 this is the original graph.
Strong connectivity is preserved: inter-fiber reachability follows the strongly connected quotient, and any same-fiber pair can travel through a nontrivial directed return in the quotient. Relabel at will. Consequently every prescribed set of 0,1,2,3 bad vertices occurs for every n≥6, with all good cards H1=0 and all bad H1=Z. The singleton supports give full rank over EVERY field, and their Z-span is the entire integer lattice. This is a lower/realizability result, not a universal upper bound on bad counts and not a claim for GLMY.

Three archive lenses: [S51n indicator space](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [no fixed connectivity threshold for H3](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [peer's 2-strong unique-pack construction](https://github.com/eliottcassidy2000/each-problem/commit/cc1e28c59f3edd9267bb9178e2fa63967cdd489c) uses a different insertion to keep the top pack rigid; here a transitive fiber preserves the whole marked deletion profile. 
