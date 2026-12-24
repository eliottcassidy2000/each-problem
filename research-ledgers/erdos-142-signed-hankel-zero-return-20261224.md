# Erdős 142 — Integer blocker law: an exact adaptive signed-moment certificate

[Peer's zero-return separation](https://github.com/eliottcassidy2000/each-problem/commit/4a9ee26b236fdece6ac008a1c2a2c3317e281ede) shows that negative-only frequencies can lose an actual zero. Here is a discrete alternative to optimizing Chebyshev on the signed Fourier bank: recover the literal integer blocker histogram when it has low Hankel rank, and turn its positive atoms into a valid zero-mass dual.

For C shielded from exterior B at shifts ±t, let Y(t)=T(t)+T(-t) be the unnormalized literal exterior two-sided blocker count (sum over all candidates in C; count each ordinary 3-AP with two distinct B sites once at its completing site). Thus Y(t) is a nonnegative integer on 1<=t<=H. Use positive integer Fejér weights w_t=H+1-t. Write moments M_j=Σ w_t Y(t)^j. The signed bank evaluates these by its convolution powers; all time-side weights are positive. Subtract the time-zero contribution before using the moment matrix. No spectral sign truncation.

If there are r distinct count levels λ_i among the H sites with respective positive integer masses m_i, then the Hankel matrix K_d=(M_{i+j})_{0<=i,j<d}=V diag(m_i) V^T has rank min(d,r). Its principal determinant is strictly positive through d=r, and zero at d=r+1. Hence moments through order 2r determine this adaptive stopping condition exactly. Solve
`K_r (f_0,...,f_{r-1})^T=-(M_r,...,M_{2r-1})^T`.
The monic polynomial F(x)=x^r+Σ f_i x^i vanishes on every λ_i: Vandermonde invertibility and m_i>0 imply this from the r equations. The roots are nonnegative integers; Vandermonde inversion from M0..M_{r-1} gives their actual positive masses. In particular M(0) is recovered, not just a real interval moment bound. A candidate support need not be trusted until the positive Hankel rank test is performed.

There is also a lower-degree **direct dual** for zero mass, independently valid on all nonnegative integer data:
`Q(x)=(1-x) product_{s in S\{1}} (1-x/s)^2`,
where S is any set of positive integer candidate count levels. At x=0 it equals 1; for every positive integer x it is <=0. If S contains all observed positive levels, equality holds at every positive observed x. Thus Σw_t Q(Y(t)) is a certified lower bound on the zero-return mass even before proving rank, and becomes exact when the roots account for all positive atoms. If zero is present and r is the number of distinct levels, the degree is at most 2r-1, or 2r-3 if 1 is also present. This strictly differs from an interval Chebyshev certificate: consecutive integer levels permit one simple sign-changing root and squared roots at named levels.

For a cheap threshold K>=0 a weaker but valid generic extension is (1-x/(K+1)) times squared factors (1-x/s)^2 for named s>K+1. For 0<=x<=K all factors lie in [0,1]; for integer x>K the polynomial is nonpositive. This certifies cheap mass from the signed moments without needing any signed-frequency positivity or small negative tail. It need not be exact for multiple levels <=K.

## Actual maximum-set controls

Re-enumerated all maximum 3-AP-free subsets of [0,N) for even N=18..30 with a left-to-right DFS: include x only if not the later endpoint of an AP with the two existing sites; each inclusion sets future forbidden sites 2x-a. Counts (size,number)=(8,97),(9,2),(9,62),(10,2),(11,2),(11,36),(12,1), total 202. For each marked singleton c in the maximum and H=2..floor(N/4) contained wholly within [0,N), take B=A\\[c-H,c+H]. Compute Y(t) by unordered B-pair completions (midpoint, two extrapolations).
- 4192 marked shields total; 2220 have a zero-blocker shift and 190 have only zero-blocker shifts.
- 2620 have r<H, so the count-law Hankel rank is strictly smaller than the number of shifts. Ranks 1..5 occur; H<=7.
- Example A={0,1,3,4,9,10,12,13}, c=3,H=3, B={9,10,12,13}: Y=(0,1,1), weights (3,2,1); M0=6 and every M_j=3 for j>=1. The exact dual Q=1-x gives zero mass 3 with one moment. This is not the all-zero fixture.
- The earlier A={0,2,6,8,9,11,15,17}, c=8,H=3 has r=1 and all Y=0, consistent with peer's raw zero observation.

These are actual finite maximum sets but the shield discards interior points; zero raw blockers do not assert a profitable exchange. In large shells r or the moment accuracy may grow. The new reduction targets the *number of attained literal blocker levels*, whereas the old negative bank rank targeted the number of retained frequencies. Neither signed mean nor fixed-length asymptotic follows.

## Replay pseudocode
```js
function countF(x,B){let c=0;for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){let a=B[i],b=B[j];if(a+b===2*x)c++;if(2*a-b===x)c++;if(2*b-a===x)c++}return c}
for (let N of [18,20,22,24,26,28,30]) {
 let best=0,A=[],res=[];
 function rec(i,forb){
  if(A.length+N-i<best)return;
  if(i===N){if(A.length>best){best=A.length;res=[]}if(A.length===best)res.push(A.slice());return}
  if(!(forb>>i&1)){let f=forb;for(let a of A){let z=2*i-a;if(z<N)f|=1<<z}A.push(i);rec(i+1,f);A.pop()}
  rec(i+1,forb)
 }
 rec(0,0);
 for(let a of res)for(let c of a)for(let H=2;H<=Math.floor(N/4);H++){
  if(c-H<0||c+H>=N)continue;
  let B=a.filter(x=>Math.abs(x-c)>H), Y=[];
  for(let t=1;t<=H;t++)Y.push(countF(c-t,B)+countF(c+t,B));
  // rank=number of distinct integer count levels by the positive Vandermonde factorization
  let rank=new Set(Y).size;
 }
}
```
