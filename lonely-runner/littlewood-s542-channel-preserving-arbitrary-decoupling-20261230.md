# Arbitrarily weak coupling inside any fixed finite channel register (S542)

Transfer 1833: [Oracle S542](https://github.com/eliottcassidy2000/math/commit/716210cc0346a67ab1eab71856625ea6ba1c7819). Independently audited by arithmetic_bridges. The exact CRT product indexing of channels is valid; the number of prime factors or finite depth alone cannot determine temporal coupling. This is a fixed-register impossibility result, not unrestricted LRC.

Let n≥3, m=n−1, q=n/gcd(n,2). Write μ=1−2/n and g(x)=1 if ||x||≥1/n, else0. For a bank of positive integer speeds, the uniform-time joint safe-status distribution is the distribution of (g(v_1t),...,g(v_mt)) on {0,1}^m, t uniform on [0,1].

## A chamber-total-variation bound

Let U be an old bank and C its number of time chambers cut by all its safe-status walls. Each speed v contributes at most 2v events, so C≤1+2Σ_{v∈U}v. For H(x)=integral_0^x(g(s)−μ)ds, periodicity and explicit slopes give ||H||_∞=μ/n. Consequently for any time interval I,
|integral_I (g(wt)−μ)dt|≤2μ/(nw).
For each old binary status word A, its occurrence is a disjoint union of chambers up to measure-zero boundaries. The difference between the actual atomic mass of (A,1) and μP(A) is the sum of that interval discrepancy. The corresponding (A,0) discrepancy is its negative. Hence
TV(P_{U,w}, P_U⊗Bernoulli(μ))≤2μ C/(nw).
This is a bound on the full joint law, not merely pair covariances.

## Arbitrarily independent lifts preserving the full finite register

Fix an arbitrary modulus L, specified speed residues r_i mod L with r_1=1, and ε>0. Take v_1=1. Recursively choose positive distinct w congruent to the next r_i mod L, sufficiently large that 2μ(1+2Σ old speeds)/(nw)≤ε/(m−1). Such a number always exists in its residue progression. The joint law of the first speed is Bernoulli(μ). The triangle inequality for total variation and its invariance under adjoining a fixed independent factor show inductively that
TV(P_full, Bernoulli(μ)^⊗m)≤ε.
The bank is primitive and preserves every named residue. A choice of w strictly larger than all previous speeds is explicit, as is the finite growth bound; no randomness is needed.

Now choose L divisible by q and, for every specified finite bank of primes p, by p^K_p with p^K_p>n−1. Set r_i=i. The new bank and the AP bank (1,2,...,n−1) have identical named residues mod q, including the usual apex and paired channels on even n. They have identical labeled pairwise p-adic valuations for every specified prime, even beyond audited finite depths, because each original difference i−j has valuation<K_p and the difference of the lifts is congruent to it mod p^K_p. Yet by [S541 exact AP Farey wall](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), the AP has zero open safe mass, while the lifted bank has safe mass at least μ^m−ε. Taking ε<μ^m gives positive mass. All bounded status statistics are correspondingly close to those of independent Bernoulli flags; for functions valued in [−1,1] their expectation discrepancy is ≤2ε.

Thus fixed residue channels, even all selected finite-prime valuation matrices, cannot determine the full temporal coupling, safe mass, or signed moment ledger. This is true in rank one n=2p^k as well as composite channel rank. At n=14, the exact paired mod-7 channel structure and the 2/7-adic valuation register can be retained while changing zero open safe mass into nearly independent positive safe mass. The claimed channel rank ω(n/2) is an exact count of prime factors, not a complete measure of analytic difficulty.

The theorem is compatible with both banks having a closed lonely time. It does not show finite registers fail to certify a particular positive witness when supplemented with its actual phase, and does not disprove LRC. It gives a quantitative obstacle to inferring correlation or signed debt solely from tower shape.

Connections: [S537o's exact half-period synchronization](https://github.com/eliottcassidy2000/each-problem/commit/bc13946ba3dca1d54e3b670d2ba28d21a8e119f9) (exact conditional independence but restrictive residues), [S541o's finite valuation grid collision](https://github.com/eliottcassidy2000/each-problem/commit/1e1065bf78bb38c7aa0f7a3d7eeda09dc6cb9adf), [S535o's CRT marked menu](https://github.com/eliottcassidy2000/each-problem/commit/9852379e751a8cab8e06c2f1d315c7eff67c2a23). The new register is the complete joint time-status law, not a static tree or mere availability of a harmonic.
