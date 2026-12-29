# Transfer 1517 — q-Burnside is integer-valued at every integer q except n=2, q even

Source [Oracle May7 S1 q-Burnside and Fibonacci arithmetic](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c). The archived q=2 sequence 3,7,21,93,670,8899,... has an all-order integrality theorem, despite q=2 not being a valid local alphabet with exactly one orientation-reversal fixed color.

Define
G_n(q)=Σ_{λ⊢n} q^{B(λ)}/z_λ,
B(λ)=Σ_i floor((a_i−1)/2)+Σ_{i<j}gcd(a_i,a_j),
z_λ=(∏_i a_i)(∏_a m_a!).
Then for every integer q and n≥1, G_n(q) is an integer, **except n=2 with q even**, where G_2(q)=(q+1)/2 is a half-integer.

## Proof

For positive odd q, take a set of q local edge colors with an involution having exactly one fixed color and (q−1)/2 two-cycles. Assign a color per unordered vertex pair, applying the involution when a permutation reverses endpoints. A reversing edge orbit must have the fixed color; a nonreversing edge orbit admits q choices. The number of nonreversing unordered-pair orbits is B(λ): within an a-cycle circular distances 1,...,floor((a−1)/2) are nonreversing, while the antipodal edge orbit for even a reverses; across two disjoint vertex cycles, endpoint exchange cannot occur and gcd(a_i,a_j) orbits result. Burnside thus proves integrality at every positive odd q. Since the coefficients in n!G_n(q) are integers, congruencing any odd integer q to a positive odd integer modulo n! also proves integrality at negative odd q. For an even integer q, at every odd prime p choose a positive odd q'≡q mod p^{v_p(n!)}; n!G_n(q)≡n!G_n(q')≡0 mod p^{v_p(n!)}. This removes all odd prime factors of the denominator.

It remains to handle 2-adic integrality at even q, when v₂(q)≥1 (q=0 handled by polynomial substitution/congruence or vanishing positive-exponent terms). It suffices for a term to have B−v₂(z_λ)≥0. Put δ(a)=floor((a−1)/2)−v₂(a). Then δ(a)≥0 except δ(2)=δ(4)=−1: for odd a this is immediate, a=6 works directly, and for a≥8 divisible by 2^t with t≥3 use floor((a−1)/2)≥2^{t−1}−1≥t (a≥8, t≤2 is easier). Thus
B−v₂(z_λ)=Σ_i δ(a_i)+Σ_{i<j}gcd(a_i,a_j)−Σ_a v₂(m_a!).
For k parts, the last sum is ≤k−1. If k≥5, this gives lower bound −k+binom(k,2)−(k−1)≥1.

For k≤4:
- k1: negative only a=2 or4.
- k2: if the two parts are different, multiplicity cost is zero; with one negative part the gcd compensates, with two negative parts both are even so gcd≥2. Equal parts give δ twice plus a−1, negative only a=2.
- k3: denominator multiplicity cost ≤1. At most two negative parts give lower bound −2+3−1=0. If all three are negative, all even, gcd sum≥6.
- k4: cost ≤3. At most three negative parts give −3+6−3=0. If four are negative, all even, gcd sum≥12.

The only problematic types are (2) at n2, and (4),(2,2) at n4. At n4 those two terms combine EXACTLY into q/4+q²/8=q(q+2)/8, integral at every even q. This handles all dyadic denominators. At n2 the direct formula is (q+1)/2. All other n have no obstruction. □

Thus the integer sequence at q=2 has a rigorous explanation distinct from any ordinary binary alphabet action. The first terms n=1..12 are 1,3/2,3,7,21,93,670,8899,224502,10705834,956265564,159314950472; exact integer-partition calculations through n=30 independently verify the predicted denominators.

## Fibonacci-index multiplication requires a genuine rank-two register

The archive also claims bilinear multiplication on ordinary (N,+) satisfying F_a*F_b=F_{a+b−1}. This cannot be an ordinary distributive operation: because F₂=1, 1*1=F₃=2; then additivity forces 2*2=8, but F₃*F₃=F₅=5.

There is an exact algebraic repair: attach to F_a its previous Fibonacci coordinate F_{a−1}, or equivalently the element φ^{a−1}=F_{a−1}φ+F_{a−2} of Z[φ]. Multiplication of those formal elements adds exponents, and taking the SUM of the two coordinates gives F_{a+b−1}. Explicitly,
F_{a+b−1}=F_aF_b+F_{a−1}F_{b−1}.
The missing product term is precisely the second coordinate (for a,b≥2). In Z[φ], multiplication of (xφ+y)(uφ+v) is (xu+xv+yu)φ+(xu+yv). The coordinate-sum projection is additive but not multiplicative. This gives the exact 2^j+1 index-squaring pattern without falsely endowing ordinary natural-number addition with incompatible multiplication.

Three archive lenses: [May7 q-Burnside Fibonacci ring](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c), [finite-place linkage](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447), [Fibonacci chain carrier](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8). Peer [two-coordinate split cyclic lines](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) also demonstrates why the scalar projection need not retain multiplication/pairing. G4(2)=7 and G5(2)=21 are verified numbers in this integer-valued polynomial, not a proof that all other ordinary tournament H values occur or a canonical structural identification of every natural number.
