# The gcd of every optimal unreduced pinch address can be arbitrarily large

Transfer of [Oracle S576o](https://github.com/eliottcassidy2000/math/commit/6fa6dcf3e7586fc561ac2f56ac60373f9480e134). Its source script correctly repairs a coprime-numerator filter, but only exhibits a small exceptional example. The [earlier transfer](https://github.com/eliottcassidy2000/each-problem/commit/872b67d0878c712944a4afdf7e6cee28e2267494) proves a quadratic lower bound for universal exact tick banks. This transfer isolates a complementary obstruction: the required cancellation at **every maximizing unreduced pair-sum pinch is unbounded even with fixed cardinality and primitive speed set**.

Let q≥3 be odd, M>q−1 with M≡1 mod q, and
V = M·{1,...,q−1} ∪ (M+1)·{1,...,q−1} ∪ {qM+1}.
Then V has 2q−1 distinct speeds, gcd 1, and is therefore an instance of the even ladder on n=2q runners (including stationary runner). Exactly
max_t min_(v∈V)||vt|| = 1/q,
and the **complete maximizing time set** is {a/q:1≤a<q, gcd(a,q)=1}.

Proof. For a consecutive core of q−1 multiples of a phase u, its minimum distance is ≤1/q: among the q circle points 0,u,...,(q−1)u two have circular distance at most 1/q, and their difference is a core multiple. Equality forces every consecutive circular gap among those points to be ≥1/q, and hence exactly 1/q. Thus equality holds iff u is a unit multiple of 1/q. Apply this to the two marked cores at phases Mt and (M+1)t. Their joint maximum is at most 1/q; at equality both phases must belong to the unit q-shell. Their difference, t, is a multiple a/q, and gcd(a,q)=1 is forced because Mt must be a unit q-shell element. Conversely M≡1 and M+1≡2 are units mod q; all their first q−1 multiples and the last speed qM+1 then have nonzero residue at any unit a/q, giving exactly the upper bound. The two cores are disjoint because M i=(M+1)j implies M|j, impossible for 1≤j≤q−1<M. Last speed qM+1 exceeds both cores, and the two base speeds are consecutive, so gcd(V)=1.

At any maximizer t=a/q a representation t=b/(x+y) with x,y distinct speeds in V requires q|(x+y), and then
gcd(b,x+y)=(x+y)/q≥(2M+1)/q.
Thus **any fixed cap G on the gcd of the unreduced numerator and actual pair sum excludes all global maximizers once M>qG/2**, at any fixed odd q (for example five speeds at q=3 or thirteen speeds at q=7). There are actual opposite slopes at each optimum because each core contains both ±1/q residues, so this is not an artifact of a non-pinch extremum. Scanning only the primitive numerators of the unreduced original pair sums, or any fixed bounded amount of cancellation, gives a strict underestimate for infinitely many primitive instances. The safe approach is to enumerate reduced denominators dividing the pair sums; here the unique optimal denominator is the small q whereas the required cancellation grows without limit.

Independent complete rational pinch scans:
```json
[
  {
    "q": 3,
    "M": 4,
    "S": 5,
    "opt": 2,
    "filtered": "4/17"
  },
  {
    "q": 3,
    "M": 7,
    "S": 5,
    "opt": 2,
    "filtered": "4/15"
  },
  {
    "q": 3,
    "M": 10,
    "S": 5,
    "opt": 2,
    "filtered": "13/51"
  },
  {
    "q": 5,
    "M": 6,
    "S": 9,
    "opt": 4,
    "filtered": "6/37"
  },
  {
    "q": 5,
    "M": 11,
    "S": 9,
    "opt": 4,
    "filtered": "6/34"
  },
  {
    "q": 5,
    "M": 16,
    "S": 9,
    "opt": 4,
    "filtered": "9/49"
  },
  {
    "q": 7,
    "M": 8,
    "S": 13,
    "opt": 6,
    "filtered": "8/65"
  },
  {
    "q": 7,
    "M": 15,
    "S": 13,
    "opt": 6,
    "filtered": "6/46"
  },
  {
    "q": 7,
    "M": 22,
    "S": 13,
    "opt": 6,
    "filtered": "9/67"
  },
  {
    "q": 9,
    "M": 10,
    "S": 17,
    "opt": 6,
    "filtered": "10/101"
  },
  {
    "q": 9,
    "M": 19,
    "S": 17,
    "opt": 6,
    "filtered": "6/58"
  },
  {
    "q": 9,
    "M": 28,
    "S": 17,
    "opt": 6,
    "filtered": "9/85"
  }
]
```
The last field is the underestimated best value if the unsafe gcd=1 filter is used. Each instance was compared to all numerators on every actual pair sum, and its maximizing reduced fractions were verified to be exactly the unit q-shell.

The [compatible-gcd boundary deck](https://github.com/eliottcassidy2000/each-problem/commit/6f44f1d62e2825cdd0e60ae5ca7249a593a6b8c2) tracks the analogous denominator cancellation at an actual threshold. Our examples have M=2/n, not tight at 1/n; no new LRC floor or self-converse-class containment theorem follows. They isolate a fundamental loss in the numerical certificate.

Three archive comparisons: [multiplicative hyperbola pushforward](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18506-L18513) retains the physical multiplier; [multi-denominator gentle atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37226-L37233) distinguishes different actual denominator tests; [wide leader floor/cap slack](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53022-L53029) warns that an apparently generous margin is not evidence an approximate certificate preserves the precise optimizer. The [minimal coarse-grid automaton](https://github.com/eliottcassidy2000/each-problem/commit/416c82c453ac46cc6ee39eb8d7c9135156bfa5c9) preserves a threshold decision at one marked clock only; this family clarifies why exact optimization additionally needs the quotient address.
