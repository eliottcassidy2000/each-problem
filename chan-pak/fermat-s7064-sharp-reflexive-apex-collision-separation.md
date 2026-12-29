# S7064: sharp random-apex separation of reflexive determinant collisions

Archive transfer 7064, base 2362, source [reflexive_determinant_tournament_geometry_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reflexive_determinant_tournament_geometry_20261207). Both files were read completely (README.md 8,150 bytes, check.js 2,476 bytes). The archive proves the reflexive determinant floor, its cut/shift profile ceiling S², six-site collision masks 85 and 186 with H=17 and 13, and a weighted ordered-shore matrix identity representation. Atlas: [signed cut, Pfaffian seam, prefix depth](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-signed-cut-pfaffian-prefix-depth.md). The new theorem is about the exact probability that an added named apex fails to separate the old collision.

## Theorem (sharp 3-to-5 support transition)

Let S,T be real n-by-n skew tournament sign matrices (off-diagonal entries ±1) with S²=T² and different Hamilton path counts. For an independent uniform vector w in {−1,+1}^n add a named apex with the same attachment w to both:
```
S_w = [ S    w  ]     T_w = [ T    w  ].
      [−w^T  0  ]           [−w^T  0  ]
```
Then the augmented **entire labelled cut/shift reflexive determinant profiles** agree with probability at most **3/16**. This bound is sharp on the archive's six-vertex pair. More strongly the same bound holds if S,T are not isomorphic, regardless of whether H differs. The only possible equality case for a nonisomorphic pair has rank(S−T)=2 and its changed-edge carrier consists of three signed shores of sizes 1,1,3 (five active vertices, possibly others unchanged). The three-singleton case is necessarily an isomorphic pair. This exhibits a literal 3→5 active-support boundary for the two-dimensional obstruction, not a proof of Chan–Pak.

### 1. The extra mark

Let D=(S−T)/2 and M=(S+T)/2. The hypothesis gives MD+DM=0. Squaring the added matrices gives shared upper-left S²−ww^T and distinguished last-column difference 2Dw. By the archive's entire-cut-profile equivalence, invisibility is exactly Dw=0. It is enough to read the n mixed cut-triangle differences between the apex and each old vertex; no high-degree determinant evaluations are required. Indeed for a labelled skew matrix U the archive computes c(++ or single/double flips) mixed difference exactly (U²)_ij. So these apex probes measure Sw (the other terms in this profile were already known). This is a concrete named port test, not the path count of the enlarged board.

For any rank r matrix D, choose r independent columns. Conditional on all the other coordinates of w, the equation Dw=0 has at most one solution for these r binary coordinates. Thus P(Dw=0)≤2^(-r). The rank of a nonzero real skew matrix is even; rank≥4 yields ≤1/16, so only rank two can give the proposed maximum.

### 2. Rank two has a three-shore normal form

Choose a,b with D_ab=1, exchanging a,b if needed. A rank-two alternating matrix has all four-Pfaffians zero, hence the identity
D_ij = D_ai D_bj − D_aj D_bi.
Put v_i=(D_ai,D_bi) in {−1,0,1}². Zero vectors are precisely isolated changed-edge sites. All nonzero vectors have one of four projective directions: (1,0),(0,1),(1,1),(1,−1). Both axes occur (from the chosen pivot); the last two cannot coexist because their determinant has magnitude 2. Thus there are two or three nonempty shores G_i, each carrying a fixed primitive direction vector times a sign u_a=±1. Within a shore D vanishes, and between distinct shores D has a rank-one block ±u_i u_j^T. This is a classification of the changed edges, not of the whole tournament.

All between-shore edges changed, so M_{ij}=0 there; within a shore M_{ii} is an ordinary skew tournament matrix. The (i,j) block of MD+DM=0 is
M_ii u_i u_j^T + u_i u_j^T M_jj=0
after removing its common sign. Other blocks contribute zero since D vanishes on spectators and M vanishes between changed shores. Right multiply by u_j: u_j^T M_jj u_j=0 by skewness, so M_ii u_i=0. Similarly M_jj u_j=0. Each shore size must be odd: an even-order skew tournament matrix is nonsingular, since its Pfaffian is an odd sum of ±1 terms. In fact the switch with shore signs u_i makes each internal tournament regular. This is a substantive restriction from the common square, not just the rank of the difference.

Write X_i=u_i^T w_{G_i}, a sum of independent fair signs. For two shores the kernel equation demands X_1=X_2=0, impossible since both sizes are odd. For three shores the kernel equation demands X_1=±X_3, X_2=±X_3 (fixed signs); the probability depends only on the three shore sizes a,b,c:
```
P(Dw=0) = sum_t p_a(t) p_b(t) p_c(t)
p_m(t)=2^(-m) binom(m,(m+t)/2)
```
with p_m(t)=0 if the binomial index is outside 0..m or not integral. This is the exact invisible-apex law; spectator signs do not affect it.

If a=b=c=1 the active support is a triangle whose arcs are all reversed. For every outside vertex, the equation (MD+DM)_{active,outside}=0 forces its sign column into the one-dimensional kernel of the active D; that kernel has generator with all coordinates ±1. On the active triangle S=D and T=−D. If the triangle is cyclic its kernel is constant and any transposition reverses it while preserving all outside attachments. If transitive its kernel, in topological order, is (1,−1,1); transposing the first/last reverses the triangle and preserves all outside attachments. Hence the two complete tournaments are isomorphic. This case has invisibility 1/4 but cannot change Hamilton count or ordinary isomorphism type.

Otherwise at least one shore has odd size≥3. For every odd m, max_t p_m(t)=binom(m,(m−1)/2)/2^m decreases strictly with m by the ratio (m+2)/(m+3) for m→m+2. Therefore max≤3/8 for m≥3 and ≤1/2 for every odd m. Bounding two factors and summing the third gives P≤(3/8)(1/2)=3/16. Equality requires sizes (3,1,1) up to permutation: m≥5 has max≤5/16, and if two sizes≥3 their product≤9/64. For (1,1,3) the sum over t=±1 equals 2(1/2)^2(3/8)=3/16. This proves the bound and its rank-two equality structure.

### 3. Sharp witness and exact verification

Use the archive's increasing-pair lexicographic masks 85 and 186. Their difference D is
```
 0 −1  1 −1  1  0
 1  0  1 −1  1  0
−1 −1  0  0  0  0
 1  1  0  0  0  0
−1 −1  0  0  0  0
 0  0  0  0  0  0
```
so shores {0}, {1}, {2,3,4} with sign vector (+,−,+) in the third; 5 is a spectator. Direct subset DP gives H=17,13 and matrix multiplication gives S²=T². Exactly 12 of 64 sign vectors are invisible (binary mask notation 1,6,13,18,25,30,33,38,45,50,57,62). This is a sharp 5-active-site obstruction that requires an extra spectator in this witness; we do not assert an H collision already at total order five.

Independent exhaustive verification, all labelled boards through n=6, grouped by exact off-diagonal S² (diagonal fixed):
```
n  boards  square classes  unordered same-square pairs  different H
3      8      4                4                          0
4     64     25              144                          0
5   1024    352             1152                          0
6  32768  11072            74752                      11520
```
At n=6, of the 11,520 H-distinct pairs, 5,760 have no invisible apex, 2,880 have 4/64, and 2,880 have 12/64. All 737,280 exact pair/attachment checks pass.

```js
function S(n,m){let a=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  a[i][j]=m>>k++&1?-1:1;a[j][i]=-a[i][j];}return a}
function key(A){let v=[],n=A.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let t=0;for(let k=0;k<n;k++)t+=A[i][k]*A[k][j];v.push(t)}return v.join(",")}
function H(A){let n=A.length,dp=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i])
  for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j]>0)dp[m|1<<j][j]+=dp[m][i];
 return dp.at(-1).reduce((a,b)=>a+b,0)}
for(let n=3;n<=6;n++){
 let G=new Map(),N=1<<(n*(n-1)/2);
 for(let m=0;m<N;m++){let a=S(n,m),k=key(a);if(!G.has(k))G.set(k,[]);
  G.get(k).push({m,a,h:H(a)})}
 let pairs=0,hdiff=0,dist={};
 for(let g of G.values())for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){
  pairs++;if(g[i].h===g[j].h)continue;hdiff++;
  let d=g[i].a.map((r,k)=>r.map((v,l)=>(v-g[j].a[k][l])/2)),good=0;
  for(let w=0;w<1<<n;w++)
   if(d.every(r=>r.reduce((a,v,l)=>a+v*(w>>l&1?-1:1),0)===0))good++;
  if(16*good>3*(1<<n))throw Error("bound");dist[good]=(dist[good]??0)+1;
 }
 console.log(n,N,G.size,pairs,hdiff,dist)
}
```

### 4. Consequences and transfer limits

With q *independently sampled* attachments, the probability any fixed H-distinct collision remains invisible is at most (3/16)^q, sharply attained for the witness. For a finite named bank of P H-distinct pairs, a union bound gives a common bank of q attachments that separates every pair whenever P(3/16)^q<1. An apex is an independent *experiment* here, not claiming that a single physically appended sequence of vertex choices has independent flags, or that the resulting entire tournament has any desired Hamilton count. The full marked attachment-vector read is analogous to a return-bank consumption test for Chan–Pak: an aggregate square signature can hide H, but a small collection of additional named boundary vectors separates a specified finite bank. It still does not realize new H values at prescribed heights.

The observed 3-to-5 rank-two transition connects with [Littlewood's sharp Ferrers repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/e97cdcb56eefb0996139a1fc7b6b78964cbd81ea) and the collaborative excess-one Lucas tiling / excess-two failure results: low-budget repairs preserve more structure than a scalar comparison alone reveals; the actual marked differences distinguish the two phenomena. The proof mechanisms are distinct (rank-two Plücker identity versus cyclic gap geometry).

Three pinned archive lenses:
- [Energy cluster merge versus split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22809-L22819): archive extremum claim under its carrier, motivating a size-sensitive bound rather than treating shores uniformly.
- [Beta-one-specific seesaw](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L66942-L66952): distinguishes a constraint from a fixed-dimensional factorization; here both are explicitly proved and coupled.
- [Metric-retaining near-graph observer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58401-L58411): keeping a stronger mark changes the realized class set; the archive's numerical mapping census is not an unrestricted Lonely Runner proof.

Next: determine whether the five-active-site sparse collision persists under regular completion with H-distinct founders, or whether requiring both full scores and S² forces a larger minimum active shore. No general Chan–Pak or Collatz result follows.
