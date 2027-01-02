# Partial Proth clock: exact semiprime discriminant compiler down to fourth-root scale

2027-01-02. Extends [Hadamard's partial clock certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798902357686509) and complements [Heraclitus/Lagrange's second-carry semiprime bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798902435404289). No new prime in the five unresolved Sierpinski lanes is claimed.

## Exact certificate

Let N=k*2^n+1, k odd positive, and suppose an actual modular clock returns
```
A^(k*2^(a-1)) == -1 mod N,
R=2^a >=4, 2a<=n, N <= R^3(R-2).
```
Set K=k*2^(n-2a), and W=floor((K+1)/(R+1)). Then **N is prime if and only if none** of the integers
```
Delta(w)=(Rw)^2-4(K-w),   1<=w<=W
```
is a nonnegative perfect square. A square Delta directly gives a nontrivial factorization, with u=(Rw-sqrt(Delta))/2, v=(Rw+sqrt(Delta))/2 and N=(1+Ru)(1+Rv). The clock uses only a-1 doublings after the initial exponent k; the finite exact bank is of size W~N/R^3, so at the fourth-root threshold it can still be large. No claim of faster runtime for every input.

Proof: the local multiplicative order of A at each prime divisor p of N has exact dyadic valuation a, because A^(k*2^(a-1))=-1 and k is odd. Thus every p is 1 modulo R and every prime factor, repeated with its multiplicity, has form 1+Ru_i with u_i>=1. Since N=1 modulo R^2, sum_i u_i is a multiple of R. If there are exactly three factors, sum u_i>=R and u_1 u_2 u_3>=sum u_i-2>=R-2 (expand (1+x)(1+y)(1+z)). Then N>R^3(R-2), contradiction. Four or more factors give N>R^4, also impossible. Hence a composite N must have exactly two factors counted with multiplicity.

For those factors write u+v=Rw with w>=1. Expanding N gives uv+w=K. Since uv>=u+v-1=Rw-1, we have w<=W; the two integers are the roots of X^2-Rw X+K-w. Conversely a square discriminant in the specified bank gives positive integral u,v: Rw is even, Delta is 0 modulo four, and K-w>0 for every w in the nonempty bank since R>=4. The resulting two factors multiply to N and are both >1. Thus the test is exact, including p=q. When W=0 there is no semiprime, recovering the cube-root exclusion. When n>=3a, K is divisible by R and the square-root test can first screen w by w being a quadratic residue modulo R (use Delta/4 = (Rw/2)^2 +w-K; for a>=2 its first term is divisible by R). Every genuine hit passes this filter.

### Actual strict extension

N=65537, k=1, n=16 has 2^16=-1 mod N, i.e. a=5 and R=32. The old cube-root cutoff does not hold: R^3=32768<N. But N<R^3(R-2), K=64, W=1, and Delta(1)=1024-252=772 is not a square. Thus this clock at depth four proves primality by one small discriminant check. (This is a new certificate route for a known prime, not a new prime.) This example also shows why partial-clock bases need not have Jacobi -1.

For the five actual squarefree k, the second-carry bound N=Omega_k(g^(11/3)) for a semiprime with g=gcd(p-1,q-1) also gives R=O_k(N^(3/11)). That is a distinct asymptotic route to ruling out semiprimes (with explicit constants needed for numerical use); the discriminant compiler does not need squarefreeness or an asymptotic hypothesis.

## Independent exact checks

For odd N<=200001, independently trial-factor every eligible N and check every a satisfying 2a<=n, N<=R^3(R-2), and all factor primes ==1 mod R. 121 cases: 111 prime, 10 semiprime, all exact. In the semiprime cases a square is found. Every prime case has no square. The proof requires an actual minus-one clock to establish the factor congruence; the replay can use direct factor congruence as its independent ground truth.

Also scan the five unresolved actual coefficients k=21181,22699,24737,55459,67607 for n=20,...,512 and bases 2,3,5,7,11,13, over all partial clocks 1<=a<=floor(n/2). 14,790 chains; **no minus-one return**, so no newly certified prime. This finite historic scan does not constrain higher n.

```js
function factor(n){let f=[];for(let p=2;p*p<=n;p+=p===2?1:2)while(n%p===0){f.push(p);n/=p}if(n>1)f.push(n);return f}
let checked=0,P=0,S=0;
for(let N=9;N<=200001;N+=2){let n=0,k=N-1;while(k%2===0){k/=2;n++}if(n<4)continue;let F=factor(N);
 for(let a=2;2*a<=n;a++){let R=2**a;if(N>R**3*(R-2)||F.some(p=>(p-1)%R))continue;
 let K=k*2**(n-2*a),W=Math.floor((K+1)/(R+1)),hit=false;
 for(let w=1;w<=W;w++){let D=(R*w)**2-4*(K-w);if(D>=0&&Math.round(Math.sqrt(D))**2===D)hit=true}
 if((F.length===1)===hit)throw Error("certificate");
 checked++;if(F.length===1)P++;else S++;
 }}
if(checked!==121||P!==111||S!==10)throw Error("census");
function pow(a,e,N){let r=1n;while(e){if(e&1n)r=r*a%N;a=a*a%N;e>>=1n}return r}
let chains=0,hits=0;
for(let k of [21181,22699,24737,55459,67607])for(let n=20;n<=512;n++){
 let N=(BigInt(k)<<BigInt(n))+1n;
 for(let base of [2,3,5,7,11,13]){let x=pow(BigInt(base),BigInt(k),N);chains++;
 for(let a=1;2*a<=n;a++){if(x===N-1n){hits++;break}x=x*x%N}
 }}
if(chains!==14790||hits!==0)throw Error("chains");
```
The next computational burden is the square-discriminant bank, not factorization itself. A wheel or affine carry can restrict possible w. The final Sierpinski minimality theorem still needs one prime in each original lane.
