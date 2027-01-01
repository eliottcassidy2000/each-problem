# All-height two-swap covering minimum; the scale-monotonicity shortcut fails
2027-01-01. Transfer 687/5399, Klein S128 index 2969. Actual [source scripts + logs](https://github.com/eliottcassidy2000/math/commit/a24ca95c7021b3c7309312ae574931ce49878a97) enumerate minimal role carriers, omit some free-slot cases, and cap the denominator. Their premise that multiplying a tightener increases M is false even inside the one-swap covering stratum: for core {1,...,13} minus {2}, X=14 has M=2/17 at 8/17, while X=70 has smaller M=9/83 at 39/83. Exact pair-sum-denominator scan confirms both (also visible in S127's table). The claimed global isolation gap 7/89−14/183 is false even for the already proved one-swap ladder: X=364 has M=28/365<7/89. This note repairs the whole two-swap stratum without the monotonicity premise.

## Theorem
Let F=({1,...,13} minus {j,k}) union {a,b}, where 1<=j<k<=13 and 14<=a<b. Require every integer 2,...,14 to divide at least one speed. Then
```
M(F)>=7/89,
```
with equality exactly for {j,k}={10,12} and (a,b)=(20,84) or (30,84). Together with [the all-height one-swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/1a421640b456d398512943c477a5072d39905872), the first gap ABOVE the deep-well minimum across the one/two-swap union is exactly 28/365−14/183=14/66795. This is not a claim about three or more swaps.

## Finite interval certificate with no height cap
Set theta=P/Q=7/89, and let I(U) be the closed intersection of the good sets {||vt||>=theta} over the retained eleven-speed core U. Compute it as a finite union of rational closed intervals by literal intersection. Let W be the greatest component width. For a speed v the open bad set has measure inside any interval of length L at most 2theta L+2theta/v (split into full periods and one residual period). Hence if a,b>=T=floor(4theta/[(1−4theta)W])+1, the two bad sets cannot exhaust the width-W interval, since the upper union bound is strictly less than W. The witness set has positive measure, so actually M>theta (each speed's equality walls are finite).

If a<T, form I(U union {a}) literally. If its greatest width is w>0, then every b>=B=floor(2theta/w)+1 leaves an open subinterval safe: any single bad component is shorter than w. Only b<B need finite processing. The covering requirement reduces b to multiples of the lcm of those q in 2,...,14 not covered by U or a. It applies without assumptions about smallest role carriers or which runner covers which modulus. All intervals and comparisons are rational. In the actual 78 cores, W>0 always, the largest T is 98, and w>0 in each of the 1,936 small-a lanes. Max B=146. Exactly 396 pairs (core,a,b) remain, after the literal divisibility requirement. ALL have a closed surviving interval. Exactly two of them have no positive-width surviving interval: drop10,12 with outsiders 20,84 or 30,84. Their optimizer in [0,1/2] is 37/89. All other certified cases have strict excess. This proves the theorem, including exact uniqueness of the two minimizers.

## Complete standalone exact replay
The rational representation is integer pairs; all multiplications below are less than 2^53 (endpoints have denominator <=89·146; width denominators divide lcm of two such endpoint denominators; comparisons remain exact). The floor divisions have gaps at least reciprocal of their integer denominator when not integral. No floating comparison of physical clearance is made.
```js
const P=7,Q=89,A=Array.from({length:13},(_,i)=>i+1);
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function sub(a,b){let n=a[0]*b[1]-b[0]*a[1],d=a[1]*b[1],g=gcd(n,d);return[n/g,d/g]}
function inter(ivals,v){let res=[];for(let [L,R] of ivals)
 for(let k=Math.floor(v*L[0]/L[1]);k<=Math.floor(v*R[0]/R[1]);k++){
 let x=[k*Q+P,v*Q],y=[(k+1)*Q-P,v*Q],l=cmp(x,L)>0?x:L,r=cmp(y,R)<0?y:R;
 if(cmp(l,r)<=0)res.push([l,r])}return res}
function width(ivs){let w=[0,1];for(let [l,r] of ivs){let x=sub(r,l);if(cmp(x,w)>0)w=x;}return w}
let small=0,maxT=0,maxB=0,finite=0,eq=[];
for(let j=1;j<=13;j++)for(let k=j+1;k<=13;k++){
 let U=A.filter(x=>x!==j&&x!==k),I=[[[0,1],[1,1]]];
 for(let v of U)I=inter(I,v);
 let W=width(I);if(!W[0])throw Error("zero core width");
 let T=Math.floor(4*P*W[1]/((Q-4*P)*W[0]))+1;maxT=Math.max(T,maxT);
 let missing=A.concat(14).filter(q=>q>=2&&!U.some(v=>v%q===0));
 for(let a=14;a<T;a++){let miss=missing.filter(q=>a%q!==0),L=miss.reduce(lcm,1),J=inter(I,a),w=width(J);
  if(!w[0])throw Error("zero enlarged core width");
  let B=Math.floor(2*P*w[1]/(Q*w[0]))+1;maxB=Math.max(maxB,B);small++;
  for(let b=Math.ceil((a+1)/L)*L;b<B;b+=L){finite++;let K=inter(J,b);
   if(!K.length)throw Error(JSON.stringify({j,k,a,b}));if(!width(K)[0])eq.push([j,k,a,b]);}
 }
}
if(small!==1936||maxT!==98||maxB!==146||finite!==396||JSON.stringify(eq)!=="[[10,12,20,84],[10,12,30,84]]")throw Error("census");
```
The lower bound uses a total-measure union bound only within one named *actual* core component, and the remaining finite phases are intersected exactly. This is the counterpart to [two-/three-outsider promotion on sector scores](https://github.com/eliottcassidy2000/each-problem/commit/88277a6c9257abc19f869a98a1603de88082f254); the two extreme clocks cannot be assumed independent. The physical continuity and exact denominator tests retain the endpoint walls that a sole modular grid or Gram magnitude loses. Three archive lenses: [half-value ban collision versus uniform load](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27800-L27812); [proof-circuit missing input ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43300-L43312); [operation stack vs actual longitude](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59000-L59012). General covering-min, LRC, and depth monotonicity remain open.
