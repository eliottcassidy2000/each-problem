# S103 transfer: the Hamilton-normalized dimension has full limiting range even on strong tournaments

The [S103 review](https://github.com/eliottcassidy2000/math/commit/8bd0ed74190b93538276d8e0093b16c0a77207a6) proposes TournDim=log H/log(n!) as a single metric for pairwise comparisons and links it to applications. This note studies that exact numerical observer; it does not identify it with the independent concept called tournament dimension in the cited NeurIPS paper. The earlier [exponential observer collision](https://github.com/eliottcassidy2000/each-problem/commit/3998eb7143df844b19544f4d061cd3c6e468e451) shows that even much more data than H can miss chirality. Here TournDim has the entire interval [0,1] as possible limiting values among strongly connected boards, with an explicit construction and finite error. On uniform random boards it concentrates at 1.

## Explicit strong interpolation at every order

For n>=5 choose k>=0 with m=3k<=n−2. Let B be the cyclic substitution C3[L_k,L_k,L_k], where L_k is the transitive k-tournament (if k=0 use the empty core). Let F be transitive of size n−2−m. Put M=B→F by an ordinal join (every B vertex beats every F vertex). Finally T=C3[M,x,y] with singleton x,y. This is strong at every order: from any vertex of a shore one can reach another shore along the cyclic quotient, and any two vertices of M can travel through x,y.

The core satisfies H(B)>=(k!)³: order one vertex from each shore in cyclic sequence, repeat k times, and independently choose each shore's permutation. Inside M, follow any Hamilton path of B, then the unique increasing path of F. Appending x,y gives a Hamilton path of T. Thus H(T)>=(k!)³. For k=0 interpret 0!=1 and the lower bound still holds.

For the upper bound, each Hamilton path of T has at most three contiguous runs of M, separated by x,y. Encode the order of x,y (two choices), the choice of one of three runs for every vertex of M (3^(n−2) choices), and the concatenated order of the m core vertices (at most m! choices). This determines the whole path: within each run all B vertices must precede all F vertices because their cross-arcs are B→F; the F vertices in that run must be in their unique transitive order. Empty runs are allowed. Not every encoding is legal, which only strengthens the upper bound. Consequently
```
(k!)^3 <= H(T) <= 2*3^(n−2)*m!.
```
Since m!/(k!)³ is a multinomial coefficient at most 3^m, we have the uniform explicit estimate
```
log(m!)−m log 3 <= log H(T) <= log(m!)+(n−2)log 3+log 2.
```
The one-dimensional observer therefore essentially reads just the size of the high-H core, even while the board is globally strong.

For any desired alpha in [0,1], set m=3 floor(alpha(n−2)/3). Then m/n→alpha, and Stirling (or elementary factorial integral bounds) gives log(m!)/log(n!)=m/n+O(1/log n), uniformly for m∈[0,n] because |(m/n)log(m/n)| is bounded. Thus
```
TournDim(T) = alpha + O(1/log n)
```
with an absolute constant independent of alpha. This attains every limiting value at every sequence of sufficiently large orders, using explicit tournaments rather than existence from averaging. The endpoints are also informative: alpha=0 gives a strong tournament with H at most exponential in n, and alpha=1 gives almost-factorial entropy scale even with transitive internal shores. Neither strong connectivity nor this normalized Hamilton entropy distinguishes a detailed organization of cycles.

## Uniform random boards: fixed-scale degeneration

For the uniform random labeled n-vertex tournament, E H = n!/2^(n−1), since exactly n−1 directed arcs must agree with each prescribed order. The [proved even-block variance estimate](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) states Var(H)/(E H)^2 = 2/n+O(n^-3). Consequently H/E H→1 in probability by Chebyshev. More quantitatively for any fixed epsilon>0, |log(H/E H)|<=epsilon with probability 1−O_epsilon(1/n), by comparing with the two relative-deviation thresholds exp(±epsilon)−1. It follows
```
TournDim(T) = 1 − (n−1)log 2/log(n!) + o_P(1/log(n!)),
(1−TournDim(T)) log n → log 2      in probability.
```
Thus the proposed dimension asymptotically collapses to 1 on the uniform random input model, while strong structured inputs may attain any limit in [0,1]. The explicit shrinking reference scale is (n−1)log2/log(n!), not an intrinsic size-independent separation. This is a statistical observer theorem, not evidence for an ML generalization guarantee or a majority-dynamics convergence claim.

## Small exact verification of the construction

For n=5,...,12 and every admissible k, use subset DP to check the lower and upper inequalities:
```js
function H(A){let n=A.length,dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++)if(dp[S][i])for(let j=0;j<n;j++)if(!(S>>j&1)&&A[i][j])dp[S|1<<j][j]+=dp[S][i];
 return dp.at(-1).reduce((a,b)=>a+b,0)}
function board(n,k){let A=Array.from({length:n},()=>Array(n).fill(false)),m=3*k;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let w;
  if(j===n-1)w=i===n-2;
  else if(j===n-2)w=true;
  else if(j>=m)w=true;
  else {let a=Math.floor(i/k),b=Math.floor(j/k);w=a===b||(b-a===1);}
  A[i][j]=w;A[j][i]=!w;
 }return A}
function fact(k){let r=1;for(let i=2;i<=k;i++)r*=i;return r}
let tests=0;
for(let n=5;n<=12;n++)for(let k=0;3*k<=n-2;k++){let h=H(board(n,k));if(h<fact(k)**3||h>2*3**(n-2)*fact(3*k))throw Error("bound");tests++}
console.log(tests)
```

No universal forbidden Hamilton classification, consensus-finality, or arbitrary independent-set physics theorem follows. This identifies exactly one robust asymptotic limitation of the archived normalization.
