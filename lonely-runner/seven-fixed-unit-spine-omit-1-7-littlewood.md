# A seven-fixed canonical subset with six arbitrary speeds: omissions 1 and 7

This extends the [eight-fixed canonical thirteen-speed theorem](https://github.com/eliottcassidy2000/each-problem/commit/2cc37cf087189dd3df94c18f99ab9009cb0f6993) by one further freely chosen speed in the specified omission class.

**Theorem.** Fix S={2,4,5,8,10,11,13}. For any six distinct positive integer speeds outside S, the resulting thirteen-speed tuple V satisfies M(V)>=1/14. Equality occurs exactly when the added speeds are {1,3,6,7,9,12} or {1,3,6,7,9,24} (canonical AP and V*). All other choices admit positive-length safe intervals at the threshold and thus have strict M(V)>1/14. This is one of the 36 possible double omissions from the original nine-speed spine; it is not the other 35 cases or unrestricted fourteen-runner LRC.

## Exact interval and infinite-tail guard

All distances for integer speeds are invariant under t→1−t, so use the closed half-circle [0,1/2]. Both endpoints are unsafe for the fixed spine (t=0 always fails, t=1/2 fails an even fixed speed). Thus this loses no interval length at the endpoints. For speed v its closed safe intervals at threshold1/14 are [(14j+1)/(14v),(14j+13)/(14v)], clipped to the half-circle.

The mean bad mass of each speed is1/7 and its periodic centered primitive has oscillation6/(49v), as in the earlier proof. For a current positive safe interval of length l with r remaining speeds (here r<=6<7), if the smallest remaining speed is greater than

    B=floor(6r/[7(7−r)l]),

then their total bad mass on that interval is strictly less than l. Their union leaves positive-length safety, which implies strict M>1/14 after avoiding finitely many threshold equality points. This bound is uniform over arbitrary future heights. The recursion uses the longest remaining interval at each prefix, enumerating the possible next speeds between the previous speed plus one and B, excluding the seven fixed speeds. It certifies the entire above-B branch separately.

At the final depth, an inexpensive exact existence test avoids constructing the last interval union. Given a current interval [a,b] and final speed v, define

    lower=(14 v a−13)/14, upper=(14 v b−1)/14.

The interval intersects a closed v-good interval iff ceil(lower)<=upper; if a<b, positive-length intersection occurs iff floor(lower)+1<upper. These statements follow directly from the two endpoint inequalities for an integer j. They also retain isolated points.

## Exact check

For omissions {1,7} the half-circle recursion produces:

    depth counts [1,110,10702,495573,62940,5714,292]
    max B by depth [117,292,389,313,152,52]
    first maxima at [],[117],[117,292],[116,290,348],
                    [117,143,156,169],[1,3,7,9,12]
    fast-only internal prefixes 553202
    total nodes 575332
    zero-length full leaves [1,3,6,7,9,12], [1,3,6,7,9,24].

No internal interval bank lacks positive length, and no full leaf is empty. All branches not explicitly enumerated are paid by the strict infinite-tail guard. A strictly good time in a zero-length leaf is impossible by continuity. This certifies the stated equality classification without a height cutoff.

The following exact rational verifier uses integer numerator/denominator pairs. All products remain in the exact Number range; floor and ceiling decisions are corrected by integer multiplication (and may alternatively be implemented with BigInt throughout). This is independent of the earlier full-circle/folded implementation.

```js
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1}
function R(a,b=1){if(b<0){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function F(a,b){if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||b<=0)throw Error("range");let j=Math.floor(a/b);
 while(j*b>a)j--;while((j+1)*b<=a)j++;return j}
const E=(a,b)=>-F(-a,b),
cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
mx=(a,b)=>cmp(a,b)>0?a:b,mn=(a,b)=>cmp(a,b)<0?a:b;
function clip(A,v){
 let N=[];
 for(let[a,b]of A){
  let lo=Math.max(0,F(14*v*a[0]-13*a[1],14*a[1])),
      hi=F(14*v*b[0]-b[1],14*b[1]);
  for(let j=lo;j<=hi;j++){
   let l=mx(a,R(14*j+1,14*v)),r=mn(b,R(14*j+13,14*v));
   if(cmp(l,r)<=0)N.push([l,r]);
  }
 }
 return N;
}
function last(A,v){
 let weak=false;
 for(let[a,b]of A){
  let lo=14*v*a[0]-13*a[1],ld=14*a[1],
      hi=14*v*b[0]-b[1],hd=14*b[1];
  let j=F(lo,ld)+1;
  if(cmp(a,b)<0&&j*hd<hi)return 2;
  j=E(lo,ld);
  if(j*hd<=hi)weak=true;
 }
 return weak?1:0;
}
const S=[2,4,5,8,10,11,13];
let X=[[R(0),R(1,2)]];
for(let v of S)X=clip(X,v);
let counts=Array(7).fill(0),maxB=Array(6).fill(0),
 fast=0,zero=[],nodes=0;
function walk(A,w){
 let d=w.length,r=6-d;counts[d]++;nodes++;
 let l=A.reduce((s,[a,b])=>mx(s,sub(b,a)),R(0));
 if(l[0]<=0)throw Error("finite internal "+w);
 let B=F(6*r*l[1],7*(7-r)*l[0]);
 maxB[d]=Math.max(B,maxB[d]);let prev=w.at(-1)||0;
 if(B<=prev)fast++;
 for(let v=prev+1;v<=B;v++)if(!S.includes(v)){
  if(r===1){
   counts[6]++;nodes++;let z=last(A,v);
   if(!z)throw Error("empty leaf "+w+" "+v);
   if(z===1)zero.push([...w,v]);
  }else walk(clip(A,v),[...w,v]);
 }
}
walk(X,[]);
if(JSON.stringify(counts)!==JSON.stringify([1,110,10702,495573,62940,5714,292])||
 JSON.stringify(maxB)!==JSON.stringify([117,292,389,313,152,52])||
 fast!==553202||nodes!==575332||
 JSON.stringify(zero)!==JSON.stringify([[1,3,6,7,9,12],[1,3,6,7,9,24]]))
 throw Error("certificate");
```

The new result allows six freely chosen nonnegative-height directions around a literal seven-site spine, preserving the ternary-shell phase constraints only where they are actually present. The other double omissions need their own exact certification; no general fourteen-runner conclusion follows.