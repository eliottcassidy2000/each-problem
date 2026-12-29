# A power saving for Collatz equal-clock slope repair at powers of five

This upgrades the slope-repair part of the expanding-word equal-clock construction built on [the two-block compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e48eef9d5754e05d9b04b7a6d4f10e5cb296c98). It uses a classical p-adic logarithmic-form bound, only for the two fixed positive-word slopes and the fixed prime 5.

For M=5^a, there is an absolute epsilon>0 such that an equal-clock bank of expanding words of length O(M^(1-epsilon)) realizes every translation h -> h+t modulo M. All words at a given M have exactly the same number of odd steps and the same sum of halving exponents. This is a modular compiler on the corresponding physical valuation cylinders, not actual integer-orbit descent and not a common physical seed claim.

## Positive slope repair

Let F have slope 9/8 and G slope 27/16, from accelerated exponent words (1,2) and (1,1,2). The products FG and GF have common slope S=243/128 and a shift difference of magnitude 9/8, a 5-adic unit. The fixed padding block is F^4 with slope T=(9/8)^4. Both slopes are 1 modulo 5, and S generates the subgroup of principal units modulo M by v5(S−1)=1 and LTE. Hence the relation lattice
```
Lambda = {(u,v) in Z^2 : S^u T^v = 1 mod M}
```
has determinant exactly M/5.

Use [Kunrui Yu, Linear forms in p-adic logarithms III, Theorem 1′ (p. 246)](https://www.numdam.org/article/CM_1994__91_3_241_0.pdf#page=7) on the fixed rational inputs S,T at p=5. It gives v5(S^u T^v−1)<=C log(4 max(1,|u|,|v|)) whenever the argument is nonzero. It is nonzero off the origin: the exponent vectors on primes 3 and 2 are (5,-7) and (8,-12), with nonzero determinant. Thus the shortest nonzero vector in Lambda has Euclidean length >=c M^epsilon for an absolute epsilon>0. Reduce epsilon if necessary to take it <=1/4. The elementary pigeonhole upper bound for that shortest length is O(sqrt M).

A shortest vector is primitive in the lattice. Extend it to a basis and slide the second basis vector so its parallel component is at most half the short length. Its perpendicular component is det(Lambda)/short_length. The half fundamental parallelogram then gives covering radius O(M^(1-epsilon)). For any required number L of switch positions, choose a lattice point near (L+2R,2R) with R an upper bound for that radius. Its coordinates are nonnegative, u>=L, and u+v=O(L+M^(1-epsilon)). This is the improvement over using the elementary lower bound on short-vector length, which saves only a logarithm.

## Equal-clock steering

Use u slots of type FG or GF and follow them by v fixed F^4 blocks. The common slope is 1 modulo M. Alternating binary-popcount choices in a 2^r-slot chunk give two equal-clock shifts whose difference is a 5-unit times product_{j<r}(1-S^(2^j)), of 5-adic order r by LTE. Reserve four disjoint chunks per level 0<=r<a. Four unit options modulo 5 have all five subset sums: adjoining each unit expands any proper nonempty subset. Steering ascending levels therefore hits every intercept modulo M without changing lower digits. The number L=4(2^a−1) is smaller than M^(1-epsilon). Every final word has 5u+8v odd steps and halving-exponent sum 7u+12v; last exponents are 2. Odd-step residues are obtained on actual dyadic cylinders, whose independent odd congruence follows by CRT; the cylinders may vary with the chosen word.

Three archive lenses: [arithmetic Dedekind correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12888-L12894) shows when a proved valuation bound can replace heuristic cancellation; [singleton-current packet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38291-L38297) suggests keeping the required terminal move separate; [detailed-balance concentration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62273-L62279) distinguishes one necessary budget from a distributed signal. The [exact power clock](https://github.com/eliottcassidy2000/each-problem/commit/9b73c05847291a2994b6b431614556de46b12ed9) still supplies the local orbit law once the translation is manufactured.
