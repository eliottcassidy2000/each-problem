# Prescribed backward successions leave an exact fixed-point process and a Pell gate

Cycle pass 568, index 304: [Kind-Pasteur S108e](https://github.com/eliottcassidy2000/math/commit/cdbfc513b6d131b09aea288a098a772bf2a4ea40). The archived final prose asserts its proposed independent-set inclusion-exclusion formula is verified, but its own printed results reject it at every n=3,...,11. E.g. the proposed count at n=3 is 5, the true weighted count is 8. The correct all-even-run expression was given a [literal bijection](https://github.com/eliottcassidy2000/each-problem/commit/1546d665f86e23ec4509b55852fceaa599bd4f5f) in the preceding pass. Here the precise positional obstruction and its conditional probability law repair the failed inner sum.

## The named theorem

Let π be uniform on S_n. Let A⊆{1,...,n−1} specify positions at which π(i+1)=π(i)−1 is required, but not necessarily the entire set of reverse successions. Let B be the positions that are neither in A nor adjacent to a member of A. Set a=|A|, b=|B|, m=n−a.

Conditional on all requirements in A:
1. Forward successions are impossible outside B.
2. The joint indicator vector of the forward successions at the **named** positions B has exactly the same law as indicators that b specified positions of a uniform permutation of m elements are fixed points.

Thus if F is the forward succession count in that conditional model, its factorial moments and probability generating polynomial are exactly

E[(F)_j | A] = (b)_j/(m)_j, 0≤j≤b,
E[z^F | A] = Σ_(j=0)^b binom(b,j)(z−1)^j/(m)_j.

Named pair indicators have positive covariance 1/[m²(m−1)] when m≥2; the aggregate's second factorial cumulant is negative, −b(m−b)/[m²(m−1)]. This is a concrete instance where marginal pair dependence and the scalar count's correction carry different signs.

## Proof

Given disjoint forward and backward required position sets S,A, they are compatible iff S⊆B. Indeed adjacent opposite orientations force repeated values in three consecutive positions, so are impossible. Otherwise each selected consecutive run has a single direction. Contract the literal positional blocks: partition the positions into n−a−|S| consecutive blocks whose required direction is fixed when nonsingleton. Assign each block a consecutive value interval of the appropriate length. The intervals must cover [n] without gaps or overlap. Their increasing value order can be chosen arbitrarily, and once chosen all their values, and thus the whole permutation, are forced. Unselected boundary successions are allowed. This gives exactly (n−a−|S|)! completions. In particular the conditioning event has m! completions, and for S⊆B the probability of all its forward indicators equaling 1 is 1/(m)_{|S|}, which is also the probability of specified fixed points of a uniform m-permutation. Inclusion-exclusion determines the entire Boolean joint distribution from these joint probabilities. This proves the exact named law, not just matching moments.

The archived inner sum must consequently be corrected to

J_n(A;q)=Σ_(j=0)^b binom(b,j)(q−1)^j(m−j)!,

rather than the unrestricted succession polynomial G(m). Accordingly D_n(q)=Σ_A (−1)^|A| J_n(A;q). At q=2,n=3, A empty contributes 11; two singleton backward marks contribute −2 each (b=0,m=2); both backward marks contribute +1, giving 8. The correct calculation uses every A, including consecutive backward marks.

There is an exact uniform Poisson approximation even for dense or clustered A, in terms of the *undominated* fraction b/m, not simply a/n. For any complex z,

|E[z^F | A]−exp((b/m)(z−1))| ≤ |z−1|² exp(|z−1|)/(2m).

To see it, compare (b)_j/(m)_j with (b/m)^j via coupling uniform sampling with and without replacement. Joint all-red events differ by at most the chance of any collision in j replacement draws, ≤j(j−1)/(2m). For j>m the without-replacement term is zero, and the same upper bound is ≥1. Sum against |z−1|^j/j!. Uniformity on a fixed disk |z|=R>1 and the coefficient Cauchy bound give TV O(1/m) for fixed conditional count versus Poisson(b/m), uniformly over all physical masks A. This approximation is for a prescribed inclusion event, not for the alternating inclusion-exclusion sum after cancellations.

## A Pell count and an uncovered-site compiler

The complete finite bank of compatible signed selections on a path of length l=n−1 is a word of 0,+,− with no adjacent opposite nonzero signs. Its size p_l satisfies p_0=1,p_1=3,p_l=2p_(l−1)+p_(l−2), so p_l=Pell_(l+1)+Pell_l with Pell seeds 0,1. Indeed let z_l count words ending zero and u_l count words ending in one particular sign. Then z_(l+1)=z_l+2u_l and u_(l+1)=z_l+u_l. The two-state transfer has eigenvalues 1±sqrt2; the silver ratio is an exact support rate, distinct from any weighted moment exponent.

The joint counts of a selected backward set's size a and uncovered zero sites b also have a rational generating bank, indexed by l. Let Z track l, x track a, y track b. Write

R=xZ/(1−xZ) (a nonempty run of backward marks),
G=Z+Z²/(1−yZ) (an interior positive zero gap, first two zero sites not uncovered),
L=1+Z/(1−yZ) (an endpoint zero gap, first zero site not uncovered).

Then Σ_{l≥0}Σ_{A⊆[l]} Z^l x^|A| y^|B| = 1/(1−yZ)+L²R/(1−RG).

The first term is the entirely uncovered empty mask; the second enumerates a nonempty backward run, then alternating internal gaps and runs, with two edge gaps. In particular two equally numerous backward masks need not give the same inner weight; their boundary contacts are what differ.

## Exact audit

Enumerated all permutations for n=1,...,8, and all prescribed positional (A,S) pairs, including impossible pairs. All 21,845 constraint count tests pass. The legal pair counts are 1,3,7,17,41,99,239,577, and true D_n(2) are 1,2,8,32,158,928,6350,49752. Full replay counts: [{"n":1,"perms":1,"checked":1,"legal":1,"D":"1"},{"n":2,"perms":2,"checked":4,"legal":3,"D":"2"},{"n":3,"perms":6,"checked":16,"legal":7,"D":"8"},{"n":4,"perms":24,"checked":64,"legal":17,"D":"32"},{"n":5,"perms":120,"checked":256,"legal":41,"D":"158"},{"n":6,"perms":720,"checked":1024,"legal":99,"D":"928"},{"n":7,"perms":5040,"checked":4096,"legal":239,"D":"6350"},{"n":8,"perms":40320,"checked":16384,"legal":577,"D":"49752"}].

Replay: for each permutation form masks a,s of reverse and forward displayed positional bonds; add one to histogram[A,S] for all submasks A⊆a,S⊆s. For each possible A,S compute bmask=all & ~(A | A<<1 | A>>1). Expected count is 0 if S intersects the complement of bmask, otherwise factorial(n−popcount(A)−popcount(S)). Summing the weighted histogram with sign (−1)^popcount(A) reproduces D_n(2). No sample or assumption about the source's claimed verification.

## Archive and peer connections

* [Small-pattern adjacency atlas](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/07-reflections/lrc14-small-pattern-adjacency-atlas-codex-20260628.md) distinguishes literal neighboring contacts from aggregate density. Here each reverse mark removes only its closed neighborhood.
* [Odd-period Pell clock](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/05-knowledge/results/riemann_rule30_pell_clock_columns_aperiodic_odd_periods_15_17_20261211.md) assigns a clock to a literal local state; the Pell transfer here enumerates legal signed position supports.
* [Pascal tiling cuts](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/research/chan-pak-pascal-tiling-cuts.md) keeps full joint cut indicators rather than only their expectation.
* The peer [growing succession tilt](https://github.com/eliottcassidy2000/each-problem/commit/9f04f6d2eb2501a03b3b36e6f86599d53bec6933) concerns exclusion of all reverse successions plus positive latent marks. The conditioned inclusion events here have an exact fixed-point law, and require alternating signs to impose exclusion.

Next: exploit the uncovered-site rational bank to extract a positive sampler for the even-run image without the exponential involution traversal. No deterministic H-spectrum or global Collatz result.
