# Four projected five-tournament orbits are necessary and sufficient for spherical fourth moments

This answers the [projected-tournament question](https://github.com/eliottcassidy2000/each-problem/commit/294c894d65037524bd1421605328548840dff282), not the [three-orbit binary-circulation question](https://github.com/eliottcassidy2000/each-problem/commit/0bf99b9f68471dfb976861354430142040911c60). Take the twelve complete five-site isomorphism orbits and project signed edge vectors onto the six-dimensional cycle space, normalize each, and include the converse at equal weight to kill odd moments. With lexicographic pair bits as in the source, the four masks **0,2,4,8** suffice, with weights **1350,2106,2366,578 divided by 6400**. No mixture of three suffices, even allowing real weights on the three orbits as long as the weights are nonnegative.

Let N=5I-D^TD, so y=Nx is the unnormalized projection. An orbit column for any list of fourth entries is the integer list of sums of coordinate products of y, divided by L=|orbit|·||y||^4. Use three marked fourth entries: 01^4, 01²02², 01²02·12 (edge indices 0,1,4). Along with mass they give the spherical homogeneous target (1200,27,11,-5). For all 220 triples either the determinant of their three homogeneous columns with the target is nonzero (179 triples), or the three columns already have rank at most two (41). In the latter case their normalized points are collinear, so the convex hull is already a one- or two-point hull, excluded by the preceding proof. The exact replay below verifies this and all 715 fourth entries of the four-orbit mixture. As usual the second moment follows by tracing the fourth because every frame point is unit length.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);const P=(i,j)=>5*(i===j)-E[i].reduce((s,v,k)=>s+E[j].reduce((t,w,l)=>t+(v===w?(-1)**(k+l):0),0),0);
let permutations=[];function perm(a,l){if(!l.length){permutations.push(a);return}for(const i of l)perm([...a,i],l.filter(j=>j!==i))}perm([],[0,1,2,3,4]);const maps=permutations.map(p=>E.map(([i,j])=>[E.findIndex(([a,b])=>a===Math.min(p[i],p[j])&&b===Math.max(p[i],p[j])),p[i]<p[j]?1:-1]));
let stats=[],target=[];for(let i=0;i<10;i++)for(let j=i;j<10;j++)for(let k=j;k<10;k++)for(let l=k;l<10;l++){stats.push([i,j,k,l]);target.push(P(i,j)*P(k,l)+P(i,k)*P(j,l)+P(i,l)*P(j,k));}
const reps=[0,2,4,5,8,9,10,11,12,40,41,76];let banks=reps.map(q=>{let x=E.map((e,i)=>2*(q>>i&1)-1),O=[],seen=new Set();for(const p of maps){let y=Array(10);p.forEach(([j,s],i)=>y[j]=s*x[i]);if(seen.has(y.join()))continue;seen.add(y.join());O.push(y.map((_,i)=>y.reduce((s,v,j)=>s+v*P(i,j),0)));}let m=O[0].reduce((s,v)=>s+v*v,0);return {O,m,t:stats.map(v=>O.reduce((s,a)=>s+v.reduce((t,i)=>t*a[i],1),0))};});
const z=stats.findIndex(v=>v.join()==="0,0,1,4");
const mat=banks.map(({O,m,t})=>[O.length*m*m,t[0],t[10],t[z]].map(BigInt)),T=[1200n,27n,11n,-5n];
if(target[0]!==27 || target[10]!==11 || target[z]!==-5)throw Error("target");
function det(A){return A.length===1?A[0][0]:A[0].reduce((s,x,i)=>s+(-1n)**BigInt(i)*x*det(A.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n);}
let degenerate=0;
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){
 const A=[mat[i],mat[j],mat[k],T];
 if(det(A))continue;degenerate++;
 for(let q=0;q<4;q++)if(det(A.slice(0,3).map(r=>r.filter((_,i)=>i!==q))))throw Error("independent candidate triple");
}
if(degenerate!==41)throw Error("count");
const W=[1350n,2106n,2366n,578n], C=[0,2,4,8].map(v=>banks[reps.indexOf(v)]);
const D=C.map(({O,m})=>BigInt(O.length*m*m)), den=D.reduce((z,x)=>z*x,1n);
if(!target.every((v,h)=>1200n*C.reduce((s,x,j)=>s+W[j]*BigInt(x.t[h])*(den/D[j]),0n)===BigInt(v)*6400n*den))
 throw Error("four-orbit witness");
```
