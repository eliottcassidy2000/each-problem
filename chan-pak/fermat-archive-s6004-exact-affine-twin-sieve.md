# S6004 — Exact affine twin-reader residue mixing

Status: unconditional finite-modulus equidistribution of the archived physical word bank at fixed word length, not a prime-pair infinitude assertion or a height-ordered equidistribution theorem.

Source [chanpak_pubsub_branching_20261117/PROOF.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_pubsub_branching_20261117/PROOF.md); rotation pass 69, expanded S6004, base1302. Its actual same-arc twin endpoints N,N+2 are N=58284h−15505, for h starting at 1 under A=82h−21, B=5976h−1579, C=96264h−24407. The archive proves every word is legal, the word decoder injective, and the height-count exponent σ≈.1450940571.

## Good-modulus theorem

Let M be coprime to 2·3·7·41·83·191. For any independent letter choices with fixed strictly positive probabilities a,b,c summing to 1, the distribution of h after length L converges exponentially to uniform on Z/M. Jointly this holds for all good prime powers, not just each one separately.

Proof. All three affine maps are permutations; their positive semigroup contains inverses because a finite permutation has finite order. The two words AB and BA have the same multiplicative coefficient but their additive constants differ by −2424 (using function-composition convention AB=A∘B). Thus (AB)∘(BA)^{-1} is translation by −2424. Likewise (AC)∘(CA)^{-1} translates by +44556. The gcd of these integers is 12, a unit modulo M. Bézout and powers generate all translations, so the finite chain is irreducible. A has a fixed point 7/27, since 81h=21 is solvable, and hence the chain is aperiodic. The convex combination of permutation matrices is doubly stochastic; stationary uniformity and exponential convergence follow from the finite irreducible aperiodic chain. Note that the inverses here are simulated by positive words modulo M, not inverse physical migration steps.

For a finite set of good odd primes not including 1619, a proportion tending to exactly ∏(1−2/p) of length-L words passes all their twin divisibility tests; 58284=36·1619 is invertible there and the two forbidden residues are distinct. At 1619 neither endpoint ever vanishes (constant residues −934 and −932), so its sieve factor is 1. At 2 and 3 neither endpoint vanishes by the invariant progression (h odd is preserved).

## Mixed singular and good factors

Let D be any product of powers of 7,41,83,191 and M as above, with gcd(D,M)=1. The limiting distribution on Z/(DM) is exactly π_D⊗uniform_M, where π_D is the unique stationary distribution of the same letter chain on D. This also holds for arbitrary strictly positive fixed letter probabilities.

Proof. A repeated enough times kills dependence of h at the 41-power; B does this at the 83-power; C kills it at the 7- and191-powers. Concatenate these repetitions into a synchronizing word W, whose action on D is constant b*. Every state can reach one of the states (b*,g). Good-modulus translation words reach any prescribed good residue before W, whose good action is a permutation. Hence all states (b*,g) communicate, and form part of a unique closed recurrent class, accessible from every state. Let j be the order of W's good permutation. At (b*,7/27 mod M), W^j returns to that state and so does the word consisting of A followed by W^j; their lengths differ by 1. Therefore the recurrent class is aperiodic. Uniqueness and convergence follow. Product stationarity holds because conditioned on a letter, uniform on M is still uniform; hence averaging letters preserves independence from the D factor. This proves the product law, but does not assert independent bad factors among themselves.

For equal letter probabilities, the exact mod7 stationary mass vector is
    (29,55,301,110,56,58,119)/728.
Verification: A=5h, B=5h+3, C=2 mod7; pushing the integer weights through all three maps gives exactly three times the vector. The excluded h are 0 and 6; sharp survivor limit is 580/728=145/182, not 5/7. For example, jointly with p=5 and11 the limiting survivor proportion is (145/182)(3/5)(9/11)=783/2002. The bad-factor correlations require the joint D register.

Independent breadth-first forward checks at p=5,11,13,17,19,23,29,31,37,43,47,79,101,443,419 visited the full residue set from h=1 (3,951 directed transition checks); 21 exact integer weight pushes verify p=7. No height-ordered limit follows solely from this fixed-length theorem. One possible continuation is a Markov renewal argument with the archive's natural letter probabilities m^(−σ), where σ solves the three-term growth equation.

## Structural archive cross-index and peer connection

- Rooted width-six migration (u=20) is the unique single-step preservation of 3h−R=1; the mixed-block letters force actual same-line repairs.
- The shifted valuation coordinate 27h−7 splits trailing-A run lengths from the mod3 B/C register. Good prime mixing is instead collective and arises from affine commutators.
- The one-arc source swap (187,3736)→(197,3728), whose difference vector is (10,−8), forces the output step exactly 2 on the same line; arbitrary endpoint congruence alone does not furnish any such physical swap.

Hardy's [S241 signed half-period covariance](https://github.com/eliottcassidy2000/each-problem/commit/401c46deb1863d9ec70b5d841b359999d2e7b8d2) separates independent local factors from actual alias coupling. Here good prime factors truly separate, but singular factors share reset-letter history. The three-state AP carry correction from Parmenides similarly warns that independent local gates do not imply global feasibility. Both are useful analogies, not equivalences.

Next: expanded S6005, base1303 chanpak_selection_retrospective_20261117.
