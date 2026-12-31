# A specially rotated triangle cube has four external unit contacts

The [generic obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/3aa45ffe3b5e59c8c40ae914a34385cb5e3c784e) excludes even three external contacts for generic rotations of the three unit triangles in the Minkowski product H(3,3). Here is an exact exceptional rotation: **all 27 distinct cube vertices and exactly their 81 unit edges survive, and one external point has exactly four unit neighbours**. The resulting graph has 28 points and exactly 85 unit edges. This is not a claim that 85 is new as a 28-point record or that four is maximal on the full special locus.

## Construction and contact equations

For convenience first use circumradius-one equilateral triangles, so the unit-distance target in this scale is sqrt(3). Let a_0=1 and a_1,a_2=−1/2±i sqrt(3)/2; write r=sqrt(3)/2. Rotate the last two factors by θ and −θ with
```
sin θ = sqrt(3)/6,      cos θ = sqrt(33)/6.
```
The cube points are W_ijk = a_i + exp(iθ)a_j + exp(−iθ)a_k, for 0≤i,j,k≤2. The external point on the real axis is Q=−1/2−cos θ. To convert to the planar unit-distance problem divide every coordinate by sqrt(3).

The reflected pair relation is conjugate(W_ijk)=W_(-i,-k,-j) (indices mod 3). Consider u=W_110 and v=W_120 and their two conjugates W_202,W_201. Put m=(cos θ−1)/2, n=r−(3/2)sin θ. In real coordinates,
```
u = (m−r sin θ, n+r cos θ),
v = (m+r sin θ, n−r cos θ).
```
The real point equidistant from u and v is x=m−n cot θ. The common squared distance is r²+(n/sin θ)², so requiring it to be three forces n/sin θ=3/2 on the positive-sine branch. This gives the chosen sine and x=Q. Conjugation supplies the other two contacts without an additional equation.

## Exact distinctness and absence of extra edges

After multiplying the circumradius-one coordinates by 12, all coordinates are in Z[sqrt(3),sqrt(11)] with integral coefficients in basis (1,sqrt(3),sqrt(11),sqrt(33)). These basis elements are linearly independent over Q. Test squared distance against 432. The exact check below examines all 351 unordered cube pairs, verifies 81 unit edges and zero extra across Hamming distance >1, detects no coincident vertices, and finds exactly the four marked Q contacts without Q equalling a cube vertex. All arithmetic here is exact integer arithmetic in the given basis and uses only small coefficients.

Three archive connections:
- [The Eisenstein-line projection](https://github.com/eliottcassidy2000/math/commit/bb0d8d6ecbf9974372216215385da2ab5eab6a7e) retains the triangular geometry before projecting. Here projecting to the real axis intentionally loses the contacts unless both conjugate pairs are kept.
- [Unit-observer rigidity](https://github.com/eliottcassidy2000/math/commit/717c9e626b3b6bcaaf8caf50b9d5cda7e34c02a7) isolates a special exact fibre after a generic obstruction, analogous to solving a distinguished sine value rather than inferring existence from generic edge density.
- [The four-contact kernel](https://github.com/eliottcassidy2000/math/commit/9680a9eb9cb976916d486e50eabee3eaf66dcb77) is a distinct tournament statistic, but likewise retains all four marked attachments rather than treating them as a scalar increment.

```js

function exact(){
 const a=[1,3,11,33],p=(a=0,b=0,c=0,d=0)=>[a,b,c,d];
 const add=(u,v)=>u.map((x,i)=>x+v[i]),mul=(u,v)=>{let z=p();for(let i=0;i<4;i++)for(let j=0;j<4;j++)z[i^j]+=u[i]*v[j]*a[i&j];return z},
 sc=(u,s)=>u.map(x=>x*s),sub=(u,v)=>add(u,sc(v,-1)),eq=(u,v)=>u.every((x,i)=>x===v[i]);
 const dot=(u,v)=>add(mul(u[0],v[0]),mul(u[1],v[1]));
 const delta=(u,v)=>u.map((x,i)=>sub(x,v[i]));
 const A=[[p(2),p()], [p(-1),p(0,1)], [p(-1),p(0,-1)]], C=p(0,0,0,1),S=p(0,1);
 const rot=([x,y],e)=>[sub(mul(x,C),sc(mul(y,S),e)),add(mul(y,C),sc(mul(x,S),e))];
 const B=A.map(x=>rot(x,1)),D=A.map(x=>rot(x,-1)),V=[];
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)V.push(A[i].map((x,c)=>add(add(sc(x,6),B[j][c]),D[k][c])));
 let e=0, extra=[], Q=[p(-6,0,0,-2),p()],hits=[],duplicate=false;
 for(let i=0;i<V.length;i++){
 let u=delta(V[i],Q),q=dot(u,u);if(eq(q,p(432)))hits.push(i);if(eq(q,p()))throw Error("inside");
 for(let j=0;j<i;j++){
 let v=delta(V[i],V[j]),r=dot(v,v);if(eq(r,p()))duplicate=true;if(eq(r,p(432))){ e++;let h=Math.floor(i/9)!==Math.floor(j/9) ?1:0; h+=(Math.floor(i/3)%3!==Math.floor(j/3)%3)?1:0;h+=(i%3!==j%3)?1:0;if(h>1)extra.push([j,i]);}
 }
 }
 return {e,extra,duplicate,hits,V};
}
const result=exact();
if(result.duplicate||result.e!==81||result.extra.length||
   String(result.hits)!=="12,15,19,20") throw Error(JSON.stringify(result));
console.log({cubeEdges:result.e,contacts:result.hits,totalEdges:result.e+result.hits.length});
```
