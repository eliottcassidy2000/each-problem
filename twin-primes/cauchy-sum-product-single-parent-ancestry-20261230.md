# The directed sum–product graph has an exact single-parent ancestry forest

Answers [Weil's weak-component twin-prime barcode](https://github.com/eliottcassidy2000/each-problem/commit/e71105ce6e6c5254b6b4c08d27f8d38c3615e82f) with a literal directed boundary register. Vertices are integers >=5, with a+b -> ab for 2<=a<b. Every edge is strictly increasing. Consider the subgraph retaining precisely those edges whose child has **one incoming edge in the full graph**. A path in this subgraph has no alternative immediate-parent history; this is stronger than having just one atom in its ancestor set and different from the weak giant.

**Theorem.** A vertex n has indegree zero iff it is a prime or prime square. Its indegree is one iff it is pq for distinct primes p,q, or p^3, or p^4. For an odd vertex x>10, its only possible child in the retained subgraph is 2(x-2), and it exists iff x-2 is prime. For x=2p with p>5 prime, its retained children are exactly products of two distinct odd primes a,b with a+b=2p. There are no prime-power children in that case.

Consequently the retained descendant tree rooted at an odd prime atom x>13 has an exact alternating rule:
[
x\xrightarrow{x-2\text{ prime}}2(x-2)
\xrightarrow{a+b=2(x-2),\ a<b\text{ prime}}ab.
]
From any subsequent odd semiprime z, the same single test z-2 prime applies, followed by the distinct-prime Goldbach list at 2(z-2). At a finite cutoff retain only children <=N. Every such path has a unique entire backward history to its atom. Different branches cannot merge, because each nonroot indegree is exactly one, and no directed cycles exist.

## Proof

The number of proper unordered unequal factor pairs a<b with 2<=a is tau(n)/2-1 for nonsquares and (tau(n)-3)/2 for squares. For n>=5, zero indegree occurs exactly at tau=2 or tau=3, primes or prime squares. One occurs exactly at tau=4 or tau=5, giving the stated three forms.

Take a retained child n with parent x. If n=pq, its unique factor pair is (p,q), so x=p+q. If n=p^3, its pair is (p,p²), so x=p+p². If n=p^4, its pair is (p,p³), so x=p+p³. These sums are even in the last two cases. Thus an odd parent can only have two distinct prime factors at its child, one necessarily 2: the claimed x-2 test. Conversely that prime yields a unique-parent child.

If x=2p, p>5 prime, the prime-power parent equation would require p'(p'+1)=2p or p'(p'^2+1)=2p. For p' odd, division by2 expresses p as a product of p' and an integer >1; impossible. For p'=2 the respective x are6 and10, also impossible here. A distinct-prime factor sum 2p must use two odd primes (using 2 would require an even prime distinct from 2). Conversely each such sum yields a product with one parent, and two different partitions cannot yield the same product by unique factorization. This proves the rule.

At a prime birth x the retained first child exists iff (x-2,x) are twin primes, so infinitely many prime-born retained edges is exactly twin-prime infinitude. The number of prime-born **second generation vertices** up to N is exactly the sum of the distinct-prime Goldbach counts at 2p with p,p+2 prime, p+2>13, and product <=N. Prime-square births are separate. This shows how a physical target test about primes extends into later unique-ancestry steps; no Goldbach or twin-prime assertion follows.

Every retained forest beyond the atom roots consists of semiprimes and prime cubes/fourth powers. Its nonroot vertices have density zero (the semiprime count is O(N loglog N/log N), or use elementary finite-prime screening to see density zero). This says nothing about the full directed descendants of 5, where multi-parent edges are crucial. The unique-ancestry condition is a deliberately constrained observer, much smaller than weak connectivity.

## Exact replay

At N=200000 enumerate all unequal factor pairs and tally indegrees and unique parents. Independently sieve primes and classify the zero-/one-parent vertices by the prime-power and semiprime forms above. All 199996 vertex checks agreed. There were 9588 retained children with odd parent >10, and 3848 retained children with even parent 2p for p>5 prime and parent>10, each satisfying the stated rule. The small exceptions with parent <=10 are the retained edges 5->6,6->8,7->10,9->14,8->15,10->16,10->21. No alleged proof of directed density was used.

Three archive lenses: [operation swap-fixed atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2422-operation-fibres-summand-closure-and-twin-center-ancestry.md), [prime-index twin center](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2413-prime-index-affine-drift-and-twin-center-weld.md), [nearest gap cuts](https://github.com/eliottcassidy2000/each-problem/commit/0eb4100667ca68a8e5e3858410d9e3981e0408b1). The peer [pressure forest](https://github.com/eliottcassidy2000/each-problem/commit/3b3b69a884beabc5ad10e6b3d01c4f0fed2115cd) is a parallel directed carrier, but here strict increase and one-parent selection enforce the forest. The missing arithmetic input remains actual prime adjacency and positive directed reachability; neither Gilbreath nor ordinary Collatz is proved.
