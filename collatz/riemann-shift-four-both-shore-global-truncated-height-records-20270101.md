# Two genuine both-shore height records through thirteen odd returns

Jan 1, 2027. Continuation of the linked [36-clock paired atlas](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/collatz-renewable-gap-four-primitive-atlas-36-20261227.md) and the seminar's eight seven-return gates. A finite joint repair need not beat a separate single-shore competitor. For example the right endpoint z+4 is 2 mod 3 if z=1 mod 3, hence has immediate odd predecessor (2(z+4)-1)/3. Every fixed paired macro with inverse slope >2/3 eventually loses to that competitor. This includes all eight seven-return gates.

**Theorem.** Set P=2^20=1048576, Q=3^13=1594323. For either of the following two infinite target progressions, the pair (x,x+4) is the unique pair of minimum positive odd start heights on the two shores, separately, among ALL paths of at most thirteen odd returns to the corresponding endpoint. Exponents on rival paths are unrestricted, and rivals need not preserve the shift or be 3-units at intermediate sites.

| target z (t>=0) | x=(Pz-C)/Q | C | C' |
|---|---|---:|---:|
| 6764581+9565938t | 4449019+6291456t | 3967519 | 1784531 |
| 5494105+9565938t | 3613435+6291456t | 4114975 | 1931987 |

The valuation words on the two shores are respectively:
- (1,2,1,2,1,1,2,2,1,1,2,2,2), (1,1,1,1,1,1,1,2,2,2,1,1,5);
- (1,2,1,2,1,1,2,2,1,2,1,2,2), (1,1,1,1,1,1,1,2,2,2,2,2,3).

In both cases C'-C=4(P-Q), and literal odd valuations and unit endpoints hold. All intermediate forward prefix gains exceed one on each shore. The endpoint pair is not asserted to be globally optimal at arbitrary depths.

## A finite compiler for infinitely many competitor clocks

For positive word a_1,...,a_s of sum h let
D=sum_{i=1}^s 3^(s-i) 2^(a_1+...+a_{i-1}).
The inverse is y=(2^h v-D)/3^s. Its normalized subtraction satisfies
D/2^h <= sum_{j=0}^{s-1}(3/2)^j/2 = (3/2)^s-1 =: B_s.
Write g=P/Q. If a=2^h/3^s>g, then y >= a(v-B_s)>g v provided v>B_s a/(a-g).
This threshold decreases with a. For each s<=13 take the first h>=s with 2^h Q>P3^s. Exact integer comparisons show B_s a/(a-g)<770 in all thirteen cases. Thus for v>=770 all higher-slope inverses lose to our candidate, which has height <g v. This bounds all arbitrarily large rival clocks without truncating exponents by an unsupported assumption.

For smaller or equal slopes, enumerate all positive compositions h into s, with 1<=s<=13, 2^h Q<=P3^s. An integral inverse necessarily satisfies 2^h v=D mod3^s. Since s<=13, the test is constant on each declared target progression, on each shore. The exact replay yields precisely four matching words in total, namely those listed above at (s,h)=(13,20), none with smaller slope. This proves strict minimality, also over depth 0 since x<z.

Oddness and valuation: each step of the reverse recurrence (2^a v-1)/3 is integral whenever the full divisibility condition holds, by reduction modulo 3 and induction. If the final target is odd then each predecessor is odd, so these powers of 2 are the literal valuations. The displayed starts and endpoints are positive odd units, and the progressions preserve all those conditions.

## Reproducible integer replay (JavaScript BigInt)

```js
const P=2n**20n,Q=3n**13n,
 B=[[3967519n,1784531n,6764581n],[4114975n,1931987n,5494105n]];
const W=[[[1,2,1,2,1,1,2,2,1,1,2,2,2],[1,1,1,1,1,1,1,2,2,2,1,1,5]],
 [[1,2,1,2,1,1,2,2,1,2,1,2,2],[1,1,1,1,1,1,1,2,2,2,2,2,3]]];
let checks=0, matches=[];
for(let s=1;s<=13;s++){
 let q=3n**BigInt(s),d=2n**BigInt(s),a=d;
 while(a*Q<=P*q)a*=2n;
 if(770n*(a*Q-P*q)*d<=a*Q*(q-d))throw 'threshold';
}
function gen(r,L,fn){
 function rec(w,rem,c,p){
  if(w.length===r-1){fn(c*3n+p,[...w,rem]);return}
  for(let k=1;k<=rem-(r-w.length-1);k++)
   rec([...w,k],rem-k,c*3n+p,p*2n**BigInt(k));
 } rec([],L,0n,1n)
}
for(let s=1;s<=13;s++){
 let q=3n**BigInt(s);
 for(let h=s;2n**BigInt(h)*Q<=P*q;h++){
  let p=2n**BigInt(h);
  gen(s,h,(c,w)=>{
   for(let [cl,cr,z] of B)for(let [j,C] of [[0n,cl],[4n,cr]]){
    checks++;
    if((p*(z+j)-c)%q===0n){
     if(p*Q<P*q||c!==C)throw 'unexpected';
     matches.push([s,h,c.toString(),w]);
    }
   }
  })
 }
}
if(matches.length!==4)throw 'match count';
for(let i=0;i<B.length;i++){
 let [c,cp,z0]=B[i];
 for(let t=0n;t<20n;t++){
  let z=z0+2n*3n**14n*t;
  for(let j=0;j<2;j++){
   let target=z+BigInt(4*j),x=(P*target-(j?cp:c))/Q;
   if(x%3n===0n||x%2n===0n)throw 'unit';
   for(let a of W[i][j]){
    let y=3n*x+1n;
    for(let b=0;b<a;b++){if(y%2n!==0n)throw 'valuation';y/=2n}
    if(y%2n===0n)throw 'valuation';x=y;checks++;
   }
   if(x!==target)throw 'target';
  }
 }
}
console.log(checks,matches); // 420416 tests, exactly four matches
```

## What remains

This settles both separate truncated height minima on two full infinite arithmetic progressions, not just nonnestedness or joint gain. The [two-shift envelope](https://github.com/eliottcassidy2000/math/commit/bcc21fb5c2aba0805596c02278828300e2771b40) separates clock growth from the bounded intercept, the [joint two-mark height collar](https://github.com/eliottcassidy2000/math/commit/69157dcb341fc5247b4e4bea7caf8011ff4b6c4a) prices the actual physical sites, and the [stopped basin current](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggests preventing rival entry before the marked frontier. Next test whether the extra ternary digits beyond 13 exclude competitors through a growing return budget. No unrestricted Collatz, global maximal gain, or P5 claim.
