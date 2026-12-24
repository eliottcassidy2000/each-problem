# S6113 — Odd/even grade degeneracy reveals a twisted-prime hole

Source: [window endgame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_window_endgame_20261123/README.md). It proves that maximal SCC grade K erases a twisted-prime hole once v7≥2. The **multiplicity** of that maximal grade does not erase it. The following formulas hold for actual tournaments, without assuming Chan–Pak.

Let b_d count strong tournament isomorphism classes of height d>1; b_7=b_21=0, b_49,b_343>0 by source. Let m=∏ p^(c_p) have no factor 7 and every p an attained odd prime. Let c=Σ c_p, s≥1, k=s+c. The heights E=7^(2s)m and O=7^(2s+1)m both have grade k. Write E_k,O_k for numbers of ordered strong SCC words at this maximal grade. At any common sufficiently large n≥ceil(3 log_5 O), they are the exact k-th forward differences of the two ordinary class counts a_E(n),a_O(n), by the archive's padding theorem.

**Theorem (same grade, different degeneracy):**
E_k = k!/(s!∏ c_p!) · b_49^s ∏ b_p^(c_p),
O_k/E_k = s·b_343/b_49 + Σ c_p·b_(7p)/b_p.

In particular at m=p^r, the difference between the odd/even ratio and s times the pure seven-power ratio at s=1 is exactly r b_(7p)/b_p. It is strictly positive iff that twisted prime occurs, even on rays with arbitrarily many sevens where the grade itself is provably unchanged by its absence.

**Proof.** For any nontrivial SCC write e_i=v7(h_i) and f_i=Ω(h_i/7^e_i). The source's two missing factors imply that 2(Ω(h_i)−1)−e_i=e_i+2f_i−2 is nonnegative. Summing this quantity over a grade-k word gives 2(Ω(H)−k)−v7(H), equal to 0 for E and 1 for O. The summand is zero exactly on prime cores p≠7 and pure height 49. It is one exactly on pure height 343 or a height 7p with p≠7 (the missing 21 simply has no such cores). No other height can appear. Thus all E words consist of s height-49 cores and the c prime cores. All O words have either one 343, s−1 49's, and the prime cores; or one 7p, s 49's, and the prime cores with one p replaced. Count by multinomial position and independent isomorphism class choices. Dividing by the positive E_k gives the formula.

### Direct integer contrast (no ratios in the test)

At m=p^r choose any r≥1 and s≥1. Define B=b_49, C=b_343. Then
B O_k − s C E_k = r B E_k b_(7p)/b_p.
This is an integer nonnegative obstruction certificate; it vanishes exactly when the twisted-prime core is absent. B and C themselves are first forward differences at their heights. If prime attainment is unknown, E_k>0 already certifies b_p>0, since the same defect calculation bounds the maximal grade even when a prime core is absent. For composite m containing several primes, the contrast aggregates their independently weighted multiplicities; a single fixed p-ray is necessary to isolate a lane.

The new test witnesses the hole on high even/odd factorial-grade multiplicities rather than low grade. This is an all-order structural detector, not a construction of a positive lower bound. Exact evaluation may be as hard as enumerating the core bank. No Dirichlet GRH or other external theorem beyond the source's size-padding bound is used.

## Check of the word identity
120 synthetic weighted core inventories over the 3,5,7 lattice were checked at a=0..5 powers of 3, b=0..4 powers of 5, s=1..4. The test included nuisance strong species with large composite heights and zeroed 7,21. Word counts by exact recurrence F(N,k)=Σ b_d F(N/d,k−1) agreed with both formulas (including fractional ratios cleared integrally). These weights are synthetic, not a new census of strong cores. The proof applies to the actual weights.

## Bridges
* The 49/343 factorization anchors and 63's one-seven ray carry a different valuation tariff; the odd excess budget is precisely 1.
* The finite-difference probe removes padding to expose ordered core words; taking rank or a root logarithm alone loses their multiplicity.
* The nonnegative collision energy window principle in the source needs a sharp threshold. Here the contrast is itself nonnegative and its zero locus is exact.
* KPS's [ordinal profile queues and independent valuation species](https://github.com/eliottcassidy2000/each-problem/commit/903445f6cb308c81b484f8ae83a3f8562fadc0bb) similarly separate invisible species within a shared profile. This detector uses actual strong core multiplicities, not a transfer of the valuation construction.

**Open:** proving the positive contrast on each eligible fixed p-ray or supplying all corresponding prime cores. Grade multiplicity restores a lost signal, but no bound forcing its positivity has been proved.
