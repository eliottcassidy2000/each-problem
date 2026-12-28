# S258: exact orbit-level twin-chain binomial transform and Burnside edge correction

[Opus S258](https://github.com/eliottcassidy2000/math/commit/f939bc2bc5cec26b2f15f37cf0717ab709d95824) asks for a cycle-index formula for twin self-loops, and gives an incorrect undirected-edge identity T/2+(n−2)!. The [later archive S263](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/factored_twin_sl_s263.out) obtains a twin formula. We give a direct marked contraction explanation, and extend it to all orders of marked twin arcs, exact twin-free labeled and unlabelled counts and a bivariate cycle-index transform.

A twin arc u→v has the same contact orientation from u and v to every other vertex. The directed graph consisting just of twin arcs is a disjoint union of directed paths: each vertex can have at most one incoming and one outgoing twin arc (two on the same side force opposite orientations between the other endpoints). A chain of twin arcs is transitively ordered and externally uniform, by propagating equality of all external contacts through successive pairs. A directed cycle of twin arcs is impossible: three or more successive vertices in such a cycle force transitivity along the path and contradict the closing orientation. See also the [archived twin-chain lemma](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/lagrange-self-converse-twin-chain-cycle-index.md). 

## Marked subsets of twin arcs

Let B(n,k) count isomorphism classes of pairs (T,S), where T is an n-site tournament and S is a set of exactly k selected twin arcs (k may be 0). Contract each selected directed path into a vertex, retaining the number ell>=1 of sites of the path as its positive integer length. The resulting core tournament has N=n−k vertices and lengths summing to n. Conversely expand each vertex of a core tournament into a transitive chain of the prescribed length, share its outside contact orientation among all chain sites, and select exactly the consecutive edges within each expanded chain. Even if two neighboring chains could themselves be amalgamated in a larger unmarked twin class, their actual selected paths keep the boundary. Contraction and expansion are mutually inverse on marked isomorphism classes.

For a cycle type lambda of an N-site permutation with odd cycle lengths d, write z_lambda=prod_d d^(m_d)m_d! and U(lambda) for the number of untwisted pair orbits (all cycles must be odd for a fixed tournament). A fixed length function is constant on each permutation cycle; a cycle d contributes d times its excess length ell−1 to k. Weighted Burnside therefore gives the complete formula

B(n,k)=Σ_(lambda odd partition N) (2^U/z_lambda) [t^k] prod_(d in lambda)(1−t^d)^(-1).

This is an exact all-order marked-orbit census, not the unweighted sum over isomorphism classes of binom(number of twins,k), since an automorphism may permute the twin arcs. For a set constrained to be a matching of disjoint twin arcs, the same bijection allows lengths only 1 or 2, and replaces the product by prod_d(1+t^d).

In particular B(n,1) counts twins as marked arcs; it is exactly the vertex-marked tournament count at order n−1, the sole length-two vertex being the mark.

## Exact ordinary edge orbits

Let T(n) count isomorphism classes of a tournament with a marked arc (tail and head determined by its orientation). Fix the head/tail labels individually and Burnside over the other n−2 labels: 
T(n)=Σ_(lambda odd partition n−2) 2^(U(lambda)+2k(lambda))/z_lambda.
There is a well-defined involution on these marked types by reversing just the named arc. Its fixed points are exactly the twin marked arcs: fixing that type means an isomorphism from the board to its one-arc reversal swapping the endpoints. Its outside cycles must all be odd (the unchanged induced outside tournament is preserved). Taking a common odd multiple of all their lengths makes this isomorphism the transposition of the two marked endpoints, still taking the partially specified unchanged arc set to itself. Thus their outside contacts coincide. Conversely the endpoint swap witnesses every twin fixed point. Or directly count via the mark contraction above:
B(n,1)=Σ_(lambda odd partition n−2) 2^(U(lambda)+k(lambda))/z_lambda.

The unlabelled **undirected Hamming-edge orbits** (including loops and parallel edges after quotienting) are precisely the orbits of that involution, hence
E_orbit(n)=[T(n)+B(n,1)]/2.
This agrees with T/2+(n−2)! only at small orders n=2..6, not generally. At n7 the twin term is 296, not 2·5!=240. To obtain the simple metagraph edge count one must additionally discard non-twin neutral loops and merge distinct parallel edge orbits. The source's approximate formula (T−B(n,1))/2 is an upper bound for the simple edges, not an exact quotient (see [earlier non-twin and parallel excess asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/4c9441c35d43582cad326bb4a0bdb40dcbc66a3a)).

## Exact twin-free class count and labeled histogram

For each fixed tournament T, its automorphism group has odd order. Every permutation it induces on twin arc labels has all cycles odd. The alternating sum over its orbits of selected twin subsets is therefore zero if any twin arcs exist: Burnside at weight (-1)^|S| gives the product over arc cycles (1+(-1)^d), which is zero for each nonempty set of cycles. If no twin arcs exist the sum is one. Thus the exact number F_n of unlabelled twin-free tournament classes is
F_n=Σ_(k=0)^(n−1) (-1)^k B(n,k).
Equivalently the formal generating function over n>=1 is
Σ_n F_n z^n = Σ_(lambda nonempty odd partition) (2^U/z_lambda) prod_(d in lambda) [z^d/(1+z^d)].
The analogous bivariate marked transform before alternating specialization has factors z^d/(1−(zt)^d). This provides an exact whole-cycle-index computation of twin-free classes without enumerating a single tournament.

For labeled tournaments, the marked contraction uses N ordered core labels with n! linear assignments of distinct original site labels to the expanded chains, divided by N! to remove the temporary core labeling, and binom(n−1,k) choices of positive chain lengths. Consequently
Σ_(labeled T on n) (1+t)^(tw(T)) = Σ_(k=0)^(n−1) binom(n−1,k) (n!/(n−k)!) 2^binom(n−k,2) t^k.
Here tw(T) is the actual number of twin arcs. Substitution t=z−1 gives the entire exact twin-count distribution generating polynomial, and t=−1 gives the labeled twin-free count. The uniform random mean is n(n−1)/2^(n−1), agreeing with the fixed-pair probability 2^(−n+2). The unlabelled version needs the odd-cycle group action; conflating the two moments was the source of a misleading simple subtraction.

## Literal replay and table

Direct labelled exhaustive orbits of (board,selected twin set) and Hamming edges through n=5 agree with the cycle sums:
```
[[1,[1],0],[2,[1,1],1],[3,[2,2,1],3],[4,[4,4,3,1],10],[5,[12,12,8,4,1],50]]
```
Exact cycle-type sums through n=12, columns V, T, twins, edgeOrbits, twin-free, full B(n,k):
```
[
  {
    "n": 1,
    "V": "1",
    "T": "0",
    "twins": "0",
    "edgeOrbits": "0",
    "free": "1",
    "B": [
      "1"
    ]
  },
  {
    "n": 2,
    "V": "1",
    "T": "1",
    "twins": "1",
    "edgeOrbits": "1",
    "free": "0",
    "B": [
      "1",
      "1"
    ]
  },
  {
    "n": 3,
    "V": "2",
    "T": "4",
    "twins": "2",
    "edgeOrbits": "3",
    "free": "1",
    "B": [
      "2",
      "2",
      "1"
    ]
  },
  {
    "n": 4,
    "V": "4",
    "T": "16",
    "twins": "4",
    "edgeOrbits": "10",
    "free": "2",
    "B": [
      "4",
      "4",
      "3",
      "1"
    ]
  },
  {
    "n": 5,
    "V": "12",
    "T": "88",
    "twins": "12",
    "edgeOrbits": "50",
    "free": "5",
    "B": [
      "12",
      "12",
      "8",
      "4",
      "1"
    ]
  },
  {
    "n": 6,
    "V": "56",
    "T": "704",
    "twins": "48",
    "edgeOrbits": "376",
    "free": "26",
    "B": [
      "56",
      "48",
      "28",
      "14",
      "5",
      "1"
    ]
  },
  {
    "n": 7,
    "V": "456",
    "T": "8912",
    "twins": "296",
    "edgeOrbits": "4604",
    "free": "255",
    "B": [
      "456",
      "296",
      "136",
      "56",
      "20",
      "6",
      "1"
    ]
  },
  {
    "n": 8,
    "V": "6880",
    "T": "188288",
    "twins": "3040",
    "edgeOrbits": "95664",
    "free": "4602",
    "B": [
      "6880",
      "3040",
      "1000",
      "312",
      "96",
      "28",
      "7",
      "1"
    ]
  },
  {
    "n": 9,
    "V": "191536",
    "T": "6847200",
    "twins": "54256",
    "edgeOrbits": "3450728",
    "free": "147095",
    "B": [
      "191536",
      "54256",
      "11952",
      "2632",
      "616",
      "152",
      "38",
      "8",
      "1"
    ]
  },
  {
    "n": 10,
    "V": "9733056",
    "T": "437069312",
    "twins": "1716608",
    "edgeOrbits": "219392960",
    "free": "8228360",
    "B": [
      "9733056",
      "1716608",
      "242544",
      "35584",
      "5864",
      "1100",
      "228",
      "48",
      "9",
      "1"
    ]
  },
  {
    "n": 11,
    "V": "903753248",
    "T": "49674860096",
    "twins": "97213472",
    "edgeOrbits": "24886036784",
    "free": "814376271",
    "B": [
      "903753248",
      "97213472",
      "8563808",
      "805728",
      "88528",
      "11664",
      "1824",
      "324",
      "60",
      "10",
      "1"
    ]
  },
  {
    "n": 12,
    "V": "154108311168",
    "T": "10169189235712",
    "twins": "9937755904",
    "edgeOrbits": "5089563495808",
    "free": "144675514036",
    "B": [
      "154108311168",
      "9937755904",
      "534282784",
      "31359744",
      "2211056",
      "194160",
      "21312",
      "2856",
      "444",
      "74",
      "11",
      "1"
    ]
  }
]
```

Three archive lenses: [factored twin_SL](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/factored_twin_sl_s263.out), [self-converse twin-chain index](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/lagrange-self-converse-twin-chain-cycle-index.md), [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/burnside-exponent-factorization.md). The [complete divisor-register recursion](https://github.com/eliottcassidy2000/proven-conjectures/commit/92a8c5ccd9bea85abcea8d77b9ecea8cb5428b49) retains the entire cycle type interaction; the new length transform is an exact combinatorial weighting of those cycles. It does not solve simple quotient adjacency or unrestricted Hamilton coverage.
