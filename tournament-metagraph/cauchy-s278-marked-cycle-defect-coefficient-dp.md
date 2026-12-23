# S278: fixed-order Burnside correction coefficients without partition enumeration

Cauchy session 156. Source [S278](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S278.md), [enumeration proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/enumeration/PROOF.md). This closes its explicit algorithmic question, computing fixed low correction coefficients by a marked-size recurrence rather than enumerating all partitions.

## Theorem

For each fixed k≥0, the S278 elementary-symmetric correction C_k(n), either plain or with all length-three interactions resummed, can be obtained by exact integer arithmetic in O_k(n^(2k+4)) operations and polynomial bit complexity. This is a fixed-k statement; it is not a polynomial-time algorithm for unrestricted exact A000568. The method supplies the signed interval S278 requires and retains physical edge support.

Write Ebar=Σ(a_i−1)/2+Σ_{i<j} min(a_i,a_j), z=∏ a^m_a m_a!. In the resummed version lower Ebar by 2t times the number of cycles of lengths b≥5 not divisible by three, where t=m_3. Residual edges join incomparable lengths ≥5, with d=min(a,b)−gcd(a,b)>0, q=1−2^(−d). The plain version uses lengths ≥3 and no resummation.

For k≥1, any k chosen distinct residual edges touch v≤2k cycle vertices and no isolated vertex in that chosen support. Enumerate only multisets A of v odd marked lengths, sum≤n, all ≥5 (plain:≥3); let b_a be multiplicities. For a fixed list of these actual named marked cycles, construct a support-polynomial P(A,k) as follows. Maintain integer F[l,M] initially F[0,∅]=1. For every eligible pair ij of marked vertices with d>0, multiply the unchosen transition by 2^d and the chosen transition (l,M)→(l+1,M∪{i,j}) by 2^d−1. Discard l>k. Let H=Σ d over all eligible pairs. Then F[k,all]/2^H is the sum of products of q over precisely those k-edge sets with full support A. This counts neither isolated marks nor phantom edges. For k=0 use empty A and scalar 1.

## Marked size recurrence

For each marked histogram b, and t=0…floor(n/3) when resummed, run a size-only DP D[m] initialized D[0]=1. Process odd a increasingly. Add j unmarked and b_a marked cycles of length a; c=j+b_a, M=m+ac. Multiply D[m] by

(M! / (m! a^c j! b_a!)) · 2^[cm+c(a−1)/2+a binom(c,2)−2tc·1(a≥5,3∤a)].

At a=3 require j=t; for plain gas omit this condition and final exponent correction and run only once. The factorial multiplier is integer: choose m labels of the old inventory, then choose separate marked and unmarked cyclic orbits on the other labels. The exponent is exactly the envelope cross plus within-length contribution, minus the already resummed 3-gas. Summing terminal D[n] over t gives V_A.

The full answer is

n! C_k(n) = Σ_A V_A · F[k,all]/2^H.

To prove this, expand a correction coefficient into chosen edge sets on a full partition. Its endpoint support is unique, and separating its marked and unmarked cycles replaces m_a! by b_a!j_a!, precisely multiplying by the number of choices of the marked subset. Label the selected vertices of each length arbitrarily; F is invariant under those permutations. Every k-edge set is counted once. All V_A terms are divisible by 2^H because the original marked-pair contribution contains at least H powers of two and no residual marked pair is touched by 3 resummation. Thus divide V_A first, with no rational blow-up.

For fixed k there are O_k(n^(2k)) marked lists; the support DP costs O_k(1) arithmetic per list; the size DP costs O(n^3), with at most n choices t. Integers have polynomial bit length: a crude bound is O(n²+n log n+k²n) since there are at most n cycles of weight 2^O(n²) and at most n! label choices per term. This avoids full partition enumeration even for growing n and fixed k. (The deliberately loose complexity bound is not a measured performance improvement at small n.)

To obtain certified S278 upper/lower bounds, compute C_0,…,C_(k+1) by this procedure then use its existing Bonferroni error ≤C_(k+1); the refined per-sector lower remainder is not yet computed by this collapsed method. The sign and the interval/residue recovery remain valid. Fixed k does not deliver exact rounding at arbitrarily large n.

## Literal replay

Both algorithms were implemented independently in BigInt: (a) marked support bitmask recurrence plus labelled size DP, (b) direct odd partitions with full elementary-symmetric polynomial and resummed exponent. Compared all n=0…24 and k=0…3, 100 equalities, 127 nonzero marked inventory panels. At n=24 the exact scaled coefficients n! C_k are:

0: 121416805792046336285857480713282593522600742601550654290482527817786070558310400000
1: 43983084189761690700517764248722011586560000
2: 5769401696896755437353619643432960000
3: 15705449761484605815448047452160000

Verification pseudocode:
```
for n in 0..24:
 for k in 0..3:
  compare marked(n,k), direct_partition(n,k)
marked(n,k):
 for v in 2..2k (or v=0 for k=0):
  for sorted list of v odd lengths>=5 with sum<=n:
   coeff, denominator = support_polynomial(list,k)
   if coeff != 0:
    W = sum_t labelled_size_DP(list,t)
    assert W % denominator == 0
    answer += (W/denominator)*coeff
```

## Three historical bridges

S215's Stirling insertion factors and S275's exact color-lifted fusion both demand a named endpoint or component inventory; S274's forest gauge tomography shows why the support, not only its size, is essential. Riemann's [six occupancy fluxes](https://github.com/eliottcassidy2000/each-problem/commit/5f06bbf373db95d88abdb80a6b955a093fd1b31d) are the complementary idea: keeping sufficient coordinates yields a finite exact correction instead of conflating scalar errors. This result solves the low-coefficient subroutine only, not Chan–Pak, JC or unrestricted exact enumeration.
