# Denominator prime Fourier lift and the one-sided spectral peak (archive pass 889)

Source [Opus March 17 S91i](https://github.com/eliottcassidy2000/math/commit/754e9acbf96b88b3f2714b751a933e447283c441). The arithmetic of 29 is real; the proposed independent hash and speed claims are not. The following preserves the actual degree register and develops a new comparison of the two central spectral multiplicities.

## 1. Exact modular Fourier lift, not merely reduced eigenvalues

Let m=binom(n,2), c_j be the dimensions of S_n-invariant Walsh support of j edges, n>=3, C(X)=sum c_j X^j. The flip eigenvalues are 1-2j/m. By signed orbit Burnside, as in the [edit spectrum dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md),

C(X)=1/n! sum_sigma product_{edge orbits O}(1+sign(O) X^|O|).

The top coefficient c_m=0, since a vertex transposition changes the sign of the full edge monomial. At every denominator prime p=m+1 (necessarily n=0 or 1 mod4), the m distinct remaining slots have distinct residues mod p. More strongly, for every a>=1 put Q=p^a. If g is primitive mod p, lift its integer representative to omega=g^(p^(a-1)) mod Q. This has exact order m and its distinct powers remain distinct mod p. Since n! and m are units in Z/Q, direct evaluation of the orbit products at all m powers of omega and inverse DFT give **each multiplicity mod p^a**:

c_j = m^(-1) sum_{h=0}^{m-1} C(omega^h) omega^(-jh) mod Q, 0<=j<m.

Proof: the geometric sums vanish for h-frequency difference nonzero mod m, because omega^d-1 is a unit; for zero they equal m. The degree-m alias is absent exactly because c_m=0. If p^a exceeds any certified upper bound for the maximum coefficient (e.g. the total dimension A000568(n) obtainable by ordinary Burnside), lifting residues gives the integer spectrum. A single p-adic clock can thus replace a collection of primes without asserting that distinct slots imply detectable multiplicities. For any other p>n with m dividing p-1 this same transform works; the special p=m+1 obtains the minimum nonzero-field cycle length automatically. For n odd it implies n|p-1; for n even it need not (indeed p=29 does not have eighth roots).

I independently evaluated signed cycle factors over Z/p^a, using group weights n!/z_lambda, rather than reducing previously expanded integer coefficients; inverse DFT compared with an exact BigInt polynomial expansion. All seven eligible n through17 pass (a below is the least coefficientwise no-wrap depth using the actual maxima, not an a priori bit-complexity claim):
- n=4, p=7, a=1, max=1
- n=5, p=11, a=1, max=4
- n=8, p=29, a=3, max=1027
- n=9, p=37, a=3, max=25427
- n=12, p=67, a=6, max=15075612878
- n=13, p=79, a=7, max=4371161172315, invisible at depth1: degree 60 multiplicity 28970564
- n=17, p=137, a=12, max=16725670953533822806521049, invisible at depth1: degree 32 multiplicity 39948089406503673

In particular at n=8, p=29, the maximum multiplicity is 1027 (degree14); p²=841 does not pass the no-wrap criterion, p³=24389 does. At n=13 a genuinely nonzero degree60 has multiplicity 28,970,564 divisible by79: **every modular power trace at p=79 loses that slot's contribution**, despite distinct eigenvalues. Characteristic-polynomial factors and trace-visible weights are different. Likewise n17 degree32 has multiplicity 39,948,089,406,503,673 divisible by137. No theorem says such blind slots are absent.

## 2. New asymptotic central-slot asymmetry

The true maximum multiplicity eventually occurs uniquely at floor(m/2) for all n, including when m is odd (where the fair binomial has two equal peaks). For odd m set k=(m-1)/2. More precisely,

(c_k-c_(k+1))/c_k = 2^(3-n) [ (m/(m+2n-5))^(3/2) (1+O(1/m)) ],
so the ratio to 2^(3-n) tends to 1, and is 1-6/n+O(n^-2).

This is a one-sided spectral-peak statement rather than the [previous parity-resolved TV law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto098-graded-spectrum-parity-edgeworth.md), which concerns an aggregate absolute error.

Proof. If a permutation moves s vertices then at most binom(n-s,2)+s/2 edges are fixed as unordered pairs; every remaining edge orbit has size at least two. Hence the loss of edge-orbit count from m is at least s(2n-s-2)/4. Its signed polynomial has l1 coefficient norm at most 2^(m-loss). Number of permutations moving s is <=n^s. Isolate transpositions (s=2, exact loss n-2); for 3<=s<=n/2 the loss is >=s(3n/2-2)/4, so the sum for s>=3 in that interval is O(n³2^(-9n/8)2^m); permutations moving more than half the vertices pay exp(-Omega(n²)) after the factor n^n. Thus all nonidentity contributions after division by n! are O(n² 2^(-n)2^m/n!). The central binomial coefficient is asymptotic to 2^m sqrt(2/(pi m)); its gap to any noncentral coefficient is at least a constant times 2^m/m^(3/2). Consequently for large n the maximum lies among the central one or two degrees, and its leading size is 2^m sqrt(2/(pi m))/n!.

For any permutation polynomial f_sigma, reversal of coefficients multiplies it by the product of signs of edge-orbit returns. This product is the sign of the vertex permutation (evaluate the action on the full oriented edge monomial; a transposition reverses one reference pair). Even permutations thus contribute exactly equal coefficients in the two central degrees when m is odd. Apart from transpositions, odd permutations move at least four vertices; their total polynomial norm is O(n^4 2^(-3n/2)2^m/n!), negligible even relative to the transposition central second difference below.

Each transposition has polynomial (1-X)(1+X)^f(1+X²)^h where f=binom(n-2,2), h=n-2. Let B(X)=(1+X)^f(1+X²)^h, degree m-1, central index k and B(1)=2^(m-n+1). Its symmetric coefficient sequence gives the transposition contribution to c_k-c_(k+1) as 2(B_k-B_(k-1)). Normalize by B(1): the law is the sum of f Bernoulli(1/2) variables and h doubled Bernoulli(1/2) variables. Its centered characteristic function is cos(t/2)^f cos(t)^h; variance sigma²=f/4+h=(m+2n-5)/4. Fourier inversion gives

(B_k-B_(k-1))/B(1) = (1/2pi) integral_(-pi)^pi (1-cos t) cos(t/2)^f cos(t)^h dt
= 1/(2 sqrt(2pi) sigma³) (1+O(1/m)).

For detail, on a shrinking central interval |t|<=m^(-2/5), Taylor expand log cos to quadratic plus O(m t^4), and 1-cos t=t²/2+O(t⁴). Gaussian scaling u=sigma t gives relative O(1/m) error by the corresponding fourth and sixth moments (the remainder can be bounded by a Gaussian with a slightly wider variance). Outside this interval, |cos(t/2)|^f gives exp(-Omega(m^(1/5))) suppression uniformly on [-pi,pi]; f is asymptotic to m, even if cos(t)^h is negative on part of the tail. This proves the stated expansion and strict positive central difference for large n.

There are m transpositions. Combine their 2 m(B_k-B_(k-1))/n! contribution with the exponentially smaller odd-permutation tail and divide by c_k asymptotic above; the nonidentity error in c_k is exponentially small relative to its leading term. This yields the displayed ratio. Inserting m=n(n-1)/2 yields 1-6/n+O(n^-2). This is not an assertion of unimodality across the entire grade profile.

Exact signed partition expansion n=3..27 gives peaks at floor(m/2) for every 7<=n<=27, with small exceptions (n5 peaks at4, n6 at8, n3 and4 have ties). The eventual proof does not fill the intervening finite range above27. Odd-m ratio to 2^(3-n): n10 .77578, n11 .52376, n14 .69507, n15 .71021, n18 .74736, n19 .75768, n22 .78409, n23 .79165, n26 .81143, n27 .81721. The trend is supported by the proof, not extrapolated from those decimals.

## 3. The exact hash audit

For the archived bit hash, a,b are the two 14-bit blocks reduced mod29. The reported outputs h1=a+17b, h2=a+12b, h3=a+b satisfy h3=21h1+9h2 mod29, exactly. The first two recover a,b because 5 is a unit; the third adds zero information. For independent uniformly random 28-bit labeled inputs, each block has 28 residues of multiplicity565 and one of multiplicity564. Thus exact collision probability for independent draws (including equal inputs) is

[(28*565²+564²)/16384²]^2,

essentially 1/841, not 1/24389. It is a labeled two-coordinate hash; splitting Gaussian and inert Eisenstein rings does not create independent data from the same pair of coordinates. A truly two-component Eisenstein residue would still be determined by a,b here.

The "isomorphism fingerprint" computes sorted scores but its remaining three sums use **unsorted** row scores. Already relabeling the transitive three-tournament from score sequence (2,1,0) to (1,2,0) changes its first root hash from18 to4 mod29, its second from19 to6, and its quadratic from1 to2, while the sorted multiset is the same. So differing claimed fingerprints do not certify non-isomorphism. Sorting all inputs first makes the hashes invariant but adds no information whatsoever beyond the score multiset. In fact any invariant linear form on signed edge coordinates in odd characteristic is zero: swapping the two endpoints fixes the orbit of that edge and reverses its sign, forcing its coefficient zero. One needs a genuine invariant of configurations, not more conjugate reads of the same coordinate.

The archive implements a naive double-loop DFT, not a fast NTT. Moreover its benchmark chooses length7 for degree6 and degree13 products and length28 for degree27; ordinary convolution requires lengths at least 13,27,55 respectively (with suitable roots). A transform of shorter length gives cyclic convolution or invalid padding; these measurements are not a 5.8x speedup for linear polynomial multiplication. Gaussian/Eisenstein splitting criteria for odd unramified primes are correct, but "splits" is not an algorithmic smoothness comparison without a common factor-size definition. For m-1 prime, m-1=(n-2)(n+1)/2 shows only n=3,4 are possible; the m+1 route instead contains the meaningful 29 case.

## Cross-index lenses

- [Native signed spectrum dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) keeps exact edge support grade.
- [Graded parity Edgeworth law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-crypto098-graded-spectrum-parity-edgeworth.md) motivates the signed transposition term, here tested at the two central slots.
- [Folded three-rail spectral asymptotic](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/weil-crypto-070-folded-tournament-walsh-three-rail-asymptotic.md) contrasts actual independent gradings with redundant modular coordinates.

The [peer's corrected eleven-prime kernel](https://github.com/eliottcassidy2000/each-problem/commit/a26a3d5f3dd24de3ba2ecd9d15d1521e9a2904de) likewise distinguishes independently steerable field coordinates from merely multiple residue observations. Neither the NTT recovers individual tournament structure nor does it prove absolute Chan-Pak. Next target: explicit prime-specific multiplicity vanishing laws, or a uniform lower bound for the number of truly visible slots modulo denominator primes.