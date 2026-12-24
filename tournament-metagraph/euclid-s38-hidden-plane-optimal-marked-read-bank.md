# Hidden skew planes: exact fixed and adaptive marked-read banks

Follow-up to [Boxeph S38, rotation pass 108](https://github.com/eliottcassidy2000/each-problem/blob/8a704cd0857152b3dc9e3473b21d3e23c22ca15a/tournament-metagraph/euclid-boxeph-s38-order8-walk-tower-hidden-plane.md). The marked-triangle question was asked in the archive rotation exchange. These are new follow-up results, **not** another chronological record.

## 1. The six order-eight failures

Decode the six published mask pairs, sort vertices lexicographically by full integer tuples (A1,A²1,...,A⁸1), all distinct. Read a triangle i,j,k as cyclic iff A_ij=A_jk=A_ki. Integer subset/end DP reproduces H pairs (433,441), (441,433), (539,539), (539,539), (539,531), (539,531).

Triangle 012 gives pairwise bits (1,0),(0,1),(0,0),(0,1),(0,1),(0,1). It distinguishes all four H-changing ambiguities, and five of six total. Triangle 013 additionally distinguishes the third pair. Exhaust all 56 triples and 28 edges: no single fixed query (cyclicity or adjacency) distinguishes the six, but 187 pairs of triangles and 94 pairs of arcs do. Four individual triangles distinguish all H-changing pairs: 012,015,123,457. One directed arc does so: 3→7 (or its complement). Fixed arcs 0→2 and 1→2 distinguish all six.

## 2. Universal adaptive read, diagonal obstruction

Let two actual tournament matrices A,B have common aligned full walk tower and common p. Write W for their common visible Krylov space containing 1, U=W^perp. If dim U=2 and they differ, W is reducing for both because A^T=J-I-A and B^T=J-I-B. The hidden blocks are -I/2 ± K with K nonzero skew; hence B|U=(A|U)^T, and the visible blocks agree.

For every real polynomial f, f(A)-f(B) is zero on W and skew on U. **Every** paired same-vector read x^T f(A)x=x^T f(B)x (for every real x). The same identity holds for resolvents at all sufficiently large real z by power series. By Cramer's rule diagonal resolvent entries are the corresponding one-vertex-deleted characteristic polynomials divided by their common characteristic polynomial; hence every named one-vertex-deleted spectrum is also identical.

One tower-adaptive adjacency read always suffices: compute U, choose two physical coordinate vectors whose U projections are linearly independent. Their alternating area is nonzero, making A_ij-B_ij nonzero. Such a pair exists because projected coordinate vectors span U. Two candidate completions at most, distinguished by one bit.

## 3. New all-order classification: the support of an actual hidden-plane flip has three ODD parts

For arbitrary nonzero rank-two tournament difference D=A-B, normalize D_ab=1 by ordering endpoints. The rank-two Plücker relation gives D_ij=x_i y_j-y_i x_j with x_i=D_ia, y_i=D_ib. Entries x,y in {-1,0,1}, and endpoints give both axial lines. Both diagonal lines cannot coexist: their determinant has magnitude 2, prohibited for an adjacency difference. Non-isolated support therefore a complete bipartite or tripartite graph, whose parts consist of nonzero vectors lying on the same one-dimensional line. Isolates have both coordinates zero.

In the actual codim-two hidden-plane setting above, im D=U. Further 2A|U=-I+D because the two hidden blocks are opposite skew signs.

**Bipartite support impossible:** if only the two axial lines occur, x,y have disjoint supports. On the x part, D x has zero entries since x^T y=0. Thus 2Ax=-x+Dx has odd entries on that part, impossible as A,x are integral. The same parity argument works without invoking any spectral estimate.

For three parts P,Q,R (x-axis, y-axis, one diagonal), reduce the identity 2Ax=-x+Dx mod 2. On P, x=1 mod2 and Dx=|R| mod2, so |R| is odd. On R, x=1 and Dx=|P| mod2, so |P| is odd. Apply the identity to y to force |Q| odd. Thus every actual nontrivial codim-two flip has complete tripartite support with all three part sizes odd. The six observed supports of sizes3,3,1 are consistent; no claim every such shape occurs with codimension exactly two.

This removes the abstract bipartite trade from the actual spectral hidden-plane problem. It also answers a fixed-bank optimization exactly.

## 4. Sharp all-order fixed adjacency bank for named reconstruction

For n>=3, a fixed bank E of queried edges distinguishes every pair of *labeled* tournaments having the same full aligned tower, p, and hidden dimension exactly 2 **iff** the complement graph of unqueried edges is triangle-free.

Sufficiency: any nontrivial ambiguity's support is complete tripartite from section 3, so contains at least one triangle; a triangle-free complement cannot contain it.

Necessity: for any unqueried triangle take a directed C3 on its three vertices followed in ordinal sum by n-3 singleton vertices in a fixed transitive order. Reverse just the C3. Outside contacts uniform, so tower and spectrum unchanged. The visible dimension is exactly n-2: on the transitive tail of m=n-3 vertices the vectors 1,T1,...,T^(m-1)1 are independent (triangular binomial basis in reverse position); A^m1 has zero tail and positive constant on C3. These give m+1 independent visible vectors, and all tower vectors constant on C3, so no more. For m=0 the same assertion holds with only 1. The two labeled matrices differ exactly on the unqueried triangle. They are isomorphic by a relabeling inside that module and have equal H: the necessity applies to *named matrix recovery*, not H recovery modulo isomorphism or the distinct-tuple subcase.

Therefore the minimum universal fixed bank size is binom(n,2)-floor(n²/4). Upper bound leave an unqueried balanced complete bipartite graph. For lower bound recall the elementary Mantel argument: every edge uv in a triangle-free graph has d(u)+d(v)<=n; summing yields sum d²<=ne, while Cauchy gives sum d²>=4e²/n, hence e<=n²/4. This contrasts with exactly one adaptive read and the finite n8 census's two fixed reads. Different scopes, no contradiction.

## 5. Replay (exact integer)

```js
const pairs=[[84459684,17965208],[10617617,50905537],[17928458,17641889],[25514385,17896460],[25522322,17118242],[25481506,17371684]];
function mat(m){let a=Array.from({length:8},()=>Array(8).fill(0)),b=0;for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){a[i][j]=(m>>b++)&1;a[j][i]=1-a[i][j]}return a}
function canon(a){let v=Array(8).fill(1),r=Array.from({length:8},()=>[]);for(let k=0;k<8;k++){v=a.map(row=>row.reduce((s,x,j)=>s+x*v[j],0));v.forEach((x,i)=>r[i].push(x))}let idx=Array.from({length:8},(_,i)=>i).sort((i,j)=>{for(let k=0;k<8;k++)if(r[i][k]!==r[j][k])return r[i][k]-r[j][k];return 0});if(new Set(r.map(x=>x.join(","))).size!==8)throw Error("ties");return idx.map(i=>idx.map(j=>a[i][j]))}
function H(a){let d=Array.from({length:256},()=>Array(8).fill(0));for(let i=0;i<8;i++)d[1<<i][i]=1;for(let m=1;m<256;m++)for(let i=0;i<8;i++)if(d[m][i])for(let j=0;j<8;j++)if(!(m>>j&1)&&a[i][j])d[m|1<<j][j]+=d[m][i];return d[255].reduce((s,x)=>s+x,0)}
const mats=pairs.map(p=>p.map(m=>canon(mat(m)))),edges=[],tri=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){edges.push([i,j]);for(let k=j+1;k<8;k++)tri.push([i,j,k])}
const cyc=(a,[i,j,k])=>+(a[i][j]===a[j][k]&&a[j][k]===a[k][i]);
function masks(q,read){return q.map(x=>mats.reduce((s,[a,b],i)=>s+((read(a,x)!==read(b,x))<<i),0))}
let tm=masks(tri,cyc),em=masks(edges,(a,[i,j])=>a[i][j]);let Hs=mats.map(p=>p.map(H)),need=Hs.reduce((s,[a,b],i)=>s+((a!==b)<<i),0);
let allpair=(q,m)=>q.flatMap((a,i)=>q.slice(i+1).filter((b,j)=>(m[i]|m[i+j+1])===63).map(b=>[a,b]));
if(JSON.stringify(Hs)!==JSON.stringify([[433,441],[441,433],[539,539],[539,539],[539,531],[539,531]]))throw Error("H");
if(tm.includes(63)||em.includes(63)||allpair(tri,tm).length!==187||allpair(edges,em).length!==94)throw Error("bank");
if((tm[0]&need)!==need||(tm[0]|tm[1])!==63)throw Error("triangle");
```

Historical roots: S37 cyclic-crossing invariant label loss, S102 regular-tower counterexamples, S316 marked integral staircase. Cauchy S274's gauge tomography concerns a different observer; Fermat/Euler's all-alphabet conductor theorem gives another sharp read-bank distinction. Here the actual tournament adjacency alphabet and parity, not a Fourier gauge, eliminate the rank-two bipartite possibility. No Chan–Pak completeness follows.
