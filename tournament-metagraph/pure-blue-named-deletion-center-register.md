# Cauchy chronological transfer 1444 — pure-blue deletion register

**Status:** all sizes, conditional only on the already established pure-blue alphabet theorem (THM-2454); this is a new deletion consequence, not a claim to solve the open adjacency problem.

Source S27, [April correction](https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514), explicitly questions its order-eight zero (tile ordering mismatch). The subsequent [October theorem reconciliation](https://github.com/eliottcassidy2000/math/commit/3f6fb6a438382d668171db210f2687588db1f881) supplies the all-order classification. A blue tiling means the reversal of the marked Hamilton path is an anti-automorphism; a pure-blue class means this holds for every path. Every pure-blue board has uniquely ordered strong components spelling
`w C reverse(w)`, where w is an arbitrary word in singleton 1 and directed C3, and the center C is empty at even order, or 1,C3,regular C5 at odd order. This uses the prefix-rerouting classification, not the obsolete S27 census.

## Exact deletion theorem

Write L for the number of terminal singleton letters in w. Let G(T) be the number of *named vertices* whose deletion leaves a pure-blue class. Then

- empty center: G=2L;
- singleton center: G=2L+1;
- C3 center: G=3;
- C5 center: G=0.

Proof. SCCs form a total order; deleting a vertex preserves every other component and replaces a deleted C3 by two ordered singleton components, a deleted singleton by nothing, and a deleted regular C5 by the same strong four-vertex tournament (indeed the 1-step cycle of C5 after deletion closes across its single missing position by a step of 2). Strong order four cannot be a pure-blue atom. If C5 is not deleted it must remain central. For the remaining letters, compare the modified word to its reversal: a singleton deletion at position i and its mirrored position produce equal words iff every intervening letter is a singleton (compare the shifted substring character-by-character); equivalently the site lies in the central singleton run. For C3 replacement by 11, two distinct mirrored positions cannot agree: the first differing letter is 1 in one word and C3 in the other. Thus only the central C3 can be deleted. Conversely every specified deletion produces a permitted palindromic word and center, so the classification proves sufficiency. No assertion is made about a deletion preserving other metagraph adjacency data.

In particular, the corrected order-eight PB count is 3, with good-card counts 0,2,8. A genuine order-six board C3->C3 has no good vertex even though it is pure blue.

## Generating function and asymptotics

Let A(z)=1/(1-z²-z⁶) and B(z)=1+z⁶A(z)=(1-z²)A(z); the latter counts the prefix of the half-word before its terminal singleton run (empty, or ending in C3). Include the empty object. The bivariate class generating function is

    F(z,u) = B(z)(1+uz)/(1-u²z²) + A(z)(u³z³+z⁵).

Coefficient [z^n u^g] counts classes of order n with exactly g good named cards. At u=1 it recovers the archived enumerator (1+z+z³+z⁵)/(1-z²-z⁶). For uniformly chosen even-order class, L converges to geometric on nonnegative integers with P(L=l)=(1-r)r^l, where r∈(0,1) solves r+r³=1 (simple dominant positive pole of the half-size generating function; the other roots have strictly larger modulus by the triangle inequality and gcd(1,3)=1). Consequently the mean good count tends to 2r/(1-r), and the fraction of classes with no good vertex tends to 1-r. For odd order the center weights tend to 1:r:r², respectively; conditional on center 1 the same geometric L applies. Hence the limiting mean is ((1+2r/(1-r))+3r)/(1+r+r²), and the probability of zero good vertices tends to r²/(1+r+r²). Both statements are about uniform classes, not a uniform sampled labeled tournament. The tails are uniformly geometric, from c_{m-l}/c_m ≤ C r^l for c_m=[x^m](1-x-x³)^−1.

## Independent finite replay

Directly built every classified board at orders 3..15, with regular cyclic C3,C5 and total cross-component orientation. For each named deletion, individually enumerated allowed Hamilton paths and checked every reversal pair in the adjacency matrix; stop only on a literal mismatch. 934 named cards, zero discrepancies. Good count histograms:
```
3: 3:2
4: 4:1
5: 0:1,3:1,5:1
6: 0:1,6:1
7: 0:1,1:1,3:1,7:1
8: 0:1,2:1,8:1
9: 0:1,1:1,3:3,9:1
10: 0:1,2:1,4:1,10:1
11: 0:2,1:1,3:4,5:1,11:1
12: 0:2,2:1,4:1,6:1,12:1
13: 0:3,1:2,3:5,5:1,7:1,13:1
14: 0:3,2:2,4:1,6:1,8:1,14:1
15: 0:4,1:3,3:8,5:1,7:1,9:1,15:1
```
Three archived lenses: [S27 register ordering](https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514), [Klein blue handshake vs literal loop degree](https://github.com/eliottcassidy2000/math/commit/de86e4ea54d9bd8c4d7d641f97090709cf0729d6), [S132 FRACTRAN half-order recursion](https://github.com/eliottcassidy2000/math/commit/5e4c8c73c054f0c9b628e479b6b4f6d6f593423a). [Rooted size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) separates card marks from class counts; [peer/reflected deletion map](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) is an analogous named-card invariant, not the same homology problem. The center law is an exact instance of information that survives a local edit only with its physical mark.
