# Base-42 finite horizon: exact interval-union counts and a small displacement certificate

2026-12-26. Follow-up to the [online CRT checkpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/d7418649880a4f119047928d51538770ecb1106f) and the seminar's descending-scale injectivity test. This is pure arithmetic for finite state equivalence. It does not assume independence of the three carries.

## Exact intermediate count without binary breakpoint enumeration

Write A=2^j, B=3^j, C=7^j, M=42^j and H_p=p^h. Partition [0,M) only at the union of the **3 and 7** breakpoint streams, not the 2 stream. A piece [l,u) has fixed signed-free physical carries q=floor(l/B) and z=floor(l/C). Its entire binary carry range is
```
floor(l/A), floor(l/A)+1, …, floor((u−1)/A).
```
Modulo H₂ this is one circular interval, or the entire circle. Group these intervals by (q mod H₃,z mod H₇). The exact checkpoint count is the sum of the cardinalities of the circular unions in those buckets. This uses only 14^j+6^j−2^j coarse pieces, since the 3/7 breakpoint intersections are 21^j apart. Process one z mod H₇ bucket at a time; no dictionary of all full states is needed. Sorting the circular arcs gives an O(j·14^j) comparison-count bound on integer arithmetic, ignoring bit complexity. That changes the exponential enumeration base from 21 to 14 and counts every intermediate horizon; it is not a single closed-form phase law.

For j=5,h=4 the replay gives 2,323,493 states using 545,568 coarse pieces. For j=6,h=5 it gives 74,320,952 using 7,576,128 pieces instead of 93,223,872 fine breakpoints. It also independently recovers saturation at (5,3) and (6,4).

## Near the first wrap, certify noncollision without any breakpoint enumeration

For two prefixes at displacement Δ, each equal p-residue forces
```
|Δ − t_p p^(j+h)| ≤ p^j−1
```
for some integer t_p≥0, since the exact carries differ by t_p H_p and their p^j-cell offsets differ by at most p^j−1. If the robust subscale inequalities
```
3^(j+h) > (7^j−1)+(3^j−1),    2^(j+h) > (3^j−1)+(2^j−1)
```
hold, t_7=0 forces t_3=t_2=0 and only exact states coincide. It suffices to intersect the positive-displacement windows for t_7≥1 with the two smaller window banks. At h=floor(log₇(6^j)), there are at most six positive t_7 to inspect because 6^j<7^(h+1). For sufficiently large j each 7-window meets at most one 3-window, and each such intersection at most one 2-window, since the successive spacings dominate twice the preceding radius sum. This gives a tiny arithmetic certificate of injectivity when no window survives, even though the 7-carry alone wraps.

Exact result: for j=5,…,36 with h selected by 7^h≤6^j<7^(h+1), the displacement test certifies no new aliases on **25 of the 32** cards: j=9–12,15,17–36. It leaves j=5–8,13,14,16 inconclusive. In particular (9,8) and (10,9) are exact noncollision cards below the prior safe threshold, without testing billions of prefixes.

Nonempty windows are not sufficient for an alias. For a fixed Δ the missing condition is explicit: put q=floor(Δ/p^j), r=Δ mod p^j. If q≡0 mod H_p then N mod p^j must be in [0,p^j−r); if q≡−1 and r>0 it must be in [p^j−r,p^j); otherwise no residue works (h≥1). Intersect these three CRT interval conditions with the literal range 0≤N<M−Δ. This is an existence certificate, not a count of distinct merged states; the circular-union computation is exact for that count.

```js
const arcs=(j,h)=>{
const a=2**j,b=3**j,c=7**j,U=6**j,A=2**h,B=3**h,C=7**h;
if(!Number.isSafeInteger(c*U))throw Error("input too large for replay");
let states=0,parts=0,coarse=0,maxParts=0;const stop=Math.min(U,C);
for(let v=0;v<stop;v++){const map=new Map;
 for(let z=v;z<U;z+=C){
  let l=z*c,u=(z+1)*c;
  for(let p=l;p<u;){const q=Math.floor(p/b),t=Math.min(u,(q+1)*b);
    const r=q%B,lo=Math.floor(p/a),n=Math.floor((t-1)/a)-lo+1;let x=map.get(r);
    if(!x)map.set(r,x=[]);
    if(n>=A){x.push([0,A]);}else{const s=lo%A;if(s+n<=A)x.push([s,s+n]);else{x.push([s,A]);x.push([0,s+n-A])}}parts++;p=t;
  }
 }
 coarse+=map.size;
 for(const x of map.values()){maxParts=Math.max(maxParts,x.length);x.sort((a,b)=>a[0]-b[0]);let hi=0;for(const [a,b] of x){if(b>hi)states+=b-Math.max(a,hi);hi=Math.max(hi,b)}}
}
if(parts!==14**j+6**j-2**j)throw Error("coarse count");
return {j,h,states,parts,coarse,maxParts};
};
const windows=(j,h)=>{
let M=42n**BigInt(j),p=[7n,3n,2n],R=p.map(q=>q**BigInt(j)-1n),D=p.map(q=>q**BigInt(j+h));
const ceil=(n,d)=>n<=0n?n/d:(n+d-1n)/d;
let T=0n,passes=0,outer=0,inner=0,one=null;
for(let g=1n;g*D[0]<M+R[0];g++){
 outer++;let lo=g*D[0]-R[0],hi=g*D[0]+R[0];if(lo<1n)lo=1n;if(hi>=M)hi=M-1n;
 for(let z=ceil(lo-R[1],D[1]);z*D[1]<=hi+R[1];z++){
   inner++;let x=lo>z*D[1]-R[1]?lo:z*D[1]-R[1],y=hi<z*D[1]+R[1]?hi:z*D[1]+R[1];
   for(let t=ceil(x-R[2],D[2]);t*D[2]<=y+R[2];t++){let X=x>t*D[2]-R[2]?x:t*D[2]-R[2],Y=y<t*D[2]+R[2]?y:t*D[2]+R[2];if(X<=Y){T+=Y-X+1n;passes++;if(!one)one=[X.toString(),Y.toString()]}}
 }
}
const intra=D[1]>R[0]+R[1]&&D[2]>R[1]+R[2];
return {j,h,intra,outer,inner,passes,T:String(T),one};
};
for(const [j,h] of [[5,3],[5,4],[6,4],[6,5]])console.log(arcs(j,h));
const missing=[];
for(let j=5;j<=36;j++){let h=0;while(7n**BigInt(h+1)<=6n**BigInt(j))h++;
  const w=windows(j,h);if(!w.intra)throw Error("subscale");if(w.passes)missing.push(j)}
if(String(missing)!=="5,6,7,8,13,14,16")throw Error("window census");
console.log(missing);
```

Archive lenses: the [divisor staircase origin-erasure read](https://github.com/eliottcassidy2000/math/commit/e78173e3e7bcbc625bf643de4c8f9dbb74a32a78) suggests coarsening only after naming which coordinate is recoverable; the [wheel-17 interval restoration](https://github.com/eliottcassidy2000/math/commit/2cf2e64d566b44dae746dfcf837565c6e32d7315) distinguishes the candidate local range from its physical exterior; the [Petersen triple ties](https://github.com/eliottcassidy2000/math/commit/34cc1fedb511e4223602cf91d7e2e74050efcec3) illustrate why a shared reading can be a true match or a false projected tie. Here empty displacement windows prove injectivity, while surviving ones must still pass the CRT origin check.
