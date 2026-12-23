# S247 continuation: the charge-free marked cube has an exact 101-adic digit fence

Status: proved for the all-order physical affine cube of S247's seven-vertex equal-profile pair, using its explicit marked-interface increments. The original profile and affine formula are inherited inputs; no claim about all affine cubes or Chan–Pak completeness.

Source [S247 marked interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/marked/PROOF.md), sections 6–7. Its actual charge-free pair with masks 568,696 and selected root mask53 gives strong physical tournaments on 7k+1 vertices, H=C_k+sum_i g_{k,i} b_i, b_i∈{0,1}, with
```
g_{k,k}=6·101^(k−1),
g_{k,i}=661·101^(k−2)+1623 sum_{d=1}^{k−i}101^(k−d−1)1372^(d−1), i<k.
```
The source proves gcd(g_i/2)=1. The new result shows exactly how much arithmetic information that primitive gcd hides.

## 1. Every physical bit has its own 101-adic height

For every k≥1, i=1,...,k,
```
v_101(g_{k,i}/2)=i−1.
```
For i=k this follows from g=6·101^(k−1). For i=k−1 the single summand gives g=2284·101^(k−2), and 1142 is coprime to101. If i≤k−2, the term d=k−i gives the unique lowest 101 power, namely i−1, with coefficient 1623·1372^(k−i−1)/2 modulo101, a unit. All earlier terms have higher valuation. The division by two is invertible modulo101. This proves the stated identity including the one-module case.

Consequently the **normalized increment read** (H−C_k)/2 modulo 101^r has exactly 2^{min(k,r)} distinct classes, for every r≥1. For r≤k each comes from exactly 2^{k−r} bit words. Proof: if two words differ, let i be the first differing index; their normalized difference has valuation exactly i−1. This gives injectivity of the first r bits modulo 101^r, invisibility of later bits, and the equal fiber size. The named bits can be decoded in order by repeatedly subtracting recovered contributions and testing whether the next digit is zero or the known unit. Thus a single residue mod101^k recovers all physical switch bits, but a primitive gcd across the whole cube still leaves **99 of 101** residue classes absent at depth one (for any fixed baseline and k≥1). The missing classes do not vanish with increasing k. This is a genuine fixed-prime local obstruction of this positive binary cube, not of the unrestricted tournament spectrum.

## 2. Exact spacing and a real Cantor law

Let q=1372/101>13. For i<k,
```
g_{k,i}=101^(k−2)[661+1623(q^(k−i)−1)/(q−1)].
```
Reading weights from last to first, the first ratio is 2284/606>2. The next added geometric term is at least the previous weight (1623q>2284), and this persists because every added term grows by q>2. So every successive weight is at least twice the preceding one. Hence all binary sums are distinct, and the exact minimum nonzero distance between any two H-values is
```
6·101^(k−1).
```
Indeed the largest differing weight dominates the sum of all smaller ones by at least the smallest weight; changing just the last bit attains equality. The arithmetic gcd2 and this enormous physical spacing are simultaneously true.

For uniform bits and k→∞, normalize the difference by the largest weight g_(k,1). For any fixed i the ratio g_(k,i)/g_(k,1)→(101/1372)^(i−1). The proven doubling gives a summable uniform tail bound. Consequently the distribution converges to the nonoverlapping Bernoulli series sum_{i≥1} B_i (101/1372)^(i−1). Its support is a two-map self-similar Cantor set of dimension log2/log(1372/101), with actual gaps; this concerns physical equally sampled bit words and distinct outputs in this cube, not all count values. It is the continuous counterpart of the exact 101-adic digit fence: both the archimedean and p-adic reads are injective at finite k, yet neither supplies interval coverage.

## Verification

Exact arithmetic checks for k=2..18 confirm every coefficient valuation and ratio≥2; exhaustive binary words at k=2..12 verify all 2^k distinct sums, the 101^k residues and exact minimum distances:
```json
[{"k":2,"gap":"606","count":4},{"k":3,"gap":"61206","count":8},{"k":4,"gap":"6181806","count":16},{"k":5,"gap":"624362406","count":32},{"k":6,"gap":"63060603006","count":64},{"k":7,"gap":"6369120903606","count":128},{"k":8,"gap":"643281211264206","count":256},{"k":9,"gap":"64971402337684806","count":512},{"k":10,"gap":"6562111636106165406","count":1024},{"k":11,"gap":"662773275246722706006","count":2048},{"k":12,"gap":"66940100799918993306606","count":4096}]
```
The identities above are all-order proofs, not extrapolations. No fresh census of the inherited seven-vertex graph pair is claimed.

## Archive/peer synthesis

S226's iterated Smith span, S239's precision-first A000568 reading, and S245's reflected norm inverse jointly motivate retaining each successive valuation register rather than only its gcd. Peer Hardy's marked H29 fusion trade (8ec62c4716d1518136f667bf73e176483961c119) shows a growing global 3-adic difference lattice; in this superficially opposite *primitive* bank the gcd is fixed but a named 101-adic positional obstruction survives exactly. Hadamard's punctured Gaussian-period ladder (0bf0dd2ae1e98537c70d8018eba4de9db11176df) provides another exact arithmetic-tomography parallel. The earlier {101,103,107,109} work should now retain this positive 101-digit carrier separately from unconstrained prime residue games. No implication from numerical echo to primality is asserted.
