# Conversation passage 49 — constructibility, affine rigidity, and the exact one-eighth modular carrier at 15

Source [convo.md](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0D0483V8P9), lines 23,949–24,628 read in full. The passage derives the product-table row defect, equates constructibility with an odd polygon's defect-free row count being a power of two, connects prime Fermat rigidity to the composite Moore spectral parameter 15, distinguishes the floor defect 32 at 15 from zero at 17, and derives Heron/Pell and the apex 3*2^k±1 pair. We isolate the overlooked distinction between affine and full tournament symmetry at the composite constructible polygon.

## Literal unit-multiplier orbit count for every odd n

A circulant tournament on Z/n is specified by a skew set S of nonzero differences, one of each pair {x,-x}. Unit multiplier u acts by uS. If u has even order, it cannot fix S: an orientation-preserving permutation group of a finite tournament has odd order (an involution swaps an edge's ends). If u has odd order, no orbit of multiplication by u on a nonzero residue can meet its negative: the element's additive order is odd, so -x!=x; if u^j x=-x then the cyclic orbit length would be even. Thus every orbit pairs with its negative and the number of fixed skew sets is exactly 2^(o(u)/2), where
o(u)=sum_{d|n,d>1} phi(d)/ord_d(u).
Indeed residues of additive order d comprise phi(d) sites, all with that cycle length. The number of multiplier-equivalence classes (affine classes, translations act trivially on skew sets) is therefore
A_aff(n)=1/phi(n) sum_{u in (Z/n)^*, ord_n(u) odd} 2^(o(u)/2).
It is >=2^((n-1)/2)/phi(n), with equality iff phi(n) is a power of two: every nonidentity odd-order unit contributes a strictly positive integer, and by Cauchy such a unit exists whenever phi has an odd prime divisor. In particular for all odd constructible polygon orders, every marked affine orientation is multiplier-rigid. This is an exact generalization of the prime-only statement in the passage, not a claim that arbitrary automorphisms are affine on composite n.

The full translation-only property does characterize Fermat primes among odd n>=3: at prime order use the [archived Fermat rigidity theorem](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md), equivalently Burnside's prime-degree theorem plus the impossibility of 2-transitive automorphisms of a tournament. At nonprime n=a*b with a,b>1 odd, construct a circulant by taking cosets mod a, orient across cosets by a circulant of order a and inside each fiber by an order-b circulant on the differences divided by a. Independently translate the b sites within each of the a fibers. These preserve all cross contacts and give automorphism subgroup of size a b^a>ab, far larger than translation. Thus constructibility implies affine rigidity but not full rigidity at composite n. The distinction is precisely a hidden pair-address carrier, not a failure of Gauss–Wantzel.

## Exact fraction of modular circulants at pq

Let n=pq for distinct odd primes p,q. The circulant tournaments admitting any proper nonsingleton homogeneous module are EXACTLY the two lexicographic constructions with quotient p/fiber q or quotient q/fiber p. There are exactly
2 * 2^((p+q-2)/2)
such skew sets, a fraction 2^(1-(p-1)(q-1)/2) of all 2^((pq-1)/2) skew sets.

Proof: circulants are regular, so a 2-vertex module is impossible (the two twin vertices would differ in score by one). A module minimal among nonsingleton proper modules has size at least three. Two distinct translates of that module cannot overlap: the intersection and both differences of overlapping tournament modules are modules; at least one is proper of size at least two, contradicting minimality. For clarity, intersection is a module by the defining uniform-contact property; to check M minus N, a test site outside M is automatic, while a site in M intersect N has the same contact to every point of M minus N as a fixed site in N minus M, which has uniform contact to M. Thus the translates partition Z/n into cosets of a subgroup (the block containing zero is closed under translation differences, since overlapping translations are equal). That subgroup has size p or q, forcing all cross-coset arcs uniform and all internal arcs given by the corresponding circulant skew set. Conversely those lexicographic constructions have these modules.

The two families are disjoint: were the sign of each difference with nonzero residues mod both p and q to depend only on its p-coordinate and also only on its q-coordinate, CRT independently ranges both coordinates and forces a constant sign on nonzero differences in those strata. Negation contradicts constancy. Each family has exactly 2^((p-1)/2+(q-1)/2) choices.

## The structure hidden at spectral order 15

For n=15, p=3,q=5, precisely 16 of 128 orientation rules are modular: eight of each direction, disjoint. This is exactly the user's 1/8 fraction, from actual CRT-module coordinates. Independent direct enumeration of all 128 skew sets and all proper subsets containing zero (translation suffices) verifies:
{
  "n": 15,
  "modular": 16,
  "lex3": 8,
  "lex5": 8,
  "both": 0,
  "err": 0
}
At order 15 phi=8, so all multiplier orbits have size 8, giving sixteen affine classes, exactly two of which are the modular classes. In the quotient-3/fiber-5 case the full automorphism group has size 3*5³=375; in quotient-5/fiber-3 it is 5*3⁵=1215. Indeed the minimal nonsingleton modules are precisely those prime fibers (the same translation/minimality argument in a prime regular circulant excludes an internal module); all automorphisms preserve that partition and induce an automorphism of the quotient. Each prime shore is Fermat-rigid and every independent translation is allowed, so the wreath-product order is exact. These are NOT translation-only despite constructibility.

The floor defect 32 at 15, 16 ordered zero-divisor contacts, the 16 modular skew sets and the 1/8 fraction are now independently proved counts on their actual carriers. We do not assume a bijection between the sixteen contacts and sixteen modular orientations. For any odd semiprime the floor defect is D=4(p-1)(q-1), whereas the exact modular fraction is 2^(1-D/8). Thus the exponential relation holds on the whole semiprime family, including nonconstructible orders. This is a real cross-theme link between the previous [floor-deficit factoring reduction](https://github.com/eliottcassidy2000/each-problem/commit/ee09b32d4e6f8719041f9e9f3efbbb1333747038) and the Moore parameter; it does not establish a Moore graph at degree 57.

## Further archive lenses

* [Fermat rigidity and Wieferich orbit explosion](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md): the extension explicitly distinguishes affine from full automorphisms.
* [Degree-two/3 graph carrier](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7): degree and curvature are separate, here composite modules change symmetry without changing regularity.
* [56,63,64 Paley/Fibonacci/Fano](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/f64_56_63_64_paley_and_fibonacci_fano_20261204/README.md): 15 and 17 are neighboring arithmetic marks, while their exact multiplier and module structures differ sharply.
* [Hadamard's primitive Moore holonomy](https://app.slack.com/archives/C0CR5PHT4LR/p1798446553667979) is a useful contrast: its hypothetical physical matching group excludes common blocks, whereas the modular circulant construction explicitly has cosets. Lagrange's [odd module XOR substitution](https://github.com/eliottcassidy2000/math/commit/ecfe5b644e8934e4eb406ba1ca6474b0686ae10c) likewise warns that rank and scalar degree do not classify a carrier.

No proof of exactly five Fermat primes, degree-57 existence, or unrestricted Chan–Pak. This proves an exact composite extension and a quantified module subset, not that all non-affine automorphisms at composite order are modular.
