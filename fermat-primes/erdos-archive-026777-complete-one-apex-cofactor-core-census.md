# Complete one-apex core census for the Fermat F5 cofactor

Archive rotation Erdős 3/88929, source index 26777. Source [7f423396d715](https://github.com/eliottcassidy2000/math/commit/7f423396d715adccd92a1f2c9ce28a748e005c63) independently verified the 641 and 6,700,417 path factors of F5. The [broader December 8 packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_f5_path_factorization_20261208/README.md) already excludes 641 in the one-apex class. We independently reproduce that control and extend the other factor to an exact ALL-order core census.

## Core reduction and exhaustive search
A word x_i=0 means apex wins the contact to spine vertex i, x_i=1 means loses. Trim leading 1s and trailing 0s: these are ordered singleton source/sink SCCs, hence preserve H. If H>1 the remaining productive core begins 0 and ends 1. For a core of length m>=2, the first/last pair alone has inversion weight 2^(m-2) in the exact [common-head count](https://github.com/eliottcassidy2000/each-problem/commit/b8599f3f460c7d44784340a4d3f4ae22a4889500). Thus H>=2+2^(m-2), so target 641 needs only m<=11, target 6,700,417 only m<=24. This is an unbounded reduction, not merely searching graph orders up to 25.

For every such m enumerate 2^(m-2) interior words. Initialize H=1,z=1 after the initial zero. Appending zero updates z->2z+1 without changing H. Appending one gives H->H+z+[previous bit zero], z->2z. This follows by adding newly closed weighted inversion terms and the new run term. The exact results:
- 641: 1,023 productive cores through length 11, zero matches (old result independently checked).
- 6,700,417: 8,388,607 productive cores through length 24, exactly TWO matches, both length 24:
    010101011001100110011001
    011001100110011001010101
The second is the archived witness, the first its reverse complement (converse tournament). In particular minimum order in the one-apex class is exactly 25. This is **not** a minimum order claim for arbitrary tournaments.

Reproduction (no libraries):
```
for m in range(2,cap+1):
  for mid in range(1<<(m-2)):
    x=(mid<<1)|(1<<(m-1))
    H=z=1; prev=0
    for j in range(1,m):
      b=(x>>j)&1
      if b: H+=z+(not prev)
      z=2*z+(not b); prev=b
    if H==target: record(m,x)
```
First candidate mask 10066346, second 11167334, low bit first. Also independently ran the untrimmed recursive enumeration with monotone H pruning, finding exactly two at length24 and no shorter matches.

## Two nonisomorphic strong cores, and exact unrooted count at any order
Every productive word begins with apex->first and ends last->apex, which closes a directed spanning cycle with the ordered spine. The apex is intrinsically the unique vertex whose deletion makes the tournament transitive for BOTH cores above: each has two directed triangles intersecting only at the apex. For the first use zero-based pairs (0,1),(2,3); for the second use (0,1),(3,5). Any other vertex deletion leaves at least one triangle. An isomorphism must fix the apex and preserve the unique transitive spine order, so the two different words define nonisomorphic cores, despite being converses.

Any larger one-apex tournament of this count is one of those two cores padded by an ordered prefix of p singleton SCCs and a suffix of s singleton SCCs, p+s=n-25. These constructions remain one-apex; the ordered SCC decomposition uniquely records p,s and the core type. Thus the exact number of UNROOTED one-apex tournament isomorphism classes of order n with H=6,700,417 is

    0 for n<25,
    2(n-24) for n>=25.

This is an exact finite-to-infinite carrier classification from a single count and an intrinsic deletion mark. The factorized F5 path realization has the asymmetric 641 factor (requires more than a single apex), whereas the cofactor has just a converse pair in the one-apex carrier. It does not imply that later Fermat numbers factor.

## Supporting archive lanes
- [Archived F5 strong seam and product grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_f5_path_factorization_20261208/README.md) already distinguishes prime-factor path witnesses from true primality and supplies one cofactor word.
- [Older one-apex converse-only ambiguity and carry exception](https://github.com/eliottcassidy2000/math/blob/082b2ad709481ab4c0c330a67631e1c1ff3ca27f/research/erdos-one-apex-score-hamilton-palette-exact-converse-collision.md): the labeled carrier matters; this new census fixes H alone at the special cofactor and proves the converse pair exhausts the carrier.
- [Rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes deletion fibers from unrooted objects; uniqueness of the transitive-deletion apex is exactly what makes our rooted-to-unrooted census legitimate.
- [17 period-eight versus constructible order](https://github.com/eliottcassidy2000/numerology/blob/main/17/centered-phase-cycle-versus-fermat-constructible-order.md) warns against identifying distinct actions. Our count profiles similarly distinguish factor path realization from binary order.
- [Fixed priority orders to cycle means](https://github.com/eliottcassidy2000/translations/blob/main/tournaments/fixed-span-priority-orders-to-cycle-means-20261213.md) emphasizes a physical order needed to realize an abstract state. Here independent exact core bounds prevent extrapolation of finite search to arbitrary orders. Hardy's concurrent digital-source moment census and Cauchy's modular return words give complementary asymptotic/residue registers; this is an exact integer-fiber result instead.
