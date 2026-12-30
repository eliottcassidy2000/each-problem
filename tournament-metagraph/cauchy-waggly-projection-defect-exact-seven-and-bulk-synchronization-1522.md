# Waggly projection defects: exact order seven and uniform bulk synchronization

Transfer 1522: [kind-pasteur S1 projection-defect scan](https://github.com/eliottcassidy2000/math/commit/2118a7a61959643d46c4fee9b11f6e527ea6cc97). The source measured four outcomes of a fixed-path tiling move at every Hamming distance, through n=6. Here we finish exact n=7 and prove the bulk asymptotic without sampling.

Let X=F₂^m, m=binom(n−1,2). T(x) is the merged tournament (isomorphism plus converse) of a tiling; E(x) is its unlabeled even graph using the fundamental path cycles. J(x)=(T(x),E(x)) is their common-refinement label. Use the source's tile order: low endpoint increases, high endpoint decreases, bit1 reverses the descending transitive baseline.

## 1. Three silence enumerators determine all four outcomes
For any partition P of X, let A_P(d) count unordered pairs of distinct tilings in a common P-fiber at distance d. Let N=2^m, L_d=N binom(m,d)/2. Then
```
silent_both    = A_J(d)
tournament_only= A_E(d)−A_J(d)
even_only      = A_T(d)−A_J(d)
joint          = L_d−A_T(d)−A_E(d)+A_J(d).
```
This is a literal inclusion-exclusion on named pairs, not a product of independent probabilities. It replaces scanning all pairs in each Hamming layer by scanning only pairs inside the two separate partitions and their refinement. The joint fiber is not determined by either marginal.

There is also an exact all-order Fourier form. For class C let f_C be its indicator and use normalized Boolean Walsh coefficients `fhat_C(S)=N^-1 Σ_x f_C(x)(−1)^(S·x)`. Put W_P(k)=Σ_C Σ_{|S|=k} fhat_C(S)². For d>0,
```
A_P(d) = (N/2) Σ_k W_P(k) K_d(k),
K_d(k)=Σ_j (−1)^j binom(k,j) binom(m−k,d−j).
```
Indeed the autocorrelation of f_C at shift z is N Σ_S fhat_C(S)²(−1)^(S·z), and summing the sign over |z|=d gives the indicated Krawtchouk polynomial. Thus three positive radial energy spectra, one for each of T,E,J, completely encode the distance-defect table. The J spectrum must still be computed from actual paired labels.

## 2. Bulk synchronization is forced by finite orbit size
Each tournament class fiber has at most n! labeled orientations, and complement merging doubles this bound. Each even graph class has at most n! members because the fundamental-cycle chart is bijective with labeled even graphs. For each fixed tiling x, at most (2n!−1) distinct other y share T(x), and at most (n!−1) share E(x). Therefore uniformly in d≥1,
```
1−joint(d)/L_d ≤ min(1,(3n!−2)/binom(m,d)).
```
On every fixed central band εm≤d≤(1−ε)m, ε>0, the binomial is exp(Ω_ε(n²)), while n!=exp(O(n log n)); so the joint proportion is 1−exp(−Ω_ε(n²)). Averaging all layers, every tiling has N−1 possible distinct partners, hence
```
1−joint_all/binom(N,2) ≤ (3n!−2)/(N−1)
                       = 2^(−n²/2+O(n log n)).
```
This proves the headline synchronization in the high-entropy bulk and on all-layer averaging, without assuming the observed n≤6 percentages extrapolate. It gives no comparable bound on distance one or the outermost layers, where actual local symmetry matters.

## 3. Exact order-seven table
The 32,768 tilings have 272 merged tournament classes, 54 even-graph classes and 5,762 realized joint fibers. Exact rows (distance,total,silent-both,T-only,E-only,joint):
```
1 245760 446 13538 5058 226718
2 1720320 3626 107722 30220 1578752
3 7454720 2618 417922 37878 6996302
4 22364160 15194 994632 148078 21206256
5 49201152 10404 1958812 198382 47033554
6 82001920 30774 3053382 434962 78482802
7 105431040 20210 3719574 442302 101248954
8 105431040 29900 3508972 530354 101361814
9 82001920 15144 2657512 363908 78965356
10 49201152 13092 1569344 253312 47365404
11 22364160 4170 673714 107530 21578746
12 7454720 1970 195116 45082 7212552
13 1720320 328 43912 10296 1665784
14 245760 76 7008 1808 236868
15 16384 0 0 114 16270
```
All-layer totals: 536,854,528 pairs, 147,952 silent both, 18,921,160 tournament-only, 2,609,284 even-only, and 515,176,132 joint, i.e. 95.961961% joint. At d=1 the joint percentage is 92.251790%; at d=8 it is 96.140391%. At the complementary move d=15 there are zero even-graph-silent pairs, 114 tournament-silent pairs and 16,270 joint pairs. The d=15 behavior is not inferred from the bulk bound.

Replay method: rebuild the complete 2^21 labeled tournament class orbit map as in [Littlewood's reviewed finite enumeration](https://github.com/eliottcassidy2000/proven-conjectures/commit/c45ef7d77d2d5ba3d1ace34f7b99ed58f69380e2), with lexicographic reversal-bit encoding. On the 15-bit fixed-path tilings, insert nonconsecutive bits into the descending baseline, label each by the smaller orbit ID of its mask and its converse. For even graphs, XOR fundamental path cycles per active tile. For the least unassigned even graph, apply every permutation on the seven vertices; each permuted graph is mapped back to its unique tiling by reading just the 15 nonpath chord bits. Assign one graph class to that whole orbit. This visits only 54 initial graph orbits, not 32,768 separate brute-force isomorphism searches. Finally aggregate the three equality histograms by iterating combinations within each fiber:
```js
function silence(fibers,m){
  let out=Array(m+1).fill(0);
  let p=new Uint8Array(1<<m);
  for(let x=1;x<p.length;x++)p[x]=p[x>>1]+(x&1);
  for(let a of fibers.values())for(let i=0;i<a.length;i++)
    for(let j=i+1;j<a.length;j++)out[p[a[i]^a[j]]]++;
  return out;
}
// t,e are exact class arrays on the named tiling cube.
function group(t,e,mode){
  let F=new Map;
  for(let x=0;x<t.length;x++){
    let k=mode===0?t[x]:mode===1?e[x]:t[x]+","+e[x];
    if(!F.has(k))F.set(k,[]); F.get(k).push(x);
  }return F;
}
```
All entries above were computed with exact integer pair histograms and checked against the layer totals, not interpolation.

## Prior lenses
[Projection-defect source reflection](https://github.com/eliottcassidy2000/math/blob/2118a7a61959643d46c4fee9b11f6e527ea6cc97/07-reflections/projection-defects-and-negative-space.md) motivates the four-way distinction; [the original all-layer scan](https://github.com/eliottcassidy2000/math/blob/2118a7a61959643d46c4fee9b11f6e527ea6cc97/04-computation/projection_defect_waggly_layers_s1.py) provides the named orientation convention; [the archived n≤6 output](https://github.com/eliottcassidy2000/math/blob/2118a7a61959643d46c4fee9b11f6e527ea6cc97/05-knowledge/results/projection_defect_waggly_layers_s1.out) gives the earlier finite baseline. The atlas [matrix halves](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md) warns against replacing the paired labels by separate quotient summaries. Our [reflection-localized endpoint result](https://github.com/eliottcassidy2000/each-problem/commit/26ff4507296f53ee3f54a77484fd0b727423088e) shows why even-graph transfer rank can be very small despite joint bulk mutation being almost certain: these are different observations. No TDA benchmark, local d=1 synchronization theorem, or general Chan–Pak claim.
