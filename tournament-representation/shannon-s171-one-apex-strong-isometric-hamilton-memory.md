# S171: one apex gives strong, unlabelled-isometric Hamilton memory

**Status:** proved arbitrary size, exact finite seed and receiver controls. Resolves the stronger construction question at the end of the historical S171 storage note: uniformly strong equal-profile storage with comparably cheap local Hamilton reads. It does not solve the Chan–Pak spectrum conjecture.

## Physical compiler

[Historical S171 memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/NOTE.md) supplies two strong five-vertex seeds B_0,B_1, outgoing masks
```
B0=(16,1,3,7,14), B1=(20,1,2,7,14).
```
They differ by arc 02, are nonisomorphic, have common slot polynomial f(r)=r^5+6r³+2r, H=9 and f(2)=84. Their common sorted outdegrees are (1,1,2,3,3). For word x∈F2^m with m>=2 form the ordinal sum A⊕B, where A=B_(x0) and B consists of the remaining m-1 seeds. Add exactly one apex z with z→A, B→z. Denote the new tournament W_x. All cross arcs between A and B still point to B.

**Theorem 1.** All W_x are strong on 5m+1 vertices, have exactly the same full path-cover polynomial, and retain the words injectively up to isomorphism. One added vertex is minimal among strong induced extensions of the original ordinal sum.

Proof of strength: all blocks participate in the directed cycle z→first block→last block→z, allowing every vertex to reach every other by way of the apex. Every original block has five vertices. Deleting ANY single nonapex vertex still leaves a nonempty first and last block, and therefore a strong tournament. Deleting z restores the nonstrong ordinal sum. Thus z is intrinsically recognizable as the unique vertex whose deletion destroys strongness, and the ordered SCC types of its deletion recover all x. Zero new vertices cannot make a nonstrong graph strong. Profile equality follows from the exact receiver below. QED.

## Exact full slot receiver for arbitrary A,B

For any nonempty tournaments A,B and the same cyclic apex construction, put A_j=F_A(j), B_j=F_B(j), with F_A(0)=F_B(0)=0. Then at every integer r>=1:
```
F_W(r)=r [ A_(r+1) B_(r+1)
 -(A_(r+1)-A_r) B_r
 -A_r (B_(r+1)-B_r)
 +(A_r-A_(r-1))(B_r-B_(r-1)) ].
```
Indeed choose which one of the r labelled slots contains z. That slot has a before/after part; all others have one part, so both A and B are independently distributed among r+1 named parts as directed paths. Concatenate A then B within each part. Before z, it is illegal to have nonempty A and empty B, since A cannot enter z; after z it is illegal to have nonempty B and empty A, because z cannot exit to B. Count the two bad events by forcing one part empty and another nonempty, and the intersection by doing both. Inclusion-exclusion yields exactly the displayed formula. The formula holds at all positive integers and hence as a polynomial identity. Taking A_j=f(j), B_j=f(j)^(m-1) proves that the entire family W_x has constant slot polynomial.

In particular
`H(W)=2H_A H_B+(F_A(2)-H_A)(F_B(2)-H_B)`.
Thus the common count is 2·9^m +75(84^(m-1)-9^(m-1)), always odd. For m=2: H=5787, F_W(2)=239220.

## Theorem 2: exact *unlabelled* arc metric, not just pinned distance

For all x,y the least arc reversals needed after **any** relabelling between W_x and W_y equals wt(x+y).

Upper bound: use the prescribed labels and reverse only differing seed data arcs.

Lower bound: fix any bijection of vertices from W_x to W_y. Call an original block intact if the bijection sends its five vertices to the same position's five vertices, otherwise disrupted. Every intact differing seed must contain at least one reversed arc, because the two types are nonisomorphic. These reversals have neither endpoint in the set of old block vertices moved out of their assigned position.

For moving vertices, use outdegree intervals. Number positions i=0,...,m-1. The first block has degree in [5(m-1)+1,5(m-1)+3]; every later block i lies in [5(m-i-1)+2,5(m-i-1)+4]. The apex has degree 5. Distinct block intervals are separated by at least two in absolute degree. Thus each old block vertex moved out of its position has degree change at least two, with at most one exception: the unique possible old vertex mapped to apex, if degree 4 in the last block, can have difference one. Let L be the number of old out-of-position block vertices. The sum of their absolute degree discrepancies is at least 2L-1 (or zero when L=0). Every reversed arc incident to this set contributes at most two to that sum. Hence at least L distinct reversals touch it by integer rounding. As each disrupted block has at least one moved vertex, these pay for every disrupted block, plus the separate already-charged intact differing blocks. This lower bound is at least the number of differing seed bits, independently of the bijection. QED.

Therefore every binary code of distance delta embedded in the W family retains exactly delta as its unlabelled arc-edit distance as well as its labelled one. The earlier Reed–Muller code gives 2^K strong classes on 5·2^d+1 vertices at distance 2^r and a common full profile. It can correct e errors and s erased pairs even when the labeling is unknown, if 2e+s<delta. To justify this last statement, compare two candidate identifications with the same partially observed board; composing those bijections gives a mismatch on at most 2e+s unordered pairs, contradicting the proved quotient distance. No efficient decoding algorithm is asserted.

## Theorem 3: one-vertex Hamilton read head survives strong wrapping

Historical S171's fixed local attachment adds one vertex beating only the named local vertex 0; the new six-vertex seed Q_b has rows
```
Q0=(16,33,35,39,46,1)
Q1=(20,33,34,39,46,1).
```
Independent endpoint DP gives H_Q=(17,19), F_Q(2)=(224,256). Apply the original ordinal block read within W_x, extending the apex orientation uniformly across the read block. The same read operation is used for both bit values; the local vertex is marked as in the original theorem. Every read output remains strong.

If the read is on block 0, the separation between the two possible Hamilton counts is
`4·9^(m-1)+30(84^(m-1)-9^(m-1))>0.`
If the read is on any later block, the separation is
`36·9^(m-2)+75(32·84^(m-2)-2·9^(m-2))>0.`
These follow by substituting the two Q profiles into the exact H formula; neither depends on the other bits. Thus the addressed bit remains exactly recoverable with one new vertex. For m=2 the first-block read outputs are 15831 and18117. For any set of marked reads confined to the tail blocks, the joint Hamilton count is strictly increasing with their total Hamming weight: changing 0->1 increases H_B, and increases F_B(2)-H_B since each increase in F(2) equals 32 times the other-slot product while the increase in H equals 2 times the other-H product. Both products are positive and F(2)>=H. This gives a batch weight receiver under genuine strong wrapping.

The addressed bit observer still needs the local named port; intrinsic classification of that port is not asserted. Unknown-label metric decoding and the marked Hamilton read protocol are separate guarantees.

## Exact finite replay

Endpoint subset-DP, then ordered subset convolution for slots, verified all four base and four first-block read combinations at r=1,2,3 (24 independent profile values).
```js
const B=[[16,1,3,7,14],[20,1,2,7,14]],
 Q=[[16,33,35,39,46,1],[20,33,34,39,46,1]];
function ord(a,b){let n=a.length,m=b.length;
 return a.map(r=>r|(((1<<m)-1)<<n)).concat(b.map(r=>r<<n))}
function wrap(a,b){let n=a.length+b.length;
 return ord(a,b).map((r,i)=>i<a.length?r:r|(1<<n)).concat((1<<a.length)-1)}
function fs(A,r){
 let n=A.length,m=1<<n,h=Array(m).fill(0n),
 dp=Array.from({length:m},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)dp[1<<i][i]=1n;
 for(let s=1;s<m;s++)for(let i=0;i<n;i++)if(s>>i&1){
  h[s]+=dp[s][i];
  for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[i]>>j&1))dp[s|(1<<j)][j]+=dp[s][i]
 }h[0]=1n;
 let G=Array(m).fill(0n);G[0]=1n;
 for(let j=1;j<=r;j++){
  let f=Array(m).fill(0n);
  for(let s=0;s<m;s++)for(let t=s;;t=(t-1)&s){
   f[s]+=h[t]*G[s^t];if(t===0)break
  }G=f
 }return G[m-1]
}
for(let a of B.concat(Q))for(let b of B)for(let r=1;r<=3;r++){
 let A=fs(a,r),A1=fs(a,r+1),A0=fs(a,r-1),
  B0=fs(b,r),B1=fs(b,r+1),Bm=fs(b,r-1);
 let pred=BigInt(r)*(A1*B1-(A1-A)*B0-A*(B1-B0)+(A-A0)*(B0-Bm));
 if(fs(wrap(a,b),r)!==pred)throw Error("profile");
}
```

## Three archive joins

- [S171 update barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/information/UPDATE_BARRIER.md): every microstep of a shortest valid-to-valid update is strong and profile-invisible in this larger host. The protected code can still be left in the middle.
- [S171 winding codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/winding_codes/NOTE.md): physical versus quotient shortest return is a distinct metric. Here the degree tariff proves even arbitrary relabelling cannot cheapen a data transition.
- [S171 boundary response framework](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session171_knots_information_20261103/framework/NOTE.md): the slot-polynomial expression closes the full receiver under the new strongly connected one-apex operation rather than keeping only H.
- Hardy KPS S28's exponential strong profile fiber: the present construction instead gives a full binary cube of constant complete profile with exact unlabelled arc metric. Germain S151's score-gradient observer reinforces why degree bands are powerful, but here the bands account for physical relabelling cost, not a mixing-time estimate.

All statements concern the explicitly constructed families, not arbitrary strong tournament edit geometry, the exact Hamilton spectrum, or absolute shtukas.
