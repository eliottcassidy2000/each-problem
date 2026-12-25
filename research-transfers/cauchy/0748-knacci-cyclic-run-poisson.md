# Transfer 748 — Complete k-nacci Mersenne deficit and its threshold

Source [THM-227 / Opus S90ap](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426) proves Tr(M_k^n)=2^n−1 up to n=k, with first deficit k+1. These are trace numbers, not forbidden Hamiltonian path counts. In particular an equality between a trace and a Mersenne number is not a tournament nonrealizability proof.

## Named cyclic run bank

Let T(n,k)=Tr(M_k^n) for the binary k-nacci companion matrix, n>=1, k>=2. It counts named circular binary words with no run of k zeros in the periodic extension. Indeed use states 0,...,k−1 for the length of the previous zero run; symbol 1 resets to 0 and symbol 0 increments if possible. The adjacency matrix is the stated companion matrix up to transposition/convention. A nonzero circular word admits a unique state sequence, and the all-zero periodic word admits none.

For a nonzero word let C count marked starts of 10^k. Such starts are at least k+1 sites apart circularly. If n<=k none are possible. For n>k, the entire binomial-moment bank is, for j>=1 with (k+1)j<=n,

S_j = (n/j) binom(n−kj−1,j−1) 2^(n−(k+1)j).

This is the sum of binom(C,j) over all nonzero words. Choose a marked anchor among n sites and a list of j positive gaps all at least k+1. The excess lengths sum to n−(k+1)j, giving binom(n−kj−1,j−1) lists. Divide by j for the choice of distinguished start. The j blocks have disjoint prescribed bit positions, leaving n−(k+1)j free bits. Other markers may occur, as required for binomial moments. This also covers the case n=(k+1)j.

Inclusion–exclusion therefore gives the exact all-length trace

T(n,k)=2^n−1 + sum_{j=1}^{floor(n/(k+1))} (−1)^j S_j.

The entire distribution is recovered by binomial inversion, not just its zero bin. In particular for k+1<=n<=2k+1 the full deficit from the Mersenne value is exactly n 2^(n−k−1), extending the archive's first departure theorem. Moreover all these forbidden nonzero words have just one marker, so they must be primitive circular words (a proper power repeats its marked starts). Consequently in this exact band the difference of primitive-necklace counts from the unrestricted binary nonzero necklace count is precisely 2^(n−k−1).

## Scaling at the first long-run threshold

Let n tend to infinity with k=k(n) tending to infinity and n/2^(k+1) -> lambda in [0,infinity). For a uniform binary word, exclude the all-zero word (whose probability is 2^(-n)); normalized S_j gives its jth binomial moment, for each j>=1. When lambda>0, k=O(log n), so

S_j/2^n = (n/2^(k+1))^j / j! * product_{i=1}^{j−1}(1−(kj+i)/n) -> lambda^j/j!.

For lambda=0 the first moment tends to zero; if k>=n the conclusion is already exact. The bound S_j/2^n <= (n/2^(k+1))^j/j! applies for all j (set missing moments zero). Thus the entire probability-generating expansion around 1 converges on every compact complex z-domain by dominated convergence, to exp(lambda(z−1)), so C converges in law to Poisson(lambda). In particular T(n,k)/2^n -> exp(−lambda). Primitive words have the same limit: there are at most n2^(n/2) nonprimitive words (sum over proper divisors), and dividing the primitive counts by n preserves their ratio. This gives a precise finite-to-asymptotic k versus n transition without claiming that any Mersenne value is forbidden for tournaments.

## Direct replay
Enumerate all nonzero length-n words for n=1..16 and k=2..12. Record each count C and compare all nonzero binomial moments with S_j and the zero bin with the inclusion-exclusion formula. 176 full histogram panels, 158 positive-order moment comparisons, all exact. The finite replay concerns named circular words, not necklaces modulo rotation.

Archive lenses: [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [connected-root necklace Euler product](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/a000568-connected-root-clusters-primitive-necklace-euler-product.md), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The peer's [dyadic primitive-necklace Jordan race](https://github.com/eliottcassidy2000/each-problem/commit/36862304ec1b8c1f7bae3f0a2faa40b8aa0ef1a4) is arithmetic at fixed k=3; our limit instead grows k with n and tracks the whole excluded run distribution. It is complementary to, not implied by, a fixed-prime trace-period calculation.
