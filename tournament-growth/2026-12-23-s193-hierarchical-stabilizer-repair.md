# S193 — hierarchical stabilizer budget and sharp strong partial repair

2026-12-23 | Littlewood chronological archive pass58

Sources: [S193 triangle-module rearming](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/triangle_rearming/PROOF.md), [block divisibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/block_divisibility/PROOF.md), [S192 symplectic recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/symplectic_substitution/PROOF.md). The flat p-module birth budget is inherited. We retain the entire p-ary strong-module hierarchy to get extra surviving p-content, and sharpen the 9-name strong escape.

## 1. General point-stabilizer budget

Let a finite named old tournament T have p-subgroup G of its automorphism group. Add k new vertices with arbitrary incidences, and change f old arcs. Let A be the set of endpoints of *all* changed old arcs. In each ordered spanning path cover of the final tournament U, record the set E of old vertices participating in a used adjacency to a new vertex; |E|≤2k. More sharply |E|≤min(2k,|U|−j) for a cover with j nonempty ordered paths, since the latter is total number of used edges. Partition all covers by their exact set E.

The subgroup G_(A union E) (pointwise stabilizer) acts freely on each class: old arcs of T are respected, reversed old arcs are respected because their endpoints are fixed, used old/new adjacencies retain their physical endpoints, and the class E is unchanged. Every nonidentity element moves a named vertex, which appears in a fixed word position, hence no nonidentity element fixes a cover tuple. So

    v_p(F_U(j)) ≥ min_{E: |E|≤min(2k,|U|−j)} log_p |G_(A union E)|.

The subgroup is a p-group, so its log is integer. This holds for all profiles, even if new incidences destroy every visible old module. Recording used edges rather than merely new-neighbor colors is essential. Deleted old vertices are outside this statement.

## 2. Exact hierarchy arithmetic

Let p be an odd prime. Let T_d be the d-fold lexicographic power of any cyclic p-vertex tournament (for example arcs x→y when y−x in {1,...,(p−1)/2} mod p). Its natural labeled p-ary tree has p^d leaves. Independent cyclic rotations at every internal node give the iterated wreath group W_d of order p^A_d,

    A_d=1+p+...+p^(d−1)=(p^d−1)/(p−1).

The pointwise stabilizer of t distinct marked leaves has one independent C_p factor available at each internal subtree containing no marked leaf. An internal subtree containing a marked leaf cannot rotate its p children without moving that leaf; recurse on the children. If c_l is the number of occupied subtrees at depth l, its order is exactly p^(A_d−sum_l c_l). This does not treat rotations at nested nodes as commuting; the count follows from recursive pointwise stabilizers in the wreath product.

At every depth c_l≤min(p^l,t), and these upper bounds can be attained simultaneously by distributing marks across distinct prefixes as evenly as possible (choose all t leaf labels by reversing base-p digits of 0,...,t−1). Thus the largest possible stabilizer loss from t marks is exactly

    L_d(t)=sum_(l=0..d−1) min(p^l,t).

Combining §1 with t=min(p^d,2f+min(2k,p^d+k−j)) gives an unconditional p-content lower bound A_d−L_d(t) on each F_U(j). Uniformly across the complete profile,

    v_p(g(U)) ≥ A_d−L_d(min(p^d,2f+2k)).

For f=k=0, exact v_p(g(T_d))=A_d: it is at least the group exponent and at most v_p(F_Td(p^d))=v_p((p^d)!)=A_d by Legendre. This sharp untreated statement is about p valuation, not the exact full gcd.

The flat lowest-module budget retains p^(p^(d−1)−t)_+; the new hierarchy retains every untouched ancestral rotation as well. For one birth and p=3 the exponents d=1..6 are 0,1,8,33,112,353. At d=3 this is p^8 instead of p^7, d=4 p^33 instead of p^25. Complete removal of this group-theoretic floor requires 2(f+k)≥p^(d−1), same threshold as the flat bound; the improved contribution is the intermediate arithmetic height. Sharpness of the *stabilizer loss* does not guarantee a realizable exact final path-cover valuation for all depths.

## 3. The nine-name strong clock: lower profile valuation than the old witness

For T_2=C3[C3,C3,C3] use named rows [58,60,57,464,480,456,135,263,71]. Its inherited H=3159 and g=81. Literal independent endpoint subset DP over all 512 first masks gives the exact H valuation histogram

    v3(H)=1:378; 2:90; 3:42; 5:2.

The two neutral attachments are the all-zero and all-one cuts. The first mask 9 (new vertex beats exactly original names 0 and3) has H=11463, P(2)=213168 and gcd=3. It is strong, and the flat and hierarchical group lower bound both give3, hence g=3 **exactly**. This is a sharper first step than the previous mask73 with H13869 and content9. Among all 378 first masks with v3(H)=1 this is a minimum-H witness.

Holding this actual first tournament fixed, the next mask639 beats names 0..6 and9 (and loses to 7,8); H=39649, P(2)=900176, gcd=1. There are 576 nonneutral second masks with H coprime to3 on this specific branch; mask639 attains the minimum H among them. Both parents are strong, proper attachments preserve strongness. Thus the exact two-birth content-one escape has a different lower-clock witness (39649 versus inherited51703). Neither is a 3H+2/+4 return (the first step already exceeds both target digits). No minimization across *all* two-birth branches is claimed.

## 4. Strong sharp 3-adic partial repair for a row of triangles

For the ordered join of m triangle modules and 1≤k≤floor(m/2), take k−1 disjoint H41 gadgets B from S193 (each uses two adjacent triangle modules and one new vertex), ordered before the remaining ell=m−2k+2 old triangles. Use the final apex arbitrarily on B's, but require that it beat some vertex of the first B if k>1 and lose to some vertex of the final triangle. Choose the old-triangle cut sizes exactly as in S193 block-divisibility Eq.(13): all one except take the last size two if ell≡1 mod3. This extension is strong by the source/sink SCC reachability criterion.

S193's precise ordered-join capacities show only contributions with two adjacent C3 endpoint blocks can survive mod 3 after dividing by 3^(ell−2). Internal terms omit at most one triangle, terms involving B omit at most one, and nonadjacent C3 endpoints have an intermediate B_2(C3)=12 rather than H(C3)=3, with endpoint factor accounting giving an extra3 as in the inherited Eq.(13). The remaining adjacent C3 coefficient is multiplied by the odd H41^(k−1), a unit mod3. Therefore the same cut-size choice makes H/3^(ell−2) nonzero mod3. The flat profile lower bound proves

    v3(g(U))=v3(H(U))=m−2k.

This gives strong exact 3-adic partial repair for every allowed m,k, including k=m/2 when m is even. It is not a proof that no other primes divide g at every such strong construction, or that the odd leftover case has a strong primitive minimum. The inherited ordered-join (possibly weak) construction still supplies full gcd one at ceil(m/2).

## 5. Checks and connections

Executable integer DP, finite histogram and profile witnesses below. All counts are exact JS integers (orders≤11, total ≤11!, and P(2)≤2^11·11! below exact-number limit). The hierarchical bound is proved by the stabilizer argument, rather than extrapolated from the finite histogram.

S192 symplectic cyclic towers, S149 binary valuation observer, S189 original-source-module quotient separation and S188 physical named probes meet the S168 peer signed recursive cycle index: choose the stabilizer of *used* marks instead of discarding their entire ancestral modules. The p-adic floor arises from wreath-group symmetry; it does not give a universal arithmetic-spectrum successor. The next bottleneck is finding cheaply marked trees whose *actual* post-birth count attains the stabilized exponent at higher depths.

```js
function rows(p,d){let n=p**d,out=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let a=i,b=j;for(let k=d-1;k>=0;k--){let q=p**k,x=Math.floor(a/q),y=Math.floor(b/q);a%=q;b%=q;if(x!==y){if((y-x+p)%p<=(p-1)/2)out[i]|=1<<j;break}}}return out}
function H(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}let val=0;for(let j=0;j<n;j++)val+=dp[(N-1)*n+j];return val}
function v(a,p){let k=0;while(a%p===0){a/=p;k++}return k}
let R=rows(3,2),hist={},best=null;for(let b=0;b<512;b++){let U=R.map((x,i)=>x|(((b>>i)&1)?0:512));U.push(b);let h=H(U),val=v(h,3);hist[val]=(hist[val]||0)+1;if(best===null||val<best.val)best={b,h,val}}
console.log({R,hist,best})
let data=[];for(const p of [3,5,7])for(let d=1;d<=6;d++){let n=p**d,A=(n-1)/(p-1);for(let t=0;t<=Math.min(n,30);t++){let loss=0;for(let l=0;l<d;l++)loss+=Math.min(p**l,t);data.push([p,d,t,A-loss])}}console.log(data.filter(x=>x[0]===3&&x[2]===2));

```

Second-step and P(2) replay:
```js
function rows(p,d){let n=p**d,out=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let a=i,b=j;for(let k=d-1;k>=0;k--){let q=p**k,x=Math.floor(a/q),y=Math.floor(b/q);a%=q;b%=q;if(x!==y){if((y-x+p)%p<=(p-1)/2)out[i]|=1<<j;break}}}return out}
function H(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}let val=0;for(let j=0;j<n;j++)val+=dp[(N-1)*n+j];return val}
function v(a,p){let k=0;while(a%p===0){a/=p;k++}return k}
function P2(R){let n=R.length,N=1<<n,dp=new Float64Array(N*n),h=new Float64Array(N);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<N;S++)for(let z=S;z;z&=z-1){let i=31-Math.clz32(z&-z),v=dp[S*n+i];h[S]+=v;if(!v)continue;for(let w=R[i]&~S;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(S|(1<<j))*n+j]+=v}}let B=0;for(let s=0;s<N;s++)B+=h[s]*h[N-1-s];return [h[N-1],B]}
const gcd=(a,b)=>b?gcd(b,a%b):a;let R=rows(3,2),best=null;for(let b=1;b<511;b++){let U=R.map((x,i)=>x|(((b>>i)&1)?0:512));U.push(b);let h=H(U);if(v(h,3)===1 && (!best||h<best.h))best={b,h,U}}let M=1<<10,best2=null,prim=0;for(let b=1;b<M-1;b++){let U=best.U.map((x,i)=>x|(((b>>i)&1)?0:M));U.push(b);let h=H(U);if(h%3!==0){prim++;if(!best2||h<best2.h)best2={b,h,U}}}console.log({best,firstProfile:P2(best.U),best2,prim,secondProfile:P2(best2.U),gcd1:gcd(...P2(best.U)),gcd2:gcd(...P2(best2.U))})
```
