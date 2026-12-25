# S86 transfer: the writhe strand is orthogonal but not independent

**Status: proved exact conditional law and all-shell asymptotic.** [KPS March 14 S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e), chronological index 254, pass 518. Uniform labeled tournaments on n fixed ordered sites, M=binom(n,2). Let K be the number of forward arcs and W=2K-M the writhe. X=H/mu with mu=n!/2^(n-1). The probability measure Q is H-size-biased relative to the uniform measure P. This is *not* uniform sampling from isomorphism classes or sampling a uniform path after sampling a uniform tournament.

## Exact conditional mean and strict monotonicity

Under P, K is Bin(M,1/2). Under Q, plant a uniformly random permutation as a Hamilton path and independently orient its complement. This gives a uniform pair (tournament, compatible Hamilton path), hence the desired size-biased marginal. Thus
```
K under Q = D_n + Bin(M-n+1,1/2), independently,
```
where D_n is the ascent count of a uniform permutation. Let E_n(z)=sum_r A(n,r)z^r be the Eulerian polynomial. Then the conditional mean, equivalently the likelihood ratio for the writhe marginal, is
```
L(k) = E_P[X | K=k] =
2^(n-1) [z^k] ((1+z)^(M-n+1) E_n(z)) / (n! binom(M,k)).
```
This refines the inherited independent-arc tilted-ensemble identity by extracting the exact fixed-Hamming-weight coefficient.

For n>=3, L(k) is symmetric and strictly log-concave in k. Indeed the polynomial in the coefficient extraction has only negative real roots. For Eulerian polynomials this follows from E_1=1 and the recurrence E_(n+1)=(1+nz)E_n+z(1-z)E'_n: at each simple negative root the derivative term gives alternating signs, and the signs at -infinity and 0 supply the two outer roots. The factors 1+z preserve real-rootedness. Newton's inequalities give log-concavity after normalizing coefficients by binom(M,k), strict because for n>=3 not all roots are the same. Symmetry follows by reversing the permutation. Thus mean H falls strictly as absolute writhe grows away from the center; the two central positions tie when M odd. Zero covariance of W and H does not give independence. In fact with natural variance convention
```
Cov_P(X,W^2) = -2(n-2)/3,
```
since Var(D_n)=(n+1)/12 by the adjacent ascent-indicator covariance -1/12 and independence of non-overlapping indicators. Exact minimum mean at W=±M is 1.

## Sharp writhe marginal at order 1/n

Write Z_n=W/sqrt(M) under P. The exact radial Walsh expansion gives
```
L(K) = 1 - (n-2)(W^2-M)/(3M(M-1)) + R_n,
||R_n||_2 = O(n^-2).
```
Consequently n(L-1) converges in distribution to -(2/3)(Z^2-1) for Z standard normal; the squared variables are uniformly integrable. In particular
```
n TV(Q_K,P_K) -> (4/3) phi(1) = 0.3226276...
n^2 chi^2(Q_K || P_K) -> 8/9
n^2 KL(Q_K || P_K) -> 4/9       (natural logarithms).
```
Proof: use independent arc signs s_e under P. Let B_j(s)=sum_{|S|=j} product_{e in S}s_e. These are orthogonal radial polynomials with squared norms binom(M,j); conditioning on K is projection onto the space invariant under arbitrary edge-coordinate permutations. Set b_j=sum_{|S|=j} hat X(S). The coefficient of B_j in L is b_j/binom(M,j). In a planted path,
```
sum b_j t^j = E_Q prod_e(1+t s_e)
 = (1+t)^(n-1) E_n((1-t)/(1+t))/n!.
```
Eulerian roots pair reciprocally by palindromicity. A pair -rho,-1/rho produces 1-lambda t^2, lambda=((rho-1)/(rho+1))^2 in [0,1); a root -1 produces a constant factor. Hence b_odd=0 and b_(2j)=(-1)^j e_j(lambda_1,...,lambda_d), d<=floor((n-1)/2). The variance calculation above gives b_2=-(n-2)/3. Since B_2=(W^2-M)/2 this gives the leading projection.

The entire tail is controlled, including the top degree: e_j<=d^j/j! and for 2j<=n-1, binom(M,2j)>=(M-n+1)^(2j)/(2j)!. Hence
```
sum_(j>=2) b_(2j)^2 / binom(M,2j)
 <= sum_(j>=2) (4d^2/(M-n+1)^2)^j = O(n^-4).
```
This is a radial (writhe-conditioned) estimate, not a bound on the unsymmetrized high-degree deterministic Walsh tail. The exact chi-square is the full orthogonal sum, dominated by b_2^2/binom(M,2). By the binomial CLT and uniform bounded eighth moments of Z_n, n(L-1) has the stated limit with uniform integrability of its square, yielding TV via E|Z^2-1|=4phi(1). For forward KL, x log x-x+1 is bounded by (x-1)^2 for x>=0 and equals (x-1)^2/2+o((x-1)^2) near one; uniform integrability proves the claim. No reverse KL assertion.

## Complete the unfinished archive check

S86's script stopped at a missing permutations import. Direct subset DP on all 33,864 labeled tournaments through n=6 gives distinct (H,W) pairs by n=3,4,5,6: 6,17,59,224. Their joint entropies in bits are approximately 2.5,3.80504,5.32296,6.99923. Already n=4 has nonisomorphic boards with H=3, K=2 (upper-pair lex binary masks 5 and 9; score multisets (0,2,2,2), (1,1,1,3)). At n=5 the strong masks 69 and 76 have H=15, K=3 while scores (1,2,2,2,3) and (2,2,2,2,2) differ. This refutes class recovery even among strong boards. By ordinal padding with transitive singleton vertices after the founder, the first collision persists at every n>=4 (not strongly). The number of bits captured by H,W relative to all M arc bits is at most log2((M+1)n!)/M=O(log n/n), so a fixed finite-size percentage is not an asymptotic law.

Fibonacci audit: F_(-n)=(-1)^(n+1) F_n really makes the odd-index strand invariant and even-index strand anti-invariant, the reverse of S86's prose. The printed values were correct. H is even under global converse and W is purely Walsh degree one, not a spanning basis for either large eigenspace. At n=5 exact nonzero H Walsh energies (levels 0,2,4) are (56.25,16.875,0.9375); all other levels vanish.

Independent exact replay compares all fixed-K sums with the Eulerian coefficient extraction, not just the first two moments:
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}return A}
function hp(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j);for(let i=0;i<n;i++)if(t>>i&1)dp[s][j]+=dp[t][i]*A[i][j]}return dp[N-1].reduce((s,x)=>s+x,0)}
function pop(x){let k=0;while(x){x&=x-1;k++}return k}
function choose(n,k){if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
function euler(n){let a=[1n];for(let j=2;j<=n;j++){let b=Array(j).fill(0n);for(let k=0;k<j;k++){if(k<a.length)b[k]+=BigInt(k+1)*a[k];if(k)b[k]+=BigInt(j-k)*a[k-1]}a=b}return a}
let out=[];for(let n=3;n<=6;n++){let M=n*(n-1)/2,N=1<<M,counts=Array(M+1).fill(0n),joint=new Map,wit=new Map,example=null;for(let m=0;m<N;m++){let A=board(n,m),k=pop(m),H=hp(A),key=k+','+H;counts[k]+=BigInt(H);joint.set(key,(joint.get(key)||0)+1);let scores=A.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b).join(',');if(wit.has(key)&&wit.get(key).scores!==scores&&!example)example={key,first:wit.get(key),second:{m,scores}};if(!wit.has(key))wit.set(key,{m,scores})}let E=euler(n);for(let k=0;k<=M;k++){let v=E.reduce((s,a,r)=>s+a*choose(M-n+1,k-r),0n);if(v!==counts[k])throw Error([n,k,v,counts[k]])}out.push({n,example,distinct:joint.size,entropy:-[...joint.values()].reduce((s,c)=>s+(c/N)*Math.log2(c/N),0),counts:counts.map(String)})}console.log(out);
```
Additional strong witness replay:
```js
function strong(A){let n=A.length;for(let v=0;v<n;v++){let s=1<<v;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(s>>j&1)for(let k=0;k<n;k++)if(A[j][k])s|=1<<k;if(s!==(1<<n)-1)return false}return true}
let strongOut=[];for(let n=3;n<=6;n++){let M=n*(n-1)/2,wit=new Map,ex=null;for(let m=0;m<1<<M;m++){let A=board(n,m);if(!strong(A))continue;let k=pop(m),H=hp(A),key=k+','+H,scores=A.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b).join(',');if(wit.has(key)&&wit.get(key).scores!==scores){ex={key,first:wit.get(key),second:{m,scores}};break}wit.set(key,{m,scores})}strongOut.push({n,ex})}console.log(strongOut);
```

## Connections

- [Todd-class tournament CGF](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/04-computation/todd_class_tournament_cgf.py): ascent counts govern the one-parameter tilted generating function.
- [Tilted ensemble and heat-flow theorem](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/01-canon/theorems/THM-5127-heat-flow-reading-of-the-w-polynomial-tilted-ensemble-mean-and-the-mod-four-quadratic-form-law-of-a-vertex-cube.md): radial projection extracts the exact integer shell instead of evaluating the independent tilt.
- [Star-code sharp moment blindness](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md): vanishings of selected moments do not imply independence of the physical register.
- [Peer signed residual](https://github.com/eliottcassidy2000/each-problem/commit/5cf9143cd04f079b954e6d3343a1c9984e21c5d3) captures a product-normal residual where marginal covariance also fails. Our global writhe read gives a centered-square limit without claiming any analogous reflected-spine independence.

Next: for two named arc-sign sums (two labels/orderings or two overlapping panels), is there an equally sharp fixed-weight joint radial projection, and does the first coupling exceed the centered-square mode?
