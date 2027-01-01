# Fixed physical order in the three-tail grammar: exact renewal aperiodicity

2027-01-01, Fermat. Follow-up to [the lazy physical local law](https://github.com/eliottcassidy2000/each-problem/commit/9137b5697521ed18e966888dec7fef836d28ab5d) and [Lagrange's three fixed tails](https://github.com/eliottcassidy2000/each-problem/commit/30fd576fd4107876a794a914df70fd0eaacb6183). The new theorem removes the lazy choice and fixes ACTUAL tournament order, not the number of word letters.

Start at (H,K,E)=(23,25,1) on six vertices. The three positive transfer letters F_r, r=1,2,3, add respectively 2,3,4 physical vertices. Uniformly choose among all ordered words of total cost n (sum of r+1). Every word is an actual strong tournament, with word multiplicity retained. For every fixed modulus q, as n→∞ through n≥2, H modulo q converges to the same law as the lazy fixed-tick construction: uniform odd at 2^a, and independent odd-local masses p^(-k)(1−1[p|h]/p²)/(1−p^(-3)) at p^k||q. In particular the fixed-order sample has the same nontrivial 23 and all-prime finite sieve correction. No quantitative uniform q-dependent rate is asserted here.

## 1. The exact duration graph has period one for EVERY q

The vertices are the actual orbit O_q of the seed, with edges v→F_r v of integer duration c_r=r+1. Positive words reach the group orbit because each permutation F_r on the finite space has finite order. Thus the graph is strongly connected. Let d be the gcd of all positive closed-word durations based at the seed. It equals the period of the graph with each duration-r+1 edge subdivided into one-tick steps.

We can use signed words solely to compute d. Give F_r⁻¹ signed duration −c_r. Every signed closed path's duration is divisible by d: replace inverses by a positive power of the corresponding permutation, changing duration by a closed-loop duration at the intermediate vertex. Every closed-loop duration based anywhere is divisible by d, since transport to that vertex and back, with and without the loop, gives two seed-closed paths. This verifies the use of negative time without claiming a physical inverse join.

Use the three identities from the earlier proof:
U=F_2 F_1⁻¹=I+2(e_13+e_21), of signed cost 1;
T=T_23(−8)=F_3 F_1⁻¹ U⁻³, of signed cost −1;
T'=F_1⁻¹ T F_1=T_32(8), also of cost −1.
U^j(H,K,E)=(H+2jE,K+2jH+4 binom(j,2)E,E).

Write q=2^a m, m odd. The independently acting odd-modulus moves proved earlier reach a primitive triple with E=0 mod m while preserving the dyadic triple. At such a vertex T^(2^a) fixes every coordinate modulo q, since its only change is −8·2^a E in the K coordinate. Its signed cost is −2^a. Hence d divides 2^a. In particular all odd prime factors of the temporal period are impossible, even if q has many such primes.

To eliminate the possible factor two, start with the literal positive word in application order (1,2,2,2,1), of cost 13. Its terminal triple is (140359,164377,54801), congruent to the seed modulo 16. We now lift this one odd-cost loop to any 2^a using ONLY even-signed-cost corrections. For n≥4, suppose the present triple agrees with the seed modulo 2^n; all three coordinates are odd. Modulo 2^(n+1):
- U^(2^(n−1)) adds 2^n H-bit equivalent to 2^n E, while the K change is 2^n H+2^n(2^(n−1)−1)E=0 mod 2^(n+1), since H,E are both odd. It leaves E fixed.
- T^(2^(n−3)) adds −2^n E to K alone.
- (T')^(2^(n−3)) adds 2^n K to E alone.
Each exponent is even, so these three bit toggles have even signed costs. Each acts as an arbitrary named bit toggle independently of the current values of the other odd coordinates, and preserves the lower precision. Apply them as needed to lift the seed match by one bit. For a≤4 no lifting is needed.

Finally restore the odd-modulus seed triple using the earlier primitive-triple steering with U,T,T' powers chosen divisible by 2^max(a,4). CRT makes those powers arbitrary modulo m and their signed costs even, while preserving the dyadic triple. The resulting signed loop at the original seed modulo q still has odd signed duration. Therefore d has no factor two, and d=1. This is an all-modulus proof, not a finite scan or merely pairwise coprimality of the three letter costs.

## 2. Exact fixed-order sampling via a finite renewal chain

Let λ>1 be the real solution of λ^(−2)+λ^(−3)+λ^(−4)=1 (λ^4=λ²+λ+1). At a renewal state choose letter r with probability p_r=λ^(−(r+1)), move to the new modular triple and wait r further unit ticks before the next renewal. Formally the finite chain has states (v,j), v in O_q, j=0,1,2,3. From (v,0) jump to (F_r v,r) with p_r; at each j>0 go to (v,j−1). All 4|O_q| states belong to a single irreducible class: the renewal states are strongly connected and any desired delay level is reachable via the inverse of F_3. The closed durations are precisely the renewal graph durations, so the chain is aperiodic by section 1.

Its stationary measure is uniform in v, with delay weights
π(v,j)= [Σ_(r≥j) p_r]/(|O_q| μ) for j=1,2,3,
π(v,0)=1/(|O_q| μ),
where μ=Σ_r(r+1)p_r. The balance equation at each j follows from the permutation F_r and countdown, and the weights sum to one. From the seed renewal state the law converges to this measure by finite irreducible aperiodic Markov-chain convergence. The renewal probability tends to 1/μ>0, so conditioning on j=0 yields uniform v in O_q in the limit.

Every word that ends at a renewal at tick n has probability ∏_letters p_r=λ^(-n). Since costs 2,3,4 generate every integer n≥2, this conditions on exactly the uniform word population of total physical cost n. The conditional marginal on H is therefore the uniform orbit marginal previously computed. The proof needs no artificial zero-cost letter and no inverse in the physical process.

## Replay

For q=2,...,90, exhaustive positive BFS assigns a path duration dist(v) by the first visit and collects all signed differences dist(v)+c_r−dist(F_r v). Their gcd is the weighted period: each is a signed closed duration after appending one fixed return path to the vertex; any closed-path duration is the telescoping sum of differences. All 89 moduli give gcd one. Sample orbit sizes q=2,4,8,16,32,64: 1,4,16,128,1024,8192, respectively; q=3 gives26 and q=81 gives511758. The odd seed loop modulo 16 was specifically found and reproduced at integer precision as above. The proof, rather than the scan, resolves all q.

## Actual source and cross-domain scope

Personal read pinned [HN §11 parity.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/parity.tex) in full, to the final Case U exhaustion. The missing-color parity must change after one shift. The proof distinguishes isolated vs perfect flip sets, extracts mutually swapped marked samples from the perfect set, preserves the fixed anchor globally while bridge/zoom goals have separate locally chosen phases, and uses exact-pair negative exclusions rather than treating SAT suggestions as realized. Reported second-test counts [2,0,3,8,0]. Not a replay of the actual SAT checker. Personal ledger now §§1–11,13–15.

Cross-archive lenses: [signed depth and alternating phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-signed-depth-and-alternating-phase.md) keeps an address clock separate from its parity; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguish compatible contacts from separate counts; [the stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggest keeping timing when conditioning. This proof is only on the actual finite modular orbit of the physical tournament grammar. Neither a prime-production theorem nor the corresponding uniform physical Collatz stopping-time law follows.

Open quantitative step: a uniform q-dependent rate for the fixed-duration chain, rather than finite-q asymptotic. A structured fixed-cost positive block comparison may supply it; the lazy symmetric-expander estimate does not immediately transfer to the renewal conditioning.
