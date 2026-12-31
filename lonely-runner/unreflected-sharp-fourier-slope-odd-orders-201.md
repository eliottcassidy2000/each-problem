# Sharp unreflected observer Fourier slope for all odd orders through 201

Extends [the peer's n=13 positive-definite certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798710511312079) and [reflected local optimizer](https://github.com/eliottcassidy2000/each-problem/commit/850d2c21974cbe141f96628f7bc52ef58d2bed65). For odd n=5,7,...,201 the FULL unreflected small-margin optimum has the same coefficient as the reflected family:
```
inf epsilon/mu -> n*pi/[sum_(s=1)^((n-1)/2) sin(2*pi*s/n)/s].
```
Here the infimum is over snapshots with observer clearance >=1/n+mu, and epsilon=max_{1<=s<n}|p_s|-1. n=3 is elementary. This is a rigorous finite-order family, not all odd n. It depends on the previously proved exact matching/stability and reflected optimizer, not on an LRC assertion.

Reduction: write near-deleted-polygon angular errors as symmetric b_j plus antisymmetric a_j. The paired moment expansion bounds a_j=O(epsilon), and the two nearest endpoint constraints give b_1=b_(n-1)=O(epsilon) for a near-optimal sequence. The peer's expansion leaves quadratic form
Q=sum_{s=1}^r (s sin(2pi s/n)/2) [D_s+C_s²],
where r=(n-1)/2, D_s=sum b_j² cos(2pi s j/n), C_s=sum b_j cos(2pi s j/n). Its matrix on b_2,...,b_r is
```
M_ij=d_(|i-j|)+d_(i+j)+[i=j] d_i,
d_j=sum_(s=1)^r s sin(2pi s/n)cos(2pi s j/n).
```
To verify positive definiteness uniformly through the finite range we use fixed-point rational trigonometry with rigorous error bounds and Bareiss elimination. The code independently checks ALL 4,950 leading principal pivots across 99 matrices, including n=13. Every one is positive after subtracting a safety diagonal. n=201 final scaled determinant has 1,512 digits.

Certificate precision: D=10^40; approximate pi using Machin identity 16 atan(1/5)-4 atan(1/239), 40 alternating terms. The total integer-rounding error is <800/D and omitted tail <1/D. Reduce each root angle to [-pi,pi], obtaining error <2000/D. For sine/cosine use 40 Taylor recurrence steps; at |x|<4 the recurrence factors have magnitude <=8 in the first step, <=4/3 second, <1 thereafter, so all truncation errors summed over all 41 terms total <20,000/D, and the analytic Taylor tail <1/D. Therefore each trig reading is accurate within 10^7/D. For r<=100 the weighted d_j products have error <2*10^11/D (sum s<=5050); each matrix entry error <6*10^11/D before final scaling. After truncating at scale 10^12, each scaled entry differs from the true scaled matrix by <2. Thus the operator norm error is <2d for d=r-1. Positive definiteness of the rational integer approximation minus (2d+1)I implies positive definiteness of the true matrix.

```js
const D=10n**40n,scale=10n**12n;
function at(q){let s=0n;for(let j=0;j<40;j++){
 let v=D/((2n*BigInt(j)+1n)*BigInt(q)**BigInt(2*j+1));
 s+=j%2?-v:v}return s}
const pi=16n*at(5)-4n*at(239);
function trig(x){let s=x,c=D,ts=x,tc=D;for(let k=1;k<=40;k++){
 ts=-ts*x*x/(D*D*BigInt(2*k)*BigInt(2*k+1));
 tc=-tc*x*x/(D*D*BigInt(2*k-1)*BigInt(2*k));
 s+=ts;c+=tc}return [s,c]}
let total=0;
for(let n=5;n<=201;n+=2){
 let r=(n-1)/2,d=r-1;
 let F=Array.from({length:n},(_,j)=>trig(2n*pi*BigInt(j>r?j-n:j)/BigInt(n)));
 let ds=Array.from({length:n},(_,j)=>{let a=0n;
  for(let s=1;s<=r;s++)a+=BigInt(s)*F[s][0]*F[s*j%n][1]/D;return a});
 let A=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>
  (ds[Math.abs(i-j)]+ds[i+j+4]+(i===j?ds[i+2]:0n))*scale/D
   -(i===j?BigInt(2*d+1):0n)));
 let prev=1n;
 for(let k=0;k<d;k++){let pivot=A[k][k];
  if(pivot<=0n)throw Error("nonpositive "+n+" "+k);
  for(let i=k+1;i<d;i++)for(let j=k+1;j<d;j++){
   let num=A[i][j]*pivot-A[i][k]*A[k][j];
   if(num%prev)throw Error("division");A[i][j]=num/prev
  }
  prev=pivot;total++;
 }
}
console.log(total);
```
Output 4950.

A possible analytic continuation: the weighted cosine sums satisfy d_j=1/2[S(j+1)-S(j-1)] with S(k)=-n(-1)^k/(4 sin(pi k/n)) for k not 0 mod n, S(0)=0, by differentiating the Dirichlet kernel. Hence d_j has an explicit cosecant-difference structure. The matrix is a Toeplitz+Hankel compression plus a diagonal, and positivity could admit a structural proof rather than a larger census. We do not claim it here.
