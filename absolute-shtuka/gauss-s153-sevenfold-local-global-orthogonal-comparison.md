# S153: sevenfold two-shore comparison is rationally and locally exact but not integrally global

**Proved all-prime local comparison and explicit physical counterexample.** No claim about arithmetic shtuka existence or global Chan–Pak. [S153](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103) studies sevenfold H thresholds and apex-permanent recovery. The later [Euler two-orbit census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/euler-chan-pak-two-rotating-orbits-exact-threshold.md) already gives the 4,698,337 mixed-seam threshold, which our small independent replay confirms. Here the new result is an exact local-global obstruction for **orthogonal integral comparison with the named all-ones vector and common rotation retained**.

## 1. Two explicit comparison charts at every odd prime order

Let p be an odd prime. Let A be any p×p circulant tournament adjacency matrix, C the circulant 0/1 cross matrix of a nonempty proper subset of Z/p, with k=|C's row support| (0<k<p), and J all ones. Consider the two physical tournaments

```
M_C = [[A,C],[J−C^T,A]],
M_R = [[A,C^T],[J−C,A]].
```

Both have two equal cyclic shores and a mixed seam; both are strong because each shore contains a directed p-cycle (any allowed nonzero step generates Z/p) and cross edges go both ways. Both have simultaneous C_p action. The seam is reflected without changing either internal shore.

C is rationally invertible: its polynomial f has f(1)=k nonzero, and at any nontrivial pth root it cannot vanish since the cyclotomic polynomial of degree p−1 would force all 0/1 coefficients equal. Moreover det(C) is a p-adic unit: over F_p the circulant algebra is F_p[t]/(t−1)^p, in which f(1)=k is a unit. Define two rational orthogonal matrices

```
Q=C^(−1) C^T,   S₁=diag(I,Q);

P=J/p, R=I−P,  S₂=[[P,R],[−R,P]].
```

All circulants commute with each other and with their transposes. Q^T Q=I and Q 1=1, as directly follows from C C^T=C^T C and row sum k. Also S₂ fixes the constants on each shore and is a signed quarter-turn on the two zero-sum shores, hence orthogonal. Both have determinant1 and commute with the simultaneous rotation.

For S₁, the top-right block of S₁^(−1) M_C S₁ is C Q=C^T, the lower-left is Q^(−1)(J−C^T)=J−C; internal A commutes with Q, so they are unchanged. For S₂, on constant bank vectors the two adjacency matrices coincide and S₂ is identity; on the zero-sum vectors J=0, the signed quarter-turn takes [[A,C],[-C^T,A]] to [[A,C^T],[-C,A]]. Thus for i=1,2,

```
S_i^T M_C S_i = M_R,   S_i 1=1.
```

Both are explicit **rational** comparisons of physical integer matrices. S₁ and its inverse are integral over Z_p, while S₂ and its inverse are integral over Z_l for every prime l≠p. Thus the two tournaments are orthogonally conjugate over Q, R, and over Z_l for every prime l, preserving both the all-ones vector and the simultaneous rotation. By CRT there is also an orthogonal conjugator fixing 1 and commuting with rotation modulo EVERY positive integer: choose the appropriate chart prime-power locally, then assemble its entries. Not merely equal characteristic polynomials or rational rank.

In particular all scalar traces of words in M,M^T,J, I agree, and their Gram and spectral invariants agree. For the named simultaneous cyclic action, traces including the rotation matrix also agree. Nevertheless there need not be a single integral orthogonal conjugacy.

Generalization of the rational chart: for two nonempty proper homometric binary seam circulants C,D, i.e. CC^T=DD^T and equal row sums, C^(−1)D gives the rational orthogonal conjugator with arbitrary circulant internal shores. The second chart above uses equal internal shores and the reflected seam; we do not infer local integral equivalence for arbitrary homometric masks.

## 2. Explicit sevenfold obstruction and determinant budget

Take p=7, both internal shores Paley with connections {1,2,4}, and seam C with offsets {0,1,3} (integer mask11), reflected seam −C={0,4,6} (mask81). This is a (7,3,1) difference set: every nonzero oriented difference occurs once. Consequently C C^T=2I+J, and

```
Q=1/2[(C^T)^2−J].
```

To check the identity, (2I+J)^(−1)=I/2−J/18, and (C^T) J C^T=9J. The first row of the integer numerator 2Q is (0,0,−1,1,1,0,1). Its rank mod2 is exactly3 (literal binary elimination; equivalently the circulant polynomial gcd with t^7−1 has degree4). Since (2Q)(2Q)^T=4I, its nonzero Smith factors are powers of2 with complementary exponents summing to2 under reversal. Rank3 gives Smith list (1,1,1,2,4,4,4). Thus the lattice intersection Z^14∩S₁ Z^14 has index 2³=8 in each lattice. To see the index, the vectors z∈Z^14 for which S₁z is integral satisfy precisely three independent mod2 conditions, and det S₁=1.

The second chart has denominator7: mod7 the matrix 7S₂ has rank2 (its constant-bank 2×2 coefficient matrix [[1,−1],[1,1]] is invertible mod7 while J has rank1). Its lattice intersection index is consequently 7²=49 in each lattice, and the Smith factors of 7S₂ have exponents 0 twice, 1 ten times, 2 twice by the same orthogonality argument. It supplies the missing 2-adic comparison, while S₁ pays the p=7 chart.

The literal Hamilton counts, computed by exact integer subset/last-vertex DP, are

```
H(M_C)=24,589,929,
H(M_R)=24,453,597,
difference=136,332.
```

They are odd and multiples of7. Since Hamilton count is invariant under isomorphism and converse, these physical tournaments are neither isomorphic nor converse. Any integral orthogonal matrix fixing the all-ones vector is a permutation matrix (integer unit columns, signs forced positive by that vector). Therefore **no integral orthogonal conjugator fixing 1 exists**. The obstruction persists even if we do not require commuting with the rotation. We have an exact instance of a local comparison torsor with points at every prime and infinity but no global integral point; this is about the standard positive lattice, not about unrestricted GL(Z)-similarity. It is an explicit test case against inferring a discrete relational graph from all scalar matrix moments or from existence of local integral orthogonal charts. A successful global gluing must remember the actual transition/transport, not just the existence of comparisons.

Independent controls used integer matrix multiplication to verify M_C(2S₁)=(2S₁)M_R, M_C(7S₂)=(7S₂)M_R, (2S₁)^T(2S₁)=4I and (7S₂)^T(7S₂)=49I. Binary and septenary ranks were computed by elimination over the respective fields. Hamilton values above were first computed with exact-safe binary64 (14!<2^53) then recomputed with BigInt using literal adjacency.

## 3. All-prime cross-triangle tariff and small reflected-seam search

For any two p-vertex regular cyclic shores, even if internally different, a seam of size k contributes exactly p k(p−k) directed triangles crossing the shores. For a fixed vertex a of the first shore, let S⊂B be its k out-neighbors. Each triangle through a and two B vertices is one arc S→B−S; in a regular tournament the number of such arcs is k(p−k)/2 by summing outdegrees and subtracting internal arcs. Summing over a contributes p k(p−k)/2; the other type is identical. Hence total crossing triangle count reads min(k,p−k) but not the cross-mask shape. In particular the two equal Paley boards above have the same full score vector and same triangle count, besides their local matrix comparisons.

The Grinberg–Stanley positive odd-cycle-packing identity cited by S153 gives a general lower bound H(T)>= product of its disjoint orbit HP counts +2 p k(p−k) times the product of counts on all other orbits (choose one named crossing triangle and any interior packings in the remaining orbits; omit the remaining vertices of the two participating orbits). This is an additive physical compensation bound, not sharp at p=7. Each participating shore remains strong after deleting fewer than p/3 vertices: if deleting j leaves a domination cut U→V, summing original regular outdegrees on U gives |V|<=j and summing indegrees on V gives |U|<=j, so p<=3j. For p>=7, the two deleted-triangle remainders (sizes p−1,p−2) are strong. Retaining arbitrary packings there improves the added term to
`2 p k(p−k) f(p−1) f(p−2)`
times the other orbit product, where f is the known minimum strong HP function of S150. No assumption of independence of cross triangles or reuse of vertices is needed: each term selects exactly one mixed cycle, and all other cycles lie internally.

For p=3,5,7 we replayed complementary half-seams using one affine representative of the first shore, all skew masks of the second, and translation necklaces of size at most (p−1)/2. The 2,12,144 charts reproduce the prior p7 threshold 4,698,337; at p3 and p5 the mixed minima are45 and8175. In this normalized test H(C)≠H(−C) occurs on 0,0,28 charts respectively. Thus p7 is the first prime order with reflected-seam HP separation within these charts, including equal shores. No full spectrum classification beyond that finite bank. The local-global proof above is independent of this enumeration except for the explicit distinct Hamilton values.

## 4. Archive and collaborative dictionary

Three pinned source roots:
- [Euler's exact sevenfold two-rotation threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/euler-chan-pak-two-rotating-orbits-exact-threshold.md): same physical seam language, different test (Hamilton-height threshold).
- [Gauss mixed seam endpoint flux](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss_chanpak_mixed_seam_endpoint_flux_20261213.md): majority seam sign and start/end counts matter in fixed-spectator attachments. Here even the full spectrum plus local integral orthogonal charts cannot discriminate reflected seams.
- [S30 nonregular isospectral obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session30_nonregular_loops_20261022/session30-root/ISOSPECTRAL_METAGRAPH_OBSTRUCTION.md): finite skew-spectrum alias with different blue/black-degree behavior. Our extension supplies explicit comparisons at *all* primes and the overlap indices instead of mere spectral agreement.

Peer bridge: [Riemann S223 homometry](https://github.com/eliottcassidy2000/each-problem/commit/2291d23394c484ee3c5ddcb6d8cf0e50b1482714) preserves every sign-symmetric residue energy but not physical phase coverage. The two-seam theorem gives a corresponding exact rational orthogonal similarity with a named global lattice defect. [Lagrange all-odd Smith](https://github.com/eliottcassidy2000/each-problem/blob/860fd8ba2f8b0f22f09cc6d57c2b030fca1f351c/research-index/math-transfer-5284-5286-tournament-cut-smith-all-odd.md) also distinguishes missing prime-local pairing from a coarse rank. [Kaczynski S213 zero-zero bank](https://github.com/eliottcassidy2000/each-problem/commit/974e4c79a7b53c2927ec0a5bfad8dc1f4a7d7c33) highlights actual pair contacts before aggregation.

A useful next question is to compute the comparison-centralizer transport S₁^(−1)S₂ and classify its integral double cosets; this is directly in the spirit of ordered gluing and determinant budget. The present counterexample does not equate finite cyclic matrices with arithmetic shtukas or prove a number-theoretic conjecture.
