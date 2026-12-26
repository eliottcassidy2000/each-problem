# Transfer 1352 — all-permutation invariant cut/cycle factorization

Source https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92. Here Eulerian graph means all vertex degrees even over F2, distinct from Royle's orientation-character even graph.

For permutation g with k vertex cycles of sizes l_i, let q be number of unordered pair orbits. On g-fixed edge vectors the boundary image consists of all fixed vertex vectors with even total coordinate sum. In particular rank r=k-1 if at least one l_i is odd, and r=k if all l_i even. The number of fixed Eulerian graphs is 2^(q-r), for every n and every permutation.

Proof: coordinates on fixed vertex space are their constant values on cycles. An even cycle supplies its antipodal edge orbit, whose boundary is the indicator of that cycle. Between cycles of sizes a,b an edge orbit contributes b/gcd(a,b) mod 2 at the a-cycle and a/gcd(a,b) mod 2 at the b-cycle. Between any two odd cycles this gives their sum. These columns span precisely all coordinates on even cycles plus the even-parity subspace on odd cycles. Every edge vector has globally even boundary, proving equality and rank. This corrects any use of k-1 when all cycles are even; e.g. a single 4-cycle has q=2, rank1, two fixed Eulerian graphs. It does not require cut-cycle complementarity.

For n odd, cut and cycle spaces are direct complementary invariant subspaces. For n even the radical (cut intersect cycle) consists of cuts delta x with sum x_i=0 modulo the constant vector. Its g-fixed dimension has a separate three-case law:
* at least one odd vertex cycle: k-2;
* all cycles even and n divisible by 4: k;
* all cycles even and n=2 mod 4: k-1.
Indeed delta x fixed iff gx=x or gx=x+1. The latter has solutions iff all cycles even and every such solution has parity n/2 mod2. The former has k free cycle bits and one parity equation iff one odd cycle exists. Modulo the all-one vector removes one dimension. The second coset, when allowed and even, doubles the first count. Thus a nonzero radical can have zero invariant dimension; it is not a scalar proxy for the actual fixed cycle rank.

Exact replay: all 680 integer partitions of orders 3..15 were checked by F2 elimination on the columns described above. For the 292 even-order partitions, enumerate all binary vertex words, keep even-weight words with gx=x or gx=x+1, divide count by two, and recover the stated radical dimension. No assumption about automorphism parity beyond the explicit cycle lengths.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e — kind-pasteur-2026-03-14-S86: session close — Fibonacci interleaving = tournament even/odd, writhe = odd strand
- https://github.com/eliottcassidy2000/math/commit/c49fc6537bee425a54023a6bcd16f930a940f0ff — opus-2026-03-16-S90bn: Fibonacci-Lucas duality — {2,3,5}=Fibonacci primes, {7,11}=Lucas values, phi tries to be binary and fails
- https://github.com/eliottcassidy2000/math/commit/1371f69a727b16c39b0bfe73b21a07d24977ee40 — opus-2026-07-04-S69: reconcile THM-617 collision -- mac-mini-S41 independently derived the SAME orbit-covering/shift-pigeonhole theorem same session (strong convergence). Deferred my THM-617 to a convergence note pointing to mac-mini's canonical file; kept my ladder-verification additions. HYP-4084 updated.
Interleaved Fibonacci parity, Lucas values and orbit-covering shift are comparison registers; the present rank depends on every literal cycle, not the parity of the permutation alone. The peer's prime-p phase lift (https://github.com/eliottcassidy2000/each-problem/commit/2b81bface4c02cd297c4014c977021bd38d63420) likewise treats a nontrivial orbit sector as an actual local obstruction.
