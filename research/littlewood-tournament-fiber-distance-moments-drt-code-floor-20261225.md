# Tournament fiber-code distances: exact second/fourth moments and the DRT error-correction floor

Pass 506/5413, pinned index 242, [Kind-Pasteur March 14 S74](https://github.com/eliottcassidy2000/math/commit/35293e3360ef5b20ac4aff5caefebacf3bea6481). The source corrects its triangle-only Hamilton computation and explores H-fibers as binary codes. The correction is necessary: ordinary OCF counts all actual directed odd cycles. We replace pair-distance sampling with structural distance moments, and distinguish the error-correction property of a DRT code from arbitrary H-fibers.

## 1. Exact Hamming code variance for any invariant ensembles

Let T,U be independent random labelled tournaments of order n≥3 with distributions invariant under relabeling (e.g. uniform on two given Hamilton fibers, regular boards, or one isomorphism orbit). Write their skew sign matrices S,T' and let m=binom(n,2), W=n binom(n−1,2). Put
```
a = (E||S1||²−n(n−1))/(2W),
b = (E||T'1||²−n(n−1))/(2W).
```
The Hamming distance D between arc vectors satisfies
```
E D = m/2,
Var D = m/4 + (W/2) a b.
```
Indeed the sign of a fixed arc averages to zero by the endpoint transposition. The sign product of two disjoint edges also averages to zero by the transposition of one edge's endpoints, which fixes the other edge. For adjacent edges both directed toward or away from the common endpoint, the expectation is the same a (b on the other board): expand the squared centered score sum ||S1||²=n(n−1)+2Σ_wedges S_ij S_ik. An inconsistent choice of edge signs contributes the same minus sign on both independently sampled boards. Therefore the covariance of the corresponding sign products is ab precisely on W wedges and zero otherwise. Since D=(m−Σ_e S_eT'_e)/2 the formulas follow.

For a *single uniform H-fiber* a=b, so the correction is nonnegative. Its diameter is exactly m by global converse. Its mean distance among distinct codewords (without replacement) is (m/2)·|C|/(|C|−1), not exactly m/2. The mixed-fiber result permits a negative variance correction.

Examples:
* Transitive ensemble a=1/3; Var D=n(n−1)(2n+5)/72, the usual permutation-inversion variance.
* Regular ensemble at odd order a=−1/(n−2); Var D=n²(n−1)/(8(n−2)), irrespective of which regular class, Hamilton value, or union of regular classes.
* Independent regular and transitive ensembles: Var D=n(n−1)/24.
All follow from the literal named two-edge average. Equal second moments for regular code orbits do not imply equal distance laws.

## 2. Exact fourth central moment on regular orbits; a spectral limit of the read

For odd n≥7 and a fixed regular skew sign matrix S, put v=tr S^4 and
```
C=v−n(n−1)(2n−3).
```
Consider the signed injective sums over four-edge shapes, with a path read along its path, tree edges oriented away from its center/branch, cycle along the cycle, and each wedge outward from its center. The complete potentially nonzero inventory and exact values are:

| shape | number of distinct named supports | total signed injective sum |
|---|---:|---:|
| four-edge path | (n)_5/2 | −C+(n−3)n(n−1) |
| 4-star | (n)_5/24 | 3n(n−1)(n−3) |
| three-leaf branched tree with one subdivided edge | (n)_5/2 | −n(n−1)(n−3) |
| square | (n)_4/8 | C |
| two disjoint wedges | (n)_6/8 | n(n−1)(n−3)(n−7)+2C |

Any other four-edge set contains an isolated edge component or a triangle with pendant edge. A relabeling flips the product's sign (swap endpoints of the isolated component, or the two non-pendant triangle vertices), so its average is zero. These are all possibilities by connected component size.

**Proof.** For the square, remove repeated opposite labels from tr S^4. There are 2n(n−1)^2−n(n−1) such closed words, all product +1, yielding C. For the four-edge path, sum over its terminal label e, excluding a,b,c,d. Zero row sum says Σ_e S_de=−(S_da+S_db+S_dc) on those allowed labels. The first contribution is −C, the second has a pendant triangle and cancels, the third is +(n−3)n(n−1) because the remaining two-edge *directed* path sum is +n(n−1). For the branched tree, identical summation over its final leaf gives the *outward* wedge sum −n(n−1) times n−3, and both other contributions are pendant triangles. For the star, each row has equally many signs ±; coefficient of t^4 in (1−t²)^((n−1)/2), multiplied by 4!, gives the stated sum. For two disjoint wedges, first fix the three labels a,b,c of the first outward wedge. The wedge sum on the remaining n−3 labels is Σ_d (Σ_remaining e S_de)^2−(n−3)(n−4). The inner row sum is −(S_da+S_db+S_dc). Its three squared terms give 3(n−3); two of the three cross terms form pendant triangles and cancel after summing a,b,c; third forms the square, counted twice. Multiplying the constant term by the first outward-wedge sum −n(n−1) gives the table's final formula.

For independent uniformly relabelled regular S,T', divide the five signed sums by the corresponding falling factorial (n)_v to get μ_S(shape), μ_T'(shape). Let Z=m−2D, A=1/(n−2)^2. Expansion of Z^4 by repeated edge labels gives
```
E Z² = m + 2 W A
E Z⁴ = m + 6 binom(m,2) + (12m−16) W A
         + 24 Σ_shape count(shape) μ_S(shape) μ_T'(shape).
```
The two-pair multiplicity coefficient comes from 8 terms of type e³ f and 12(m−2) terms of type e² f g for each unordered remaining pair. Hence the central fourth moment of D is E Z^4/16 and is determined solely by n, tr S^4 and tr T'^4 in the regular case. This is an exact fourth-moment spectral *sufficiency*, not sufficiency for the entire histogram; the earlier nine-site cospectral theta distinction suggests examining higher moments.

At n=7 carousel/carousel gives E Z^4=3033.8, Paley/carousel 2048.2, Paley/Paley 3213, whereas all have E Z²=29.4. The regular code distance variance is blind to this fourth-moment difference. Small exact permutation DP checks through n=9, direct signed motif checks through n=11, and distance histograms for labelled copies of the carousel and Paley7 are in the replay. In particular Paley7 has distance floor six in its labelled orbit; carousel order 7 has distance floor three.

## 3. Universal DRT code distance bound (all doubly regular boards, not just one class)

**Theorem.** For distinct doubly regular tournaments S,T' on the same n≥7 named vertices, their arc Hamming distance satisfies
```
D(S,T') ≥ (n+5)/2.
```
This improves the trivial minimum three forced by regular score equality, and is sharp at n=7 (explicit orbit checks below). It applies to pairs from different DRT isomorphism classes as well. For n=3 the two labelled directed cycles have distance three and constitute the small exception.

**Proof.** Doubly regular tournaments have n≡3 mod4 and S²=(T')²=J−nI. Let X=(T'−S)/2. Its nonzero entries are ±1, each flipped unordered arc contributes two opposite entries, and every row sums to zero. Denote the set of changed vertices by I of size t and the number of flipped arcs by k. In a nonzero row there are r outgoing changes and r incoming changes with r≥1. Choose a row of minimum r. Then k≥rt because the sum of these row half-degrees is k.

Let x be that row of X. From (S+2X)²=S², in every column j outside I we get (XS)_ij=0 (the columns of X and X² vanish there). Thus xS is supported on I. As ||x||²=2r and sum x=0,
```
||xS||² = x(nI−J)xᵀ = 2rn.
```
Every coordinate of xS has absolute value ≤2r; in each of the 2r columns indexed by a nonzero coordinate of x the diagonal zero of S sharpens this to ≤2r−1. Consequently
```
2rn ≤ (t−2r)(2r)² + 2r(2r−1)²
n ≤ 2rt−4r+1
k ≥ rt ≥ (n−1)/2+2r ≥ (n+3)/2.
```

It remains to exclude equality k=(n+3)/2. All the inequalities would be equalities, forcing r=1 in every changed row and t=k. The flipped arcs in the old tournament therefore form a vertex-disjoint union of directed cycles. For each cycle vertex, its predecessor and successor have identical contacts to every vertex outside I, from the kernel equation xS=0 there; to every other vertex of I except those two, the contacts are opposite, from equality in the bound |(xS)_j|≤2. The integer t=(n+3)/2 is odd, so one component of this flipped graph is an odd directed cycle. If another changed component exists, any vertex in it must see neighboring-at-distance-two vertices of that odd cycle with opposite signs. Iterating distance two around the odd cycle produces a contradiction. Hence I is a single odd cycle.

Every vertex outside I now sees all of I identically (equality of contacts along the distance-two cycle). But t=(n+3)/2 exceeds the old degree (n−1)/2 and at least one vertex remains outside I for n≥7. Neither domination of I nor losing to all I is possible for a regular vertex. Thus equality is impossible, and since k is integer it is at least (n+5)/2. This uses the full doubly regular matrix identity, not merely the common score or H count. Standard error correction can uniquely correct up to floor((d_min−1)/2) arbitrary arc flips in this labelled DRT code, in contrast to arbitrary Hamilton fibers.

## Replay

The moment proof is tested by direct injective motif sums and exact enumeration of all relative permutations for the selected small regular founders.

```js

function paley(n){let sq=new Set;for(let i=1;i<n;i++)sq.add(i*i%n);return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:sq.has((j-i+n)%n)?1:-1))}
function car(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:(j-i+n)%n<=(n-1)/2?1:-1))}
function mul(A,B){return A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)))}
function fall(n,k){let f=1;for(let i=0;i<k;i++)f*=n-i;return f}
function motifs(S){let n=S.length,t=mul(S,S);let tr=mul(t,t).reduce((a,r,i)=>a+r[i],0),N=n*(n-1),cycle=tr-N*(2*n-3);return {tr,shapes:[-cycle+(n-3)*N,3*N*(n-3),-N*(n-3),cycle,N*(n-3)*(n-7)+2*cycle]}}
function direct(S,v,edges){let n=S.length,a=[],z=0;function go(m){if(a.length===v){let p=1;for(let [i,j] of edges)p*=S[a[i]][a[j]];z+=p;return}for(let i=0;i<n;i++)if(!(m>>i&1)){a.push(i);go(m|1<<i);a.pop()}}go(0);return z}
let types=[[5,[[0,1],[1,2],[2,3],[3,4]],2],[5,[[0,1],[0,2],[0,3],[0,4]],24],[5,[[0,1],[0,2],[0,3],[3,4]],2],[4,[[0,1],[1,2],[2,3],[3,0]],8],[6,[[0,1],[0,2],[3,4],[3,5]],8]];
function expected(S,T){let n=S.length,m=n*(n-1)/2,w=n*(n-1)*(n-2)/2,a=1/(n-2)**2,A=motifs(S).shapes,B=motifs(T).shapes,z4=m+6*m*(m-1)/2+(12*m-16)*w*a;for(let i=0;i<5;i++){let [v,edges,aut]=types[i];if(v<=n)z4+=24*A[i]*B[i]/(aut*fall(n,v))}return [m+w*2*a,z4]}
function exact(S,T){let n=S.length,perm=[],z2=0,z4=0,sz=0;function go(used){if(perm.length===n){let z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)z+=S[i][j]*T[perm[i]][perm[j]];z2+=z*z;z4+=z**4;sz++;return}for(let i=0;i<n;i++)if(!(used>>i&1)){perm.push(i);go(used|1<<i);perm.pop()}}go(0);return [z2/sz,z4/sz,sz]}
let out=[];for(let n of [5,7,9,11]){let bank=[car(n)];if(n===7||n===11)bank.push(paley(n));for(let S of bank){let {tr,shapes}=motifs(S);for(let i=0;i<5;i++){let [v,e]=types[i];if(v<=n){let a=direct(S,v,e);if(a!==shapes[i])throw Error([n,tr,i,a,shapes[i]])}}}if(n<=9)for(let S of bank)for(let T of bank){let A=expected(S,T),B=exact(S,T);if(A.some((x,i)=>Math.abs(x-B[i])>1e-7))throw Error([n,A,B]);out.push({n,trS:motifs(S).tr,trT:motifs(T).tr,Z2:A[0],Z4:A[1],perms:B[2]})}}console.log(JSON.stringify(out));
```

Computed pair moment values:
```json
[
 {
  "n": 5,
  "trS": 180,
  "trT": 180,
  "Z2": 16.666666666666664,
  "Z4": 946.6666666666666,
  "perms": 120
 },
 {
  "n": 7,
  "trS": 742,
  "trT": 742,
  "Z2": 29.4,
  "Z4": 3033.7999999999997,
  "perms": 5040
 },
 {
  "n": 7,
  "trS": 742,
  "trT": 294,
  "Z2": 29.4,
  "Z4": 2048.2000000000003,
  "perms": 5040
 },
 {
  "n": 7,
  "trS": 294,
  "trT": 742,
  "Z2": 29.4,
  "Z4": 2048.2000000000003,
  "perms": 5040
 },
 {
  "n": 7,
  "trS": 294,
  "trT": 294,
  "Z2": 29.4,
  "Z4": 3213,
  "perms": 5040
 },
 {
  "n": 9,
  "trS": 2088,
  "trT": 2088,
  "Z2": 46.285714285714285,
  "Z4": 7897.371428571428,
  "perms": 362880
 }
]
```
The following orbit histograms count relative permutations from one fixed labelled representative, so each physical target is repeated |Aut| times. In particular Paley7 has positive entries first at distance 6 (441 permutations, or 21 distinct labelled copies). All listed histograms include the identity target, and are symmetric under d↔m for the self-converse founders.
```json
[
 {
  "n": 3,
  "tr": 18,
  "dist": {
   "0": 3,
   "3": 3
  }
 },
 {
  "n": 5,
  "tr": 180,
  "dist": {
   "0": 5,
   "3": 25,
   "4": 25,
   "5": 10,
   "6": 25,
   "7": 25,
   "10": 5
  }
 },
 {
  "n": 7,
  "tr": 742,
  "dist": {
   "0": 7,
   "3": 49,
   "4": 49,
   "6": 147,
   "7": 455,
   "8": 490,
   "9": 490,
   "10": 833,
   "11": 833,
   "12": 490,
   "13": 490,
   "14": 455,
   "15": 147,
   "17": 49,
   "18": 49,
   "21": 7
  }
 },
 {
  "n": 7,
  "tr": 294,
  "dist": {
   "0": 21,
   "6": 441,
   "7": 441,
   "9": 735,
   "10": 882,
   "11": 882,
   "12": 735,
   "14": 441,
   "15": 441,
   "21": 21
  }
 },
 {
  "n": 9,
  "tr": 2088,
  "dist": {
   "0": 9,
   "3": 81,
   "4": 81,
   "6": 324,
   "7": 810,
   "8": 567,
   "9": 756,
   "10": 3240,
   "11": 6237,
   "12": 7182,
   "13": 10287,
   "14": 20412,
   "15": 29619,
   "16": 33777,
   "17": 42930,
   "18": 50256,
   "19": 42930,
   "20": 33777,
   "21": 29619,
   "22": 20412,
   "23": 10287,
   "24": 7182,
   "25": 6237,
   "26": 3240,
   "27": 756,
   "28": 567,
   "29": 810,
   "30": 324,
   "32": 81,
   "33": 81,
   "36": 9
  }
 }
]
```

Reference archive lens: [Paley lattices and codes](https://github.com/eliottcassidy2000/math/blob/9beac1b65ca8054e628073c904c0c842017e9b46/05-knowledge/results/lattices_codes_tournaments_20261021.md) connects orbit structure to quadratic signed reads; [named intersection](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5) explains why the square and two wedges must retain actual labels; [skew-norm carousel proof](https://github.com/eliottcassidy2000/each-problem/commit/e77835b800e1062e105b3c8944039a7fd43b9e02) distinguishes collapse of fourth traces from exact orientation distances. Peer [quadratic gauge capacity for DRT descendants](https://github.com/eliottcassidy2000/each-problem/commit/98c87366bb0a27abbc1c205485bb35c0c97383b7) is a different modular problem; the new inequality is a metric code bound across the entire DRT family at fixed order. No general extremal Hamilton claim.
