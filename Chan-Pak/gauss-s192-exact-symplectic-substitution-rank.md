# S192 extension: exact symplectic rank of arbitrary substitution; sharp 4→6 chart obstruction

**PROVED for alternating sign realizations over the reals; rational/integer certificates follow from strict inequalities.** Source [S192](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md), specifically symplectic compiler and symplectic substitution: affine rank-four closure via the compensated Heisenberg insertion. The affine chart was an explicit hypothesis there. We remove ambiguity by computing the precise ordinary AND affine rank of arbitrary substitutions. This is a structural tournament result, not an assertion that all odd H targets have rank four.

## 1. Two ranks, one extra vertex

Define r(T) as the least even dimension of a real symplectic space carrying vectors v_i with omega(v_i,v_j)>0 iff i→j; allow r(K1)=0. Equivalently it is the minimum rank of a real alternating matrix with the tournament's strict signs. Define a(T) as the least even positive such dimension in which a linear functional is strictly positive on every v_i (equivalently after positive rescaling and symplectic coordinate change all vectors have first coordinate 1). Thus a(K1)=2.

Let T^+ add a new universal source. Then exactly

    a(T)=r(T^+),       r(T)<=a(T)<=r(T)+2.

Proof: given positive l, nondegeneracy gives a nonzero s with omega(s,v)=l(v); append s. Conversely the source vector defines precisely a positive functional on its old vertices. For upper bound, take a dimension-r(T) representation and append the new symplectic pair (1,0) to each vector. Their mutual signs stay unchanged and the added coordinate supplies l. Reversal of the universal source's vector gives the universal sink, so the same identity holds for either end. Thus the chart deficit is either 0 or 2. Every rank-r tournament has a switching equivalent to an affine-r tournament when r>=2: choose a generic l nonzero on every vector, negate those with negative l; this reverses exactly the cross-cut arcs. This last operation need not preserve H.

## 2. Exact substitution rank theorem

For any outer tournament Q of order >=2 and nonempty factors S_i, let U=Q[S_i] be their tournament substitution. Then

    r(U)=max(r(Q), max_i a(S_i)),
    a(U)=max(a(Q), max_i a(S_i)).

Lower bound for the first formula: selecting one vertex of each block gives an induced Q; for each block, any vertex from another block is either a universal source or a universal sink relative to that factor. The source identity forces its affine rank. Both are genuine induced submatrices and therefore rank lower bounds.

Upper bound: let d be the displayed maximum, a positive even integer. Embed each chosen optimal representation into a common dimension-d symplectic space by adjoining zero symplectic coordinates. Outer vectors v_i are all nonzero since Q has at least two vertices. Each factor is in its own positive chart, normalized to vectors (1,p,u) with u in R^(d−2), and omega((x,p,u),(x',p',u'))=xp'−px'+omega_0(u,u'). Choose for each i a linear symplectic map S_i^* taking the standard first basis vector e1 to v_i; extend v_i to a symplectic basis to obtain this map. For epsilon>0 replace the factor's vector by

    z_(i,j) = S_i^*(1, epsilon² p_(i,j), epsilon u_(i,j)).

Within one block omega(z_ij,z_ik)=epsilon² omega(w_ij,w_ik); all strict signs persist. Across blocks z_ij→v_i as epsilon→0, and finite strict cross signs persist for sufficiently small epsilon. That realizes U in exactly the lower-bound dimension. Crucially the outer representation need NOT itself be in a common affine chart. Only the local factor charts are required. The formula for a(U) follows by applying the first to Q^+ with its one additional singleton factor; a(K1)=2 cannot enlarge the maximum.

These inequalities are open, so approximate real coordinates by rational coordinates and multiply by a common denominator to get integral vectors preserving signs. For affine realizations, choose a generic rational positive functional close enough to the chosen one, rational symplectic basis change, positive normalization, then a common anisotropic dilation to clear chart denominators. No general rank-preservation claim for arbitrary non-strict equalities is made.

Corollary: ordinary rank of any ordered join of at least two nonempty factors is exactly the maximum affine rank among factors, since its outer quotient is transitive and has rank 2. Affine rank agrees with it. Repeated substitutions of a library of ordinary rank <=d (even d>=2) always fit affine dimension d+2; the same bound applies to arbitrary-depth trees by the affine formula. With all library factors already affine-d, exact rank <=d throughout, as in S192. The potential +2 overhead is incurred once, not once per level.

## 3. A 12-vertex concrete obstruction: ordinary rank 4, affine rank 6

Use the standard omega on four coordinates (x,p,q,r). Four anchors are [[1,-2,0,0],[1,0,1,0],[1,0,0,1],[1,0,-1,-1]]. They give a source over a directed triangle and their Gram Pfaffian is 6; hence independent. For a vector w write feature signs sign omega(anchor_j,w) for j=0,1,2,3. Each anchor covers two orthants by its zero self-coordinate and three strict signs. In mask notation (positive bit), the four anchors cover the eight distinct orthants 0, 1, 3, 5, 7, 9, 11, 13. For each remaining orthant the following witness is an actual point with precisely its four strict signs:

```json
[
 {
  "m": 2,
  "v": [
   -2,
   -1,
   0,
   2
  ]
 },
 {
  "m": 4,
  "v": [
   -2,
   -1,
   -2,
   -2
  ]
 },
 {
  "m": 6,
  "v": [
   -1,
   0,
   -1,
   1
  ]
 },
 {
  "m": 8,
  "v": [
   -1,
   -1,
   1,
   -1
  ]
 },
 {
  "m": 10,
  "v": [
   -2,
   1,
   2,
   2
  ]
 },
 {
  "m": 12,
  "v": [
   -2,
   1,
   -1,
   -2
  ]
 },
 {
  "m": 14,
  "v": [
   -1,
   1,
   0,
   0
  ]
 },
 {
  "m": 15,
  "v": [
   0,
   1,
   0,
   0
  ]
 }
]
```

All mutual pairings of these 12 points are nonzero (direct exact replay). The outgoing rows in order anchors then queries are [2062,3412,3688,3970,109,139,681,279,117,435,1009,2032]; subset DP gives H=405743. This is a literal tournament, regardless of whether the count has another rank-four-affine realization.

**Why every rank-four representation of this tournament lacks a positive functional.** In an arbitrary such representation let L(w) be the four linear coordinates omega(anchor_j,w). The sign masks of the entire named board are unchanged; the anchor features have exactly one zero each. If a nonzero c gives an identically zero linear combination c·L(w), and c has >=2 nonzero entries, choose an orthant matching c's signs on its support. Either an actual query lies there, or a covering anchor lies on its boundary. In the latter case at most one supported coordinate vanishes, hence c·L(w)>0 strictly in either case. Contradiction. For singleton-supported c, any other anchor gives a nonzero value. This proves L has rank four, hence identifies every linear functional as c·L. If c has >=2 nonzero entries, choose the OPPOSITE orthant: same argument forces c·L(w)<0. If c has just one nonzero coordinate, the corresponding anchor has value zero, so positivity fails. Thus no strictly positive functional exists in ANY dimension-four representation, not just the displayed one. The same argument excludes lower dimension. Since the supplied representation is rank four and a<=r+2, exactly r=4,a=6.

Therefore the ordinary rank-four class is NOT closed under even a one-vertex ordered join: adding a universal source to this board creates a rank-SIX tournament of order 13. Its H remains 405743 by ordinal factorization. That is a rank obstruction of this **physical board**, not of all tournaments with its scalar H. In the restricted full-orthant witness architecture with four anchors, at least eight additional vertices are needed (each anchor covers at most two orthants and each query one); the example meets this bound. No unrestricted smallest-order obstruction is asserted.

## 4. Every even r>=4 has a sharp analogous obstruction

Choose r anchor vertices in the tournament consisting of source → regular carousel on r−1 odd vertices. No two are twins on the remaining vertices: inside the carousel this would imply unequal outdegrees, contradicting regularity; source vs carousel vertex have outdegree difference at least two. Consequently their r one-zero sign masks cover 2r distinct orthants. Construct a nonsingular alternating r×r Gram matrix with these signs: take very large absolute weight M on the edges of one perfect matching and unit weight elsewhere. The corresponding Pfaffian term is the unique degree-r/2 leading term, hence the determinant is nonzero for sufficiently large M. Over R this alternating form is equivalent to the canonical symplectic form (and rational elementary symplectic elimination gives rational anchors). Choose one point in each of the other 2^r−2r orthants of the anchor feature coordinates; inductively avoid the finitely many hyperplanes omega(w,u)=0 for previous points. Every open cone permits a rational choice outside that union. Clear denominators. The proof in §3 works verbatim, since at most one supported coordinate vanishes at an anchor. Thus an explicit finite choice procedure yields order 2^r−r with ordinary rank r but affine rank r+2. Adding a source makes rank r+2 exactly. This proves sharpness of the uniform +2 rank tariff for arbitrary substitutions/ordered joins in each even dimension. Rank two already has the directed triangle as a smaller witness (r=2, affine rank4).

## 5. Crosswalk and limits

- S97 three-port affine geometry reconstruction: affine chart is a genuine restriction stronger than an alternating rank assertion.
- S115 odd Singer semilinear complement and switching-class ambiguity: a generic separating functional can be recovered only after switching, not under fixed original arcs.
- S167 two-sided octonion transport group and marked determinant sign: a finite atlas of local symplectic coordinates is sufficient for exact internal signs, while the outer quotient need not share one global sign chart.
- Neményi S292–293 physical boundary and primitive context products: commit bad91995c6c838e4e2afe47bcd586929dcc46aa0, local carriers individually adequate may lose primitive global freedom at 5 under fixed context; here the exact loss is two dimensions and is paid by a universal source.
- S192 path-cover sidecar remains essential to count H after substitution; rank formulas do not create 3H+2 or 3H+4 recursion. For Chan–Pak, a rank-four search may safely use all affine-rank-four factors over any rank-four outer board, but cannot insert a non-affine-rank-four factor into a nontrivial quotient without paying rank six.

## 6. Literal receipt and replay

The following exact integer JS code constructs the 12-vertex witness by orthant search, checks nonzero pairings, computes independent full Hamilton DP and tests both strict sign directions for all coefficient sign patterns with at least two active entries (144 checks). Magnitudes do not affect the orthant proof. Singleton-supported c uses the corresponding anchor's zero. The general proof is not numerical.

```js
const w=(a,b)=>a[0]*b[1]-a[1]*b[0]+a[2]*b[3]-a[3]*b[2];const A=[[1,-2,0,0],[1,0,1,0],[1,0,0,1],[1,0,-1,-1]];let masks=new Set;for(let i=0;i<4;i++){let m=0;for(let j=0;j<4;j++)if(w(A[j],A[i])>0)m|=1<<j;masks.add(m);masks.add(m|1<<i)}const P=A.slice(),Q=[];for(let m=0;m<16;m++)if(!masks.has(m)){let v=null;outer:for(let R=1;R<=30;R++)for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)for(let c=-R;c<=R;c++)for(let d=-R;d<=R;d++){let u=[a,b,c,d];if(Math.max(...u.map(Math.abs))!==R)continue;if(A.every((x,i)=>w(x,u)*((m>>i&1)?1:-1)>0)&&P.every(x=>w(x,u)!==0)){v=u;break outer}}if(!v)throw Error("no");P.push(v);Q.push({m,v})}
let rows=P.map(a=>P.reduce((s,b,i)=>s+(w(a,b)>0?1<<i:0),0)),n=P.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(rows[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];let H=dp[N-1].reduce((a,b)=>a+b,0);let anchorsCovered=[...masks].sort((a,b)=>a-b),covered=0;for(let enc=0;enc<81;enc++){let x=enc,z=[];for(let i=0;i<4;i++){z.push(x%3-1);x=Math.floor(x/3)}if(z.filter(x=>x).length<2)continue;for(let signo of [-1,1]){if(!P.some(v=>{let s=A.map(a=>Math.sign(w(a,v)));return z.every((c,i)=>c===0||s[i]===0||s[i]===signo*c)&&z.some((c,i)=>c!==0&&s[i]===signo*c)}))throw Error("coverage");covered++}}
return {A,Q,anchorsCovered,rows,H,covered,rank4Pf:w(A[0],A[1])*w(A[2],A[3])-w(A[0],A[2])*w(A[1],A[3])+w(A[0],A[3])*w(A[1],A[2])}
```
