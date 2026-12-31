# S612b transfer — complete ALL-ORDER, ALL-HEIGHT classification of single AP replacements

**The lower-half gap is closed.** Read [S612b's actual finite conjecture/census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_single_swap_classification_s612b.py). Its claim that only the original doubling family and two reflection sporadics exist is true only in its bounded census, not in general. We now have the exact true all-order classification, including every replacement height.

## Theorem
For n>=4, 1<=a<n, b>=n put V=({1,...,n-1} minus {a}) union {b}. Every such bank has M(V)>=1/n. Its tight cases are exactly:

1. The lower-half exceptions (n,a,b)=(5,2,7),(6,2,9).
2. Upper-half a>=ceil(n/2), with b=ell*a, ell>=2, r=n-a, and
       ell*r < w_* := min_{1<=c<a, gcd(c,a)=1} (c + a*1[c<r]).
   No equality case ell*r=w_* is possible in this lane.

Every other replacement is STRICT (M>1/n). The upper-half exact radius and witness set are given in [S610](https://github.com/eliottcassidy2000/each-problem/commit/c1ac9cb04a41b508f8af94111ca41c09690a7bf2). In particular the familiar n-2 doubling with even n is tight iff 3|(2n-1), but infinitely many other tight families exist. For example (n,a,b)=(32,30,90) has r=2, w_*=7 and ell*r=6; (33,30,60) has r=3, w_*=7. Thus the exact bounded archive result does not extrapolate to its asserted family list.

The upper-half proof and the case a=1 are already complete in S610 and [S612](https://github.com/eliottcassidy2000/each-problem/commit/40783153b1d1acd427078c6318674317b3c8a015). We prove the remaining lane 2<=a<n/2 below.

## Lower-half proof

Put h=1/n, r=n-a, lambda=b/a, s=n-2a>=1. The exact S612 positive-side strict-core intervals are

    t=(k+epsilon)/a,   gcd(k,a)=1,
    h/2 < epsilon < min(h, r/(n W(k))),
    W(k)=max{1<=w<n : wk=-1 mod a}.

Each of these intervals has positive length. They come from the original AP obstruction, the exact first-cell phases, and the lower constraint from the surviving speed 2a; no residue-to-continuum assumption remains. At the common lower endpoint epsilon=h/2 all other guard distances are strictly safe except possibly 2a, whose clearance increases immediately into the interval. The new runner has phase b*k/a+lambda/(2n) mod1. If it is strictly safe at that lower endpoint, a small positive perturbation makes the whole bank strict.

For later use the S612 corridor width gives strict escape whenever

    lambda > 4(n-1)/(n-2a+1) = 4(n-1)/(s+1).

For a chosen k with W=W(k), a sharper sufficient estimate (when W>=r) is

    lambda > 4 W/(2r-W).

When W<=r the width in epsilon is h/2 and lambda>4 suffices. These are just the condition that b times the physical interval length exceeds 2h, the width of a single closed bad tooth. The replacement cannot cover that whole interval irrespective of phase.

### A. Effective denominator d=a/gcd(a,b)>=3
The values b*k/a mod1 as k ranges over units mod a are exactly the unit residues of denominator d, by surjectivity of unit reduction and multiplication by b/gcd(a,b). In particular the two phases at the lower endpoint corresponding to residues +1/d and -1/d differ by circular distance min(2/d,1-2/d).

For d=3 this distance is 1/3>2/n because a>=3 and n>2a>=6. For d>=4 it is 2/d>=2/a>2/n. They cannot both belong to the same closed bad arc of length 2h. Thus at least one new phase is strictly safe, and the lower-endpoint perturbation gives strictness of the full bank.

### B. Effective denominator d=1
Here lambda=ell is an integer >=3 because b>=n>2a. If ell<2n-2, the lower-endpoint phase ell/(2n) is strictly between h and 1-h (no wrap), proving strictness.

For ell>=2n-2 and s>=2, the corridor-width condition holds since 2(n-1)>4(n-1)/(s+1). If s=1, choose k with -k^{-1}=1 mod a. The maximal runner W=a+1=r gives upper endpoint h, and ell>4 suffices (n>=5, so ell>=8). All cases are strict.

### C. Effective denominator d=2
Now a is even and lambda is a half-integer >=5/2. Every unit k maps b*k/a to 1/2. If lambda<n-2, the lower-endpoint phase 1/2+lambda/(2n) lies strictly in (h,1-h), so strictness follows. The case lambda=n-2 is impossible because lambda is half-integral.

Suppose lambda>n-2. For a>=4:
- s=1: choose representative c=1, so W=a+1=r and lambda>n-2>=7>4.
- s=2 or 3: choose unit residue c=a-1>=s. Its maximal representative is W=2a-1. The corridor escape condition is lambda>4W/(2r-W)=4(2a-1)/(2s+1), which is strictly less than n-2=2a+s-2.
- s>=4: generic escape threshold 4(n-1)/(s+1)<=4(n-1)/5<n-2 since n>=8.

For a=2 and n>=7, W equals n-2=r when n is odd, giving threshold 4<n-2. If n is even W=n-1 and the sharp escape threshold is 4(n-1)/(n-3)<n-2 for n>=8. Thus all these cases are strict.

Only a=2,n=5 or 6 remain. For n=5, lambda>3 and escape at lambda>4 leave only b=7. The positive core interval is (11/20,3/5); multiplication by 7 places it inside (77/20,21/5), with no strict-safe points at h=1/5. For n=6, lambda>4 and escape at lambda>20/3 leave b=9,11,13. The positive interval is (13/24,17/30); multiplying by 11 or 13 contains strict-safe phases, while multiplying by 9 gives (117/24,153/30), entirely in the closed bad arc at the integer 5. The reflected intervals behave identically. Both exceptional banks b=7 at n=5 and b=9 at n=6 have the closed witness 1/n because b is not divisible by n. Thus both are tight, and all other lower-half replacements are strict. This completes the theorem.

## Independent exact interval cap replay

The previous [S612 physical sweep](https://github.com/eliottcassidy2000/each-problem/commit/40783153b1d1acd427078c6318674317b3c8a015) compared the exact core rule directly to 8953 actual physical banks. The following independent compiler replay now sweeps the entire finite-height cap for every lower-half deletion 2<=a<n/2 through n=100; beyond the cap escape is proved. It yields exactly the two exceptional triples above over 843051 distinct rows.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checked=0,zero=[];
for(let n=4;n<=100;n++)for(let a=2;2*a<n;a++){
 let r=n-a,units=[];
 for(let k=1;k<a;k++)if(gcd(k,a)===1){
  let w=0;for(let v=1;v<a;v++)if((v*k+1)%a===0){w=v+a*Math.floor((n-1-v)/a);break}
  units.push({k,w});
 }
 let cap=Math.max(n,Math.floor(4*a*(n-1)/(n-2*a+1)));
 for(let b=n;b<=cap;b++){
  let pass=false;
  for(let {k,w} of units){
   let lN=2*n*k+1,lD=2*n*a,uN=n*w*k+Math.min(w,r),uD=n*w*a;
   let xN=b*lN*n-(n-1)*lD,xD=lD*n,yN=b*uN*n-uD,yD=uD*n;
   if(Math.ceil(yN/yD)-Math.floor(xN/xD)-1>0){pass=true;break}
  }
  if(!pass)zero.push({n,a,b});checked++;
 }
}
console.log({checked,zero})
```

This closes the **full stated one-replacement problem**, not the unrestricted lonely-runner conjecture. It supplies a complete correction to the archived finite family list and a genuinely uniform continuum proof. The remaining multi-replacement problems and general LRC14 are separate.
