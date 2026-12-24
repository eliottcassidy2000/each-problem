# Log Hamilton count: second-order variance and reversal of skewness

Cauchy transfer 527, [kind-pasteur S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302). The source measures Var(log H) at n≤6 and asks whether it stabilizes near a constant while the relative variance tends to zero. It also uses a guessed exact level-two fraction; the corrected [uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) instead proves relative variance 2/n−14/(3n³)+O(n^−4) and the Gaussian bulk limit. The maximum ratio is not the quasirandom ratio e; see the [prior preprint deduction](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). Our result is an ensemble expansion, not extremal control.

Let H be the Hamilton path count of a uniform labelled tournament. Put μ=EH=n!/2^(n−1), Z=H/μ−1, L=log(H/μ); let Q=P_2 and W=P_4 be its degree-two and degree-four Walsh parts. All logarithms are natural.

**Theorem.**
```
E L = −1/n − 5/(3n²)+O(n^−5/2),
Var L = 2/n + 6/n²+O(n^−5/2),
E[(L−EL)^3] = −8/n²+O(n^−5/2).
```
The standardized skewness of H itself is +√2/√n+O(1/n), but that of log H is −2√2/√n+O(1/n). The log-normal substitution log(1+Var Z)=2/n−2/n²+O(n^−3) misses the log variance's actual second term by 8/n². Furthermore for every fixed p≥1,
```
L = Q−(E Q²)/2 + O_{L^p}(n^−3/2).
```
The logarithm removes the random leading fourth-order correction rather than uncovering a nonzero limiting variance.

## Uniform moments control the logarithmic singularity

The corrected energy formula implies E[P_(2j)²]≤(4/n)^j/j! for all supported j. By the [Bonami inequality](https://www.numdam.org/item/?id=AIF_1970__20_2_335_0/) on the Rademacher cube, a homogeneous degree-2j polynomial has L^p norm at most (p−1)^j times its L² norm for p≥2. Minkowski and the geometric bound on the resulting series give, for every fixed p≥2 and fixed m,
```
||Σ_(j≥m) P_(2j)||_p=O_p,m(n^(-m/2)).
```
In particular Z=Q+W+O_Lp(n^−3/2), ||Z||_p=O_p(n^−1/2). The earlier [regular fourth-order cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) shows by marked wedge counting that ||W−(Q²−EQ²)/2||_2=O(n^−3/2); this difference has Walsh degree ≤4, so the same bound holds in every fixed L^p.

Taylor expansion on |Z|≤1/2 is now legitimate, and *the complement cannot spoil log moments*. For every large fixed q, P(|Z|>1/2)=O_q(n^−q/2). Rédei ensures H≥1 and trivially H≤n!, so |L|=O(n log n) on the entire finite cube. Thus for any fixed moment order and any desired inverse-power error we may choose q large to make contributions on the exceptional event negligible. The polynomial terms in Z there are likewise negligible by Hölder and higher fixed moments. No uniform lower bound H/μ>c is assumed. Taylor through the required degree now gives the L^p assertion above.

## Exact third score moment; fourth-order leading Wick term

Let X_e be independent fair edge signs relative to a chosen orientation, and B the signed incidence matrix of K_n. Then Q=1−||BX||²/[n(n−1)], whose coefficient on two adjacent edge variables is −2/[n(n−1)] times their incidence-sign product. All other quadratic coefficients vanish.

A nonzero summand in E Q³ must be a triangle in the line graph of K_n on three distinct edge variables (variables must occur evenly). The incidence-sign product is +1 for a star of three edges at one center and −1 for a three-cycle in K_n. Count n·binom(n−1,3) stars and binom(n,3) triangles, with 3! orderings. This yields the exact identity
```
E Q³ = −8(n−2)(n−4)/[n²(n−1)²].
```
For E Q⁴, the double-pair terms give 3(EQ²)² with O(n^−3) error. Indeed the excess contributions of four distinct quadratic factors correspond to a four-cycle on edge variables in the line graph. Its at most four underlying edges form one connected graph with at most five original vertices; there are O(n⁵) such choices and O(n^−8) weight. Four copies of one wedge similarly cost O(n³ n^−8). Therefore EQ⁴=12/n²+O(n^−3), since EQ²=2(n−2)/[n(n−1)].

Use W=(Q²−EQ²)/2+O_Lp(n^−3/2) to obtain E Q² W=4/n²+O(n^−5/2), and hence
```
EZ²=2/n+O(n^−3),
EZ³=EQ³+3EQ²W+O(n^−5/2)=4/n²+O(n^−5/2),
EZ⁴=12/n²+O(n^−5/2).
```
The n^−2 zero in EZ² was proved previously; transfer 526 gives an independent signed-adjacency explanation. Substituting
```
log(1+z)=z−z²/2+z³/3−z⁴/4+O(z⁵),
log²(1+z)=z²−z³+11z⁴/12+O(z⁵),
log³(1+z)=z³−3z⁴/2+O(z⁵)
```
and using ||Z||_5=O(n^−1/2) proves the three moment formulas after centering. The displayed opposite leading skewness coefficients follow by dividing the third centered moments by the 3/2 powers of the variances. In particular the source's large finite-n values of Var(log H) are not evidence of positive asymptotic variance.

## Exact small-order check

This replays the source's n≤6 tables, but additionally checks the exact rational third moment of Q for every n from 3 to 6. The logarithmic values are numerical illustrations only; the above proof, rather than a fit to them, controls the large-n limit.

```js
let rows=[];for(let n=3;n<=6;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let K=2**edges.length,N=n*(n-1),sumQ3=0n,sumD=0,sumD2=0,sumL=0,sumL2=0;let mu=Array.from({length:n},(_,i)=>i+1).reduce((x,y)=>x*y,1)/2**(n-1);
for(let mask=0;mask<K;mask++){let A=Array.from({length:n},()=>Array(n).fill(0)),s=Array(n).fill(0);for(let k=0;k<edges.length;k++){let [i,j]=edges[k],v=(mask>>k&1)?1:-1;s[i]+=v;s[j]-=v;A[i][j]=Number(v===1);A[j][i]=1-A[i][j];}let q=N-s.reduce((a,b)=>a+b*b,0);sumQ3+=BigInt(q)**3n;
let dp=Array.from({length:1<<n},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let m=1;m<(1<<n);m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];let H=dp[(1<<n)-1].reduce((a,b)=>a+b,0),d=H/mu-1,l=Math.log(H/mu);sumD+=d;sumD2+=d*d;sumL+=l;sumL2+=l*l;
}
if(sumQ3!==-8n*BigInt(n-2)*BigInt(n-4)*BigInt(N)*BigInt(K))throw Error("Q3");
rows.push({n,meanLog:sumL/K,varLog:sumL2/K-(sumL/K)**2,varD:sumD2/K-(sumD/K)**2});}
console.log(rows);
```
All 33,864 labelled masks across these four orders pass the exact cubic moment check (8+64+1024+32768). The old log-variance values 0.2263029, 0.5018744, 0.6440314, 0.6395300 agree. The theorem makes no finite-order monotonicity claim.

Three archive lenses: [sharp logarithmic Smith inspection tail](https://github.com/eliottcassidy2000/math/commit/f0f26dbbf6e16399003b2cf333a91079144892a3) keeps the rare-tail prefactor rather than using just the bulk distribution; [rainbow cubic hypercontractive read](https://github.com/eliottcassidy2000/math/commit/8b4add208626ebcf9fecd13e1aafdd6d431d0e0a) makes a stronger moment bridge possible; [parity support entropy isoperimetry](https://github.com/eliottcassidy2000/math/commit/b6e990bbaf6f11eb202662d44db938c3b682f006) emphasizes that a scalar projection has a distinct support requirement. The [peer fixed-intercept Haar adaptive bound](https://github.com/eliottcassidy2000/each-problem/commit/9a120c36fa6fcbab42014d95bde841c1ce18b79e) similarly separates a probabilistic tail estimate from claims for a named physical start. Here all signs are fair and independent; nothing in the proof supplies the missing prime adjacency, actual Collatz entrance, or deterministic extremal bound.
