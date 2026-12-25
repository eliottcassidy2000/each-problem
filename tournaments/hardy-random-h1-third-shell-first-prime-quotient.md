# Third rare H1 shell: the first prime five-site quotient

Source [KPS S43f](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67204-L67248) asks why nonzero H1 becomes rare as order grows. The [first two uniform labeled rare-event shells](https://github.com/eliottcassidy2000/each-problem/commit/add234e6e8f11d64ff24ea956a85961fd3db884a) are cyclic three-block compositions. The third shell already contains a nontrivial prime quotient.

The exact asymptotic is

    P(H1(T_n)=Z) =
      choose(n,2)4^{−(n−2)}
      +3 choose(n,3)2^{8−3n}
      +(7/4)choose(n,4)2^{−4(n−4)}
      +o(n^4 2^{−4n}).

The proof uses the integral H1 classification (linked in the previous note); not a statement about H3 mutual exclusion.

For n>=9 and a fixed giant module M of size s=n−4, use maximal proper module decomposition. The quotient is prime, locally transitive and strongly connected. It has at most five sites. No 4-site strong tournament is prime (see previous exact census). The three-site quotient is a directed triangle, and the possibilities for the other two block sizes are 1,3 or 2,2. For the five-site case, exact enumeration of all 1024 labeled tournaments checks every module and both neighborhoods of every vertex: exactly 24 prime locally transitive boards, all regular (the cyclic interval tournament on five sites). They are the 24 labeled copies of the same prime board.

The three configurations, with M fixed, contribute:

| quotient | choices | cross arcs fixed | probability |
|---|---:|---:|---:|
| C3[M,3,1] | 4·2 | 4s+3 | 2^{−4s} |
| C3[M,2,2] | 3·2 | 4s+4 | (3/8)2^{−4s} |
| C5[M,1,1,1,1] | 24 | 4s+6 | (3/8)2^{−4s} |

These events are disjoint. In each prime quotient any proper module spanning multiple quotient blocks would project to a module on those sites; if it spans the entire quotient but omits a vertex, the omitted vertex sees two selected other blocks oppositely. Thus every proper module is contained in a block (both cyclic quotients are strong and prime). The displayed giant block, uniquely largest, is therefore the maximum proper module. The first two giant shells are excluded.

The total per fixed M is (7/4)2^{−4s}. The remainder with giant size n−t, t>=5, is bounded using the same union bound as before, now splitting at t=n/10 to obtain O(n^5 2^{−9n/2+5}) followed by a quadratic exponent. The case without a giant has a quadratic exponent from the partition argument. Hence the remainder has the claimed smaller scale.

In the third shell, conditional weights of the three types are exactly 4/7,3/14,3/14. The first two shells have 2 and 1 cyclic-apex relative H1 sites, respectively. The third has 1 only for the 3,1 type; the 2,2 and C5 types have none. Thus the probability of H1=Z with no relative cyclic-apex observer has leading term (3/4)choose(n,4)2^{−4s}. This quantifies why the [root relative H1 test](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c) is asymptotically powerful yet not complete.

The H3 mutual-exclusion claim and the full high-degree distribution need additional homology arguments. The 3→5 transition here has the literal meaning of a change in prime quotient order, not merely a numerical analogy with the Petersen graph or the Platonic solids.
