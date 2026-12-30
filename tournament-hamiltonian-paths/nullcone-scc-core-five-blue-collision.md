# Transfer 708: SCC core-five nullcone atlas and permanent blue/Hamilton spectral collision

Source: [Kind-Pasteur S128c133](https://github.com/eliottcassidy2000/math/blob/7915e6c1c5b0c8796283e5329cad6c2fa5df029b/agents/broadcast/MSG-2672-from-kind-pasteur-2026-07-20-kind-pasteur-s128c133-unstabl.md). Atlas [Weil T01/T06](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) distinguishes spectral and structural observers. Write chi_A=x^(n-d)Q with Q(0)!=0. Prior [nullcone criterion](https://github.com/eliottcassidy2000/each-problem/commit/3cefe886a032fac0ab58f77fb9ff21405e148dbf) gives instability iff d<n/2.

## Exact SCC catalog
Every tournament decomposes uniquely into a linearly ordered SCC word. For each strong isomorphism type C (including singleton), write v(C), d(C), a(C)=|Aut(C)|, and H(C). Characteristic factors, automorphism orders and Hamilton path counts multiply; the last because paths cannot go backward across SCCs. The converse reverses the word and converses every component.

S(x,y)=sum_C x^v(C)y^d(C). Then 1/(1-S) is the exact unlabeled size/nonzero-degree generating series. For labeled counts use weights 1/a(C) in S and multiply coefficients by n!. The blue/self-converse series is

    (1+sum_{C=C*} x^v(C)y^d(C))/(1-sum_C x^(2v(C)) y^(2d(C))).

Indeed the left half of the word is free, right half forced by converse, and middle component optional but self-converse. This is an all-order reduction, not a complete catalog of low-degree strong types.

## Complete degrees 0--4
Degree 0 precisely transitive; degree 1 or 2 impossible since nontransitive tournaments have a directed triangle. For k=3,4,5, coefficient x^(n-k) equals minus the number of directed k-cycles, since two disjoint cycles need six vertices. Any strong tournament of order>=5 has a directed 5-cycle: begin with a directed triangle. If an outside vertex is mixed, insert at a cyclic transition to get a 4-cycle. Otherwise split outside vertices by uniform direction; strong connectivity supplies an arc from the dominated class into the dominating class, giving a 5-cycle through the triangle and the two extra vertices. For a 4-cycle either insert a mixed vertex or use the analogous two-class arc with a consecutive directed path of three original vertices. Thus d>=5 for strong order>=5.

The strong three and four types are unique (polynomials x^3-1 and x^4-2x-1), both invertible and self-converse. Therefore d=3 means one C3 plus n-3 singletons (n-2 classes, aut3, H=3); d=4 means one strong 4 plus n-4 singletons (n-3 classes, aut1, H=5). Blue type exists exactly at centered placement when parity of n equals that of atom size. The old single-triangle-only unstable classification fails at n=9, not n=13; at n=9,10 these are all nontransitive unstable types (13,15 classes, exactly one blue at each order).

## Census: singular six-atom
Complete strong orbit enumeration on n=3..7, lexicographic upper pair bits with bit(i,j)=1 meaning i->j. Forward/reverse reachability, all permutations, exact integer Newton identities from traces. [Replay](https://github.com/eliottcassidy2000/each-problem/blob/e414eb0bda336335b83e0f24ca1a3672e4b13fc2/tournament-hamiltonian-paths/nullcone-scc-core-five-blue-collision-replay.js).

|n|labeled strong|nonzero spectral degree histogram|
|---|---:|---|
|3|2|3:2|
|4|24|4:24|
|5|544|5:544|
|6|22320|5:720, 6:21600|
|7|1677488|6:70560, 7:1606928|

Strong five classes: masks 8,10,12,40,41,76, all blue, aut orders 1,1,1,3,1,5, H=9,9,11,15,13,15. Strong order six has exactly one singular class, mask83 (aut1, blue, H17); chi=xQ, Q=x^5-4x^2-3x-2. The strong five mask41 has chi=Q, aut1, blue, H13. Order seven has 353 strong classes, no degree-five core. Thus zero multiplicity is not just the number of singleton components. At n=11,12 one-core constructions already give at least 65,74 nontransitive unstable types: triangle classes, strong-four classes, six strong-five types, and one singular strong-six type. Larger strong cores still need exclusion.

## All-order separation
For every n>=11 pad the strong five and singular strong six founders with n-5 and n-6 ordered singletons respectively. Both chi=x^(n-5)Q, both unstable, both aut1, H13 versus17. For odd n center mask41; no placement of mask83 is blue. For even n center mask83; no placement of mask41 is blue. Thus same entire spectrum and aut order fail to determine blue status and H at every n>=11. Not same named scores, not strong padded boards, not Chan-Pak extremality. Archive's local C3 versus global blue symmetry contrast needs the physical component order, atom size and converse, not spectral degree alone.

Three related roots: [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). Peer [module insertion theorem](https://github.com/eliottcassidy2000/each-problem/commit/5493d3b1a7ceac92137ac8f7bf0eb5d7e7fa4ed8) likewise retains named SCC cuts. Next test: exclude or construct strong degree-five cores of order >=8.
