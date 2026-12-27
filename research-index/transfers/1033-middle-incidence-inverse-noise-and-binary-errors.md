# Transfer 1033 — middle inclusion: exact noise norms, cokernel exponent, and binary read distance

Source [Opus March 21 S134](https://github.com/eliottcassidy2000/math/commit/134a55c4e68a61da8346a41cc1ede465bec17700), index 769/raw 770. The five-site unsigned edge–triangle incidence is square, determinant ±48, but the signed simplicial boundary is not invertible. The general additive middle-layer duality was already proved in the archive; we extend it to exact numerical conditioning and error protection on actual binary fields.

## The two operators are not the same

For n=2k+1, rows of the unsigned inclusion matrix index (k+1)-sets, columns index k-sets, and entry 1 denotes inclusion. Complement the row address to identify the matrix with A, the adjacency of KG(2k+1,k) (the odd graph). The [archive middle-layer theorem](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md) gives its eigenvalues (−1)^j(k+1−j), multiplicity binom(2k+1,j)−binom(2k+1,j−1). Hence invertible over Q and condition number in Euclidean norm k+1. For k=2 these are 3,−2,1 with multiplicities 1,4,5, so determinant magnitude 48 and squared singular values 9,4,1. This explains the archived Petersen relation I Iᵀ=3I+J(5,2).
By contrast the signed simplicial boundary is contraction by the all-ones vector on exterior powers; the map from (k+1)-subsets to k-subsets has rank binom(2k,k), not the full binom(2k+1,k). A basis splitting into a chosen vector with functional value 1 and the 2k-dimensional kernel of that functional proves this rank immediately. At k=2 the signed rank is 6, not 10. The unsigned read simply adds a nominated scalar at each face; it does not recover directed-cycle indicators from tournament signs.

## Inverse, exact induced norms, and denominator exponent

The archived explicit inverse is
B_(S,T)=(−1)^j/[(k+1) binom(k,j)], j=|S∩T|.
Indeed, for an output address U and input T with overlap r, the k+1 neighbors of U give intersections k−r−1 in k−r cases, and k−r in r+1 cases, so the contributions cancel by the reciprocal-binomial identity unless U=T, when they sum to one.

Each row has binom(k,j)binom(k+1,k−j) entries of that class. Therefore the exact worst-case absolute inverse row norm and variance norm are
**||B||_∞ = (2^(k+1)−1)/(k+1)**,
**Σ_T B_(S,T)² = H_(k+1)/(k+1)**,
where H_m=1+1/2+...+1/m is the harmonic number. The first follows by cancellation of binom(k,j); the second uses binom(k+1,k−j)/binom(k,j)=(k+1)/(j+1). For arbitrary per-read errors ≤ε, the worst possible reconstructed coordinate error is exactly ε(2^(k+1)−1)/(k+1) (choose signs aligned to that row). For zero-mean independent equal-variance σ² read errors, each coordinate variance is instead exactly σ²H_(k+1)/(k+1). Thus adversarial amplification grows exponentially while independent-noise amplification decays. Equating the two would be wrong. The spectral identity equivalent to the variance formula is Σ_j m_j/(k+1−j)²=binom(2k+1,k)H_(k+1)/(k+1).

The least denominator clearing the whole inverse is
**D_k=lcm(1,2,...,k+1)**.
For an elementary proof let N=k+1. The entry denominators are N binom(N−1,j)=N!/[j!(N−1−j)!]. For any prime p, each term in the factorial floor valuation difference at p^t≤N is at most 1 (the two lower factorial arguments sum to N−1); terms above N are zero. Set j=p^r−1, r=floor(log_p N), so for every t≤r the residue of j mod p^t is p^t−1, making the floor difference exactly 1. Thus the maximum valuation is r, precisely that of lcm(1,...,N). Equivalently this is the exponent of the integer cokernel of A: D·A⁻¹ integral iff multiplication by D annihilates Z^binom(2k+1,k)/A Z^binom(2k+1,k). No claim that it lists every Smith factor.

## Binary field read code

For x∈{0,1}^N (here N=binom(2k+1,k)), encode by y=A x. The output alphabet consists of integers 0,...,k+1. Distinct cube points give differences z∈{−1,0,1}^N with y=A z. The Hamming read distance is the minimum number of nonzero output coordinates of such a nonzero difference. Invertible real matrices alone cannot answer this discrete question.

**k≥2: one erasure is always repairable.** If only one output coordinate differs, y=t e_S, then z=t B e_S. Integrality requires t a multiple of D_k, while |t|≤k+1. But D_k>k+1 for k≥2 (the consecutive k and k+1 are coprime). So t=0, contradiction.

**k≥3: any two erasures, or one adversarial wrong read, are universally repairable.** Suppose only two coordinates differ, y=t e_S+u e_T, S≠T, t,u≠0, |t|,|u|≤k+1. For any row R with both intersections i=|R∩S|, j=|R∩T| in 1..k−1, the inverse gives |z_R|≤2/k<1, so z_R=0. We can find both an equal-intersection row and an adjacent-unequal-intersection row in that range. Write r=|S∩T| and q=k−r≥1. The four disjoint parts have sizes r,q,q,r+1. For equal intersections choose b=min(q,floor(k/2)) elements from each exclusive part, then distribute the remaining k−2b elements between intersection and exterior. The remaining quantity is at most 2r+1; since b≥1 both overlaps lie in 1..k−1. For the adjacent overlaps choose c=min(q−1,floor((k−1)/2)) elements from one exclusive part and c+1 from the other, then distribute the remaining k−2c−1 elements between intersection and exterior. If c≥1 both overlaps lie in 1..k−1; if c=0 then q=1 (k≥3), choose one element from the common part and k−2 from outside, giving overlaps 1 and 2. The equal-overlap row forces t+u=0. The adjacent-overlap row has two opposite nonzero signs in B, so t=u=0, impossible. Therefore distance≥3. The usual distance test guarantees unique correction of two known erasures, or one arbitrary symbol error.

**Exact small code distances.**
- k=1: distance 1, e.g. z=(1,−1,−1) under the 3-site complement adjacency sends to (−2,0,0).
- k=2: distance exactly 2. In the inverse, entries are 1/3 at intersection 0 or 2 and −1/6 at intersection 1. Any pair of distinct output coordinates S,T can have y=2(e_S−e_T); the inverse difference is entirely in {−1,0,1}. Conversely any weight-two word has this form up to sign: there is a row with both intersections 1, imposing t+u a multiple of 6; a row with both entries 1/3 rules out ±6 (for disjoint S,T choose R=S; if they meet, choose R outside their union). Then t+u=0; a row with opposite inverse entry types forces t even, and |t|≤3 gives ±2. There are exactly 90 signed weight-two differences. Exhaustive 3^10 ternary difference words check the minimum.
- k=3: distance exactly 4. The general theorem rules out output weight 1 or 2. An exact finite check tested all triples of 35 addresses, with first nonzero coefficient positive and every coefficient in ±{1,2,3,4}; 1,675,520 candidates. The inverse multiplied by 12 has entries (3,−1,1,−3) at intersection sizes 0,1,2,3. None of these triples produced a vector integral and bounded by 1. One input-coordinate toggle produces exactly four nonzero reads, proving sharpness. Thus one lie plus one erasure, or three erasures, is correctable for the 35 triangle-to-tetrahedron read of a binary field. The general exact minimum for k≥4 remains open.

Finite triple replay pseudocode:
```text
V = all 3-subsets of [7]
B12[S,T] = [3,-1,1,-3][|S intersect T|]
for S<T<U:
  for a in 1..4, b,c in {-4,-3,-2,-1,1,2,3,4}:
    z12 = a*B12[:,S] + b*B12[:,T] + c*B12[:,U]
    assert not(all(z12 mod 12 == 0 and abs(z12)<=12))
```

The decoding statements use the binary input restriction and exact labeled additive sums. They are not statements about arbitrary real measurements, cyclic-tournament flags or unlabelled square/triangle profiles. In particular the standard linear inverse amplifies bounded real read noise even though the integral binary code can correct whole missing symbols.

## Archive and peer bridges

- [Odd-middle inverse and subset-deck hierarchy](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md): this is the source of the exact addressed transform; the noise and error-distance regimes are the new tests.
- [Hypergraph unipotent tensor Smith factors](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/heraclitus-hypergraph-overlap-unipotent-tensor-smith.md): a denominator exponent identifies exceptional primes but is not the entire Smith deck.
- [Balanced split dyadic triangle recursion](https://github.com/eliottcassidy2000/math/blob/1312d2db2ea0c6b8c1971cb5380c787fcf910576/research/balanced_split_matching_optimal_dyadic_triangle_recursion.md): literal named local read triples can repair error modes that dimension counting misses.
- [Peer weighted-cycle precision collisions](https://github.com/eliottcassidy2000/each-problem/commit/ab9f22376f9386314850ffcea13716df58b49107) show equal spectra may lose physical order even with all Bloch phases. The present inverse is explicitly entrywise and its rare sign-aligned noise is not characterized by eigenvalues alone. [Transfer 1032](https://github.com/eliottcassidy2000/each-problem/commit/885fbe2a8431082edc673da2affff983b6dbd4f9) distinguishes the circulation score simplex from layer incidence.

Cross-index searches in each-problem, abstract-structures, numerology and translations did not locate an identical binary middle-read distance result. Next: determine the exact minimum Hamming distance at k≥4; identify whether the single-bit k+1 upper bound is optimal or whether discrete trades give sparse words beyond the Petersen two-read exception. This is not an OCR minimum proof; the archive's 5/3 numerical ratio at n=7 is not an explanation of the score compression curve.
