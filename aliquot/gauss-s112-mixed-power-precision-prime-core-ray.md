# S112 — Mixed-precision weighted power fibres and exact prime-core aliquot-ray ambiguity
Gauss pass 24. Pinned [S112 weighted observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/POWER_OBSERVERS.md) and [paired p-adic coordinate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/ALIQUOT_MODULAR.md) prove recovery of n^w from two same-prime weighted observations, exact single-power root counts, and coprime-weight repair on units. Here is the complete mixed-weight/precision projection law including nonunits, and a stronger exact law when the retained divisor sum comes from a prime core.

## 1. All mixed power fibres at arbitrary precision
Fix prime p, target exponent K≥1, and a nonempty list of observed powers y_i=n^(w_i) mod p^(k_i), w_i,k_i≥1. Assume jointly feasible. Count distinct possible n mod p^K among all integer solutions, not just a single common-precision root. We may work initially modulo p^max(K,k_i).

If every y_i=0, put E=max_i ceil(k_i/w_i). Then the solution residues modulo p^K are precisely multiples of p^min(E,K), and the count is p^max(0,K−E).

Otherwise any nonzero y_i reveals the same exact e=v_p(n) via v_p(y_i)/w_i. All zero observations are redundant once e is fixed; write I for the active (nonzero) observations. If e≥K, the target is zero. If e<K put T=K−e, l_i=k_i−w_i e>0 for i∈I. Then n=p^e u and the common feasible unit-root fibre is a coset of the intersection of the kernels u↦u^(w_i) mod p^(l_i), projected onto units modulo p^T.

For odd p, define
    g=gcd(p−1, {w_i:i∈I}),
    L=max(1, max_(i∈I)(l_i−v_p(w_i))).
The exact projected fibre size is
    g p^max(0,T−L).
Proof: split units into the cyclic order p−1 part and principal p-power part. The first sees all active powers and intersection order g by Bézout. For a principal unit 1+z, v_p((1+z)^w−1)=v_p(z)+v_p(w) by binomial lifting, so the joint condition is precisely 1 mod p^L. Its projection to modulus p^T has p^max(0,T−L) elements. The two parts vary independently and the coset translation preserves cardinality. If higher observation precision exceeds target precision, projecting simply clips L at T; all residue choices meeting the projected condition lift by choosing unit coordinates at the largest relevant precision.

For p=2, if T=1 there is one unit residue. For T≥2 put
    L=max(2, max_(i∈I)(l_i−v_2(w_i))),
    ε=1 if some active w_i is odd and l_i≥2; otherwise ε=2.
Then size is
    ε 2^max(0,T−L).
Indeed units split into independent sign and 1 mod4 clocks. The former is observed iff some odd weight has precision at least 2; the latter again obeys the exact lifting law on 1 mod4. The T=2 case has no principal bits. This proves the formula at every valuation including saturation.

Consequently for odd p a nonzero source residue at T≥2 is uniquely determined iff g=1 and L≥T; at T=1 only g=1 is needed. For dyadic T≥2 require ε=1 and L≥T. This is an exact modular precision budget. Reading weights 2 and 3 at common k is not a universal repair on nonunits: for odd p and 0<e with 3e<k, both active and the decoded-power fibre has p^e residues mod p^k. When 2e<k≤3e the cube is zero and the fibre has 2p^e residues. If both zero the fibre has p^floor(k/2) residues. At units the pair resolves them, agreeing with S112.

Increasing precision can repair nonunit debt: for an active weight w to supply the full principal exponent on target p^K it needs k_i≥K+(w−1)e+v_p(w) (except the trivial tame-only small target). Other active weights need only enough precision to supply the missing tame/sign conditions; they need not pay the entire principal budget. This refines the symmetry issue into separate primary coordinates.

## 2. Actual weighted aliquot rays on a prime core recover more
The full weighted observation includes more than the decoded power. Take sources n=p^e u where u is an ordinary prime ≠p. Let q_i=p^(w_i) and S_j(q)=1+q+…+q^(j−1), S_0=0. Along every p-multiplication ray the exact identity is
    s_(w_i)(p^j n)=S_(e+j+1)(q_i)+S_(e+j)(q_i) u^(w_i).
Every weight uses its own precision k_i; observe positions 0 and any known t_i≥1. S112 recovers each n^(w_i), and hence e clipped at E=max ceil(k_i/w_i). If e>0 is known or saturated at E, the first observation ALSO recovers u^(w_i) modulo p^(k_i): subtract the first series and divide by S_e(q_i), a p-unit. In the saturated case both series already stabilized, so e need not be known exactly. If e=0, the decoded power itself is the full unit power. Therefore two such paired observations (at each weight), or the entire future ray, are equivalent on these actual prime-core sources to the exact register
    (min(e,E), {u^(w_i) mod p^(k_i)}).
Necessity follows from the two-read recovery just proved; sufficiency follows from the displayed ray formula for every future j. This is an actual arithmetic equivalence, not an unsupported claim that all formal residue pairs arise from prime sources.

In particular at common precision k with coprime weights 2 and 3, the full prime-core observations recover the source modulo p^k whenever e<ceil(k/2), even if both decoded powers alone lose nonunit digits. The retained first aliquot value repairs the debt. But if e≥ceil(k/2) no later reading at those weights/precision can even distinguish the occupied exponent from e+1 when the core stays the same. This is a genuine nonunit collision for the original weighted aliquot observations, not just the powers: p2,k4,n=12 and24 have different source residues (12 and8), yet on the entire doubling ray the square-weighted report is 2 mod16 and cube-weighted report is 12 mod16 for both. The conditional prime-core classification does not extend to arbitrary composite u without extra data about σ_w(u).

## Controls and archive bridges
6,175 choices of p∈{2,3,5}, target K≤6/4/4, two weights 1..5 and read exponents 1..K+1. Exhaustive actual integer power residues up to the largest precision, projected onto target, gave 772,759 fibres, every cardinality matched. Actual pair n12/24 directly verified by divisor enumeration at four ray positions and both weights (the proof covers all j). Scope: moduli and decoded-power targets only, no fast evaluation of weighted divisor sums.

Three archive roots:
* [Joint Hasse root pins](https://github.com/eliottcassidy2000/math/commit/152e103ab48c267b93df35a043284cb3b5ff995c) distinguish a fixed reported fiber from the actual root digits; here feasibility and projection are both explicit.
* [Aliquot-weighted 20-step receipt](https://github.com/eliottcassidy2000/math/commit/e6b233107745b886387946cfbf2171ce399bbe3d) shows the self divisor matters; here retaining the first proper-divisor sum alongside the decoded power repairs a real unit direction.
* [Nonunimodular exterior precision conductor](https://github.com/eliottcassidy2000/math/commit/7b9656b1f6c5180c54fb829d223a287d1da9baf6) has an exact truncated conductor depending on both valuation and precision; mixed root fibres show the same typed precision issue in an arithmetic power map.
Peer Hardy's S216 permanent receiver and Littlewood's mixed-modulus height law stress reading the joint actual carrier before replacing it by scalar data. S112's weighted coordinate is useful locally, not a factoring complexity result or an aliquot/Collatz convergence proof.
