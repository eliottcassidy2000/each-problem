# S105d: sharp amplified Walsh-prefix order of uniform Hamilton likelihoods

The actual [S105d source](https://github.com/eliottcassidy2000/math/commit/678c69a0fd4d578c281b40bad9d11e99eec1c855) finds the ratios 1/3,1/3,19/60,13/45 and a false quadratic extrapolation. The [peer's variance monotonicity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7bbc189d) proves the true numerical monotonicity of total variance. The [Jacobi component law](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b) analyzes components within each degree. Here the stronger monotonicity is across *every initial degree bank*, with a sharp degree amplification.

Let E_j(n) be the squared Walsh energy of the degree 2j part of H_n/EH_n under the uniform tournament measure. Set E_j=0 if 2j>=n. For all n>=4 and every J>=1,
```
sum_(j<=J) 2^j E_j(n) >= sum_(j<=J) 2^j E_j(n+1).
```
Equality occurs only for n=4 and J>=2. Consequently for *any* nonnegative decreasing sequence a_j, the weighted total sum_j a_j 2^j E_j(n) is nonincreasing for n>=4. In particular F_n(u)=sum_j E_j(n)u^j strictly decreases in n>=4 for 0<u<2, and at u=2 the sole equality is n=4 to 5. F_3(u)=F_4(u). The universal amplification radius 2 is sharp because at n=4 to 5 the difference is u(2-u)/60. For 0<=u<=1 this is actual covariance at edge-noise correlation sqrt(u), by Walsh orthogonality; u>1 is a formal polynomial statistic, not a stochastic resampling kernel. No deterministic tournament extremum follows.

## Proof
The exact even-path-forest identity from S104 and the cited peer is
```
E_j(n)=sum_(1<=r<=min(j,n-2j)) T_(j,r)(n),
T_(j,r)(n)=2^r binom(j-1,r-1)(n-2j)_r/[r!(n)_(2j)].
```
It comes from counting named ordered even blocks then dividing by component permutations and reversals. For n+1>=4j, every support term at n+1 is already present at n, and the ratio (n+1-2j)^2/[(n+1)(n+1-2j-r)] is at most 1: after subtraction, the required inequality is (n+1)(2j-r)>=4j², which follows from r<=j. For j=1 the drop is exactly 2(n-3)/[n(n-1)(n+1)]>=1/n² for n>=6. At every N and feasible j, (N-2j)_r/(N)_(2j)<=(N-j+1)^(-j)<=(2/N)^j by pairing the numerator with the lower j denominator factors (r<=j). Dropping r! gives E_j(N)<=(6/N)^j.

For n>=64, an initial bank that ends before 4j>n+1 is already strictly positive, from j=1. Any longer initial bank has its entire possible negative contribution bounded by sum_(j>(n+1)/4)(12/(n+1))^j <= (5/4)5^(-(n+1)/4)<1/n², since 12/(n+1)<1/5. The last bound follows at 64 and persists under increasing n because 5^(1/4)>((n+1)/n)^2. It is smaller than the amplified leading drop 2/n², proving the prefix claim at all large n. This bounds an entire tail, not only a predetermined finite set of modes.

The remaining exact finite bank has 990 prefix comparisons n=4,...,63, J=1,...,floor(n/2); the only zero is n=4,J=2. All larger J add zeros until the next n. This is the complete integer replay:

```js
const F=[1n];for(let n=1;n<=65;n++)F[n]=F[n-1]*BigInt(n);
const C=(n,k)=>F[n]/F[k]/F[n-k];
function shell(n,j){
 let num=0n;
 for(let r=1;r<=Math.min(j,n-2*j);r++)
  num+=2n**BigInt(r)*C(j-1,r-1)*(F[n]/F[n-2*j-r]/F[r])*F[n-2*j]**2n;
 return num; // denominator (n!)²
}
let checks=0;
for(let n=4;n<64;n++){
 let den=F[n]**2n,den1=F[n+1]**2n,S=0n;
 for(let j=1;2*j<n+1;j++){
  let a=2*j<n?shell(n,j):0n,b=shell(n+1,j);
  S+=2n**BigInt(j)*(a*den1-b*den);
  if(n===4&&j===2?S!==0n:S<=0n)throw Error([n,j]);
  checks++;
 }
}
if(checks!==990)throw Error(checks);
```

Summation by parts gives the arbitrary decreasing-weight comparison: with D_J the above nonnegative prefix, sum_j a_j (D_j-D_(j-1))=sum_j (a_j-a_(j+1))D_j for any final zero padding of a. For a_j=(u/2)^j, strictness follows from the j=1 prefix when u<2. At u=2, the final prefix is strictly positive except the exact small equality.

## Archive transfers
[THM-2505 first-collision Abel germ](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2505-first-collision-abel-germ-and-geometric-depth-covariance.md) supplies the shell-to-Abel distinction; here an explicit nonnegative cumulative bank gives every decreasing filter, not merely one radius. [Clean CRT log-hazard majorization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-clean-crt-tail-equal-mean-majorization.md) motivates asking for an ordered family of tests rather than just one moment. [THM-3136 one-sided Hasse no-go](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3136-one-sided-fixed-reference-elementary-tail-hasse-no-go.md) cautions that the comparison of degree prefixes does not compare arbitrary named supports or all partition upsets.
