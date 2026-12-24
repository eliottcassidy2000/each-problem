# S89: the unique Jacobsthal ladder in the one-backward-arc monoid

Rotation 493. Historical [S89 script](https://github.com/eliottcassidy2000/math/commit/d99ff9892451fc5a7b1c76c8f6610ade6fc4fc68) and [close](https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e). The source aligns Jacobsthal, Fermat-adjacent powers, triangular values and the small Hamilton maxima. We isolate a physically realized monoid, not an unrestricted Hamilton spectrum.

Write B_d for the tournament on d+2 ordered vertices, all forward except last→first, d>=1. It is strong and has H(B_d)=2^d+1: paths avoiding the exceptional arc must be the ascending listing, while a path using it is determined by the subset of middle vertices before the last vertex; all other middle vertices follow the first vertex, in ascending order on each side. In an ordinal join of these blocks Hamilton counts multiply, with optional singleton spectators of count 1.

## Classification of the monoid

The numbers f_d=2^d+1 for d>=1, d!=3 are multiplicatively independent in the monoid sense: equality of two finite products implies equality of all multiplicities. Apply the classical Bang–Zsigmondy theorem (for 2^m−1, m>=2 has a prime divisor of order m except m=6; see [Lucchini–Moscatiello–Spiga, Theorem 2.2](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/00CB15A420148CB9BE84C79DA82DEB03/S0308210520000062a.pdf/bounding-the-maximal-size-of-independent-generating-sets-of-finite-groups.pdf)). Cancel common largest matching factors. If d is the largest remaining exponent, a primitive prime of order 2d divides f_d but no smaller f_e: order 2d must divide 2e. This contradicts equality. The omitted factor f_3=9=f_1² is the sole relation; replace every copy of it by two f_1 before using the argument.

In particular if the unique canonical multiplicity of f_1 is r, then all nontrivial SCC inventories differ only by replacing 2 copies of B_1 by one B_3 up to floor(r/2) times. Each replacement reduces vertex count by 1 (6 to 5) and SCC count by 1 (2 to 1). Thus minimum order in this restricted family is sum_d (d+2)c_d minus floor(c_1/2), using canonical counts c_d, d!=3. For nonempty tournaments the identity H=1 has minimum order 1. Achievable SCC counts form an interval if singleton spectators are excluded. This is a physical special family, unlike the broader conditional arithmetic atom model in [peer's ordinal length law](https://github.com/eliottcassidy2000/each-problem/commit/1990f60f24f87f132ea855f568e27d77bbcab8ed).

## Jacobsthal classification

Let J(n)=(2^n−(-1)^n)/3 for n>=1. Then J(n) belongs to the monoid iff n=2^k (k>=0) or n=3.

If n is odd and n>=5, a prime of order 2n divides 2^n+1 and is not 3, so survives division by 3. Every factor f_d in a representation is strictly smaller than 2^n+1, whence d<n. None can contain the primitive prime, impossible. J(1)=1 and J(3)=3 are represented.

If n is even, n>=4 and n!=6, a prime of order n divides J(n). Some factor f_d contains it. As f_d<=J(n)<2^n, d<n; order n divides 2d but does not divide d, so d=n/2. If n/2 is odd then division by f_d would give (2^(n/2)−1)/3, not integral. Otherwise remove this factor, leaving J(n/2). For n=6, J(6)=21 cannot be a product of f_d: candidates bounded by 21 are 3,5,9,17, none contains 7. Repeated halving now proves the necessity. Conversely J(2^k)=product_{i=1}^{k-1}(2^(2^i)+1) from the difference-of-squares factorization, valid for all k>=1 without any Fermat primality assumption.

For k>=2 this factor inventory is unique by the monoid theorem, with no f_1 and hence no 9-relations. The least order of a nonempty ordinal join of these cores realizing J(2^k) is sum_{i=1}^{k-1}(2^i+2)=2^k+2k−4. All (k−1)! orders of the distinct strong components give different minimum-order isomorphism types. This proves neither minimality among arbitrary tournaments nor that other Jacobsthal indices are impossible Hamilton counts. In particular J(5)=11 can occur outside this monoid.

## Source audit and three transfer mechanisms

- [Zsigmondy six equal-period seam](https://github.com/eliottcassidy2000/math/commit/ffad4b0b547966efa29b7ca630108dfc42fa4622) separates prime novelty from order novelty: here the single missing primitive prime is exactly the single nonunique core relation.
- [Fermat carry factor strata](https://github.com/eliottcassidy2000/math/commit/14b3dcd5b3e0f6969fd707d432527926c7ac9d22) keeps factor orders even when a Fermat number is composite; no primality premise enters the product ladder.
- [One-backward-arc metagraph branching](https://github.com/eliottcassidy2000/math/commit/893bf8c7c2d03a9f9fdce3e03b56329b24dc7f5a) supplies literal full-span single-arc objects, not merely an arithmetic enumeration.
- Atlas [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) motivates preserving ordered strong fibers.

The source's small-order coincidence max H=J extends only through n=4: at 5 the strong cyclic interval has H=15; at 6 the cyclic 3-block blowup of two-site transitive fibers has H=45; for n>=7 the uniform expected H=n!/2^(n−1) exceeds J(n), e.g. n=7 gives 78.75>43 and the mean multiplies by (n+1)/2>=4 while J(n+1)<=3J(n). This does not verify its proposed n=11 extremal table.

Independent replay: exact integer subset/endpoint path DP for B_d, d=1..12, and exhaustive repeated exact division by ascending f_d<=J(n) for n=1..70. All 82 checks pass; the only membership indices through 70 are 1,2,3,4,8,16,32,64. For replay, recursively try every d>=previous d with f_d dividing remaining value; stop at remainder 1. The theorem covers all n beyond these checks. The useful next step is a larger physical core alphabet without the single-prime witness property, where J(5)=11 already enters.
