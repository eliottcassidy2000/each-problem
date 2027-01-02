# Named transfer 814: composite denominators in the first Farey gap

Source: [KPS 2026-07-06 S38](https://github.com/eliottcassidy2000/math/commit/6715e16ed2c4f01f5f1e3be41f115adcc88b86c9), actual [reflection](https://github.com/eliottcassidy2000/math/blob/6715e16ed2c4f01f5f1e3be41f115adcc88b86c9/07-reflections/the-arithmetic-is-the-root-the-ladder-is-the-witness-kps-S38.md) and both arithmetic scripts/output. The archived experiments tested the proposed universal family only through N=16, and treated primality of 3N+2 as a possible necessary condition beyond that family. This necessary condition is false. Credit the independent [Littlewood all-multiplier theorem](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786); its b=3 specialization already implies the following result. Here we make the composite obstruction and exact denominator conductor explicit, with an independent proof and replay.

## Theorem

Write m=N-1, F_m={1,...,m-1,m+1,3m}, and M(F)=max_t min_{v in F} ||vt||. For m>=7,

- if m odd, M=3/(3m+2);
- if m even and 3 does not divide m, M=1/(m+1);
- if 6 divides m but 5 does not, M=3/(3m+5);
- if 30 divides m, M=1/(m+2).

Thus the family realizes the strict first-gap mediant 3/(3N+2) exactly on m=6r, 5∤r, including m=6 by direct computation. Its denominator set is exactly q=18r+5 with r>=1 and 5∤r. There is no primality requirement: m=24 gives N=25, q=77=7*11, and the maximum is attained at t=16/77. This is a counterexample to the archived global prime-only necessity (not merely to sufficiency within one family). It does not decide the particular N=12 gap.

## Independent Farey argument

For h>1/(m+2), the first m-1 speeds confine t, modulo 1, to a Farey interval of order m-1 with adjacent fractions a/b<c/d and bc-ad=1. Adjacent denominators have b+d>=m. In the open interval, the core minimum equals min(bt-a,c-dt). To prove the lower as well as upper equality, represent every integer pair (r,i), 1<=i<=m-1, in the unimodular basis (a,b),(c,d). No fraction r/i lies strictly inside the interval. If r/i is strictly to the left, the second coefficient is negative and the first positive (since i>0), so it contributes at least the stated minimum. The right case is symmetric, and fractions equal to endpoints are positive integer multiples. Write q=b+d and t0=(a+c)/q. The core peak is 1/q at t0; the two one-sided decay slopes are b and d. Hence q=m or m+1. In the latter case the speed m+1 has phase zero at t0 and safety requires |t-t0|>=h/(m+1). The core bound then gives h<=1/(m+1+min(b,d))<=1/(m+2), impossible.

Now q=m. The speed 3m forces |t-t0|>=h/(3m); on the chosen side with slope j, h<=3/(3m+j). For j>=2, necessarily gcd(j,m)=1. To exceed 1/(m+2), j<=5. If j=1, reflect the interval so t0=1/m and the left slope is 1. On the left t>=h, so (m+1)t-1> -h (since h>1/(m+2)), and (m+1)t-1<=1/m<1/2. Safety forces (m+1)t-1>=h. Using t<=1/m-h/(3m) yields h<=3/(4m+1)<=1/(m+2) for m>=5. The right slope m-1>=6 also cannot exceed the floor for m>=7. This leaves precisely the least available unit j=2,3,5, or no eligible unit in the 30-divisible case.

Conversely the adjacent fractions with denominators j,m-j exist, with mediant t0=u/m, ju=1 mod m, and the left slope j. At t=t0-h/(3m), h=3/(3m+j), the core reaches h and the multiplier distance is h. The distance of t0 to an integer is at least (m-1)/(jm), since ju≡1 mod m and j>=2. The speed m+1 at the shifted time therefore has distance at least (m-1)/(jm)-(m+1)h/(3m)>=h, since (m-1)(3m+j)>=j(4m+1) for every m>=7 and j in {2,3,5}. Thus the bound is attained. Independently the floor is always attained or exceeded at t=1/(m+2): all speeds have nonzero residues, since 3m≡-6 mod (m+2). In the 30-divisible case this is the exact maximum. The small cases m=4,5,6 have exact values 1/5,3/17,3/23.

## Arbitrary composite complexity, not just one composite

Every integer D>=1 coprime to 30 can divide a realized mediant denominator: choose q≡5 mod18, q≡1 mod5, q≡0 mod D by CRT (D is also coprime to 18). There are infinitely many such q, and q>D guarantees composite when D>1. In particular arbitrarily many distinct prescribed prime factors >=7, with arbitrary prescribed powers, can be forced simultaneously. An exact two-prime smooth ladder is q=77^(6s+1), s>=0, since 77≡5 mod18 and 5^6≡1 mod18. These are composite at every rung. The single-prime ladder q=11^(6s+5) also works: 11^5≡5 mod18. The first example in our family is m=24, not a claim of minimality over arbitrary speed sets. This is stronger than a finite counterexample to the prime-only obstruction; the correct marked register here is a small coprime slope, not prime factor count.

## Exact reproducible check

The polygonal minimum has a positive peak on a rational time of reduced denominator <=2 max F: at a kink or where two opposite signed linear slopes meet. Scan all such rational times on the half circle. The following integer-only JavaScript replay tested m=4..100, all 97 rows, zero failures; witnesses m=24,30,72: (3/77,16/77), (1/32,1/32), (3/221,89/221).

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let m=4;m<=100;m++){
  const v=[...Array.from({length:m-1},(_,i)=>i+1),m+1,3*m];
  let bn=0,bd=1,ba=0,bq=1;
  for(let q=2;q<=6*m;q++)for(let a=1;a<=q/2;a++){
    if(gcd(a,q)>1)continue;
    let h=q;
    for(const x of v){
      const r=x*a%q;
      h=Math.min(h,r,q-r);
      if(h*bd<=bn*q)break;
    }
    if(h*bd>bn*q){bn=h;bd=q;ba=a;bq=q;}
  }
  let j=[2,3,4,5].find(j=>gcd(m,j)===1);
  let [p,q]=j?[3,3*m+j]:[1,m+2];
  if(m===4)[p,q]=[1,5];
  if(bn*q!==p*bd)throw Error(m);
}
```

## Source lenses and scope

- [Smith residue-tree carry](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005): the first unbalanced level rather than a scalar determinant governs the obstruction. Here the first available coprime slope rather than the radical governs the peak.
- [Primitive-ratio row tariff](https://github.com/eliottcassidy2000/math/commit/3b99c9b7b035eb3e504d85c860bd09127450eb78): exact local coprimality and size conditions can replace a crude prime/factor heuristic.
- [Pell seed isometry on four marked clock fibers](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c): CRT permits local prescribed phases without asserting a global square. Here CRT forces the mediant denominator factors while the already proved peak construction supplies the physical witness.
- [Littlewood prime-grid phase classifier](https://github.com/eliottcassidy2000/each-problem/commit/72c119977fd883d384d813db12b657559f72af5f): distinguishes a grid obstruction from the actual continuous maximum, complementary to this composite denominator family.

This provides an archived hypothesis refutation plus an exact infinite construction. It does not imply the unrestricted Lonely Runner conjecture, N=12 first-gap emptiness, or the order-3 residual absence claimed only for selected AP-based ladders in S38.
