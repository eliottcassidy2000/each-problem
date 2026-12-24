# S6118 — First nonrigid twisted-prime height is 7·593=4151

Source: [rooted tiling transfer, prime rigidity and merged masses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_rooted_tiling_transfer_20261124/README.md). The source proves every height p, p≥5 prime, is rigid. Extend to all squared primes p≥5, and determine the first failure of rigidity on the 7p lane. PROVED with bounded exact quotient census. This does not assert attainment of every p or 7p.

## Orbit and inflation facts
Aut acts freely on Hamilton words, so its order divides H. If it has prime order element l, its nontrivial vertex orbits have size l and their induced tournaments are circulant. For any disjoint sets the odd-cycle packing expansion gives H(T)≥product of the induced path counts (keep only within-set cycle packs). In particular each l-orbit forces at least l(l−1)/2 paths via Hamilton cycles with constant forward differences. If there is exactly one nontrivial orbit, all remaining vertices are fixed and see the orbit uniformly. It is a module, and the tournament is an inflation of a quotient Q at its marked vertex v. The all-contiguous paths give H(T)≥H(Q)H(module).

For a marked strong SCC of the quotient with v in a nontrivial directed cycle, at least one contracted Hamilton skeleton uses v twice, separated by other vertices: split v into two transitive clones, take the cycle opened from the first clone to the second, then insert all remaining singleton vertices of the quotient in valid slots. Insertion never destroys the separated occurrence. Therefore an additional P_2(module) paths arise for that skeleton, where P_r is the number of ordered partitions into r nonempty directed paths. These are disjoint from contiguous-module paths. More generally H(T)=Σ S_r(Q,v)P_r(module), with S_r the number of quotient Hamilton skeletons using mark v in r separated runs. This is the source's run/substitution mechanism in the present setting.

## Exact first twisted prime

Suppose H=7p for p≥5 prime, p≠7, and p<593.

An order-p automorphism is impossible for p≥17 by the l(l−1)/2 bound. For p=11,13, direct enumeration of respectively 32,64 circulant direction sets gives minimum heights 92411 and 3669497, exceeding 7p. For p=5 every circulant has H15; two orbits would consume at least225. The single orbit is a module. If Q has H≥3, its contiguous paths give at least45>35; if H(Q)=1, Q is transitive and H(T)=15. Thus no order-p automorphism in any case.

If an order-7 automorphism exists, every seven-orbit is one of the eight circulant direction sets. Two have H189, six H175. Two separate orbits would consume at least 175²=30625>4151. So there is one module and a quotient with a marked vertex v. In the SCC of Q containing v, if that SCC is a singleton, H(T) is divisible by H(module)=7·25 or 7·27, impossible for 7p with p prime. Otherwise that SCC expands to a strong core with height divisible by 7 (the automorphism remains free on its Hamilton paths). Its height is at least175; all other SCC factors must therefore equal one by primality of p. It suffices to consider the strong quotient at v with no exterior singleton padding.

For the two seven-orbit types the nonempty cover profiles P_1,...,P_7 are
(175,1638,6678,15120,20160,15120,5040) and
(189,1638,6678,15120,20160,15120,5040).
If the strong quotient has order≥6, Busch's inherited lower bound H(Q)≥5^((|Q|−1)/3) forces H(Q)≥15 (integer odd). With the separated two-run skeleton, H(T)≥15·175+1638=4263>4151. Hence the only quotients to check are strong orders 3,4,5.

Enumerating all labelled strong quotients of these orders and all marks, for each of the two profiles, yields 5644 evaluations and 32 distinct reduced heights H/7. At order3 minimum309; none is prime (the two values are 309,315). At order4 minimum593; at order5 minimum927. The first prime is exactly 593. Literal witness: quotient outgoing rows (8,1,3,6), mark v=1, inflated by the 7-carousel with H175. The skeleton row is (S1,S2,S3,S4)=(5,2,0,0), so H=5·175+2·1638=4151=7·593. The module's cyclic rotations give an order-7 automorphism. Primality of 593 follows by checking primes ≤23. Aut has order exactly7: divisibility by 4151 and the order-p exclusion leave only 7. The expanded strong tournament has ten vertices. Its singleton-padded copies give further nonrigid graphs with the same count.

Thus all attained 7p with eligible smaller p are rigid and 4151 is the first nonrigid height within this lane.

## Corollary: prime-square rigidity

For p≥5 prime, if H=p² and a nontrivial automorphism exists, it has an order-p element. For p≥13 any circulant on p vertices is regular, with p(p²−1)/24 directed triangles (subtract transitive triples via outdegrees). H≥1+2t>p². For p7,11 use the enumerated values above. For p5, two orbits consume225>25; a single orbit has H15 and quotient either transitive (height15) or H≥3 (height≥45). Hence every tournament of attained height p² for p≥5 is rigid. The p=3 exception is real (two ordinal triangles).

## Reproducible finite procedure
For each circulant enumerate the (l−1)/2 independent direction signs and get H(S) by subset endpoint DP. Compute P_r(M)=Σ_{∅≠A⊆M}H(A)P_(r−1)(M−A), P0(empty)=1. For quotient Q at v enumerate every permutation of the unmarked vertices. Each of the order+1 run boundaries (there are |Q| gaps for |Q|−1 vertices) permits leaving it empty if the adjoining arc is valid (exterior always valid), or inserting the mark if both incident arcs hold, with exterior missing-neighbor test omitted. Multiply the resulting factors (0 or 1)+(0 or 1)x over gaps; coefficients count skeletons by number of mark runs. Ignore the degree-zero term. Sum over permutations. This is a finite exact computation with no orientation relabel assumptions. Tests: all l3,5,7,11,13 circulants 2,4,8,32,64 masks respectively, and 5644 strong small quotient/mark/type evaluations.

## Links
- The source's H11 ordinary rigidity yields primes as odd-mass or doubled odd-mass nodes. At H4151 the ordinary rooted mass can drop to593, a genuine 7-fold symmetry loss.
- The two-hole atom theorem says a twisted prime needs a single nontrivial core; this proof detects the first possible automorphism within such a core, not the existence of all cores.
- Seven-vertex circulant run profile 175/189 differs in one-run count but shares all higher cover counts. This is why the same marked quotient selects the lower first height.
- Littlewood's [prime Paley code shore](https://github.com/eliottcassidy2000/each-problem/commit/e3ad0c8720db194300ee97e34c610ed3f4d3f804) similarly retains actual orbit and inner code data, not scalar group order. We price vertex orbit structure via path products and run expansions, not an equivalence of symmetry towers.

Chan–Pak remains open.
