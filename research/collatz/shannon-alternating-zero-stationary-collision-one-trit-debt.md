# Exact collision debt for the stationary alternating-zero Collatz renewal

The actual renewal and marked clocks used in [the two-clock Fourier theorem](https://github.com/eliottcassidy2000/each-problem/commit/e79133991edab91f3c4293f84f3088d215825309) give a second, entirely real and rational way to study the stationary L² question. This replaces the whole Fourier off-diagonal sum by one named carry bias. It does not assert that the bias is summable.

Let X=1+3Z_3 and G_i(x)=4^{-i}(1+3x/2), i>=0; I has geometric law P(I=i)=(1/4)(3/4)^i. The maps contract 3-adic distances by 1/3, uniformly, so there is a unique stationary probability μ, and its depth n law on X mod 3^(n+1) is computable from exactly n independent clock choices. Write f_n for its density relative to the uniform law on those 3^n cells and L_n=E(f_n²), L_0=1.

## The actual two-history carry

Take independent μ-distributed X,Y. For d in Z and λ in Z_3, define
 C_r(d,λ)=P(4^d X−Y+λ=0 mod 3^(r+1)).
At depth zero C_0(d,λ)=1_{3|λ}. At any r>=1 the same divisibility is necessary, since X,Y,4^d are all 1 mod3. Substitute X=G_I(X'), Y=G_J(Y'), independent. Multiply the difference by 2·4^J and divide by 3 when λ is divisible by 3. This proves the exact recurrence
 C_r(d,λ)=1_{3|λ} E C_(r−1)(d−I+J, (2/3)(4^J λ+4^(d−I+J)−1)).
Here all calculations are in Z_3. In particular L_r=3^r C_r(0,0), because the collision probability is the sum of squares of the stationary cell masses.

Let the carry chain start at (d,λ)=(0,0). Kill it whenever λ is not divisible by3; otherwise transition by the two independently drawn geometric clocks above. Let s_r be the probability of remaining live from time zero through time r−1 inclusive, so s_1=1. Then L_r=3^r s_(r+1). This is a literal two-history identity, not a model with independent phase coordinates. The residual update after stripping a common digit is exactly the source's affine relation.

## One trit is the exact remaining L² debt

For a surviving state write λ=3B and z=d+B mod3. The NEXT state is live precisely when z−I+J=0 mod3. The residue probabilities for I mod3 are (16,12,9)/37. Hence I−J has law (481,444,444)/1369. Conditional on survival through time r−1, write
 b_(r−1)=P(z_(r−1)=0 | live through time r−1)−1/3.
The exact ratio law is
 L_r/L_(r−1)=1+(111/1369)b_(r−1).
Refinement makes L_r nondecreasing by Cauchy, hence every b_j>=0 even though individual states with z≠0 pay negative drift. Consequently μ has an L² density iff Σ_(j>=0)b_j<∞: the product above is bounded exactly in that case, and bounded martingale L² norms are equivalent to an L² limit density. The decomposition gives a single actual conditional trit bias as an equivalent summability target. It does NOT require each possible carry to contract; such a pointwise criterion would have the wrong sign on some states.

There is also an exact shift-mixture description for the next bias. Given d,B and the residue pair i,j (mod3) satisfying survival, put I=i+3I', J=j+3J'. The higher quotients are independent geometric with ratio a³, a=3/4; conditioning on the low residues and survival does not alter them. Write d'=d−I+J and B'=λ'/3. Expand 4^k=(1+3)^k≡1+3k+9 binom(k,2) mod27, valid for negative integer k as well. Then
 z'=d'+B' ≡ d'+ 2(B+d')/3 + 2(JB+binom(d',2)) mod3.
The first two terms are integral on survival, and within the residue pair z' varies by 2(J'−I') mod3. Therefore the next z-law is a mixture of three cyclic translates of the difference of two independent geometric residues with ratio a³. Its centered probabilities are multiples of that kernel's nonzero residue contrast (strictly between 0 and1). The weights of the three shifts still depend on d,B mod9 and on the posterior over live histories. Uniform smoothing of a new trit is not enough to prove that the centered weight of the distinguished shift decays with r. This names the missing coherent carry register precisely.

## Exact replay

For r>=1 write P=3^r, M=3P. The distribution of I mod P is the integer vector w_i=4^(P−1−i)3^i over D_r=4^P−3^P. A depth-r stationary mass vector has common denominator D_1⋯D_r, constructed by literal G_i pushforwards. The carry recursion uses pairs of these integer weights and reduces d mod P, λ mod M, with the child precision divided by three. Compare its integer numerator against the sum of squares of the stationary mass vector's numerators.

```javascript
const mod=(a,m)=>(a%m+m)%m;
let weights=[],pow=[],den=[1n],D=[1n];
for(let r=1;r<=4;r++){let P=3**r,M=3*P;weights[r]=Array.from({length:P},(_,i)=>4n**BigInt(P-1-i)*3n**BigInt(i));den[r]=4n**BigInt(P)-3n**BigInt(P);D[r]=D[r-1]*den[r];pow[r]=[1];for(let i=1;i<P;i++)pow[r].push(4*pow[r][i-1]%M)}
let memo=new Map;function survive(r,d,l){if(l%3)return 0n;if(!r)return 1n;let P=3**r,M=3*P;d=mod(d,P);l=mod(l,M);let key=[r,d,l].join();if(memo.has(key))return memo.get(key);let s=0n;for(let i=0;i<P;i++)for(let j=0;j<P;j++){let dd=mod(d-i+j,P);let ll=2*mod(pow[r][j]*l+pow[r][dd]-1,M)/3;s+=weights[r][i]*weights[r][j]*survive(r-1,dd,ll)}memo.set(key,s);return s}
let p=[1n];for(let r=1;r<=4;r++){let P=3**r,M=3*P,next=Array(P).fill(0n);for(let i=0;i<P;i++)for(let y=0;y<p.length;y++){let x=1+3*y,b=1+3*x*((M+1)/2);let z=mod(pow[r][mod(-i,P)]*b,M);next[(z-1)/3]+=weights[r][i]*p[y]}p=next;let sum=p.reduce((s,x)=>s+x*x,0n);if(survive(r,0,0)!==sum)throw Error("mismatch "+r);console.log(r,Number((3n**BigInt(r)*sum*1000000000n)/(D[r]*D[r]))/1e9)}
```

Executed: L_r=1.054054054, 1.065956999, 1.069532097, 1.070995213 (truncated), with exactly equal integer numerators from both constructions. These finite values do not imply boundedness as r grows. The result is complementary to [Kaczynski's relative posterior dissipation](https://github.com/eliottcassidy2000/each-problem/commit/7c1c479893bbe422587fe75a95b1436a2f3e9ea2), not a claim to have resolved the law's tail.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) (kill at first failure), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) (conditional surviving debt), and [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) (exact finite projection).
