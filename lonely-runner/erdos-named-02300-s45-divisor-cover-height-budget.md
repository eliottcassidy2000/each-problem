# S45: sharp divisor-cover height budgets, primitive versus shared-radical

Source [mac-mini S45 close](https://github.com/eliottcassidy2000/math/commit/56afd98058e4548cc1f8bcec5116c73aabb7058a), administrative manifest [aef5e13](https://github.com/eliottcassidy2000/math/commit/aef5e13a85dbc08c37b144baef651b64ca239ff3). The lcm obstruction refutes a uniformly bounded *rational witness denominator*, not the possibility of a finite proof. Here we make its divisor/resource layer exact.

Cover q=2,...,N by positive integer speeds s_i if some q divides a speed. This is only a necessary condition for absence of the small-denominator LRC witnesses, not a geometric obstruction. It is equivalent to covering the floor-half+1,...,N maximal divisibility denominators Q_N: any smaller q has an integer multiple in (N/2,N]. Thus at N=14 there are SEVEN fundamental constraints 8..14, not 13 independent constraints. Every inclusion-minimal cover uses at most seven speeds, each owning a private maximal denominator. A 13-speed covering row has at least six removable slots in the divisor-only model, not necessarily removable physical runners.

## Exact canonical partition theorem
To minimize maximum speed using at most k speeds, assign each q∈Q_N to one owning speed. The assigned q's form a set partition with nonempty blocks B_1,...,B_j, j≤k. Replace each owning speed by lcm of its block; coverage retained and height never increased. Conversely every block-lcm tuple covers. Thus optimal height is min over these partitions of max lcm(B). The same argument minimizes product and sum for a fixed minimal owner partition; it does not assert that all actual height-optimal speeds equal these canonical reps. For primitive covers, allow also one empty spectator block of representative1: assigning every q to an owner and replacing all unassigned speeds by 1 preserves gcd1. If all slots are used, replacing by divisors also preserves gcd1. Hence the primitive minimization requires either gcd of nonempty reps1, or an unused spectator slot. (Actual speed sets may omit 1 in a noncanonical minimal cover.)

Enumerating all Bell(7)=877 partitions yields these exact N=14 budgets:
[
  {
    "k": 1,
    "H": 360360,
    "examples": [
      "360360"
    ],
    "atHproduct": 360360,
    "ratio": 1,
    "primitiveH": null,
    "primitiveExamples": []
  },
  {
    "k": 2,
    "H": 910,
    "examples": [
      "792,910"
    ],
    "atHproduct": 720720,
    "ratio": 2,
    "primitiveH": 2520,
    "primitiveExamples": [
      "143,2520"
    ]
  },
  {
    "k": 3,
    "H": 143,
    "examples": [
      "70,72,143",
      "120,126,143"
    ],
    "atHproduct": 720720,
    "ratio": 2,
    "primitiveH": 143,
    "primitiveExamples": [
      "70,72,143",
      "120,126,143"
    ]
  },
  {
    "k": 4,
    "H": 72,
    "examples": [
      "11,13,70,72"
    ],
    "atHproduct": 720720,
    "ratio": 2,
    "primitiveH": 72,
    "primitiveExamples": [
      "11,13,70,72"
    ]
  },
  {
    "k": 5,
    "H": 40,
    "examples": [
      "11,13,14,36,40"
    ],
    "atHproduct": 2882880,
    "ratio": 8,
    "primitiveH": 40,
    "primitiveExamples": [
      "11,13,14,36,40"
    ]
  },
  {
    "k": 6,
    "H": 24,
    "examples": [
      "9,10,11,13,14,24"
    ],
    "atHproduct": 4324320,
    "ratio": 12,
    "primitiveH": 24,
    "primitiveExamples": [
      "9,10,11,13,14,24"
    ]
  },
  {
    "k": 7,
    "H": 14,
    "examples": [
      "8,9,10,11,12,13,14"
    ],
    "atHproduct": 17297280,
    "ratio": 48,
    "primitiveH": 14,
    "primitiveExamples": [
      "8,9,10,11,12,13,14"
    ]
  }
]
In particular single speed height360360, two unrestricted speeds792 and910 (height910, common gcd2), while primitive two-speed optimum is143,2520 (height2520). Three primitive owners attain height143, recovering the known [THM-4160 anchor audit](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/lrc14_anchored_deletion_cover_thm4160_anchor_minimality_audit.out); it additionally has noncanonical actual triple (72,140,143) as expected. At the primitive two optimum the radical is not merely30030; the 8 and9 prime powers force full multiplicity. The canonical products at minimax height have explicit duplication ratios 1,2,2,2,8,12,48 relative to lcm(1..14). The primitive k=7 still needs only max14 despite mandatory product inflation. These are physical prime-power duplication budgets, not entropy estimates.

## All-N sharp logarithmic asymptotic (including gcd=1)
Write ψ(N)=log lcm(1,..,N). Let H_k(N) be least max among covers using at most k speeds. Since lcm of the speeds is a multiple of the full lcm, its product is at least exp ψ(N); hence log H_k≥ψ(N)/k. Conversely put S=∏_{p≤√N}p^{floor(log_p N)}, so log S=O(√N log N). Every integer ≤N has at most one prime factor >√N; if it has one its exponent is1. Partition these large primes into k bins balancing sums log p greedily; each bin weight at most (ψ(N)−log S)/k+log N (a minimal-load greedy insertion achieves maximum within largest item size). Use each speed equal to S times its bin product. All q≤N divide a speed: small-prime part divides S, and any large prime occurs in its assigned bin. Therefore
```
 ψ(N)/k ≤ log H_k(N) ≤ ψ(N)/k+O(√N log N).
```
For fixed k, classical prime number theorem ψ(N)~N gives log H_k(N)=(1/k+o(1))N.

**Primitive covers have the SAME asymptotic for every fixed k≥2.** From primes in (N/2,N], whose log product is (1/2+o(1))N, take a first bin consisting ONLY of some of these isolated primes with aggregate log weight N/k+o(N) (for k=2 use all if needed; for k>2 stop within log N of target). No multiple ≤N of such primes needs any other factor. Distribute remaining primes >√N across the k−1 bins with the same greedy rule, and put S in each of those bins. The first bin is coprime to every other speed because its primes are disjoint, so gcd of all speeds is1. Its log weight is N/k+o(N), while the others each have log weight at most (N−N/k+o(N))/(k−1)+o(N)=N/k+o(N). Lower bound unchanged. For large N bins have distinct large-prime loads and hence distinct speeds. This proves the same sharp exponential coefficient for gcd1, even though the exact N=14 primitive two-speed penalty is severe.

For exactly two coprime speeds there is an even simpler finite reduction: every prime p≤N/2 must reside with prime2, because 2p≤N requires a common owner, and each required prime power has the same unique owner. Thus one speed includes all maximal powers of primes ≤N/2. The isolated primes>N/2 may be partitioned arbitrarily between the two owners. Taking each rep equal to its assigned prime powers is minimax optimal (any extra factors are waste for this criterion). At N14 the mandatory common small-prime block is 2³3²5·7=2520, yielding the primitive optimum.

### Archive lenses and peer bridge
- [THM-4160 anchored deletion cover audit](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/lrc14_anchored_deletion_cover_thm4160_anchor_minimality_audit.out): height143 known for triple anchors. Canonical partition counts and all-k budgets here extend this basis, rather than claiming that triple as new.
- [August master lcm census 360360/30030](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/six-sixty-420-27720-master-lcm-census-2026-08-24.md): radical and full valuation carrier differ. The product duplication factors give a precise height price.
- [THM-738 missing-divisor-lcm near-AP triple closure](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-738-near-AP-three-slot-closure-all-1001-bodies-in-1-14.md): exact missing powers enumerate legitimate future slots; our partitions are the pure arithmetic relaxation before geometric bounds.
- Peer [Fermat's frozen near-join bank subpolynomial count](https://github.com/eliottcassidy2000/each-problem/commit/4f9c0a67d388fba113f1f01b4c58c2187a43db8f) also distinguishes nominal local success from global coverage price, with a different physical carrier.

This is a rigorous divisor-only height law. It disproves the notion that covering requires one fixed radical speed, and cannot be used alone to prove or disprove LRC. The true small-denominator obstruction can be distributed among owners.
