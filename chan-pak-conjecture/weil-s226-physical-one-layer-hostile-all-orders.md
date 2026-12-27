# Physical depth-one observer collision at every order >=6

2026-12-27, transfer 434. [S226 graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md) proves a linear-rank obstruction for the empty plus all one-graft scalar observations, explicitly leaving actual physical collisions open. Here is a strong same-order collision at every n>=6, even with the score multiset and marked root score retained.

Use the S225 coordinates x=(D,E,U,d). In the row-bit convention, root 0, take
```
A=[48,21,1,7,12,30],  x_A=(29,3,33,3)
B=[24,37,1,6,14,29],  x_B=(29,5,35,5).
```
Both are strong, scores (1,2,2,3,3,4), root outdegree 2. Their difference is 2*(0,1,1,1). For any one rooted graft B' with gadget stats H,Q the scalar read is
```
D'=H(D-E+d)+(Q-H)(U-d).
```
Both quantities coincide on our pair (29,30). The empty observation D is also identical. Thus every possible single gadget ties, even with arbitrary adaptive choice of such one-layer observations of independent copies of the original. This is a physical collision, not only linear rank deficiency. The depth-two singleton test is H(JJ(A))=D+2U and separates by 4. The all-order matrix formula from S225 guarantees the equality for all gadget orders.

## Strong extension

The root-retaining Z operation adds a vertex beaten by all old nonroots and beating the root. It preserves strongness when the old board is strong. By the S225 exact formula
```
Z(D,E,U,d)=(D-E+U,d,2U-d,d).
```
It fixes the invisible difference direction (0,1,1,1). Apply l copies of Z to both seeds. Their common scalar is D_l=30*2^l-1 and their second split coordinate is U_l-d_l=30*2^l; their root-deleted counts stay 3 and 5. They have the same score multiset because Z increases every old nonroot score by one, leaves the marked score unchanged and appends a new score 1. The shared one-graft scalar is exactly 30*2^l Q-H. The JJ difference is still 4.

These are not even unrooted isomorphic or converse pairs. At l=0 the directed 5-cycle counts are 6 versus4. For l>=1 the directed 4-cycle counts differ by l: each one-new-site cycle is root->u->w->new->root, with u,w original nonroots. There are 6 such original length-two paths in A and 5 in B. Each two-new-site cycle is root->u->new_i->new_j->root, with u an original outneighbor, and contributes 2*binomial(l,2) to both. There are no cycles with three new sites since root loses to all new sites. The new sites form a transitive chain. Old 4-cycle counts are 7 in both. This proves the asserted difference. Cyclic counts are preserved by converse.

## Exact checks and minimality

All 1099 labelings with root0 and orders 1 through5 were examined, even comparing across sizes. The three coordinates (D,d-E,U-d) give 46 distinct keys and no unequal d in a key. At order6 the displayed strong pair is obtained by enumeration. Thus six is also minimal allowing unequal orders no larger than5. Since the ordinary counts differ after JJ, no claim about general graph context equivalence is made.

Replay JS, subset DP for one-bin and rooted two-bin counts:
```js
function st(A,r){let n=A.length,N=1<<n,dp=new Int32Array(N*n),sp=new Int32Array(N*n),h=new Int32Array(N),s=new Int32Array(N);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;sp[(1<<r)*n+r]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let v=dp[m*n+i],w=sp[m*n+i];h[m]+=v;s[m]+=w;if(v||w)for(let b=A[i]&~m;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);dp[(m|k)*n+j]+=v;sp[(m|k)*n+j]+=w}}let U=0;for(let m=1;m<N;m++)if(m>>r&1)U+=s[m]*h[(N-1)^m];return [h[N-1],dp[(N-1)*n+r],U,h[(N-1)^(1<<r)]]}
function strong(A){let n=A.length;for(let i=0;i<n;i++){let s=1<<i;for(let k=0;k<n;k++)for(let j=0;j<n;j++)if(s>>j&1)s|=A[j];if(s!==((1<<n)-1))return false}return true}
let bank=new Map(),cnt=0;for(let n=1;n<=5;n++)for(let k=0;k<2**(n*(n-1)/2);k++){let A=Array(n).fill(0),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++)if(k>>b&1)A[i]|=1<<j;else A[j]|=1<<i;let [D,E,U,d]=st(A,0),key=[D,d-E,U-d].join(",");if(bank.has(key)&&bank.get(key)!==d)throw Error("early collision");bank.set(key,d);cnt++}
function z(A){let n=A.length;return A.map((r,i)=>i?r|1<<n:r).concat(1)}
function c(A,l){let n=A.length,k=0;function rec(p,ms){if(p.length===l){if(A[p.at(-1)]>>p[0]&1)k++;return}for(let j=p[0]+1;j<n;j++)if(!(ms>>j&1)&&(A[p.at(-1)]>>j&1))rec([...p,j],ms|1<<j)}for(let i=0;i<n;i++)rec([i],1<<i);return k}
let A=[48,21,1,7,12,30],B=[24,37,1,6,14,29];
if(c(A,5)-c(B,5)!==2)throw Error("seed cycle");
for(let l=0;l<=6;l++){let a=st(A,0),b=st(B,0),D=30*2**l-1;if(!strong(A)||!strong(B)||a.join()!=[D,3,30*2**l+3,3].join()||b.join()!=[D,5,30*2**l+5,5].join()||c(A,4)-c(B,4)!==l)throw Error("extension");A=z(A);B=z(B)}
console.log({cnt,keys:bank.size,extensions:7})
```

Archive lenses: [shared-root chain count](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/chanpak_long_cycle_and_transfer_20261114/SHARED_ROOT_CHAIN.md) keeps rooted cover data; [Paley unnamed score histogram collision](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/nemenyi-paley-histogram-hamilton-count-first-collisions.md) supplies the additional score mark; [paid root cycle budget](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/paid_root_cycle_budget_20261026/README.md) separates actual named root from aggregate count. Peer [uniform-stretch twins](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-one-apex-hamilton-palette-uniform-stretch-twins.md) preserve a different finite observer under uniform stretching. Here the literal one-layer observer fails even with all gadgets, while a particular two-layer context detects the lost coordinate.

No universal scalar occupancy or order-minimizing claim.
