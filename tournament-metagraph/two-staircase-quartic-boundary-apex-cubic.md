# Cauchy transfer 1449 — two staircases: exact quartic boundary and apex correction

[Opus April 4 S4](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255) observes H_{n+2}(interior,0)=H_n(interior), apparent pure boundary degree four, and failure of multiplying the two legs. Use n for TOTAL order here, labels 0,...,N=n−1. Boundary tiles are free flips incident to 0 or N, with consecutive base-path edges always fixed. The apex is 0N. The [marked gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/9e7518ab6b3e372b2e63e02a7b02115ce2224bb9) fixes arbitrary transitive-base coefficients.

## All-order bound valid even when the interior is arbitrary

For ANY fixed inner tournament orientation, the Hamilton polynomial in its boundary bits has degree at most four: a Hamilton path visits each of 0,N once, and uses at most two incident edges per endpoint. Any term involving the apex has degree at most three; the shared apex consumes a slot at both. Furthermore EVERY quartic coefficient is nonnegative, even for an arbitrary interior. Indeed four marked edges require exactly two at each endpoint, no apex. The Hamilton path traverses one forward and one backward marked step at each extreme, so the product of signs is positive. Its coefficient counts precisely the paths containing all four undirected marked contacts whose other boundary arcs follow the zero-boundary chart and whose interior arcs follow the fixed interior tournament. This result is a boundary partial degree, not a bound of four on the full mixed interior-boundary polynomial.

## Exact pure-boundary quartic table

Now take the interior transitive. Let the four marks be left star 0a,0b and right star cN,dN (a<b, c<d), none a consecutive base arc.

- If {a,b}={c,d}, the marks form a 4-cycle. No Hamilton permutation contains them all; coefficient zero.
- If exactly one leaf is shared, the mark graph is a single path through 0,N and the shared leaf. Let u<v be its two nonshared leaves; let Z count unmarked sites strictly between u,v (exclude the common leaf if between). The coefficient is 2^Z+1[Z=0]. The two traversals have positive sign. One allows no sites in that interval and the other allows two slots per site.
- If all four leaves are distinct, order them i<j<k<l and let X=j−i−1,Y=k−j−1,Z=l−k−1. Classify the left and right LEAF PAIRS, ignoring which owns which:
```
 separated ij,kl: (2^X+1[X=0])(2^Z+1[Z=0])
 crossing  ik,jl: 2^(X+Z+1)3^Y+1[Z=0]2^X+1[X=0]2^Z
 nested    il,jk: 2^(X+Z+1)(3^Y+1).
```
Proof: each two-edge star is a contiguous block in the marked Hamilton permutation. Its two traversal signs are negative, so all two-block orders have total positive sign. The blocks' first and last entries are leaves, with the extreme centers internal. A valid bridge must go increasing; the gap counts are exactly the unsigned three-pair table from the compiler. The separated pattern has triples (0,1,0),(2,1,0),(0,1,2),(2,1,2); crossing (2,1,0),(0,1,2) and twice (2,3,2); nested twice (2,1,2), twice (2,3,2). All sites outside the extreme sorted leaves have one available slot. Summing positive products gives the displayed expressions. Here 0^0=1.

In particular the pure boundary degree is EXACTLY four for every n≥5: left leaves 2,N−1, right leaves 1,2 give one common leaf and a strictly positive coefficient. n=5 is the first possible order. The old degree-cap observation did not require a conjectural asymptotic.

## Exact signed apex cubic

For three marks 0a,0N,bN with distinct inner a,b, let G=|a−b|−1. Then

    c = sgn(b−a) (2^G−1[G=0]).

If a=b the mark graph is a triangle, coefficient zero. For distinct leaves the path a−0−N−b has sign −, its reverse +. When a<b the negative orientation has no gap in (a,b) and the positive has two slots per site, giving the stated sign; reflect when a>b. There are no higher apex terms. Thus the apex's cubic interaction reads the actual order of the two inner labels, not skip lengths or a symmetric product.

Together with the earlier linear and quadratic formulas and the general marked compiler for the remaining cubic supports, this specifies the complete O(n^4)-size boundary polynomial without 2^(2n−5) tilings. All formulas are degree-specific in the full polynomial.

Independent direct subset-path DP + inclusion-exclusion: for every total n=5..9, every valid quartic set with two leaf marks on each side (371 cases) and every apex cubic (90 cases) agreed. Compute H(E) for each subset of the tested marks; coefficient is (−1)^(|E|−|F|) H(F) summed over F⊆E. This is an independent literal path count, not the gap proof reused as a test.

Archive roots: [S4 two staircases](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255), [boundary slide instead of global symmetry](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [peer's apex SCC repetition degree](https://github.com/eliottcassidy2000/each-problem/commit/2dbfd905ce075f9a0ac3359f000c85895a2930f9) separates count-fiber dimension from the number of apices; here maximum boundary monomial degree comes instead from literal path incidence at the two extreme sites. No full Hamilton spectrum or Chan–Pak claim.
