# S6089 — exact asymptotic density of isolated five-square Latin trades

**Proved, with uniform error.** In the archived two-symbol reflection model, let B even, A,C units mod B, g=gcd(B,C−A), K=g/2, M=B/g, D=(C−A)/g. A cube layer ℓ is connected iff gcd(A+2ℓD,M)=1, and a good layer with both neighboring layers forbidden gives isolated Hamiltonian states under single alternating-cycle exchanges. Since gcd(D,M)=1, each odd prime of M forbids precisely one residue of ℓ. Write
P_j = ∏_(p odd prime|M)(1−j/p),  j=1,2,3,
and w=number of odd prime divisors of M. Then among the 2^K distinct choices their connected fraction and isolated-connected fraction are respectively
P_1+O(2^w/√K),
P_1−2P_2+P_3+O(4^w/√K+2^(-K)).
These formulas hold even when M is not small compared with √K. The isolated fraction counts individual cube vertices, not layers. This asymptotic strengthens the archived existence of exponentially many isolated paths.

Source: [November 22 five square sums and Latin trades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_square_latin_trades_20261122/PROOF.md).

## Elementary binomial residue bound

Under uniform cube choices ℓ~Bin(K,1/2). For any modulus d and residue a, the cumulative sum of 1[ℓ≡a mod d]−1/d along consecutive integers has magnitude at most one. Summation by parts against the unimodal binomial probability mass gives error at most 2 times its maximum atom, which is O(1/√K), independently of d. This is a total-variation-of-weights bound, not uniformity in total variation of the entire residue distribution at large d.

For each prime p of M, p odd, the equation A+2ℓD=0 mod p has exactly one solution because 2D is a unit. The even part is irrelevant since A odd. To enforce goodness of j consecutive layers, remove j distinct residues at each p (j≤3≤p). CRT and inclusion-exclusion yield product P_j and at most (j+1)^w terms, each a single congruence with error O(1/√K). Thus good fraction is P_1 plus its error. For interior layer ℓ, inclusion-exclusion on having good neighbors gives probability of good ℓ and two bad neighbors equal to P_1−2P_2+P_3 plus the claimed error. Endpoints may have one neighbor absent; adjusting their total probability ≤2/2^K accounts for the boundary. Products with no primes are interpreted as one.

## Five-square specialization

For the archived infinite family K=2Ms², with M=uv(u+v), all parameters are positive and M<K. Elementary prime-product counting yields 4^w=K^o(1): the product of w distinct primes is at least (w+1)!, and thus w=O(log K/log log K). Therefore the errors are K^(−1/2+o(1)). Also P_1≥2^(-w)=K^(-o(1)), so the connected fraction is asymptotic to P_1 uniformly in this family, even as the prime divisors vary.

When 3,7 divide M, as on the archived congruence family, the isolated density is at least (2/21)∏_(p|M,p odd,p≠3,7)(1−1/p): assign the previous bad layer to prime3 and the next to7 or the reverse (two disjoint CRT events), require current layer good at all other primes. Hence it too is K^(-o(1)) and the error is relatively negligible. Both the good count and isolated count are asymptotically their exact product expression times 2^K. The nontrivial connected-component count in the trade graph is at most K+1 by the archived run theorem, so the *total number of components* is asymptotic to the isolated-state count on that congruence family.

## Specific order 705600

Here K=4200, M=84, A=1681, D=37. P_1=4/7, P_2=5/21, P_3=0, hence predicted isolated fraction 2/21. Direct exact integer sum of binom(4200,ℓ) over the indicated good/isolated layers agrees to displayed 17-digit precision: good .57142857142857143, isolated .095238095238095238. The asymptotic products are not claimed to be exact finite rational proportions. Reproduce using successive b←b(K−ℓ)/(ℓ+1) with integer binomial b and the gcd test for each ℓ and its immediate neighbors.

Three distinct roots: the Berggren address collision at leg840, the two-symbol symmetric Latin trade, and the original 3–4–5 reflection carrier. [Kaczynski's marked reciprocal clique losses](https://github.com/eliottcassidy2000/each-problem/commit/e496ff2b80cce9bbf04ad6a4ac26a5eb20cf4df3) also requires a physical rather than scalar compatibility test; here prime residue layers give a closed product for actual isolation. Counts concern Hamilton paths inside square-sum graphs, not Hamilton counts of tournaments or arbitrary path transformations. No Chan–Pak proof follows.
