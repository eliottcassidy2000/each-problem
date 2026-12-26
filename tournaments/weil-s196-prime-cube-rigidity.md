# Prime-cube Hamilton counts are rigid, and higher p-symmetry has a logarithmic orbit budget

Transfer 396/5415, S196. Source [Hamilton-path orbit mass and rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md) proves prime and prime-square rigidity for p>=5, using odd-cycle collections and induced cyclic orbits. This extends to every prime cube.

**Theorem.** If H(T)=p³ with prime p>=5, then Aut(T) is trivial.

Proof. Since the action on Hamilton vertex words is free, |Aut(T)| divides H(T). A nontrivial group supplies an order-p automorphism, and every orbit of length p induces a transitive cyclic-action tournament R (vertex-transitive, not a transitive acyclic tournament). The archive owes induced product monotonicity to the positive odd-cycle collection formula.

For p>=11 we can avoid a large orbit census. R is regular. Its triangle count c=p(p²-1)/24, and vertex-transitivity makes the number of triangles through each vertex tau=3c/p=(p²-1)/8. A named triangle meets at most 3(tau-1) other triangles, so it has at least c-3tau+2 disjoint triangle partners. Ordered partner counting gives at least c(c-3tau+2)/2 unordered disjoint pairs. The positive OCF terms from empty, one triangle, and two disjoint triangles therefore give

    H(R) >= 1+2c+2c(c-3tau+2)
          =1+2c(c-3tau+3).

At p=11 this is 1431>1331. At p>=13 even the leading subterm 2p*tau²(p-9)/9 exceeds p³: its ratio to p³ is 2*tau²(p-9)/(9p²), increasing for p>9 and already >1 at13. Thus H(T)>=H(R)>p³.

For p=5, every cyclic 5-orbit has H=15 and ordered two-nonempty-path cover count F2=90 (all four connection sets, independently replayed). Two orbits would force H(T)>=225>125, so exactly one orbit M exists and every other vertex is fixed by this automorphism. Hence M is a module. If M is a whole SCC, 15 divides H(T), impossible. Otherwise the strongly connected quotient of its containing SCC has a directed triangle through the collapsed M. This expands to M->a->b->M with exact H=3*15+90=135>125, by the inherited one/two-run path decomposition. Contradiction.

For p=7 the independent orbit bank gives H=175 or189 and F2=1638. Two orbits force H(T)>=175²>343. The sole orbit M is a module exactly as above; its H cannot divide 343, so its containing SCC must include a quotient triangle, whose expansion has H>=3*175+1638=2163>343. Contradiction. All cases prove rigidity. No assumption about general spectrum coverage enters.

## Higher prime-power symmetry budget

Suppose H(T)=p^k for prime p>=5 and |Aut(T)|=p^r, with r possibly zero. Consider the full p-group action on vertices. Its orbit sizes are p^a; each orbit is vertex-transitive regular and, if nontrivial, strongly connected (its ordered SCC decomposition cannot move under a transitive action). The classical strong-tournament lower bound H(C)>=5^((|C|-1)/3), inherited from [Busch as cited in S193](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/prime_induction/PROOF.md), and induced product monotonicity give

    log_5 H(T) >= (1/3) sum_O (|O|-1).

The action is faithful and embeds in the product of symmetric groups on its orbits; for |O|=p^a, v_p(|O|!)=(|O|-1)/(p-1) by Legendre's formula. Therefore

    (p-1)r <= sum_O(|O|-1) <= 3k log_5 p,
    r <= floor(3k log_5(p)/(p-1)).

This is a quantitative orbit-size budget at any prime power (the rare p=3 stratum is not claimed rigid). Also a nontrivial p-symmetry implies H(T)>=5^((p-1)/3), so for every fixed k sufficiently large primes yield rigid p^k. The bound on r does not assert attainability or decide all exponents.

## Replay and connections

For p=5 and7 enumerate all 2^((p-1)/2) connection sets and compute H on every subset by exact endpoint DP; F2=sum over nonempty proper subsets A of H(A)H(R-A). All four p5 sets return (15,90); six p7 return (175,1638), two (189,1638). No arbitrary p-cycle census is claimed at larger primes because the two-triangle bound suffices.

Archive lenses: S193 prime atoms, S191 fixed-count class polynomial (here every p³ class adds n! labelled realizations), S190 cycle-overlap parity. Peer [local heat conductor classification](https://github.com/eliottcassidy2000/each-problem/commit/4f0590d5a11d984d004f7a76a57ffacf0ba5e798) concerns a different local symmetry read; the present restriction is actual Aut(T), not converse or a spectral surrogate. Prime-cube rigidity does not prove existence of an H=p³ tournament, nor reconstruct the A000568 total.
