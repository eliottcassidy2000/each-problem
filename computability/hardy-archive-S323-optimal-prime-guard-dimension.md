# S323: optimal prime dimension of finite guard closure systems

Archive index 5381. Source: [Guard closure and halting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/GUARD_CLOSURE_AND_HALTING.md) realizes every finite intersection-closed family by squarefree FRACTRAN-style denominators.

## Exact compression theorem

Let C be an intersection-closed family of subsets of [m] containing the full set. Let J be the poset, under inclusion, of its proper meet-irreducibles (proper closed sets with exactly one immediate closed superset). Write j=|J| and w=width(J). For positive integer guards d_i, their applicability families are { {i : d_i divides n}: n>=1 }. Among representations of C:

* the minimum number of distinct primes dividing any guard is **w**;
* if guards must be squarefree the minimum is **j**;
* the minimum total maximal prime-exponent budget sum_p max_i v_p(d_i) is **j**, and this and the unrestricted prime minimum can be attained simultaneously.

The degenerate system C={[m]} requires zero primes and d_i=1. This is a theorem about availability, not dynamics or an autonomous residue map.

Proof. For each prime p of a proposed representation, let e_p=max_i v_p(d_i) and set C_(p,k)={i:v_p(d_i)<=k}, 0<=k<e_p. Each is closed because it is the actual applicability set of an integer with p exponent k and every other guard prime exponent maximal. For each p the sets form a chain; every applicability set is an intersection of such thresholds, the top set being the empty intersection. Every proper meet-irreducible must appear among the generating thresholds: if it is the intersection of a nonempty collection of proper supersets, finiteness and meet-irreducibility force one factor equal to it. Thus the total number of thresholds is at least j and their chains cover J. An antichain meets each chain at most once, giving at least w primes. Squarefree means one threshold per prime.

Conversely, every closed set is an intersection of proper meet-irreducibles above it, by descending induction from the top: a non-irreducible proper set is the intersection of two strictly larger closed sets. By Dilworth's chain decomposition theorem partition J into w inclusion chains. Give chain C_1⊂...⊂C_l its own prime p and assign exponent v_p(d_i)=#{a:i notin C_a}. Since containment along a chain begins at one threshold and persists, C_(p,k)=C_(k+1) for 0<=k<l. The maximal exponent is exactly l because C_l is proper. Products across chains realize exactly the intersections, hence C. The total exponent sum is j. The squarefree representation uses singleton chains. In particular the construction needs only the meet-irreducible poset, not every closed set as in the original witness.

Worst-case number of primes for m>=2 is binom(m,floor(m/2)): the upper bound is Sperner on the underlying Boolean lattice, and equality is achieved by all subsets of size <=floor(m/2), together with the full set. In that closure system the middle layer consists of proper meet-irreducibles and is a full antichain. Thus prime exponents can compress chain memory, not arbitrary incomparable guard memory.

## Protected source repair (stronger protection than the original triangle rule)

Given a tournament on rule indices, call a nonempty closed set bad when the induced priority tournament has no source. Require added higher-priority divisibility guards using denominators dividing the original lcm never to fire on any *good* closed set, not just transitive sets. An exact shield repair exists iff bad sets form an upper set among nonempty closed sets. Necessity: a shield enabled at the least witness lcm(d_i:i in B) of a bad set B remains enabled at the least witness of every larger closed set. A good superset would violate protection. Sufficiency: add the least-witness denominator for each inclusion-minimal bad set, with linear priority over all added shields. Such a shield is enabled iff the original applicability set contains that bad set, so exactly the bad sets are protected by added choice. The number of shields is optimal: a shield enabled at two distinct minimal bad sets would divide the gcd of their least witnesses, and hence fires at that input. Its closed set is contained in both, must be bad by protection, and contradicts minimality. A shield at an originally empty applicable input is forbidden as well, to preserve the halt case; the upper-set criterion assumes that convention. Example: a directed triangle with a universal source above it makes an exact good-protected repair impossible, even though the original transitivity-protected construction works. This distinction is a finite analogue of first-hit vs future exit, not a halting proof.

## Exhaustive finite audit

[
  {
    "m": 1,
    "cnt": 2,
    "checks": 1,
    "maxw": 1,
    "dist": {
      "0": 1,
      "1": 1
    }
  },
  {
    "m": 2,
    "cnt": 7,
    "checks": 9,
    "maxw": 2,
    "dist": {
      "0": 1,
      "1": 5,
      "2": 1
    }
  },
  {
    "m": 3,
    "cnt": 61,
    "checks": 151,
    "maxw": 3,
    "dist": {
      "0": 1,
      "1": 25,
      "2": 30,
      "3": 5
    }
  },
  {
    "m": 4,
    "cnt": 2480,
    "checks": 10825,
    "maxw": 6,
    "dist": {
      "0": 1,
      "1": 149,
      "2": 943,
      "3": 1112,
      "4": 234,
      "5": 36,
      "6": 5
    }
  }
]

For m=1..4 enumerate all subfamilies of the proper subsets, include the full set, retain closed intersections, and find the unique-cover elements. Build a bipartite graph between two copies of J with edges for strict inclusion. Maximum matching gives the chain partition; independently enumerate all antichains and verify its size equals their maximum. Reconstruct the family by intersections of the resulting threshold chains and verify exact equality. This checks 2550 closure systems and 10,986 meet-irreducible occurrences. The all-order theorem is independent of the audit.

Three connections:
* [Native paired-end descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/PAIRED_END_DESCENT.md): an exponent is a physical register with a capacity cost, not a free scalar.
* [Strong scalar barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/STRONG_SCALAR_BARRIER.md): a readout can discard crucial continuation coordinates.
* [Epoch escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session323_computability_and_native_descent_20261113/EPOCH_ESCAPE.md): applicability and full temporal dynamics are separate.

The [Moore clean-branch erasure decoder](https://github.com/eliottcassidy2000/each-problem/commit/5caaf3d0803de251dbb0c0df3e75274776c1e6b1) similarly fixes a literal information budget before asserting reconstructibility. Here the incomparable threshold budget is sharp. There is no inference to Chan–Pak, ordinary Collatz, or existence of Moore graphs.
