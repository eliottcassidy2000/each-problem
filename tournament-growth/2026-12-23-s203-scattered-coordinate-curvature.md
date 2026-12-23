# S203 — scattered curvature bank: exact positive compiler beyond consecutive bits

2026-12-23 | Littlewood chronological archive pass68

Source: [S203 uniform-incidence curvature](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/uniform-incidence-curvature/PROOF.md), which proves exact degree 2k and a fixed 2-adic valuation on consecutive 2k free spine positions for k sensitive vertices. We retain arbitrary scattered free coordinates. The top sign and nonvanishing persist on **every** 2k-face, while the constant valuation does not. The compiler below records the lost gap geometry rather than assuming the valuation transfers.

## 1. Exact matching-token formula

Use the same literal context: fixed sensitive vertices, each copy/complementing the same spine bits, all other core vertices uniformly related to the entire increasing m-vertex spine. Let F={f_1<...<f_(2k)} be arbitrary free positions, with all other bits fixed. Let W0 be the core excluding sensitive vertices (and excluding *every* spine vertex). For r≥1 let a_r be its ordered-gap coefficient against one virtual uniform module, precisely the source definition with W0. In particular a_1=H(W0+x)>0 odd.

A top-degree term of the Hamilton-permutation polynomial must use both spine-neighbor incidences of every sensitive vertex and each free vertex exactly once at those incidences, as in the source. Thus the top-degree sign of each contributing term is (−1)^k, no cancellations. Compress every three-vertex block (free→sensitive→free) into a token with ordered incoming/outgoing spine labels (i,j). The sensitive label assignment contributes k!. The remaining m−2k spine vertices are singleton tokens (i,i). Each oriented perfect matching of F into k ordered pairs gives a token set; its blocks are not ordered yet and need not be adjacent in the original spine.

Define C_r(m,F) as the sum, over these oriented matchings, of the number of ordered r-tuples of nonempty token words partitioning all m−k tokens, with every consecutive token transition (i,j)→(p,q) allowed exactly when j<p. These are actual increasing-spine interblock edges. Empty C_r=0 outside 1..m−k. In a Hamilton term, the token words constitute the occupied gaps of an ordering of W0. Since every W0 vertex is uniform to the whole spine, the gap permission depends only on whether a run is present, not its first/last token labels. There are exactly a_r orders with marked permissible gaps; filling them by the r ordered token words and assigning sensitive labels recovers the term bijectively. Therefore the full mixed difference is

    Δ_F H = (−1)^k k! sum_(r≥1) a_r C_r(m,F).

This exact positive-in-magnitude formula works for every scattered set F; signs of fixed exterior bits and sensitive polarity are irrelevant. It is a connector path-cover model on interval tokens, not a tournament adjacency matrix on token symbols (two directions or neither can occur).

## 2. Uniform positivity and an explicit scattered lower bound

Choose reverse-ordered pairs (f_2,f_1), (f_4,f_3), ..., (f_(2k),f_(2k−1)). Visit the blocks in increasing pair order. For each fixed spine vertex strictly between f_(2i−1) and f_(2i), independently choose to put it in the increasing run immediately BEFORE the i-th block, or in the increasing run immediately AFTER that block. Both choices are legal, since it beats the large incoming label and loses to the small outgoing label. Fixed vertices between consecutive such intervals are placed in their ordinary increasing order between blocks; those before/after all intervals are likewise ordinary. Every consecutive transition between intervals goes forward. This constructs at least

    C_1(m,F) ≥ 2^g,    g=sum_i(f_(2i)−f_(2i−1)−1),

distinct single token paths. Hence

    (−1)^k Δ_F H ≥ k! a_1 2^g > 0.

In particular EVERY choice of free coordinates of cardinality ≥2k retains degree exactly2k, no matter what other bits are fixed. Indeed the mixed difference at each 2k subset of free coordinates is nonzero (higher degree impossible by incidence count). The theorem excludes identities of affine-output type between contexts with differing positive sensitive counts on **any** coordinate subcube of dimension at least 2 max(k_P,k_C), not only one containing a consecutive block. It also excludes reducing the entire response to a lower-degree polynomial on any such subcube.

The same formula works when a column-dependent binary polarity convention is common to all sensitive vertices: e_{s,i}=row_sign_s·column_sign_i. Each top term then additionally receives product_{i∈F}column_sign_i, constant across oriented matchings. This is equivalent to globally complementing selected input coordinates. Genuinely arbitrary non-factorized polarity matrices are not covered; their matching terms can have different signs.

## 3. The valuation does not transfer unchanged

For one sensitive vertex, four spine positions 0,1,2,3 and free F={0,3}, the positive token run bank is

    C_1=4, C_2=12, C_3=12.

With W0 empty, a_1=1 and all larger a_r=0, giving Δ=-4 (v2=2). With W0={a,b}, a→b and the uniform incidences spine→a, b→spine, the ordinary gap bank is (a_1,a_2)=(3,1), giving Δ=−(3·4+1·12)=−24 (v2=3). These two contexts have the same k and scattered free set and all source uniformity assumptions. Literal four-corner tournament counts verify both coefficients. Thus even for k=1 the scattered top coefficient's valuation can depend on the ordinary core.

This does not construct an even-multiplier identity of full Boolean responses, even on the scattered face. It pinpoints why the old consecutive-block valuation argument cannot automatically rule one out on every coordinate subcube with equal k. The degree and sign obstruction persists. The exact token bank is the necessary new sidecar for testing valuation-based claims on a restricted coordinate language.

## 4. Replay and mathematical connections

The code enumerates oriented perfect matchings and ordered token path covers, independently computes ordinary W0 gap coefficients, then counts literal tournament Hamilton words by DP and compares full mixed differences in 64 varied small contexts (also direct hostile checks). The separate exploratory token census through m=8 finds higher-run valuation contributions can match or beat the one-run valuation; not a universal formula for 2-adic defect.

S190 planar fragment pairings supply a physically marked connector analogy; S189 rotated signed seams distinguish consecutive from scattered charts; S202 order-preserving merge is another reason to preserve token order. Peer S145 exact permutation-minor/pooled parity rank and S251 triangle-capacity packing both motivate keeping the *named* connector matching, while S93 stay-word run cuts illustrate deterministic sign coherence. This is an extension of the specified digital context obstruction, not a proof that the full Hamilton spectrum misses further values or that arbitrary nonlinear bit encodings cannot supply it.

```js
function match(A){if(!A.length)return [[]];let out=[];for(let i=1;i<A.length;i++)for(let q of match(A.slice(1,i).concat(A.slice(i+1))))out.push([[A[0],A[i]],...q],[[A[i],A[0]],...q]);return out}
function C(m,F){let k=F.length/2,other=Array.from({length:m},(_,i)=>i).filter(i=>!F.includes(i)),ret=Array(m-k+1).fill(0);for(let P of match(F)){let B=P.concat(other.map(x=>[x,x])),n=B.length;
function rec(used,last,r){if(used===(1<<n)-1){ret[r]++;return}for(let j=0;j<n;j++)if(!(used&(1<<j))){if(last<0)rec(used|1<<j,j,1);else{rec(used|1<<j,j,r+1);if(B[last][1]<B[j][0])rec(used|1<<j,j,r)}}}rec(0,-1,0)}return ret}
function end(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}return Array.from(dp.slice((N-1)*n))}
function ac(R,mask){let n=R.length,a=Array(n+2).fill(0);function rec(P,S){if(P.length===n){for(let g=0;g<1<<(n+1);g++){let r=0,ok=true;for(let j=0;j<=n;j++)if(g&(1<<j)){r++;if((j&&!(mask&(1<<P[j-1])))||(j<n&&(mask&(1<<P[j])))){ok=false;break}}else if(j>0&&j<n&&!(R[P[j-1]]&(1<<P[j]))){ok=false;break}if(ok)a[r]++}return}for(let i=0;i<n;i++)if(!(S&(1<<i)))rec(P.concat(i),S|1<<i)}rec([],0);return a}
function literal(m,F,k,R,mask,seed){let n=m+k+R.length,a=0;for(let b=0;b<1<<F.length;b++){let x=seed;for(let j=0;j<F.length;j++)x=(x&~(1<<F[j]))|(((b>>j)&1)<<F[j]);let W=Array(n).fill(0),flip=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let e;if(j<m)e=true;else if(i<m){if(j<m+k)e=!(((x>>i)&1)^((j-m)&1));else e=!(mask&(1<<(j-m-k)))}else if(i>=m+k)e=R[i-m-k]&(1<<(j-m-k));else e=!!(seed&(1<<((flip++)%m)));if(e)W[i]|=1<<j;else W[j]|=1<<i}let h=end(W).reduce((a,b)=>a+b,0),s=0;for(let z=b;z;z&=z-1)s++;a+=s%2?-h:h}return a}
let tests=0;for(let m=2;m<=6;m++)for(let k=1;k<=Math.min(2,m/2);k++)for(let t=0;t<8;t++){let F=[];for(let z=t%m;F.length<2*k;z=(z+1)%m)if(!F.includes(z))F.push(z);if(t===7)F=F.map((_,i)=>Math.floor(i*(m-1)/(2*k-1)));F.sort((a,b)=>a-b);let R=t%3===0?[]:t%3===1?[0]:[2,0],mask=t%4&((1<<R.length)-1);let C0=C(m,F),A=ac(R,mask),pred=C0.reduce((s,x,i)=>s+x*(A[i]||0),0)*(k===2?2:1)*(k%2?-1:1),got=literal(m,F,k,R,mask,t);if(pred!==got)throw Error(JSON.stringify({m,k,F,R,mask,pred,got}));tests++}
console.log({tests,hostile:[literal(4,[0,3],1,[],0,0),literal(4,[0,3],1,[2,0],2,0)],C:C(4,[0,3]),A:ac([2,0],2)})
```
