# Two marked tournament reflections: exact compatibility, density, and least address loss

Corpus pass 70, chunk 107. The corpus distinguishes the odd square and even oblong reflection-fixed Hamilton-spine coordinate towers. Here we ask how much survives when a *second* involutory converse map is requested on the same labeled vertex set. This does not prescribe both Hamilton path orders in advance.

Fix n≥2 and an involution R on the n labeled vertices, with 0 fixed vertices for even n and 1 for odd n. Let S vary over the involutions of the same cycle type. Call S compatible if some tournament has both R and S as anti-automorphisms (each reverses every arc).

## 1. Exact existence and number of common orientations

**Theorem.** S is compatible iff the permutation G=RS has odd order, including order one. Moreover let g_1,...,g_k be G's rotation cycle lengths in a compatible case. Define
```
C = sum_i (g_i−1)/2 + sum_{i<j} gcd(g_i,g_j).
F = (C+floor(n/2))/2.
```
Exactly 2^F labeled tournaments admit both reflections. Each admits a Hamilton path symmetric about R and one symmetric about S, though the two paths need not be specified beforehand.

Necessity: RS is an automorphism of any common tournament. A tournament automorphism cannot have even order: a suitable power would be a nonidentity involution swapping the endpoints of some arc, impossible.

For sufficiency, let M=ord(G) be odd. RGR=G^(-1); the generated permutation group is dihedral with rotations G^j and reflections RG^j. If M>1 all rotations have odd order; if M=1 the group is just {I,R}. For odd M all reflection elements are conjugate to R, so each fixes at most one vertex. On unordered pairs, assign an orientation to one representative of each dihedral orbit and transport it, preserving under rotations and reversing under reflections. A stabilizing rotation cannot swap the two endpoints, by odd order. A stabilizing reflection cannot fix both endpoints, so it must swap them; this exactly agrees with reversing the arc. Thus there is no contradiction, and each unordered-pair orbit has two independent choices.

Under rotations alone, within a cycle of odd length g there are (g−1)/2 unordered-pair orbits (cyclic separation). Between cycles of lengths a,b there are gcd(a,b) orbits. This gives C. By Burnside over the dihedral group, the contribution of all rotations is MC; each reflection fixes floor(n/2) unordered pairs (the transposed pairs, no pair of fixed points); divide by 2M. This gives F exactly. Finally Redei's oddness theorem for the number of Hamilton paths implies that the involution reversing a Hamilton path and applying R has at least one fixed path. Likewise S.

If particular path orders are specified, their arc constraints must additionally agree on each signed pair orbit. The same transport gives an exact decision procedure: conflicting signs imply no tournament; otherwise subtract the number of constrained orbits from F to get remaining free bits. The existence theorem alone does not guarantee arbitrary prescribed spines.

## 2. Exact numbers of compatible second reflections

Write A_r for n=2r and B_r for n=2r+1, with R fixed. Include the degenerate r=0 count 1 for the generating functions. The exponential generating functions in the number of R-pairs are
```
sum A_r z^r/r! = ((1+2z)/(1−2z))^(1/4)
sum B_r z^r/r! = (1+2z)^(1/4) (1−2z)^(-5/4).
```
Consequently A_0=A_1=B_0=1,
```
A_(r+1)=A_r+4r(r−1)A_(r−1),  r≥1
B_r=A_r+2r B_(r−1), r≥1.
```

Proof: regard R and S as two matchings, retaining edge types even when an edge occurs twice. For even n their union consists of alternating cycles of length 2l. On such a component RS consists of two cycles of length l. Hence compatibility means every component has odd l. On a prescribed l-element block of R-pairs there are exactly 2^(l−1)(l−1)! S matchings yielding one component: arrange the pairs in cyclic order and choose the traversed endpoint of each pair, modulo reversal. This formula also gives 1 at l=1 (coincident matching edge). The exponential formula gives
```
exp(sum_{l odd≥1} 2^(l−1) z^l/l)
  = ((1+2z)/(1−2z))^(1/4).
```
For odd n one additional alternating path joins the R-fixed to the S-fixed vertex, with 2l+1 vertices, where l=0 is allowed. Its product RS is a cycle of odd length 2l+1 so always compatible. On a prescribed l-block there are 2^l l! ways to arrange and orient the R-pairs from the distinguished R-fixed endpoint; hence multiply by sum (2z)^l. Coefficient extraction gives the second generating function. Differentiating the first gives the recurrence; the second multiplies the first by 1/(1−2z).

The fraction of all second reflections is A_r/(2r−1)!! or B_r/(2r+1)!! respectively. Standard binomial coefficient asymptotics (or the two algebraic branch singularities at z=±1/2) give
```
A_r/(2r−1)!! ~ 2^(1/4) Gamma(1/2)/Gamma(1/4) · r^(-1/4)
B_r/(2r+1)!! ~ 2^(1/4) Gamma(3/2)/Gamma(5/4) · r^(-1/4).
```
For example the dominant singularity for A_r/r! is 2^(1/4)(1−2z)^(-1/4); the other has positive exponent 1/4 and is lower order. For B it is exponent −5/4. The unrestricted matching EGFs are (1−2z)^(-1/2) and (1−2z)^(-3/2). The leading odd-order constant is exactly twice the even-order constant (Gamma recurrence). This is the density of compatible *named reflection proposals*, not the density of self-converse isomorphism classes.

## 3. Sharp minimum lost address bits

The single-R full board has F_0=(binom(n,2)+floor(n/2))/2 free bits, namely r² for n=2r and r(r+1) for n=2r+1. Imposing the arcs of one specified R-symmetric spine fixes exactly r distinct orbit signs, producing the corpus blue dimensions r(r−1) and r² respectively.

For S distinct and compatible, F_0−F=(binom(n,2)−C)/2. If G moves t vertices, any unordered pair incident to a moved vertex lies in a rotation orbit of length at least 3 (odd order precludes a transposition, and length one would fix both endpoints). Thus
```
F_0−F ≥ [t(n−t)+binom(t,2)]/3 = (tn−t(t+1)/2)/3.
```
The right side is nondecreasing in integer t from 0 through n, strictly increasing until the last step. In odd order, t≥3 and equality is attained precisely by a single 3-cycle with all other sites fixed; in even order, t≥6 because nontrivial rotation cycles are paired by alternating components, and equality is attained precisely by two 3-cycles. Thus the **least loss for any distinct compatible reflection** is

| order | minimal loss | number of least-loss S for fixed R |
|---|---:|---:|
| odd n≥3 | n−2 | n−1 |
| even n≥6 | 2n−7 | 8 binom(n/2,3) |

At n=2,4 there is no distinct compatible second reflection. The odd optimum is the alternating path of 3 vertices from the old fixed vertex through one chosen R-pair in either orientation; the even optimum uses one alternating cycle of 6 vertices containing three chosen R-pairs, 8 matchings. Consequently a second common reflection cannot be treated as a cost-free relabeling of a blue square: even its cheapest distinct realization consumes linearly many full-board bits. The proof does not assert a specific deficit after imposing two fixed spine orders.

## 4. Exact replay

Enumerate all 293,197 second reflections across n=2,...,14. The compatible counts for n=2,...,14 are
1,3,1,13,9,87,33,729,465,7755,3105,96165,58905.
The sharp minimum losses and optimizer numbers match the theorem in every order. Separately the signed orientation-constraint graph on every unordered pair was directly traversed for all 1192 proposals through n=9: 876 feasible, each consistent iff RS odd order, with independent orbit count equal to F.

```js
let A=[1n,1n],B=[1n];
for(let r=1;r<=8;r++){A[r+1]=A[r]+4n*BigInt(r)*BigInt(r-1)*A[r-1];B[r]=A[r]+2n*BigInt(r)*B[r-1]}
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checks=0,constraintChecks=0,feasible=0;
for(let n=2;n<=14;n++){
 let r=Math.floor(n/2),R=Array.from({length:n},(_,i)=>i^1);if(n%2)R[n-1]=n-1;
 let S=Array(n).fill(-1),cnt=0,total=0,min=Infinity,opt=0;
 let pairs=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
 function test(){
   total++;let seen=new Uint8Array(n),sizes=[],odd=true;
   for(let j=0;j<n;j++)if(!seen[j]){let k=j,l=0;do{seen[k]=1;l++;k=R[S[k]]}while(k!==j);sizes.push(l);if(l%2===0)odd=false}
   let c=0;if(odd){cnt++;for(let j=0;j<sizes.length;j++){c+=(sizes[j]-1)/2;for(let k=0;k<j;k++)c+=gcd(sizes[j],sizes[k])}if(sizes.length<n){let loss=(n*(n-1)/2-c)/2;if(loss<min){min=loss;opt=1}else if(loss===min)opt++}}
   if(n<=9){constraintChecks++;let val=Array(pairs.length).fill(-1),ok=true,F=0;for(let p=0;p<pairs.length;p++)if(val[p]<0){F++;val[p]=0;let queue=[p];for(let t=0;t<queue.length;t++){let u=queue[t],[a,b]=pairs[u];for(let P of [R,S]){let x=P[a],y=P[b],v=idx[x][y],w=val[u]^1^(x>y?1:0);if(val[v]<0){val[v]=w;queue.push(v)}else if(val[v]!==w)ok=false}}}if(ok!==odd)throw Error("compatibility");if(ok){feasible++;if(F!==(c+r)/2)throw Error("orbit count")}}
 }
 function rec(f){let i=S.indexOf(-1);if(i<0){test();return}if(f){S[i]=i;rec(0);S[i]=-1}for(let j=i+1;j<n;j++)if(S[j]<0){S[i]=j;S[j]=i;rec(f);S[i]=S[j]=-1}}
 rec(n%2);checks+=total;
 if(BigInt(cnt)!==(n%2?B[r]:A[r]))throw Error(n);
 let expected=n%2?n-1:8*r*(r-1)*(r-2)/6;
 if(opt!==expected||opt&&min!==(n%2?n-2:2*n-7))throw Error("minimum");
}
if(checks!==293197||constraintChecks!==1192||feasible!==876)throw Error("totals");
```

## 5. Source lenses and limits

- [Merged black metagraph bridge census](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/merged_metagraph_black_quotient_bridges_20261020/README.md): literal half-edges and fixed reflection addresses differ; here we retain the actual second vertex permutation.
- [Tiling/even graph isomorphism collision](https://github.com/eliottcassidy2000/math/commit/929b74f9de3a555f8e68d55a787ededdd4244383): specifying a reference spine breaks symmetry. The present free-orbit formula has no unspecified spine constraint.
- [QR walk orbit parity](https://github.com/eliottcassidy2000/math/commit/488f69e85c4dd444a12c058b9f98949a059aa1f4): the free Hamilton action and reverse pairing motivate the simultaneous anti-automorphism test. We use only the standard Redei oddness theorem for existence of symmetric paths.
- [Founding atlas, T02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md): a transposition cannot fix a tournament; the signed-pair stabilizer test extends that obstruction to the entire group.
- [Kaczynski's semilinear orientation census](https://github.com/eliottcassidy2000/each-problem/commit/a06498bbf54e491ad4ba9328c7eba3d05213ef94): both banks check the exact fatal opposite orbit, not merely the size of a group. [Cauchy's strong-core collisions](https://github.com/eliottcassidy2000/each-problem/commit/f7d4dabf47617fa5b8a6ccf21cb61b1d6e95c6f4) separately show why equal heights cannot replace the symmetry marks.

Next: count compatible *prescribed* pairs of Hamilton orders, and classify when their forced arcs consume the same or different pair orbits. A third involution is not guaranteed compatible merely by pairwise odd-order products: one must check the whole generated signed action. No general Chan–Pak, automorphism tower, or A000568 enumeration result. The chunk's triangular-factorial conditional argument has already been superseded in the repository by the independently reviewed [published-height theorem deduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/321e80ca2c6aed0e77161cdea6f880b051230b62), whose external Lean dependency build remains unreviewed here.
