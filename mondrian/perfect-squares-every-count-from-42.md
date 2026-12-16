# Perfect integer Mondrian squares exist for every tile count at least 42

Starting with the [certified 42-piece square](https://github.com/skyho0526/perfect-mondrian-partition/blob/17e4caa35884f07043b6e4f767c47334f754e091/PerfectMondrian/Final.lean), a vertical strip of one tile-area makes a 43-piece rectangle. A horizontal strip of one more tile-area then makes a 44-piece rectangle. Stretch either rectangle to a square and clear denominators. The dimension check below proves both are already perfect. To seed the infinite ladders, instead insert the 43-piece rectangle unchanged in orientation and the 44-piece rectangle transposed into the [three-tile frame](https://github.com/eliottcassidy2000/math/blob/c11300ae133bc1e5d2b514e1c48814525500190a/research/mondrian-infinite-three-tile-closure-ladder.md). They become perfect 46- and 47-piece squares, with largest height at most (k−1)/k. All further steps transpose the preceding square. Together with the prior 42+3j ladder this covers every integer k≥42.

For strip attachment to a rectangle of width W and height H whose m tiles each have area WH/m, append width W/m along a vertical side or height H/m along a horizontal side. Intersection is just a shared boundary. In the unit square after any affine closure, all tiles of the same area 1/k are congruent iff their heights coincide or k times the product of their heights is 1. The three-tile frame for an m-piece rectangle has k=m+3, parameter a=(m+2)/(m+1), new heights 1/k,a/k,(m+2)/k, and the hole is width 1/a and height ma/k. The insert is affine; it fits any rational input rectangle. Choose the orientation stated above for each residue.

For the two new seeds there are three exceptional products each, in the closed interval [F(k),1] for F(k)=k(k+2)²/((k+1)²(k+3)). As in the prior ladder, a transpose step replaces S by F(k)/S, and the strictly increasing F makes the complement of this interval invariant. Neither seed meets an endpoint in the finite scalar audit, which terminates at tile counts 229 and 227 respectively. New pairs born after these seeds stay outside by the inherited height bound, proved in the [prior ladder](https://github.com/eliottcassidy2000/math/blob/c11300ae133bc1e5d2b514e1c48814525500190a/research/mondrian-infinite-three-tile-closure-ladder.md).

## Exact replay

Paste the pinned Lean file above as `source`.
~~~js
const Z=1366041600n;
const R=[...source.matchAll(/⟨(\d+), (\d+), (\d+), (\d+)⟩/g)]
  .slice(0,42).map(m=>m.slice(1).map(BigInt));
if(R.length!==42)throw Error("seed");
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const rat=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]};
const audit=(h,start,limit)=>{
 let pairs=[];const eq=(x,y)=>x[0]*y[1]===x[1]*y[0];
 if(h.some((x,i)=>start*x[0]>(start-1n)*x[1]||h.slice(0,i).some(y=>eq(x,y))))return {bad:"height"};
 for(let i=0;i<h.length;i++)for(let j=0;j<i;j++){
  const n=start*h[i][0]*h[j][0],d=h[i][1]*h[j][1];pairs.push([i,j,...rat(n,d)]);
 }
 let exit=0,init;
 for(let m=start;m<=limit;m+=3n){
  const p=m*(m+2n)**2n,q=(m+1n)**2n*(m+3n),A=[];
  for(const [i,j,n,d] of pairs){
   if(n===d||n*q===p*d)return {bad:"pair",m:Number(m),i,j};
   if(n>d||n*q<p*d){exit=Math.max(exit,Number(m));continue;}
   A.push([i,j,...rat(p*d,q*n)]);
  }
  if(m===start)init=A.length;
  if(!A.length)return {init,exit};
  pairs=A;
 }return{init,left:pairs.length};
};
for(const m of [43n,44n]){
  let W=Z*42n*43n,H=W;
  const r=R.map(([x,y,z,t])=>[(z-x)*42n*43n,(t-y)*42n*43n]);
  r.push([W/42n,H]);W+=W/42n;
  if(m===44n){r.push([W,H/43n]);H+=H/43n;}
  for(let i=0;i<r.length;i++)for(let j=0;j<i;j++)
    if(r[i][1]===r[j][1]||m*r[i][1]*r[j][1]===H*H)throw Error("direct");
  const k=m+3n, t=m===44n?0:1, D=t===0?W:H;
  const h=[[1n,k],[m+2n,(m+1n)*k],[m+2n,k],
    ...r.map(d=>rat(d[t]*m*(m+2n),D*(m+1n)*k))];
  const a=audit(h,k,300n);
  if(a.init!==3||a.exit!==(m===43n?229:227)||a.bad)throw Error("ladder");
}
~~~

The result is an existence theorem for all counts in the indicated range. It does not concern the minimum count, minimum side at a prescribed count, or SAT reduction.
