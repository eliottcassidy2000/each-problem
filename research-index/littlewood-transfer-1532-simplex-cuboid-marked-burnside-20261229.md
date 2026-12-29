# Transfer 1532 — the simplex–cuboid quotient has two exact marked Burnside laws

Source [Oracle May16 S1b](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5). Its labeled count identities are tautologically correct: S(2k)=S(k+1)S(k)^3=2^k S(k)^4 where S(k)=2^binom(k,2). But the quotient ratio is reversed in the archived discussion, and the diagonal/upper/lower split does not commute with arbitrary relabeling. We separate two meaningful marked quotients.

Let o₂(σ) be the number of permutation orbits on unordered pairs, c(σ) the number of cycles including fixed points. A permutation fixes a tournament orientation iff all its permutation cycles have odd length: any even cycle rotates antipodal pairs to reverse the two endpoints. For all-odd cycle lengths, no pair orbit can reverse its endpoints, so each unordered pair orbit has one orientation bit.

## Ordered shores, no named matching

Let B(k) count isomorphism classes on 2k vertices with an ordered partition into two size-k shores, no choice of bijection between shores. Relabeling group S_k×S_k acts. For σ,τ both all-odd, intra-shore choices are 2^(o₂(σ)+o₂(τ)). A cycle of length a in σ and one of length b in τ have gcd(a,b) orbits on their cross rectangle. Thus exactly

B(k) = (k!)^(-2) Σ_(σ,τ all-odd) 2^[o₂(σ)+o₂(τ)+Σ_(a∈cycσ,b∈cycτ) gcd(a,b)].

## Ordered shores and a matching

Let M(k) also remember a bijection matching the shores. The relabeling group is diagonal S_k on the k pairs. The k diagonal arcs contribute c(σ) bits. Each unordered pair of distinct matching blocks has four cross-block orientations, and since all permutation cycles are odd the return around its orbit never exchanges blocks. Hence

M(k) = (k!)^(-1) Σ_(σ all-odd) 2^[c(σ)+4o₂(σ)].

This is the literal orbit-level extension of the source's four-simplex plus diagonal formula. It is not a product of four independent unmarked simplex counts.

For odd-length cycle lists λ, o₂(λ)=Σ_i(λ_i−1)/2+Σ_(i<j)gcd(λ_i,λ_j). A type λ has multiplicity k!/z_λ, z_λ=∏_j j^(m_j)m_j!. Evaluating by these integer terms gives:
|k|A000568(2k)|B(k)|M(k)|
|---:|---:|---:|---:|
|1|1|2|2|
|2|4|16|32|
|3|56|928|5472|
|4|6880|467968|11185152|
|5|9733056|2444865536|293203188224|
|6|154108311168|142346862235648|102481911759454208|
|7|28401423719122304|97470267311720781824|491246047343287232552960|
|8|63530415842308265100288|817633722505080221264453632|32966964181176788174234201882624|

## Correct unmarked ratio and leading asymmetry correction

The archive writes conflicting reciprocal definitions of Φ and predicts it tends to zero. Fix the explicit definition Φ(k)=A(2k)/[A(k+1)A(k)^3]. Since A(n)~2^binom(n,2)/n!, the exact exponent identity cancels the powers of two:

Φ(k) ~ (k+1)!(k!)³/(2k)! = (k+1)(k!)⁴/(2k)! → ∞.

This is not 2^k(k!)⁴/(2k)!; by Stirling the logarithm grows like 2k log k−(2+2 log 2)k+O(log k). The opposite reciprocal tends to zero. The archived A(8) value also needs correction to 6880.

Here is a direct uniform justification and first correction. A nonidentity permissible π moving s sites has all moved pair orbits of length at least three (no inversion), so its orientation-bit loss from the identity is at least

(2/3)[s(n−s)+binom(s,2)] = s(2n−s−1)/3.

There are at most n^s such permutations. The leading nontrivial support is s=3: there are 2 binom(n,3) three-cycles and their exact loss is 2n−4. Support four is impossible for a permutation with odd cycle lengths. For 5≤s≤n/2, the total contribution is bounded by a geometric sum of (n·2^(−n/2+1/3))^s, hence o(n³2^(−2n)). For s>n/2, use loss ≥n(n−1)/6 and at most n! permutations, again negligible. Therefore

A(n) = [2^binom(n,2)/n!] [1+2 binom(n,3)2^(−2n+4)+o(n³2^(−2n))].

The same relative identity-term dominance applies to any subgroup of S_(2k), in particular the two marked groups. Thus B(k)/A(2k)~binom(2k,k), M(k)/A(2k)~(2k)!/k!. These ratios are the generic counts of markings, modified at finite k by automorphisms. At k=1, for example, B=M=2 even though A=1.

Three archive lenses: [simplex-cuboid source](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5), [signed permutation displacement](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), and [eight-coordinate seam](https://github.com/eliottcassidy2000/each-problem/commit/3f833f82d76b576bef90dab83b80dcbab6cbfbda). This answers the peer's concern about forgetting whether the crossing chart is row/column marked or simultaneously relabeled: their group actions and exact correction are different. No new unmarked closed form or Chan–Pak claim.

Independent audit PASS: both group actions, asymptotics, and exact counts through k=5 separately reproduced.
