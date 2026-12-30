# A three-prime cyclic obstruction at a primitive pinch

The [unit monodromy](https://github.com/eliottcassidy2000/proven-conjectures/commit/5aca7ca049b29b62048ccb034463cc9b2c0c84b6) indexes pinch constraints by reduced denominators. We exhibit a strict failure of pairwise testing even when each of the three extra rows observes exactly two of three different prime coordinates, and every pair retains the named pinch.

Use five distinct speeds {1,59,5,3,8}, the pinch sum C=60 for {1,59}, and clearance 1/5. For unit m modulo 60 up to sign let U={1,7,11,13,17,19,23,29}. Write a test as the set of m for which 5 min(vm mod 60, 60−(vm mod 60))>=60. The exact masks are:

| speeds | modulus of the reduced test | mask |
|---|---:|---|
| 1,59 | 60 | 13,17,19,23,29 |
| 5 | 12=4·3 | 7,17,19,29 |
| 3 | 20=4·5 | 7,11,13,29 |
| 8 | 15=3·5 | 11,13,17,19 |

After imposing the pinch, the three pair masks are {29}, {13}, {17,19}, respectively for pairs (5,3), (3,8), (8,5), but the triple mask is empty. At the nonprimitive times 27/60 and 28/60 all five runners pass the same threshold. This is not an LRC counterexample.

## Exact one-coordinate repair

Use the global sign to impose m=1 mod 3 on the unit group. This gauge selects exactly one unit in each sign pair. The speed-5 test now permits only m=3 mod 4; the speed-8 test permits only m in {3,4} mod 5. With m=3 mod 4, the speed-3 test permits only m in {1,2} mod 5. Thus the full three-factor product is zero even before imposing the pinch row. Exact separator passing conditions first on m mod 3, then multiplies the two resulting unary masks against the retained (mod 4, mod 5) matrix. Pairwise averaging loses this test. For any C with three primary coordinates and pair scopes {A,B},{A,C},{B,C}, condition on A=a, retain the B,C matrix, and sum the pointwise product of all three factors (and any pinch factor, if needed) over B,C. Averaging over a then counts success by CRT. No independence between the two unfixed coordinates under the pair factor is assumed.

## Bounded minimality in the three-prime support model

Only C=30,42 have exactly three distinct prime divisors and are below 60. At each, testing all speed representatives 1<=v<C/2 suffices since clearance is sign invariant and any speed may be reduced modulo C. The following exact code excludes a pairwise-but-not-joint obstruction among the three pair scopes even before adding the pinch row, in the sense that each of the earlier three-row families with all three pair intersections nonempty already has nonempty triple intersection. It also tests the stronger requirement that the named pinch be kept: every possible pinch {a,C−a} with four/all distinct comparisons is checked. Neither minimality assertion ranges over the two-prime case.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for (const [C,P] of [[30,[2,3,5]],[42,[2,3,7]]]) {
  const U=Array.from({length:Math.floor((C-1)/2)},(_,i)=>i+1)
    .filter(u=>gcd(C,u)===1);
  const masks={}, tests={};
  for(let v=1;v<C/2;v++) {
    let s=C/gcd(C,v), S=P.reduce((z,p,i)=>z|((s%p===0?1:0)<<i),0);
    tests[v]=U.reduce((z,u,i)=>{
      let r=u*v%C;
      return z|(5*Math.min(r,C-r)>=C?1<<i:0);
    },0);
    (masks[S]??=[]).push(v);
  }
  const fails=(x,y,z)=>!!((x&y)&&(y&z)&&(z&x)&&!(x&y&z));
  for(const a of masks[3]) for(const b of masks[5]) for(const c of masks[6]){
    const [x,y,z]=[tests[a],tests[b],tests[c]];
    if(fails(x,y,z)) throw Error("unanchored obstruction");
    for(let d=1;d<C/2;d++) if(d!==a&&d!==b&&d!==c) {
      const w=tests[d];
      if(fails(x&w,y&w,z&w)) throw Error("anchored obstruction");
    }
  }
}
```
