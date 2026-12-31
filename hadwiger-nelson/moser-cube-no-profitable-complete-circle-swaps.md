# The complete-circle parents do not improve the 27-point Moser cube by swaps

In the [four Moser sign charts](https://github.com/eliottcassidy2000/each-problem/commit/946407d7de09017c9be5f50080abb6d960c49d77), adjoin **all** external centres with at least three contacts with the original cube. Of the resulting 30- or 39-point parents, the original cube is, as a set, the unique 27-subset with at least 81 unit edges. This settles the finite swap question for these whole parents; it excludes neither other external points of at most two cube contacts nor unrelated 27-point configurations.

The exact centre list gives no internal edges among the three outsiders in either symmetric chart. With r retained outside and r original cube points removed, at least 6r−binom(r,2) original edges are lost and at most 4r are gained. This is strict for 1≤r≤3.

For either mixed chart, the twelve external centres induce a six-cycle with one leaf attached at each cycle vertex. The two charts are conjugate. Hence any r chosen outsiders contribute at most r edges between them and at most 3r contacts to the cube. If L is the set of r deleted cube vertices, the edge difference from 81 is at most
```
e_cube(L)−2r,
```
with equality requiring both r outside edges and no contact from a retained outsider to L. The maximum induced edge-count upper table for H(3,3) from r=0 through 12 is
```
0,0,1,3,4,6,9,11,14,18,19,21,24.
```
Use the elementary recurrence with three slices: for slice sizes a≥b≥c, the upper bound is the sum of the three lower-dimensional slice bounds plus b+2c, because interslice edges are matchings on identical coordinates. Start with e_(K3)(t)=binom(t,2). This table shows that the only potentially tied positive r are 9 and 12.

In those two cases test only selections of outsiders with exactly r edges and delete only noncontacts. There are 20 qualifying nine-sets of outsiders and one twelve-set. The respective upper internal deletion edge counts are 13 and 17, strictly below 18 and 24. The replay checks 177,320 and 455 admissible deletion masks, respectively. Thus all positive swaps strictly lose.

Three archive lenses: [score-class shadows](https://github.com/eliottcassidy2000/math/commit/8bdd9f2df94e058a25ec27d5f13d929747a1cef3) distinguish a strong coarse bound from the exact exceptional register; [two-deletion repair graphs](https://github.com/eliottcassidy2000/math/commit/563bdca3674a2d06aee65957c6b0eff2235dd64d) motivate testing only the genuinely surviving deletions; [Camion/Busch conflict-profile audit](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) keeps the adjacent-edge obstruction distinct from a scalar graph count.

## Exact replay

The field-arithmetic portion recomputes the twelve-centre incidence list before the two residual deletion checks.

```js

function exact(s=[1,1,1]){
 const a=[1,3,11,33],p=(a=0,b=0,c=0,d=0)=>[a,b,c,d];
 const add=(u,v)=>u.map((x,i)=>x+v[i]),mul=(u,v)=>{let z=p();for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[i^j]+=u[i]*v[j]*a[i&j];return z},
 sc=(u,s)=>u.map(x=>x*s),sub=(u,v)=>add(u,sc(v,-1)),eq=(u,v)=>u.every((x,i)=>x===v[i]);
 const dot=(u,v)=>add(mul(u[0],v[0]),mul(u[1],v[1]));
 const delta=(u,v)=>u.map((x,i)=>sub(x,v[i]));
 const A=[[p(2),p()], [p(-1),p(0,1)], [p(-1),p(0,-1)]], C=p(0,0,0,1),S=p(0,1);
 const rot=([x,y],e)=>[sub(mul(x,C),sc(mul(y,S),e)),add(mul(y,C),sc(mul(x,S),e))];
 const B=A.map(x=>rot(x,1)),D=A.map(x=>rot(x,-1)),V=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)V.push(A[i].map((x,c)=>add(add(sc(x,6*s[0]),sc(B[j][c],s[1])),sc(D[k][c],s[2]))));
 let e=0, extra=[], Q=[p(-6,0,0,-2),p()],hits=[],duplicate=false;
 for(let i=0;i<V.length;i++){
 let u=delta(V[i],Q),q=dot(u,u);if(eq(q,p(432)))hits.push(i);if(eq(q,p()))throw Error("inside");
 for(let j=0;j<i;j++){
 let v=delta(V[i],V[j]),r=dot(v,v);if(eq(r,p()))duplicate=true;if(eq(r,p(432))){ e++;let h=Math.floor(i/9)!==Math.floor(j/9) ?1:0; h+=(Math.floor(i/3)%3!==Math.floor(j/3)%3)?1:0;h+=(i%3!==j%3)?1:0;if(h>1)extra.push([j,i]);}
 }
 }
 return {V,p,add,mul,sc,sub,eq,dot,delta,e,duplicate,extra};
}
function circles(s){
 const {V,p,add,mul,sc,sub,eq,dot,delta,e,duplicate,extra}=exact(s);
 const cross=(u,v)=>sub(mul(u[0],v[1]),mul(u[1],v[0]));
 const centres=[];let triples=0;
 function iszero(a){return eq(a,p());}
 for(let i=0;i<27;i++)for(let j=i+1;j<27;j++)for(let k=j+1;k<27;k++){
  const u=delta(V[j],V[i]),v=delta(V[k],V[i]),w=delta(V[k],V[j]);
  const D=sc(cross(u,v),2), A=dot(u,u),B=dot(v,v),C=dot(w,w);
  if(iszero(D)||!eq(mul(mul(A,B),C),sc(mul(D,D),432)))continue;triples++;
  const x=[sub(mul(A,v[1]),mul(B,u[1])),sub(mul(B,u[0]),mul(A,v[0]))].map((z,c)=>add(z,mul(D,V[i][c])));
  if(centres.some(o=>x.every((z,c)=>eq(mul(z,o.D),mul(o.x[c],D)))))continue;
  let hits=[],inside=-1;for(let t=0;t<27;t++){let y=V[t].map((z,c)=>sub(mul(D,z),x[c]));let n=dot(y,y);if(iszero(n))inside=t;if(eq(n,sc(mul(D,D),432)))hits.push(t);}
  centres.push({D,x,hits,inside});
 }
 return {e,duplicate,extra,triples,count:centres.length,inHist:centres.filter(o=>o.inside>=0).map(o=>o.hits.length),out:centres.filter(o=>o.inside<0)};
}
function swaps(){
 const {p,sub,add,sc,mul,eq,dot}=exact(),r=circles([1,1,-1]),g=[];
 for(let i=0;i<r.out.length;i++)for(let j=0;j<i;j++){
  let a=r.out[i],b=r.out[j],D=mul(a.D,b.D),dx=a.x.map((z,t)=>sub(mul(z,b.D),mul(b.x[t],a.D)));
  if(eq(dot(dx,dx),sc(mul(D,D),432)))g.push([i,j]);
 }
 function pc(n){let k=0;for(;n;n&=n-1)k++;return k;}
 const nbr=Array.from({length:27},(_,i)=>{
  let v=0;for(let j=0;j<i;j++){
   const h=Number(i%3!==j%3)+Number(Math.floor(i/3)%3!==Math.floor(j/3)%3)+Number(Math.floor(i/9)!==Math.floor(j/9));
   if(h===1)v|=1<<j;
  }return v;});
 let out=[];
 for(const d of [9,12]){
  let cases=0,max=0,checks=0;
  for(let s=0;s<4096;s++)if(pc(s)===d&&g.filter(([i,j])=>(s>>i&1)&&(s>>j&1)).length===d){
   let forbid=new Set(r.out.flatMap((a,j)=>(s>>j&1)?a.hits:[])),ok=Array.from({length:27},(_,i)=>i).filter(i=>!forbid.has(i));cases++;
   function dfs(j,left,m,e){if(!left){checks++;max=Math.max(max,e);return;}
     for(let i=j;i<=ok.length-left;i++)dfs(i+1,left-1,m|1<<ok[i],e+pc(m&nbr[ok[i]]));}
   dfs(0,d,0,0);
  }
  out.push({d,cases,max,checks});
 }
 return {g,out};
}
console.log(swaps());
```
