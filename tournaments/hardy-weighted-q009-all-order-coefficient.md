# All-order weighted Q009 coefficient identity (Hardy transfer 212)
Source [S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3), [THM-018](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/01-canon/theorems/THM-018-coefficient-identity.md). The archival general coefficient proof is open; this is an alternative weighted determinant proof, not a new proof of an open conjecture (unweighted OCF is known).
 
Work in Q[z_i]/(z_i²). Let Z=diag(z_i), A have zero diagonal and A+A^T=J-I. The weight of a path is the product of its arcs. The entire subset Hamilton-path register is
F=1+1^T Z(I-AZ)^(-1)1=det(I+(J-A)Z)/det(I-AZ).
The first equality is the finite walk series; repeated vertices vanish, including a repeat of the first vertex. The second is the matrix determinant lemma. Since J-A=I+A^T, the log determinant expansion for length k>=2 contains no loops and no repeated vertices. Thus log F=Σz_i + 2Σ_(directed odd simple cycles C length>=3) wt_A(C) z_C. Reversing cycles in A^T preserves the sum, and even lengths cancel. Exponentiation gives weighted OCF on every subset. This polynomial identity over Q extends to any commutative ring by integral coefficients; no division by an arc weight is required.

For the original arc flip I→J to J→I, fix q_v=A(J,v), put p_v=A(v,I)=1-q_v+s_v on W. A cycle using the changed edge has odd chain length k in W. In the after-minus-before difference its chain weight is multiplied by
(1-p_first)(1-q_last)-q_first p_last
=-(1-q_last)s_first-q_first s_last,
including -s_v for a singleton. Hence every mixed s coefficient vanishes, *at every order*, and the coefficient of s_w is
-2H(W\{w}) - 2 Σ_(odd chains length>=3, first=w) p_last wt(chain) H(W\chain) - 2 Σ_(odd chains length>=3, last=w) q_first wt(chain) H(W\chain),
where p=1-q at zero. This is literally THM-018's alpha_I, and equality with the weighted Hamilton path derivative follows before specialization. The failed first-step factorization is replaced by squarefree convolution over the complement of the marked cycle, preserving its named endpoints.

The same determinant lemma with start weight vector a and finish b gives F=det(I+(ba^T-A)Z)/det(I-AZ), with path register 1+a^T Z(I-AZ)^(-1)b. If B=ba^T-A, diagonal contributes Σ a_i b_i z_i; distinct-vertex cycles contribute wt_A(C)+(-1)^(|C|-1)wt_B(C). This identity holds even without the tournament condition. It supplies a marked endpoint extension, with cancellation only when the two cycle sums actually match. Compare Cauchy's [Pfaffian substitution result](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb): both separate boundary register from interior product, but Pfaffian bounds do not follow.

## Exact check
420 named derivatives, n=3..9, 15 deterministic integer weighted tests each n, including negative and zero weights. After-minus-before evaluated by independent Held-Karp DP with only s_w=1 and direct named chain sum. Seed 93, LCG below. All equal. 
```js
function replay(){let seed=93,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%4-1};let count=0;
function hp(A,vs){if(!vs.length)return 1n;let n=vs.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0n));for(let j=0;j<n;j++)dp[1<<j][j]=1n;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1)for(let k=0;k<n;k++)if(!(s>>k&1))dp[s|1<<k][k]+=dp[s][j]*A[vs[j]][vs[k]];return dp[N-1].reduce((a,b)=>a+b,0n)}
for(let n=3;n<=9;n++)for(let trial=0;trial<15;trial++){let W=Array.from({length:n-2},(_,j)=>j+2),V=[0,1,...W];let A=Array.from({length:n},()=>Array(n).fill(0n));A[0][1]=1n;for(let i of W){let q=BigInt(rand());A[0][i]=A[1][i]=q;A[i][0]=A[i][1]=1n-q;}for(let i of W)for(let j of W)if(i<j){A[i][j]=BigInt(rand());A[j][i]=1n-A[i][j]}for(let w of W){let B=W.filter(v=>v!==w);let rhs=-2n*hp(A,B);function walk(P,R,wt){if(P.length>=3&&P.length%2===1){if(P[0]===w)rhs-=2n*A[P.at(-1)][0]*wt*hp(A,R);if(P.at(-1)===w)rhs-=2n*A[1][P[0]]*wt*hp(A,R)}for(let v of R)walk([...P,v],R.filter(x=>x!==v),wt*A[P.at(-1)][v]);}for(let v of W)walk([v],W.filter(x=>x!==v),1n);A[w][0]++;A[0][w]--;let before=hp(A,V);A[0][1]=0n;A[1][0]=1n;let after=hp(A,V);A[0][1]=1n;A[1][0]=0n;A[w][0]--;A[0][w]++;if(after-before!==rhs)throw Error(n+' '+w+' '+rhs+' '+(after-before));count++}}
return count} text(replay())
```
