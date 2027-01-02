# In the actual 2^200 predecessor box, five or more possible class marks are excluded

A physical reduction of the [signed-class rank-three screen](https://github.com/eliottcassidy2000/each-problem/commit/538a2a482676f38c940006e0d5a80d06b392c5e3) and the [imaginary-quadratic Thue chart](https://github.com/eliottcassidy2000/each-problem/commit/21082a0f8005724b965c3eaf042d0b9a87c26aae). It does not address the majority of non-perfect-power starts, does not prove #366, and is an external exact finite check, not a new Lean kernel replay.

The actual [predecessor box](https://github.com/eliottcassidy2000/each-problem/blob/51a92b9ee16d48421296803892153d78bf4bda19/erdos-366/lagrange-stratified-replay-and-eight-final-residuals.md) is positive x,y,z, yz squarefree, N=x^3 y^4 z^5>1, x^6 y^11 z^16<=2^200. If N-1=d u² is powerful (d squarefree, d|u), the quadratic ideal norm construction requires the cube class of A=RCE² in K=Q(sqrt(-d)). Each odd prime of yz contributes at most one nonzero signed direction, regardless of its exponent class (1 or 2). At 2:
* If N odd, no 2 mark.
* If N even, d=7 mod8 and the split valuations of gamma are (1,e-1). The A-part is (2)P_high if e=0 mod3, P_low if e=1 mod3, and (2) if e=2 mod3. The last is rational principal and contributes NO class direction.
Thus the number of POTENTIAL nonzero class marks is the number of odd prime factors of yz, plus one if x even with yz odd, or if y even. This upper bound is independent of class-group arithmetic; principal-class factors or repeated directions can reduce it further.

## Absolute mark cap and exact finite enumeration

From the weighted box, yz<=floor(2^(200/11))=297353. The smallest product of seven different primes is 510510, ruling out seven from yz. When x is even the sharpened cap is floor(2^(194/11))=203739, below the smallest product of six odd primes (255255), so one more 2-direction still cannot reach seven. Hence every term has at most SIX potential class marks.

For m=5,6 enumerate these four disjoint cases:
- A: N odd, yz product of m odd primes, x odd.
- B: yz odd, x even, yz product of m-1 odd primes.
- C: y even, yz product of m primes including 2, x arbitrary.
- D: z even (therefore 2 contributes no direction), yz product of m+1 primes including 2, x arbitrary.
For each such prime support enumerate all assignments to y,z satisfying the case, then every x of appropriate parity up to the exact integer sixth-root bound. D at m=6 is absolutely impossible.

The counts and exact powerful-predecessor tests are:

|m|case|support sets|coefficient rows|triples|rejected valuation one|rejected residual square/cube|
|---:|:---|---:|---:|---:|---:|---:|
|6|A|2|2|2|2|0|
|6|B|287|692|2508|1809|699|
|6|C|171|384|1180|892|288|
|5|A|526|1334|3412|2993|419|
|5|B|5068|12794|285960|215642|70318|
|5|C|3404|8641|156782|118566|38216|
|5|D|171|203|533|389|144|

Total 450,377 distinct triples, 340,293 valuation-one rejections and 110,084 residual rejections, none remain. Trial comparisons 475,516,183; largest trial prime 126397. The two runs used exact BigInt division, powers and integer roots.

The residual test is exact: for b=N-1, repeatedly strip prime divisors in increasing order. Once p^5>b for the next unprocessed prime p, the remaining b (if powerful) has at most four prime factors with multiplicities, each exponent >=2. It must be a square or cube, including b=1. Rejecting neither-square-nor-cube b is therefore conclusive. The prime sieve through 2^20 is sufficient since N<=2^100 by the weighted box.

Consequently a hypothetical counterexample in the box has at most four potential signed-class marks. The general rank-three projective line tariff and higher-connectivity counterexamples are mathematically interesting but unnecessary for this remaining physical finite box. With at most four marks a coloop excludes a full-support zero sum; if there is no coloop the only further obstruction is the rank-two four-distinct-projective-directions configuration. Indeed for effective nonzero columns with repeats one reduces by the repeated-direction quotient. For four simple columns rank three with no coloop there is exactly one independent relation, and its coordinates are all nonzero; rank four is independent. Rank two with four distinct directions has no signed zero sum. Smaller coloop-free simple banks pass. This reduces *which class configurations must be considered*, not which primitive Thue equations have solutions.

## Complete standalone replay
```js
const T=1n<<200n;
function root(n,k){let l=0n,h=1n<<BigInt(Math.ceil(n.toString(2).length/k)+1);while(h-l>1n){let m=(l+h)>>1n;if(m**BigInt(k)<=n)l=m;else h=m}return l}
const limit=Number(root(T,11)),capEven=Number(root(T/64n,11));
const sieve=new Uint8Array(1048577),pr=[];for(let p=2;p<sieve.length;p++)if(!sieve[p]){pr.push(p);if(p*p<sieve.length)for(let j=p*p;j<sieve.length;j+=p)sieve[j]=1}
const ps=pr.map(p=>[BigInt(p),BigInt(p)**5n]);
function rec(list,start,n,P,cap,out){if(!n){out.push(list);return}for(let i=start;i<pr.length;i++){let p=pr[i];if(p**n>cap/P)break;rec(list.concat(p),i+1,n-1,P*p,cap,out);}}
let checks=0,maxP=0n;
for(let m of [6,5]){
 let groups={A:[],B:[],C:[],D:[]};rec([],1,m,1,limit,groups.A);rec([],1,m-1,1,capEven,groups.B);rec([2],1,m-1,2,limit,groups.C);rec([2],1,m,2,limit,groups.D);
 for(let[type,sets]of Object.entries(groups)){let count=0,rows=0,direct=0,residual=0,pass=0;
  for(let P of sets){let u=P.reduce((a,b)=>a*BigInt(b),1n);
   for(let mask=0;mask<(1<<P.length);mask++){if(type==="C"&&(mask&1)||type==="D"&&!(mask&1))continue;
    let z=P.reduce((a,b,i)=>mask>>i&1?a*BigInt(b):a,1n),y=u/z;let W=y**11n*z**16n;if(W>T)continue;
    let X=Number(root(T/W,6));if(type==="B"&&X<2)continue;rows++;
    let C=y**4n*z**5n;
    for(let x=type==="B"?2:1;x<=X;x+=type==="A"||type==="B"?2:1){let N=BigInt(x)**3n*C,b=N-1n;count++;let failed=false;
      for(let[p,p5]of ps){if(p5>b)break;checks++;if(p>maxP)maxP=p;if(b%p!==0n)continue;let e=0;while(b%p===0n){b/=p;e++}if(e===1){direct++;failed=true;break}}
      if(failed)continue;let s=root(b,2),c=root(b,3);if(s*s===b||c*c*c===b){pass++;console.log("unresolved",m,type,x,y,z,N,b)}else residual++;
    }
   }
  }console.log({m,type,supports:sets.length,rows,count,direct,residual,pass});
 }
}
console.log({checks,maxP:String(maxP)});
```

Three archive lenses: [weighted higher-full core count](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/erdos-higher-full-retained-fraction-uniform-count.md) keeps the true exponent budget; [marked remainder-support refinement](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/erdos935-higher-full-marked-remainder-support-refinement.md) classifies the actual exponent support before counting; [superlinear same-pair return gap](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/erdos-higher-full-superlinear-return-gap.md) distinguishes a fixed named coefficient pair from varying rows. This physical count is a finite scope, not a restriction on the class group of every imaginary quadratic field.