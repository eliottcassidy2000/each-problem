# Chronological transfer 381/5415 — forest size under Hamilton planting

Source index 5026: [Session31 forest/MRB synthesis](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session31_mirror_mrb_20261022), especially HAMILTONIAN_FOREST_SIZE_BIAS.md. Import the independently audited ensemble identity, not a new MRB evaluation.

Put N=n-1, a=1+nt/2, κ=2^(n-1)H/n!. For rooted forest polynomial F_T(t)=det(I+t L_out) the source proves E F_T=a^N and E[κF_T]=sum_j binom(N-j,j) a^(N-2j)(t²/4)^j. Let c_l=[t^l]E F_T and c'_l=[t^l]E[κ F_T]. Exact division of the two formulas yields
    R_l=c'_l/c_l= sum_{0<=j<=floor(l/2)} (l)_(2j)/[ j! (N)_j n^(2j) ].
Indeed binom(N-j,j)binom(N-2j,l-2j)/binom(N,l)=(l)_(2j)/(j!(N)_j). Hence R0=R1=1 and R_l strictly increases with l for 1<=l<N. This is stronger than positive coefficient covariances: for any t>0, the annealed forest size distribution weighted by κ has monotone likelihood ratio relative to the unplanted annealed distribution (normalize each by its partition function). It stochastically dominates the latter, and every increasing statistic of forest size has nonnegative mean shift. Proof: covariance of two increasing functions of a one-dimensional random variable is half the expected product of their differences on two independent draws, hence nonnegative after reweighting.

The unplanted distribution is Bin(N,p) where p=nt/(2+nt). The planted one is a mixture of 2j+Bin(N-2j,p), with j probabilities proportional to binom(N-j,j)a^(N-2j)(t²/4)^j. This is a positive exact coupling: sample the mixture index independently, use common Bernoulli trials on N-2j unmarked sites and replace the 2j remaining Bernoulli trials by ones. Thus the shift is literal in a size register, not a claim of an edgewise monotone forest coupling in the original tournament.

Uniformly 0<=l<=N,
    R_l = 1 + l(l-1)/(Nn²) + O(n^-2).
For j>=2 each term is at most (N)_(2j)/(j!(N)_j n^(2j))=(N-j)_j/(j! n^(2j))<=1/(j! n^j), giving the remainder. Therefore at l~αn the first likelihood enhancement is α²/n. This quantifies why the rooted-forest tree coefficients are associated with Hamilton planting but do not determine marked adjacency. The result does not imply any MRB identity, annealed-to-quenched comparison or metagraph wiring classification.

Peer [counted physical radius shells](https://github.com/eliottcassidy2000/each-problem/commit/8ddda492d085a93c1b569087703cb77910d0b2b8) keeps the shell mark rather than merely the sum. Archive lenses: [weighted matching overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [factorial product structure](https://github.com/eliottcassidy2000/math/commit/8dbe6ca72d89fe320a303b61413bd765cef478a1), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7).
