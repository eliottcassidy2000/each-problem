# First cubic joint moments of skew multiplicities

For a uniform skew set in an odd abelian group of order n, write U=|S∩(S+d)| and V=|S∩(S+2d)|, ℓ=ord(d), b=(n/ℓ−1)/2. Both means are μ=(n−3)/4. Extend the independently derived [two-state transport](https://github.com/eliottcassidy2000/math/commit/e8648f9e8b7d1f2e6d26e46a49ffe0006790ca60) and [joint inequality](https://github.com/eliottcassidy2000/each-problem/commit/2676e5c65ff16b68f0ec34a402fa3af14c75fdd7). The exact mixed centered cubics are:
```
                         E[(U−μ)²(V−μ)]        E[(U−μ)(V−μ)²]
ℓ=3                       3b/4                    3b/4
ℓ=5                       (n−5)/8                 5b/4
ℓ≥7                       (n−5)/8                 −1/4
```
Thus order five appears at cubic level in the doubled direction squared, even though the covariance cannot distinguish it from any larger order.

Proof. Independent orbit components add for centered joint third moments. In the central component, use fair signs X_i=2e_i−1 for the a=(ℓ−3)/2 equality bits. Its centered U is one half the sum of the X_i; its centered V is one half the sum of neighboring products minus X_a/2. For ℓ≥5, the U²V moment is (a−1)/4: a nonzero term needs the two U indices to be the endpoints of the adjacent product, with two orders. The UV² moment is −1/4 for a≥2, coming only from the product touching the terminal sign paired with that sign, and is zero for a=1.

For a noncentral paired cycle the same formulas have the circular neighboring products and no terminal sign. Under odd parity of the ℓ equality bits, sign products have zero expectation unless their reduced support is empty or the full cycle; the latter value is +1. For ℓ≥5, U²V has at most four distinct signs, and gives ℓ/4 by the same endpoint match. For UV² each term has odd parity and at most five signs. It can only survive when ℓ=5, with the single marked site and two disjoint adjacent edges covering the other four. There are five choices of marked site and two orders for the uniquely determined edge pair, giving 10/8=5/4 per paired cycle. If ℓ=3 then U=V; the [marginal factorial law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) gives the third centered moment 3b/4. Summation proves the table.

An exact integer replay checks both centered cubics after scaling each centered read by four, along with the full joint law, on 102,212 finite cases:
```js
const same=(a,b)=>Number(a===b);
function part(l,paired){
 const q=paired?l:(l-3)/2,R=new Map;
 for(let mask=0;mask<2**q;mask++){
  const e=Array.from({length:q},(_,j)=>(mask>>>j)&1),s=e.reduce((a,b)=>a+b,0);
  if(paired&&s%2===0)continue;
  let t=0;for(let j=0;j+1<q;j++)t+=same(e[j],e[j+1]);
  if(q)t+=same(e.at(-1),paired?e[0]:0);
  const k=s+","+t;R.set(k,(R.get(k)??0)+2);
 }return R;
}
function conv(a,b){
 const w=new Map;for(const [k,u] of a)for(const [l,v] of b){
  const x=k.split(",").map(Number),y=l.split(",").map(Number),z=(x[0]+y[0])+","+(x[1]+y[1]);
  w.set(z,(w.get(z)??0)+u*v);
 }return w;
}
function run(dim){
 const N=dim.reduce((x,y)=>x*y,1);
 const V=Array.from({length:N},(_,i)=>{let t=i;return dim.map(d=>{const z=t%d;t=(t-z)/d;return z})});
 const enc=v=>v.reduceRight((x,c,j)=>x*dim[j]+c,0);
 const add=(a,b)=>enc(V[a].map((x,j)=>(x+V[b][j])%dim[j]));
 const neg=a=>enc(V[a].map((x,j)=>(dim[j]-x)%dim[j]));
 const D=[];for(let j=1;j<N;j++)if(j<neg(j))D.push(j);
 let checks=0;
 for(let d=1;d<N;d++){
  let l=1,a=d;while(a){a=add(a,d);l++;}
  let target=part(l,false);for(let k=0;k<(N/l-1)/2;k++)target=conv(target,part(l,true));
  const d2=add(d,d), actual=new Map;let A=0,B=0,AB=0,T=0,U=0;
  for(let f=0;f<2**D.length;f++){
   const S=new Uint8Array(N);for(let i=0;i<D.length;i++)S[(f>>>i)&1?D[i]:neg(D[i])]=1;
   let r=0,s=0;for(let i=0;i<N;i++){r+=S[i]*S[add(i,d)];s+=S[i]*S[add(i,d2)];}
   if(s<(N-3)/2-2*r)throw Error("inequality");
   const k=r+","+s;actual.set(k,(actual.get(k)??0)+1);
   A+=r;B+=s;AB+=r*s;T+=(4*r-(N-3))**2*(4*s-(N-3));U+=(4*r-(N-3))*(4*s-(N-3))**2;checks++;
  }
  const C=2**D.length;
const b=(N/l-1)/2;
if(T!==C*(l===3?48*b:8*(N-5))||U!==C*(l===3?48*b:l===5?80*b:-16))throw Error([dim,d,l,T,U]);
  if(8*(AB*C-A*B)!==C*C*(l===3?N-3:-2))throw Error("cov");
  if(actual.size!==target.size||[...actual].some(([k,z])=>target.get(k)!==z))throw Error([dim,d,l]);
 }return checks;
}
console.log([[3],[5],[7],[9],[3,3],[15],[3,5],[5,5]].map(run));
```

Three archive lenses: [OU observer](https://github.com/eliottcassidy2000/math/blob/32363057cfccc59a2840f5c944061bc38b191a3c/agents/broadcast/MSG-563-from-opus-2026-03-23-opus-2026-03-23-s268-ornstein.md) separates second-order relaxation from a higher joint read; [GOOD-set carrier](https://github.com/eliottcassidy2000/math/blob/e37be4b99229c77dd3aa281bfac2988a8f5aeea9/00-navigation/SESSION-LOG.md#L1-L15) motivates keeping the exact terminal condition; [consumption-semantics referee](https://github.com/eliottcassidy2000/math/blob/285d8c6304ef5702a63f4e321fd029068f8436e7/00-navigation/LRC14-CONSUMPTION-SEMANTICS-REFEREE-2026-07-16.md) warns that changing which direction is squared changes the actual functional. No implication for homology or arbitrary nonparallel directions is asserted.
