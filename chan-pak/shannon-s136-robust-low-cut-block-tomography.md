# S136 extension: robust almost-block theorem for low tournament insertion cuts

**PROVED all orders.** The low ear band has a geometric stability law, not just a scalar gap. This extends [S136 positive path-cut lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/ear_geometry/positive_cut_geometry.md). No unrestricted Chan–Pak coverage claim.

## 1. The invariant cut and its normalized budget

For a vertex-transitive tournament T of odd order n>=3, let F(S) count Hamiltonian words after adding an apex with out-neighbors S. Use inherited positive path kernel R_ij=sum H(T-P) over directed simple i-to-j paths with an even number of vertices. Thus F(S)=H(T)+2 sum_(i in S,j outside S)R_ij. The symmetrized weights w_ij=R_ij+R_ji satisfy w_ij>=rho=min_(i<j)H(T-{i,j})>0. Vertex transitivity gives zero divergence, so F(S)=F(V-S). Write m=min_nontrivial F.

For a nonnegative real excess budget D, call a cut low if F(S)<=m+D. Represent its unordered split by its unique smaller side A, d=|A|<= (n-1)/2. Let k=floor sqrt(D/rho).

**Robust-block theorem.** For every such A:
* either d<=2k;
* or A lies in a unique block B of the chosen transitive automorphism group G, where B is its minimal containing block, with
  d <= h=|B| <= d^2/(d-k), h|n, h<n.
  In particular b=h-d<=floor(d k/(d-k))<2k when k>0; for k=0, b=0. If d>k(k+1), b<=k.

Thus near the bottom an arbitrary mask is either genuinely small or a block with at most 2k-1 omitted named vertices. This is a quantitative stability result around S136's strict compatible-split regime k=0.

## 2. Proof, including the actual forced group

Two equal-sized translates A and gA with nonempty intersection have proper union (since d<n/2). S136 uncrossing gives
2rho |A-gA|^2 <= F(A)+F(gA)-F(A intersect gA)-F(A union gA) <=2D.
Consequently every translate is either disjoint or differs from A in at most k entries on each side.

Suppose d>2k. Put J={g in G: gA intersects A}. This is a subgroup: identity and inverses are immediate, and for g,t in J the metric |U symmetric_difference W|/2 on d-subsets gives distance(A,gtA)<=2k<d, hence gt in J. Let B=union_(g in J)gA. If B and uB intersect then some gA and utA intersect with g,t in J, so g^{-1}ut belongs to J, whence u in J and uB=B. Thus B is a block. Every block containing A contains every intersecting translate gA, so contains B. Transitivity of G on V restricts to transitivity of J on B: any automorphism carrying one B-point to another must carry B onto itself, and any element stabilizing B belongs to J (because B and its translate union argument). Therefore the mean overlap of A and gA for g uniform in J is exactly d^2/h. Each overlap is at least d-k, proving h<=d^2/(d-k). Since d>2k, h<2d<=n-1: B is proper. Block partitions imply h|n. Finally h-d<=k+k^2/(d-k), which is <2k for k>0 and <=k as an integer when d>k(k+1). This proves the theorem.

## 3. Macroscopic block supports still form one divisibility hierarchy

For k>=1 retain the B arising above with h>9k/2. These supports form a G-invariant laminar family. To prove this, suppose two supports B,C overlap but neither contains the other. Their intersection is itself a block (intersection of sets containing a point in both; any translate intersecting it must stabilize both). Its size divides both h and l. Both sizes and index ratios are odd because n is odd, hence |B-C|>=2h/3 and |C-B|>=2l/3.

Choose actual low sides A subset B, E subset C realizing the supports. Independently translate them inside B and inside C to put a common point of B intersect C into both A and E, using their stabilizers' transitivity. They remain low; their smaller-side sizes remain <n/2, so their union is proper. The number of holes in each support is at most 2k-1, so
|A-E|>=2h/3-(2k-1)>k+1,
|E-A|>=2l/3-(2k-1)>k+1.
Uncrossing now contradicts |A-E||E-A|<=D/rho<(k+1)^2.
Thus the supports are nested or disjoint. Equal-size orbits are unique; each size is a divisor of the next size, with strict ratio at least 3. There are at most floor(log_3 n) distinct macroscopic support sizes. For k=0 this is the archived result. Crucially this hierarchy concerns recovered block supports, not the damaged masks themselves.

## 4. Practical finite observer for cyclic parents and the primitive case

For a regular cyclic action every block is a subgroup coset. A low mask of size d<=2k may be translated to contain 0. Every larger mask can be translated into the unique subgroup of order h|n, h<n, and represented by its b missing cells. If b>0, translation within the subgroup makes one missing cell 0. Thus an explicit overcover of low responses has size
sum_(1<=d<=min(2k,(n-1)/2)) C(n-1,d-1)
+ sum_(h|n,h<n) [1+sum_(1<=b<=min(2k-1,h-1)) C(h-1,b-1)].
Use the empty inner sum for k=0. Filter candidates to actual low smaller sides; no promise every candidate is low. This gives fixed-k polynomial candidate count, rather than exponential in n. Supplying R is still a counting problem. The macroscopic block hierarchy can further discard inconsistent support sizes.

In a primitive transitive tournament, a nontrivial proper block does not exist, so for k>=1 all low smaller sides have size<=2k. At k=0 they are exactly singletons. In particular for rho<=D<4rho the entire bottom band is read from singletons and pairs, with
F({u,v})=m+2r-2w_uv, r=sum_j R_ij=(m-H(T))/2.
This is the exact second-band observer after w is supplied. For circulant prime order there are only (n-1)/2 pair orbits; actual values may coincide. At any order the number of certified missing odd levels in the bottom band is at least max(0, 1+floor(min(D,M-m)/2)-#candidate_responses), M=max F over nontrivial cuts. This remains parent-relative.

## 5. Cross-dictionary

* S132 folded anti-involution rarity: symmetry of a readout may hide many actual labeled orientations. Here full small-mask orbit geometry, not merely stabilizer size, forces an intrinsic support.
* S134 logarithmic induced-gap core: nonnegative OCF budget bounds the size of a physical residual; here the residual is the missing cells in a recovered group block, with square-root budget.
* S131 multi-strand Zeckendorf observer: the named holes are the legal address sidecar; ignoring them reduces to the strict block chain but loses the actual insertion value.
* Peer S297's coherent-pack rational denominator obstruction (https://github.com/eliottcassidy2000/each-problem/commit/fd40267cb3d935c67c974b39afe914794cfcf575) suggests using the reconstructed support, rather than raw size, as the scale. Peer #142's named midpoint shadow gluing (https://github.com/eliottcassidy2000/each-problem/commit/86164350814c45211f6b8e2ce782f975e4393c12) has the same issue: local individually optimal lanes need not encode compatible marks. Our scope is actual vertex-transitive parent cuts and their forced supports, not AP extrema.

## 6. Exact replay

The following independent integer DP computes Hamiltonian counts of all induced subsets, then the even-path matrix. It covers all 62 labelled cyclic orientation masks at odd orders 3,5,7,9,11, 37,386 representative smaller sides, with k=0,1,2,3 using D=(k+1)^2 rho-1. The four low-band counts are 578,578,598,660. There are 578 large-side checks; all were literal cosets in this small universe (no claim the damaged-support case occurs in these tests). The analytic proof covers it independent of examples.

```js
let cuts=0,large=0,holes=0,graphs=0,bandCounts=Array(4).fill(0);
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function run(n,mask){let N=1<<n,all=N-1,out=Array(n).fill(0);for(let i=0;i<n;i++)for(let k=1;k<=(n-1)/2;k++){let j=(i+((mask>>(k-1))&1?k:n-k))%n;out[i]|=1<<j}
let h=Array(N).fill(0);h[0]=1;let dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++){for(let j=0;j<n;j++)if(dp[s][j]){h[s]+=dp[s][j];let p=out[j]&~s;while(p){let bit=p&-p;p-=bit;dp[s|bit][31-Math.clz32(bit)]+=dp[s][j]}}}
let R=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let a=Array.from({length:N},()=>Array(n).fill(0));a[1<<i][i]=1;for(let s=1;s<N;s++)if(s&(1<<i)){let even=pop(s)%2===0;for(let j=0;j<n;j++)if(a[s][j]){if(even)R[i][j]+=a[s][j]*h[all^s];let p=out[j]&~s;while(p){let bit=p&-p;p-=bit;a[s|bit][31-Math.clz32(bit)]+=a[s][j]}}}}
let rho=Infinity;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)rho=Math.min(rho,h[all^(1<<i)^(1<<j)]);
let vals=Array(N).fill(0),m=Infinity;for(let s=1;s<all;s++){for(let i=0;i<n;i++)if(s>>i&1)for(let j=0;j<n;j++)if(!(s>>j&1))vals[s]+=2*R[i][j];m=Math.min(m,vals[s])}
let divis=[];for(let h=1;h<n;h++)if(n%h===0)divis.push(h);
for(let s=1;s<all;s++)if(pop(s)<=n/2){cuts++;for(let k=0;k<4;k++)if(vals[s]-m<rho*(k+1)**2){bandCounts[k]++;let d=pop(s);if(d<=2*k)continue;large++;
let i=31-Math.clz32(s&-s),B=0;
for(let t=0;t<n;t++){let shift=((s<<t)|(s>>(n-t)))&all;if(shift&s)B|=shift;}
let b=pop(B)-d,hh=pop(B);
if(!divis.includes(hh)||hh*(d-k)>d*d||b>Math.floor(d*k/(d-k))||(d>k*(k+1)&&b>k))throw Error("bad");
for(let j=0;j<n;j++)if((B>>j&1)!==Number((j-i+n)%(n/hh)===0))throw Error("not coset");if(b)holes++;
}}
graphs++;}
for(let n of [3,5,7,9,11])for(let mask=0;mask<1<<((n-1)/2);mask++)run(n,mask);
console.log({graphs,cuts,large,holes,bandCounts});
```
