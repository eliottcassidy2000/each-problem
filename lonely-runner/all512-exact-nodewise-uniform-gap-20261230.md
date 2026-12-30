# Exact nodewise uniform maximin gap for the 512 signed-minimal spines

30 December 2026. This sharpens the [universal denominator gap 10^-13](https://github.com/eliottcassidy2000/each-problem/commit/19f45597e7f92842c7af61074ef32e2575246463) on the [independently reviewed all512 tree](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603), using exact slack at every prefix.

**Theorem.** For any of the 512 signed-minimal nine-unit spines modulo27 and any distinct four additional positive speeds outside that spine, every bank other than AP, V*, and their doubles satisfies

    M(V) > 1/14 + 1/1350524.

This is a **certified uniform gap**, about 7.40453·10^-7, not a claim about the sharp second maximin value.

## 1. Exact analytic slack

At a depth-d internal node in the original θ0=1/14 tree, let r=4−d be the remaining number of extras, ell=p/q>0 the longest closed safe interval length, B=floor(6r/[7(7−r)ell]) and last the last chosen extra speed (0 at the root). On the infinite tree completion tail every remaining speed is at least v=max(B+1,last+1). Its guaranteed strict slack is

    S=(1−r/7) ell−6r/(49v)>0.

Trim a longest interval by ε at both ends. Each of the fixed speeds is ≥1, and its own interval endpoints move inward by exactly ε/speed when θ increases from1/14 to1/14+ε. The trimmed interval is therefore safe for every fixed speed. The remaining bad sets have mean2θ and discrepancy oscillation 2θ(1−2θ)/speed. The sufficient union-bound slack becomes

    F(ε)=(1−2rθ)(ell−2ε)−r·2θ(1−2θ)/v
        = S−A ε + (4r+4r/v) ε²,
    A=2(1−r/7)+2r ell+10r/(7v).

For 0<ε≤S/A, the quadratic is strictly positive even if the linear part vanishes, since its quadratic coefficient is strictly positive. Also S<(1−r/7)ell and A≥2(1−r/7), so ε<ell/2. Every good interval has length at most6/7 because all speeds are at least one, hence θ<1/2 as required for the bad-discrepancy formula. Thus the trimmed interval has positive length and the union-bound remainder has positive measure. Avoiding finitely many equality points gives M(V)>θ strictly.

The cruder sufficient choice S/[2(4r+2)] is valid because A≤4r+2, and leaves at least half the original slack. We compute it as an independent conservative cross-check.

At each full non-tight leaf, the longest safe interval length ell>0 permits ε≤ell/3. Trimming both ends leaves positive length and strict threshold off the finitely many equality endpoints. Four zero-length leaves are the already classified equalities, omitted from the strict-gap calculation.

## 2. Exact extrema across the full tree

The original 655392-node tree is unchanged; all depth counts and four tight leaves independently reproduced. The minimum safe ε within each depth, computed before any comparison rounding:

| depth | nodes | min S/[2(4r+2)] (leaf ell/3) | min S/(2A) (leaf ell/3) | attaining mask and extra prefix |
|---:|---:|---:|---:|---|
|0|512|1/17463600|3/3295712|75,()|
|1|19186|1/15197644|1/1407427|430,(3)|
|2|169369|1/18045720|1/2701048|173,(3,54)|
|3|389612|1/6680856|3/5826926|413,(6,17,36)|
|4|76713|1/4368|1/4368|409,(6,18,24,34)|

The depth2 controlling internal node has ell=1288/232848, B=61, v=62, r=2. At it S/A=1/1350524. All other internal nodes have at least as much linear slack ratio; all positive full leaves have ell/3≥1/4368. Taking the common ε=1/1350524 therefore proves the strict inequality in §1 for every non-tight row, including every unrestricted-height tail. This is a quantitative consequence of the exact original tree; it does not approximate the actual optimal runner times.

## 3. Standalone exact replay

The interval list is represented by literal unreduced numerators/denominators. Every enumerated speed is ≤146. Thus endpoint cross-products and comparisons of length fractions are exact integers below 2044^4<2^53. Comparing ε fractions uses BigInt throughout, not their decimal values. If ell=p/q, the exact ε fractions before reduction are

    S_n = 7(7−r)v p−6r q,
    A_n = 2(7−r)v q+14rv p+10r q,
    S/[2(4r+2)] = S_n/(98 v q (4r+2)),
    S/(2A) = S_n/(14 A_n).

The source version was independently replayed twice, once for each bound. The combined replay below simply retains both minima in one traversal.

```js
const base=[1,2,4,5,7,8,10,11,13],cache=new Map();
function good(v){
 if(v>146)throw Error("speed");
 if(!cache.has(v)){let Z=[];for(let j=0;j<v;j++)Z.push([14*j+1,14*v,14*j+13,14*v]);cache.set(v,Z)}
 return cache.get(v);
}
const cmp=(a,b,c,d)=>a*d-c*b;
function intersect(A,v){
 let B=good(v),ans=[],i=0,j=0;
 while(i<A.length&&j<B.length){
  let [a,b,c,d]=A[i],[e,f,g,h]=B[j],ll=cmp(a,b,e,f)>=0,uu=cmp(c,d,g,h)<=0;
  let l=ll?a:e,ld=ll?b:f,u=uu?c:g,ud=uu?d:h;
  if(cmp(l,ld,u,ud)<=0)ans.push([l,ld,u,ud]);
  let z=cmp(c,d,g,h);if(z<=0)i++;if(z>=0)j++;
 }return ans;
}
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
let total=[0,0,0,0,0],tight=0,rough=Array(5).fill(null),sharp=Array(5).fill(null);
function upd(bank,d,n,e,info){
 if(n<=0n)throw Error("slack");
 if(!bank[d]||n*bank[d].e<e*bank[d].n){
   let g=gcd(n,e);bank[d]={n:n/g,e:e/g,...info};
 }
}
for(let mask=0;mask<512;mask++){
 let U=base.map((v,i)=>mask>>i&1?27-v:v),X=[[0,1,1,1]];
 for(let v of U)X=intersect(X,v);
 let used=new Set(U);
 function walk(T,last,w){
  let d=w.length,r=4-d;total[d]++;
  let p=0,q=1;
  for(let [a,b,c,e]of T){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
  if(!r){
   if(!T.length)throw Error("empty");
   if(!p){tight++;return}
   upd(rough,d,BigInt(p),3n*BigInt(q),{mask,w});
   upd(sharp,d,BigInt(p),3n*BigInt(q),{mask,w});
   return;
  }
  if(!p)throw Error("internal");
  let num=6*r*q,den=7*(7-r)*p,B=Math.floor(num/den);
  if(!(B*den<=num&&num<(B+1)*den))throw Error("floor");
  let v=Math.max(B+1,last+1);
  let sn=BigInt(7*(7-r)*v)*BigInt(p)-BigInt(6*r)*BigInt(q);
  let an=BigInt(2*(7-r)*v)*BigInt(q)+BigInt(14*r*v)*BigInt(p)+BigInt(10*r)*BigInt(q);
  upd(rough,d,sn,98n*BigInt(v)*BigInt(q)*BigInt(4*r+2),{mask,w});
  upd(sharp,d,sn,14n*an,{mask,w});
  for(let u=last+1;u<=B;u++)if(!used.has(u))walk(intersect(T,u),u,[...w,u]);
 }
 walk(X,0,[]);
}
const show=T=>T.map(o=>o.n+"/"+o.e).join(",");
if(String(total)!=="512,19186,169369,389612,76713"||tight!==4||
 show(rough)!=="1/17463600,1/15197644,1/18045720,1/6680856,1/4368"||
 show(sharp)!=="3/3295712,1/1407427,1/2701048,3/5826926,1/4368")
 throw Error("gap");
console.log(total,tight,show(rough),show(sharp));
```

The proof is unconditional in this family and imposes no height bound on the four additional speeds. It does not classify the sharp second value, nor unrestricted lonely runner instances.
