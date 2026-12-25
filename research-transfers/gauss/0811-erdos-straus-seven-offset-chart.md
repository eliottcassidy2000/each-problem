# Transfer 811: exact r=7 offset chart for Erdős–Straus, unconditional two extra mod7 lanes

Source: https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3

For any prime p≡1 mod4, let a=(p+r)/4 with positive r≡3 mod4. The residual after 1/a is r/(pa), not 3/(pa). Therefore the archived multi-offset reuse of the mod3 splitting criterion is invalid beyond r=3. The reduced divisor criterion in Transfer 810 is exact for every offset.

Specialize to r=7, p≠7, M=pa. Since 7 does not divide M, the two-unit residual is solvable iff there exist exponents t_q in [−v_q(M),v_q(M)] such that product q^t_q=−1 in F7*. Classify prime factors by their order in this cyclic group C6; let E_j be the sum of exponents of factors of order j. Then the exact acceptance rule is:
E_2>=1 OR (E_6>=1 AND E_3>=1) OR E_6>=3.
Proof: choose a primitive root, with order-six logs ±1, order-three logs ±2, order-two log3, order-one log0. Signs of individual t may be chosen either way. The available exponent sums from order-six factors are exactly all integers −E6..E6, and from order-three factors all even integers −2E3..2E3. An order-two factor alone reaches log3; without one, at least one odd log is necessary. If E6>=3 use three units, or if E6>=1 and E3>=1 combine 1+2. Otherwise E6=0 or E6=1,2 with E3=0, making 3 mod6 impossible. No factor distribution heuristic is used.

In particular p≡6 mod7 gives an order-two factor p. If p≡3 mod7 then a≡2p≡6 mod7, so the whole subproduct a is −1, which directly certifies a residual split. The two explicit Egyptian identities follow for either q=p or q=a with q≡−1 mod7, q|M: b=M(q+1)/7, c=(M/q)(q+1)/7. Together with the r=1 case for p≡3 mod4, r=3 split for p≡2 mod3 (alternatively a=p), and for p≡13 mod24 (a=(p+3)/4 even), these cover all but four reduced classes modulo168: the remaining primes must be 1 mod24 with residue 1,2,4,5 mod7. This is a necessary remaining lane for this specific bank, not an assertion all primes in these classes fail. No unrestricted Erdős–Straus result is claimed.

A further compressed test for any prime offset r coprime to M: choose discrete log modulo r−1, and keep the set of attainable signed logs, convolving the intervals [−e,e] log(q) in Z/(r−1). The acceptance state is (r−1)/2. Its exact multiplicity version uses the cyclic group-ring product of those interval polynomials and reads the target coefficient. This is the arithmetic analogue of the physical path-cover and named seam registers in the discussions with Riemann and Hadamard, separating actual selectable exponent combinations from merely a common residue.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ab667f06b9dfa0739f8470e89a27d57ee01d09af — codex-2026-05-31-S399: frame n16 lrc via bruhat-tits flow
- https://github.com/eliottcassidy2000/math/commit/3ddd2652cbe8592c186fa4f56997f2d9bbadce6c — opus-2026-03-16-S90dy: Cayley boost of eigenvectors — zero mode odds product = 1 (detailed balance), eigenvector algebra IS the formal group on class space
- https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10 — opus-2026-06-02-S563: time-as-orbit reframe — reset/commensurability is the hard regime; resonance-folding categorises difficulty (HYP-2080)
