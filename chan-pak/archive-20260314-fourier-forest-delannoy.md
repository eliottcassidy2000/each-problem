# Exact even-forest energy by number of free blocks

Source: [S110f](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6). This closes the counting mismatch reported there, for the full unpinned cube.

For level 2k, k≥1, set f=n−2k. An even linear forest with r non-singleton components has f−r isolated vertices. If m_j counts paths of length 2j, its census is n!/((f−r)! 2^r ∏m_j!). List the names in slots (one run per path), then divide by the independent reversals, permutations of equal-sized runs, and permutations of isolated vertices. There is no additional interleaving condition at this stage: it belongs to the later Hamiltonian completion factor f!.

Each squared signed response is 4^r(f!)². Summing, and using Σ 1/∏m_j! = binom(k−1,r−1)/r! over Σjm_j=k, Σm_j=r, gives the exact squared energy
`n! f! Σ_r 2^r binom(f,r) binom(k−1,r−1)`.
The parenthesized coefficient is also [z^k]((1+z)/(1−z))^f, hence a difference of consecutive Delannoy numbers (D(f,k)−D(f,k−1), using D(f,k)=Σ 2^r binom(f,r)binom(k,r)). For f=1 it is always 2, explaining why the old conjectured 2f^k happened to pass that slice. The formulas agree identically at k=1,2; at k=3 the coefficient is (4f³+2f)/3, so f=2 gives 12 rather than 16. At n=8, level six, this predicts total squared response 967,680 instead of 1,290,240.

The Delannoy mark is the number r of nontrivial path components, not the number of uncovered vertices. This is the nonsingular coordinate in which forest counting and completion gluing separate.
