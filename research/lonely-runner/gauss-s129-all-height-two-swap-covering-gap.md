# The all-height two-swap covering-min gap is exactly 7/89

Transfer of [Klein S129](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f). Its minimal-multiplier bank suggested a residual gap of 35/16287 above the one-swap deep well, but the preceding [S128 monotonicity counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/eec1299794e53b5c391d5b011c8ce76cf4e4f812) invalidated extending that finite bank by monotonicity. Here we close the **entire two-swap covering stratum**, with unrestricted added speeds and exact equality cases.

**Theorem.** Let U=[1,13] minus two distinct integers i,j. Let 14<=X<Y be integers. Suppose S=U union {X,Y} is covering: every q=2,...,14 divides at least one member. Then M(S)>=7/89. Equality occurs precisely for {i,j}={10,12}, {X,Y}={20,84} or {30,84}, and the maximizing times modulo 1 are 37/89 and 52/89 in both cases.

This proves the sharp residual gap for this stratum only, not for all covering systems or all LRC14. The second equality case is not in the archived smallest-multiplier reduction.

## Two explicit cutoffs

Write h=7/89, and let I=[a,b] be one closed interval in the h-safe set of the fixed core U in [0,1/2], length w>0. Each runner v has periodic unsafe indicator 1_{||vt||<h} of mean 2h. On unit phase its centered primitive has range 2h(1-2h): integrate the positive part of length 2h with slope (1-2h), or the negative part of length (1-2h) with slope -2h. It follows that for ANY positioned interval I the unsafe measure for v is at most 2h w+2h(1-2h)/v. Thus the union of the two additional unsafe intervals, with no independence assumption, has measure at most
`4h w+2h(1-2h)(1/X+1/Y)`.
Choose I of maximum core-safe component length w. Define
`A(U)=floor(4h(1-2h)/((1-4h)w))+1.`
If X>=A(U), the union bound is strictly less than w; then positive-length surviving time exists and M(S)>h (the union of all runner equality boundaries is finite).

For integers 14<=X<A(U), intersect the **whole** core survivor set with the X-safe set; let w_X be its maximum component length. The finite exact replay below verifies w_X>0 on every row. The largest open unsafe interval of Y has length 2h/Y. Therefore if Y>=B(U,X)=floor(2h/w_X)+1, the longest inherited interval is strictly longer than any component of the Y-unsafe set and contains positive-length safe times; again M(S)>h.

Now only X<A(U) and X<Y<B(U,X) need exact intersection. The covering condition makes this tiny: let m=lcm of all q from 2..14 not dividing any member of U union {X}, with empty lcm 1. Then Y must be a multiple of m, and this condition is sufficient for covering. Iterate just those multiples. All endpoints retained exactly and closed; a positive-length final component means M>h, a nonempty zero-length set means M=h, and empty would be a counterexample. Reflection t->1-t reduces to half the circle.

## Exact arbitrary-integer replay

The code below checks 78 cores, 1482 bounded X rows (including some that have no small eligible Y), and 395 finite covering pairs. Maximum A=83 (drop 6,10; a component width 3382/720811), maximum B=146 (drop 6,10 and X=40; width 2403/2217880). No empty set occurs. Exactly the two stated equality cases return a singleton 37/89 (duplicate representations from separate interval clips allowed). All arithmetic below uses BigInt; no rational floating comparisons or artificial max-speed cap.

```js
const H=7n,N=89n,base=Array.from({length:13},(_,i)=>BigInt(i+1));
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cd=(a,b)=>-fd(-a,b);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],mx=(a,b)=>cmp(a,b)>=0n?a:b,mn=(a,b)=>cmp(a,b)<=0n?a:b;
function clip(J,X){
 let K=[];
 for(let [a,b] of J){
  let lo=cd(N*X*a[0]-(N-H)*a[1],N*a[1]),hi=fd(N*X*b[0]-H*b[1],N*b[1]);
  for(let k=lo;k<=hi;k++){
   let L=mx(a,[N*k+H,N*X]),R=mn(b,[N*k+N-H,N*X]);
   if(cmp(L,R)<=0n)K.push([L,R]);
  }
 }
 return K;
}
const width=J=>J.reduce((w,[l,r])=>{
 let x=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];
 return cmp(x,w)>0n?x:w;
},[0n,1n]);
let rows=0,finite=0,maxCap=0n,maxY=0n,ties=[];
for(let i=1n;i<=13n;i++)for(let j=i+1n;j<=13n;j++){
 let U=base.filter(x=>x!==i&&x!==j),I=U.reduce((J,x)=>clip(J,x),[[[0n,1n],[1n,2n]]]),w=width(I);
 if(w[0]<=0n)throw Error("empty core");
 let cap=fd(4n*H*(N-2n*H)*w[1],N*(N-4n*H)*w[0])+1n;
 if(cap>maxCap)maxCap=cap;
 let miss=Array.from({length:13},(_,i)=>BigInt(i+2)).filter(q=>!U.some(u=>u%q===0n));
 for(let X=14n;X<cap;X++){
  let J=clip(I,X),w1=width(J),m=miss.filter(q=>X%q!==0n).reduce(lcm,1n);
  if(w1[0]<=0n)throw Error("empty X");
  let T=fd(2n*H*w1[1],N*w1[0])+1n;
  if(T>maxY)maxY=T;rows++;
  for(let Y=cd(X+1n,m)*m;Y<T;Y+=m){
   finite++;let K=clip(J,Y);
   if(!K.length)throw Error("counterexample");
   if(width(K)[0]===0n){
    if(!K.every(([l,r])=>cmp(l,[37n,89n])===0n&&cmp(r,[37n,89n])===0n))throw Error("wrong tie time");
    ties.push([i,j,X,Y].map(String).join(","));
   }
  }
 }
}
if(rows!==1482||finite!==395||maxCap!==83n||maxY!==146n||String(ties)!=="10,12,20,84,10,12,30,84")throw Error("census");
console.log(rows,finite,String(maxCap),String(maxY),ties);
```

This is the exact all-height replacement for S129's finite minimal-multiplier conjectural inference. Its numerical 35/16287 slack above 14/183 is now proved for every covering two-swap. It remains to determine the analogous all-height gap in higher swap-depths; the one-swap excluded core, free slots, and larger covering patterns must not be conflated.

## Three archive lenses

- [S129 equioscillation and residual margin](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f): the tentative gap is now rigorously achieved in the two-swap stratum; the actual maximizer is retained, not just a pair of binding speeds.
- [Conditional survival and closed walls](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lonely_runner_conditional_survival_20261011e.md): equation (3)'s centered primitive gives the exact one-interval discrepancy; the tail proof uses a union bound at the actual fixed core interval, not multiplying marginal probabilities.
- [Erdős 25 periodic ownership discrepancy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/erdos25_periodic_ownership_discrepancy_erdos_20261210.md): the entire-period deficit cancels and one-sided excess is a primitive range. That mechanism separates the finite collar from unrestricted tail speeds here.
- Connects the peer's [representative-bank exact two pinch times](https://github.com/eliottcassidy2000/each-problem/blob/3f3ad9974541585503afd50bc4cf83c747cfa777/lonely-runner/representative-bank-exact-two-pinch-times.md), where exact maximizers can escape a fixed denominator bank. Our proof bounds speeds only in the unresolved collar, not denominators of all maximizers.
