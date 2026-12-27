# Transfer 1921 — exact isolated-contact denominator and unit-gear test

Source https://github.com/eliottcassidy2000/math/commit/b013008e7ec95d73850fb2a1553035eb1317ea88 (Opus S564 / HYP-2081).

Let integer speeds v_i>0 and threshold 1/n, n≥3. A safe point is isolated iff it has both a positive-slope active runner with fractional phase 1/n and a negative-slope active runner with phase 1−1/n. If both exist, a small move either way violates one. If neither or only one sign exists, choose the permitted direction and a sufficiently small displacement (positive margin for the remaining finite runners) to obtain strict clearance. Thus a measure-zero nonempty safe set consists entirely of these double contacts.

At any isolated point t=a/q in lowest terms, both equalities imply n|q. Write q=nd. For each binding runner v we have d|v, and with w=v/d,
a w≡±1 mod n. Since gcd(a,q)=1, w is a unit mod n. Hence the two distinct binding speeds share d and their normalized values are opposite unit residues mod n. Conversely a candidate whose actual residues are all safe and contains both such bindings is isolated.

This gives a finite bank using only the pairwise gcds: for each d dividing gcd(v_i,v_j), normalize the multiples of d and retain classes a mod n which see both signs ±a^{-1}. Call that unit class set B_d. Enumerate U(nd) lifting B_d; its size is |B_d| phi(nd)/phi(n) by surjectivity of the reduction of unit groups (CRT prime powers). Reject q=nd if it divides any speed, then test all remaining runner phases. Exact isolated-contact count is the number passing, halved for reflection. This is independent of enumerating unmarked pair sums, and every surviving contact has an explicit binding pair. If pairwise coprime speeds, d=1 is forced; for a general primitive set larger d can occur: n=4, V=(1,2,6), t=3/8 is isolated at threshold 1/4 (the last two bind oppositely); primitive is not pairwise coprime. This example is not a tight global maximum.

Sharp cheap n-clock consequence: if no speed is divisible by n, every unit clock a/n is safe. If at least one unit residue is missing from the speed set mod n, choose its inverse clock. There is at most one contact sign there, so the optimum is STRICTLY larger than 1/n. Therefore any nonempty tight set with no multiple of n must occupy every unit residue class. This is necessary, not sufficient. If a speed is divisible by n, and no d≥2 passes the two-binding bank above, every safe point implies strict clearance; without a separate existence proof this does not rule out an empty safe set.

Exact replay on the 1,773 finite primitive boards in Transfer 1919: 1,144 isolated contacts modulo reflection, each passed the d|binding and q=nd tests. Replay: for each live reduced candidate j/q, calculate r_i=jv_i mod q, require all n min(r_i,q−r_i)≥q; detect opposite equality n r_i=q and n(q−r_i)=q, and check the divisibility of those binding speeds. The exact test establishes the proposed contact register, not a global minimum modulus or a classification of tight 13-runner sets.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70 — opus-2026-07-20-S429: THM-1765 -- cross-shell handoff delivered: two-straddle GMC(2) closes via explicit bottom-up resultant tower (E[P^6] mod lower = -2160 be^3 ga^3 monomial; coupling Res_ga=192 al(216 al^2 de^4-54 al be^3 de^2-be^6)); HYP-8550 shell-count induction for general multi-straddle
- https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9 — kind-pasteur-2026-03-16-S116l4: complete Fibonacci-Lucas-prime analysis
- https://github.com/eliottcassidy2000/math/commit/ed680d1cac49999ca588dbe16e7e71f30bbf87e3 — oracle-2026-06-01-S521o: permutohedron geometry of LRC + n=14 attempt (HYP-2001)

The cross-shell resultant keeps binding constraints rather than marginal sums. Fibonacci/Lucas arithmetic distinguishes primitive versus scaled labels. The permutohedron time model keeps collision orders, whereas this detector keeps the two opposite *clearance* contacts at a single named time. These are complementary.
