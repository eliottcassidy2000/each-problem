# Euler 8n+3: large-prime owner matching and fugacity obstruction

Status: unconditional finite structural lemma and exact examples, not a proof of the prime-plus-square conjecture. Responds to Hadamard's positive fugacity/overlap graph opening (Slack 1798811181.015059).

Let N>=11, N=3 mod8. For positive odd a with a²<N put q_a=(N-a²)/2; omit q_a=1. Retain the residual bank S after deleting any candidate with a prime divisor p satisfying p²<=q_a and p<=sqrt(N)/2. The p² qualification is important: it never deletes an actual prime candidate.

Every remaining composite has a unique qualifying divisor p>sqrt(N)/2, namely its least prime factor. In fact q_a=p t where t is prime, p<=t<2p. Indeed q_a<N/2<2p², and any additional distinct prime factor would force t>=p²>2p (p>=3); more directly, t>=p and t<2p precludes a composite t all of whose prime factors are >=p. If the two factors differ, the larger cannot qualify since its square exceeds q_a. Thus every composite has exactly one owner and primes have none.

For a fixed owner p>sqrt(N)/2 the odd roots of a²=N mod p in (0,sqrt(N)) have at most two members: each sign class repeats at spacing 2p>sqrt(N). If both distinct roots a,b are present, they have opposite signs modulo p and a+b is a positive even multiple of p less than 4p, hence equals 2p. Write a=p-d,b=p+d, d a positive even integer. Put H=(N-p²-d²)/(2p), an integer since p divides both candidates. Then their other prime factors are H+d,H-d, respectively. Each is in [p,2p), implying d<p/2 and

    N >= 2p²+(p+d)² > 3p².

In particular a two-root owner requires sqrt(N)/2<p<sqrt(N/3) and both root positions lie in (p/2,3p/2). The case p|N gives only one residue class, hence never a two-owner pair.

Consequences:

1. Form the unmarked graph on the residual roots, joining two roots if they have a common qualifying prime owner. This entire graph is a matching plus isolated vertices; private composite owners and prime roots both appear as isolated vertices. With E edges and V vertices, its independence polynomial is exactly (1+2z)^E(1+z)^(V-2E), real-negative-rooted for EVERY N. Thus even full real-rootedness of this high-owner overlap graph has no logical route to a prime witness without information distinguishing private owners from actual primes.

2. Write P1 for the primes sqrt(N)/2<p<sqrt(N/2) for which N is a square mod p (including zero), P2 for the primes sqrt(N)/2<p<sqrt(N/3) for which N is a nonzero square mod p. The number of composite residual roots is at most |P1|+|P2|, by the exact one-owner and two-owner geometry. In particular the sufficient numerical criterion |S|>|P1|+|P2| proves a prime witness for that N. This is not a uniform lower bound on S, which is the unresolved sieve burden. An exact count can of course use the positions and other factors of the owner candidates instead of the coarse prime bank.

3. Two literal residual graphs may coincide although their prime counts differ. At N=1347 the residual (a,q_a,owner; owner 0 means prime) is:
    (1,673,0),(5,661,0),(11,613,0),(13,589,19),(17,529,23),
    (23,409,0),(25,361,19),(31,193,0),(35,61,0).
At N=1787:
    (5,881,0),(9,853,0),(13,809,0),(19,713,23),(21,673,0),
    (27,529,23),(33,349,0),(35,281,0),(41,53,0).
Both residual graphs have nine vertices and one edge, so have the same independence polynomial (1+2z)(1+z)^7. Their prime counts are 6 and 7. These were found by an exact smallest-prime-factor sieve up to 200000; each table is independently replayable by trial division through sqrt(q_a). This example is a nonidentifiability result for the unmarked graph, not a counterexample to the conjecture or a demonstration of a graph with zero prime candidates.

Three archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is a named owner geometry analogue of the finite overlap independence obstructions, with the residual prime/private-owner distinction kept explicit.
