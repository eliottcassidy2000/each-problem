# Transfer 1183 — ordinary self-converse classes with a marked matching, refined by the reversing involution

Source: [Opus March 22 S189](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738). The archive's T_anti counts fixed **marked arc positions** under a twisted action (relabel and reverse), not ordinary directed arcs fixed by an anti-automorphism. A transposition swaps the endpoints of the latter but fixes the mark in the former. We keep this distinction in an all-matching extension. The ordinary class-edge decomposition also uses converse orbits of edges; it is not a random half-probability, since converse always preserves adjacency.

## I. Refined marked self-converse cycle index

On n=2m+ε sites, ε∈{0,1}, mark an unordered matching P. Count isomorphism classes of (T,P) that are self-converse **preserving P**. Such a marked class admits an involutory anti-automorphism τ preserving P. Let f be the number of marked edges fixed setwise by τ, and b the number of exchanged pairs of marked edges. Then P has r=f+2b edges. These counts are independent of the choice of τ: all reversing involutions in the marked automorphism/anti-automorphism group are conjugate by marked automorphisms (group has order twice an odd integer; Sylow conjugacy). Thus the following bivariate generating polynomial counts genuine classes, not witnesses:
```
S_n(x,y)=Σ_{λ odd partition of m}
  2^(2q(λ)+ε c(λ))/z_λ · ∏_{l odd} P_{l,m_l}(x,y)
P_{l,h}(x,y)=Σ_{a,b≥0,a+2b≤h}
 h!/[a! b! (h−a−2b)! 2^b] · (2l)^b x^(la) y^(lb).
```
Here q(λ)=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j), c is the number of parts, and z_λ=∏l^{m_l}m_l!. Coefficient x^f y^b counts the marked self-converse classes in the indicated type. In particular [x] is the archive's anti-fixed marked single-arc count, and [1] (constant coefficient) is the ordinary self-converse count.

**Proof.** For a permutation g to reverse a tournament, each nontrivial vertex cycle must have even length, since an odd vertex cycle has an odd directed-pair orbit incompatible with reversal. Among fixed singletons at most one is permitted. Furthermore for a vertex cycle of length 2l its antipodal edge returns with swapped endpoints after l steps, so l must be odd. All remaining unordered pair orbits then have even length and no endpoint swap on return, and impose no further obstruction. Thus cycle type is (2λ_i) with one singleton if ε=1; there are 2q(λ)+(1+ε)c(λ) free orientation choices in its exponent, from the l_i internal edge orbits, 2gcd(l_i,l_j) cross-cycle orbits, and c(λ) singleton contacts if present.

The count of g-invariant matchings can be classified cycle by cycle: if a vertex is matched, its whole g-cycle is matched equivariantly. If mates lie within that same cycle, the matching involution must be the antipodal shift, the only nonidentity involution in a cycle's translation group. If they lie in a different cycle, the matching map is an equivariant bijection, requiring equal lengths and allowing 2l offsets. The singleton cannot be matched. For h cycles of length 2l, select a cycles matched internally and pair 2b other cycles; the combinatorial coefficient in P_{l,h} counts exactly this choice. Raising g to the odd common multiple of all l gives τ, its unique order-two power. Each internally matched cycle contributes l fixed marked edges; each paired pair of cycles contributes l exchanged pairs of marked edges. The labels in the formula are therefore the actual conjugacy invariants f,b.

Weight each g by its fixed orientation count times its fixed matching polynomial, and divide by n!. The twisted Burnside sum counts orbit-fixed classes: if one anti witness exists every member of its class has exactly as many witnesses as marked automorphisms, so its total contribution is n!; the exponents f,b agree for all witnesses by the Sylow observation. Cycle class denominator is 2^c z_λ, cancelling the c term beyond the base exponent. This proves the formula.

For example n=10, r=5 has 524,288 classes with one individually fixed marked edge, 174,848 with three, and 8,784 with five. The full matching flip under ordinary relabeling in [Transfer 1181](https://github.com/eliottcassidy2000/each-problem/commit/079be24e98c49cc64bf0b4b7676cd833333173ca) had 8,784 fixed classes too. That numerical identity is structural:

## II. An explicit bijection explaining F(m,ε)=SC(2m+ε)

For a tournament with perfect (or near-perfect, one unmatched vertex) matching whose **internal marked arcs only** can all be flipped by relabeling preserving P, Transfer 1181 proved the literal canonical witness is τ, swapping the matched pairs and fixing the unmatched site. Name source u_i and sink v_i within each oriented pair. The cross block from (u_i,v_i) to (u_j,v_j) is
```
[a b; b a].
```
Encode it by (a,c=a xor b). Reversing the order of pair labels changes (a,b) to (1−a,1−b), hence (a,c) to (1−a,c). Replace the block by
```
[a c; 1−c 1−a].
```
This global anti block has the **same** (1−a,c) transformation under exchanging labels (complement transpose). So the conversion is invertible and commutes with every pair permutation; retain each internal arc. If ε=1 the equal contacts from the two matched sites to the unmatched vertex (a,a) become opposite contacts (a,1−a). Now τ reverses every arc, and the inverse converts any such anti tournament back. There is no independent choice of an anti involution left in an unmarked self-converse isomorphism class because all are conjugate, and its transposition cycles give the uniquely determined matching up to automorphism. This is an actual bijection of classes and stabilizers preserving the named pair labels before quotienting. It parallels the archive's [simultaneous-pair coordinates](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18), but here relates local internal flips to global reversal.

If ε is replaced by multiple unmatched vertices, the same conversion gives anti-symmetry on the paired core with opposite singleton contacts, not global anti-symmetry on the entire tournament. The two counts must then not be equated.

## III. Replay and archive connections

Independent exhaustive H-orbit census for every n=2..6, every r, using the same literal unordered matching and testing all relabels against the converse. The induced order-two action type was computed from odd/even cycles on marked pair labels; all 143,672 evaluations match the bivariate formula. Exact partition rows for n≤8 and full matching n10. Columns n | r | f:count (b=(r−f)/2).
```
2 | 0 | 0:1
2 | 1 | 1:1
3 | 0 | 0:2
3 | 1 | 1:2
4 | 0 | 0:2
4 | 1 | 1:4
4 | 2 | 0:4, 2:2
5 | 0 | 0:8
5 | 1 | 1:16
5 | 2 | 0:16, 2:8
6 | 0 | 0:12
6 | 1 | 1:32
6 | 2 | 0:64, 2:32
6 | 3 | 1:64, 3:12
7 | 0 | 0:88
7 | 1 | 1:256
7 | 2 | 0:512, 2:256
7 | 3 | 1:512, 3:88
8 | 0 | 0:176
8 | 1 | 1:688
8 | 2 | 0:2048, 2:1024
8 | 3 | 1:4096, 3:688
8 | 4 | 0:2048, 2:2048, 4:176
10 | 5 | 1:524288, 3:174848, 5:8784
```

- [Marked anti-involution census and centralizer pressure](https://github.com/eliottcassidy2000/math/commit/065eeb855508ecfd6d21b43fb406a07ce7754916) gives the distinction between one chosen witness and conjugate witnesses.
- [Named reversing involution score-erasure budget](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78b4) keeps actual paired edge contacts rather than only score rank.
- [Simultaneous-pair self-converse coordinates](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18) is the structural comparator for the explicit crossing-bit bijection.
- [Gauss anti-involution marked-start binary quotient](https://github.com/eliottcassidy2000/each-problem/commit/06fa499af3e6f66fd7cc2b94c0a9ea85e143dd94) likewise identifies the named pair before scalar parity; the present count handles all arbitrary marked matchings preserved by an anti witness, rather than only its own antipodal pairs.

No claim is made that a prescribed unmarked matching is invariant under converse, or that matching incidence determines simple metagraph edge counts. The next problem is a class-weighted law for how the random equality-component code changes when these anti pairing constraints are imposed.
