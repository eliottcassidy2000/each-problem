# A Walsh layer has one size mode, with square-root spare slots

Cauchy transfer 512, [kind-pasteur S105d](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855). The archive's extrapolated 1/4 variance ratio at n=7 is false: the exact ratio is 131/504. The nonnegative layers explain the correction without an extrapolated quadratic.

Let H be the Hamilton-path count of a uniformly random n-vertex tournament, normalized by its mean. With x=n-2j>=1, the degree-2j Walsh energy is
```
E_(2j)(n) = P_j(x)/(n)_(2j),
P_j(x)=sum_{c=1}^j 2^c binom(j-1,c-1) binom(x,c).
```
Here (n)_r is a falling factorial. This follows from the even-path support rule: a union of c vertex-disjoint nonempty even-length paths has coefficient in absolute value 2^c/(n)_(2j), and there are (n)_(2j+c) binom(j-1,c-1)/(2^c c!) such supports. Any other support has zero coefficient, by reversal of an odd-length block or inability to embed it in an ordering. In particular E4=2(n-4)^2/(n)_4 and E6=[4x^3+2x]/[3(n)_6]. At n=7 the three positive layers are 5/21, 3/140, 1/2520.

## New theorem
For each fixed j, as n grows from 2j+1, E_(2j) increases strictly up to one maximum, with at most two adjacent equal maxima, then decreases strictly. The maximizing indices satisfy
```
n = 2j + (1+o(1)) sqrt(2j)  as j -> infinity.
```
This concerns one layer, not the whole variance or the deterministic Hamilton high-degree tail.

**Proof of the unique change.** Put a_c=2^c binom(j-1,c-1) for 1<=c<=j and a_0=a_(j+1)=0. The sign of the successive energy difference at x is the sign of
```
D_j(x)=(x+1)P_j(x+1)-(x+2j+1)P_j(x).
```
Expand in the binomial basis using (x+1)binom(x,c-1)=c[binom(x,c)+binom(x,c-1)]:
```
D_j(x)=sum_{c=0}^j b_c binom(x,c),
b_0=2,
b_c/a_c = 2j/c - c - 2  (1<=c<=j).
```
The coefficients have a single sign change (zeros allowed) from positive to negative. Let r be the first negative index. For x<r, D is positive. For x>=r divide by binom(x,r). For c<r the ratio binom(x,c)/binom(x,r) strictly decreases with x, for c>r it is nondecreasing (zero before it enters) and for c=r it is constant. The positive b_0 supplies strict decrease. Thus there is at most one zero, and D eventually negative since b_j<0 is the leading coefficient. This yields the assertion, including the possibility that the first admissible size is already the maximum. In fact all individual summands of E decrease (non-strictly) for x+1>=2j, by their direct consecutive ratio (x+1)^2/[(x+1-c)(x+2j+1)].

**Square-root asymptotic.** For any fixed eps in (0,1), at x=floor((1-eps)sqrt(2j)), all coefficients through x are positive for sufficiently large j. At x=ceil((1+eps)sqrt(2j))<=j let w_c=a_c binom(x,c). The top contribution b_x binom(x,x) equals w_x(2j/x-x-2), which is negative of order sqrt(j)w_x. Only c<=sqrt(2j) can give positive terms. For 1<=c<x,
```
w_(c-1)/w_c = c(c-1)/[2(j-c+1)(x-c+1)] <= lambda/(x-c+1)
lambda=x(x-1)/[2(j-x+1)]=O(1).
```
Hence w_(x-d)/w_x <= lambda^d/d!, and every positive term has d>=eps sqrt(2j)-O(1). Its factor b_c/a_c is at most 2j. The resulting Poisson-series tail is o(sqrt(j)); the separate constant b_0=2 is also o(sqrt(j)w_x). Thus D<0 there. Sending eps to zero and using the single crossing proves the mode asymptotic.

## Replay
Exact integer arithmetic evaluated D for j=1..100, x=1..2j+2: 10,300 sign checks, with a zero only at j=1,x=1. No all-order classification of equality beyond the two-adjacent-max theorem is claimed. First maximizing n for j=1..10: 3,6,9,11,14,16,18,20,23,25. For j=100 the maximizing n=215.
```js
const C=(n,k)=>{if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
const P=(j,x)=>{let s=0n;for(let c=1;c<=Math.min(j,x);c++)s+=2n**BigInt(c)*C(j-1,c-1)*C(x,c);return s};
for(let j=1;j<=100;j++){let neg=false;for(let x=1;x<=2*j+2;x++){
  let d=BigInt(x+1)*P(j,x+1)-BigInt(x+2*j+1)*P(j,x);
  if(neg&&d>=0n)throw Error("crossing");if(d<0n)neg=true;
}}
```

Archive lenses: [long-direction Gilbreath Laguerre ladder](https://github.com/eliottcassidy2000/math/commit/f7e095230e43812ab4ff72d8a67c9020d2351741) distinguishes a dominant rung and suppressed spectrum; [quota absorption Laguerre law](https://github.com/eliottcassidy2000/math/commit/665b155d41edb9ddbda7ea8afe0b3a45ef98dd0f) retains the finite transition before a limit; [signed dyadic seam census](https://github.com/eliottcassidy2000/math/commit/bebfc0c8b6cce5c62dd6a2df9c861316056fa526) separates signed cancellation from unsigned total mass. The [peer skew-difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) exhibits another binomial transform with parity-controlled first differences: here it is a literal sign-change transform, not a moment coincidence.

Next: center at x=sqrt(2j)+O(1), and determine the exact integer cutoff and all ties via the top-binomial deficit distribution.
