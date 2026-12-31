# Complete circle classification for three-triangle cubes inside the Moser module M_3

[The Moser direction theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/34db84cc39f6b97129be6f9674f438c0f584469e) identifies the 18 unit directions in M_3=Z[ζ_6]+ω Z[ζ_6], where ω=(5+i sqrt(11))/6. They are exactly the three cosets μ_6, η μ_6, η² μ_6 with η=(sqrt(33)+i sqrt(3))/6 and η²=ω. Indeed the norm-three Eisenstein elements form i sqrt(3) μ_6, and i sqrt(3)(1−ω)=η.

**Classification.** For any additive construction from three unit equilateral triangles whose full Minkowski sum has 27 distinct vertices in a translate of M_3, all three direction cosets are used exactly once. Up to translation, common rotation and common negation, there are four sign charts to test. All have precisely 81 internal unit edges. In the two reflection-symmetric charts there are exactly three external centres with three or more contacts, each having four. In the other two charts there are exactly twelve such centres, each having three. **No external five-contact extension exists anywhere in this module's three-triangle cube family**, even if the new point may leave the module. This does not exclude five contacts for other special rotations outside this additive module.

## Why four charts suffice

Because the full sum is in a translate of the module, differing in one summand shows that every side of each triangle is a unit direction in the module. If a side direction is in v μ_6, the triangle is a translate of either v·{0,1,ζ_6} or its negative. Indeed common rotations by 120 degrees cycle the centered triangle, and the remaining orientation choice is negation; the two third-vertex choices on a given oriented side are interchanged by central reflection and translation. If two triangles use the same direction class, their translated shapes are either identical or negatives of each other. In the first case swapping two differently chosen vertices gives coincident sums. In the second case three diagonal pairs give the same sum. Thus no class can repeat. Rotate globally by η^(-1) to write the factors as angles 0,+θ,−θ, and center them. The common negation lets the angle-zero factor have positive sign, leaving four sign patterns (+,s_+,s_−), s_±∈{+1,−1}.

## Complete external-circle census

Use the same scale and coefficient basis as in [the explicit four-contact chart](https://github.com/eliottcassidy2000/each-problem/commit/e573db632a85c8004961a7fafed553f0fd2e8a34). After multiplying circumradius-one coordinates by 12, the target squared radius is 432. Given any noncollinear triple with position differences u,v from the first point, put Δ=2 det(u,v). The squared radius equals 432 exactly when |u|²|v|²|u−v|²=432Δ². The actual centre has denominator Δ, with its numerator recovered from the two scalar equidistance equations. Equality of centres and all further contacts are checked by cross multiplication in the four-dimensional field basis, so the enumeration includes potential new centres outside M_3 and uses no numerical tolerance. Three distinct collinear points cannot lie on a finite circle.

```
signs   unit triples   distinct centres    internal      external
+++       552                30            27 at 6          3 at 4
++−       552                39            27 at 6         12 at 3
+−+       552                39            27 at 6         12 at 3
+−−       552                30            27 at 6          3 at 4
```
The original +++ row independently agrees with [the reviewed census](https://github.com/eliottcassidy2000/proven-conjectures/commit/d51c599fd41672d8b6f924a7489ca719b0b512ed); the other three rows supply the orientation classification. In particular neither the shared direction histogram, the internal graph, nor even the total count of radius-one triples determines the clustering of their external centres.

Three archive comparisons: [rhombic covering angle](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5fdbad944e9) retains the geometric covering radius instead of inferring it from the lattice type; [crystallographic direction hierarchy](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4) separates abstract direction count from physical incidence; [Gewirtz transport guards](https://github.com/eliottcassidy2000/math/commit/aef055dc2da03e1bf894f8b5073b4be06d162598) likewise preserve marks through a finite branch classification rather than relying on equal projection counts.

## Replay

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
for (const s of [[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1]]) {
  const a=circles(s), expected=s[1]===s[2]?4:3;
  if(a.e!==81||a.duplicate||a.extra.length||a.triples!==552||
     a.inHist.length!==27||a.inHist.some(k=>k!==6)||
     a.out.length!==(expected===4?3:12)||a.out.some(z=>z.hits.length!==expected))
    throw Error(JSON.stringify({s,a}));
  console.log({s,edges:a.e,triples:a.triples,centres:a.count,external:a.out.length});
}
```
