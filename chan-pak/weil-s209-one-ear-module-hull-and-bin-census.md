# One two-vertex ear suffices, and the exact all-profile ear operator

Transfer 579/5415, chronological index 5226, [S195 archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S195.md). **Two proved all-order structural refinements, awaiting independent review.** The source grammar allowed arbitrarily many pair steps and bounded their cost in total H. Here the *minimum* pair count is 0 or 1, while a word that really uses r pair steps has an exact sharp lower bound in every path-cover coordinate. This does not construct numerical targets or prove Chan–Pak.

Archive lenses: [strong-core module hull](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md), [endpoint-typed path-cover algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/pathcover-algebra/PROOF.md), [S194 endpoint barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/endpoint-floor/PROOF.md). Peer [SCC characterization of product equality](https://github.com/eliottcassidy2000/each-problem/commit/1ce55e8b04fe81329223a96c38225b7a750131e5) separates a module's count from its physical placement. The previous [strong Triangle repair](https://github.com/eliottcassidy2000/each-problem/commit/cb8cd763f464ecccf2fed27471c70ef126f59030) likewise exposes actual profile coordinates rather than just H.

## 1. Maximal module partition in a strong tournament

A module is a nonempty vertex set to which each exterior vertex is uniformly adjacent. If M,N are intersecting modules, their union is a module: every exterior vertex has uniform adjacency to each, and the shared vertex forces agreement. If two distinct maximal proper modules intersect, neither contains the other and their union is the whole tournament. Write X=M minus N, Y=M intersect N, Z=N minus M (all nonempty). For any x in X and z in Z, module compatibility implies either X->Y->Z with X->Z, or the reversal. To verify, if x->z then x beats all N, and z loses to all M. Use any y in Y to propagate the same orientation to every x' and z'. Thus the whole tournament is an ordered join, contradicting strongness.

Consequently every strong tournament has pairwise disjoint maximal proper modules (the singleton sets ensure these cover its vertices, for order>=2). Every proper module lies in a unique such maximal block. This needs neither a prime-substitution theorem nor a sophisticated modular decomposition algorithm.

## 2. The exact minimum pair count

Let S be a specified nonempty strong induced core in a strong T. Greedily add mixed vertices until its canonical module hull U is reached, as proved in S195. If U=T, no pair step is necessary. Otherwise U lies in one maximal proper module M of T. Partition outside M into vertices A beaten by all of M and vertices B beating all of M. Both are nonempty by strongness. Some a in A beats some b in B; otherwise B would dominate M union A. This remains true even if M itself is not strong.

The pair a,b gives the cyclic ear U->a->b->U. It can be added while preserving strongness and is a valid pair step at saturated U. The enlarged strong core U union {a,b} is contained in no proper module of T: any such module would be contained in a maximal proper module meeting M; by disjointness it would have to be M, which excludes a,b. Hence every subsequent maximal mixed-singleton chain reaches T.

**Therefore the minimum number of pair steps equals zero when the hull of S is all of T, and exactly one otherwise.** In particular a seemingly deep hierarchy of blocked module hulls can be skipped in one physical ear that escapes the entire maximal proper module. The S195 r-ear lower bound remains correct for a *chosen* chain that really takes r pair steps, but r is not an intrinsic minimum once the ear can be chosen globally.

There is also a sharper one-shot threshold when the hull is proper:

    H(T) >= H(C(M)) = H(M)+P_2(M),

where C(M)=M->a->b->M is an induced cyclic extension. No strongness of M is required. This includes the old hull-based threshold because H and P_2 are induced-monotone. For any fixed nonempty M the extension C(M) is strong and attains the bound. At equality in a strong ambient T, there can be no further vertices beyond C(M): each vertex outside a proper induced subgraph of a strong tournament belongs to a directed triangle, which gives a new positive term of the odd-cycle packing formula, so H strictly increases. Alternatively the inherited neutral-extension criterion gives the same strictness.

## 3. Exact bin polynomial of a cyclic ear

For every nonempty U, let P_d(U) count assignments of all its vertices into d labeled directed paths with empty bins allowed. Let F_j(U) count ordered j-tuples of **nonempty** directed paths (all vertices covered), so P_d=sum_j binom(d,j)F_j and P_0=F_0=0.

For C(U)=U->a->b->U:

    P_d(C(U)) = d [P_(d+1)(U) + d P_d(U) − P_(d−1)(U)].

Proof: if a,b lie in distinct bins, choose the ordered pair of bins in d(d−1) ways, put a last and b first in their respective bins, and use P_d(U). If they lie in the same bin, choose it in d ways. Either a immediately precedes b, so U is split among d+1 labeled positions (the distinguished bin has a before/after slot), giving P_(d+1); or b is followed by a nonempty U path ending at a (the distinguished bin is nonempty in U), giving P_d−P_(d−1). These are the only possibilities because a has as sole exterior out-neighbor b, b has as sole exterior in-neighbor a, and the arcs to U are uniform as specified. Sum the disjoint cases.

At d=1 the formula is H(C(U))=H(U)+P_2(U)=3H(U)+F2(U), the inherited S195 scalar count.

Expanding in the binomial basis gives the positive four-band ear map (undefined/nonpositive indices give zero):

    F_j(C(U)) =
      j F_(j+1)(U) + j(j+2) F_j(U)
      + j(2j−1) F_(j−1)(U) + j(j−1) F_(j−2)(U).

For verification, multiply an individual binom(d,k) term by d^2 and use
d binom(d,k−1)=(k−1)binom(d,k−1)+k binom(d,k),
d binom(d−1,k−1)=k binom(d,k). Their coefficients combine to
(k−1)binom(d,k−1)+k(k+2)binom(d,k)+(k+1)(2k+1)binom(d,k+1)+(k+1)(k+2)binom(d,k+2).
Collect at j. All coefficients are nonnegative integers.

## 4. Sharp profile cost for r actual ear operations

Every F_j is induced-monotone, by inserting each new named vertex deterministically into the first nonempty bin while leaving all others unchanged. The positive ear operator therefore proves, for any construction with r cyclic pair steps interspersed with any strong singleton steps,

    F_j(T) >= F_j(C^r(S)) for every j.

This is the sharp simultaneous lower envelope for the chosen number of ears; iterating C itself attains it. In that construction, one may choose the inner pair first at every saturated stage; outside pairs are uniformly incident to the current earlier core, so each chosen pair is indeed a valid saturated-stage ear. For a different choice, the one-ear theorem above may provide shorter ancestry to the very same T.

In particular H(C^r(S)) is a positive integer linear combination of the original F_1,...,F_(r+1). The coefficient of F_(r+1) is exactly r!, since increasing the index at every step is the unique path to that term with weights 1,2,...,r. Thus the factorial shows up in a physical marked path-budget, not merely in the number of labeled permutations. This recovers and sharpens the older product lower bound for a specified r, without mistaking that bound for an unavoidable nesting depth.

## 5. Independent finite control

Exact reachability, module enumeration, and hull replay on all 22,890 labeled strong boards through six sites tested 535,230 proper strong cores (including singletons): 395,328 have zero pair cost and 139,902 have one. In every one of the 406,990 eligible outer-ear choices tested, the subsequent singleton hull is the whole tournament. Separately tested the all-bin identity and its nonempty-cover form on all 75 labeled U through order four, 870 exact profile comparisons using subset convolution. These are controls of the all-order proofs, not finite extrapolations.

```js

function strong(rows,S){if(!S)return false;let b=S&-S,prev=0;while(b!==prev){prev=b;for(let q=b;q;q&=q-1)b|=rows[31-Math.clz32(q&-q)]&S}if(b!==S)return false;b=S&-S;prev=0;while(b!==prev){prev=b;for(let i=0;i<rows.length;i++)if(S>>i&1&&rows[i]&b)b|=1<<i}return b===S}
function hull(rows,S){let all=(1<<rows.length)-1,old=0;while(S!==old){old=S;for(let i=0;i<rows.length;i++)if(!(S>>i&1)&&(rows[i]&S)!==0&&(rows[i]&S)!==S)S|=1<<i}return S}
function modules(rows){let A=(1<<rows.length)-1,out=[];for(let S=1;S<A;S++){let ok=true;for(let i=0;i<rows.length;i++)if(!(S>>i&1)){let r=rows[i]&S;if(r!==0&&r!==S){ok=false;break}}if(ok)out.push(S)}return out.filter(x=>!out.some(y=>y!==x&&(x&y)===x))}
let boards=0,cores=0,zero=0,one=0,checks=0;
for(let n=3;n<=6;n++){let P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);let all=(1<<n)-1;for(let m=0;m<1<<P.length;m++){let rows=Array(n).fill(0);for(let t=0;t<P.length;t++){let [i,j]=P[t];if(m>>t&1)rows[i]|=1<<j;else rows[j]|=1<<i}if(!strong(rows,all))continue;boards++;let M=modules(rows);if(M.reduce((a,b)=>a|b,0)!==all)throw Error("partition");for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(M[i]&M[j])throw Error("overlap");
 for(let S=1;S<all;S++){if(!strong(rows,S))continue;cores++;let U=hull(rows,S);if(U===all){zero++;continue}one++;let cand=M.filter(x=>(x&U)===U);if(cand.length!==1)throw Error("hull");let V=cand[0],found=0;for(let a=0;a<n;a++)if(!(V>>a&1)&&(rows[a]&V)===0)for(let b=0;b<n;b++)if(!(V>>b&1)&&(rows[b]&V)===V&&(rows[a]>>b&1)){if(hull(rows,U|1<<a|1<<b)!==all)throw Error("one pair");found++}if(!found)throw Error("no pair");checks+=found
 }
 }}
console.log({boards,cores,zero,one,checks})

```
```js

function profile(rows,D){let n=rows.length,A=(1<<n)-1,dp=new BigUint64Array((A+1)*n),h=Array(A+1).fill(0n);h[0]=1n;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1n;for(let s=1;s<=A;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){h[s]+=dp[s*n+i];for(let r=rows[i]&~s;r;r&=r-1){let b=r&-r;dp[(s|b)*n+31-Math.clz32(b)]+=dp[s*n+i]}}let u=h.slice(),p=[0n,h[A]];for(let j=2;j<=D;j++){let w=Array(A+1).fill(0n);for(let s=0;s<=A;s++){for(let t=s;;t=(t-1)&s){w[s]+=u[t]*h[s^t];if(!t)break}}u=w;p.push(u[A])}return p}
function covers(p){let q=p.slice(),f=[q[0]];while(q.length>1){q=q.slice(1).map((x,i)=>x-q[i]);f.push(q[0])}return f}
let count=0,checks=0;
for(let n=1;n<=4;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);for(let m=0;m<1<<pairs.length;m++){let rows=Array(n).fill(0);for(let t=0;t<pairs.length;t++){let [i,j]=pairs[t];if(m>>t&1)rows[i]|=1<<j;else rows[j]|=1<<i}let v=rows.map(x=>x|1<<n);v.push(1<<(n+1),(1<<n)-1);
 let p=profile(rows,n+3),q=profile(v,n+2),f=covers(p),g=covers(q);
 for(let d=1;d<=n+2;d++){let D=BigInt(d);if(q[d]!==D*(p[d+1]+D*p[d]-p[d-1]))throw Error("bin");let a=i=>i<0?0n:f[i]||0n;if(g[d]!==D*(a(d+1)+(D+2n)*a(d)+(2n*D-1n)*a(d-1)+(D-1n)*a(d-2)))throw Error("covers");checks+=2}count++;
 }}
console.log({boards:count,checks})

```

The all-order count spectrum remains open. The refinement changes which structural budget can be used as a necessary obstruction, and provides a full profile operator for the actual pair cost.
