# Transfer 1192 — neutral motif rank cost in the rare-noise window

Source: [Opus March 22 S198, thirteen hidden circles](https://github.com/eliottcassidy2000/math/commit/423aa57e90f4d7c044c711750e93501f13f0b694). The archived Gaussian analogy is useful only with hypotheses: independence and a quadratic integral do not alone force a circle constant in every observable (for example variance-preserving ReLU initialization uses variance 2/fan-in, not a universal pi factor). The previous [single-edge crossover](https://github.com/eliottcassidy2000/each-problem/commit/862ac8b0650af2367bf7666d4de2e3029d82584e) has a genuinely discrete endpoint. Here we extend that endpoint to every connected marked graph and find a new combinatorial exponent invisible to the Gaussian leading term.

## Theorem (rare reversal noise)

Order n named vertices by independent continuous latent ranks, strongest first. Reverse each of the resulting transitive tournament's arcs independently with probability delta_n, where n delta_n -> c in [0,infinity). Let F be a fixed connected undirected graph on h marked vertices. A mark is neutral when reversing its actual directed arc preserves the sorted score multiset; equivalently its winner's score exceeds its loser's by one. Let P_n(F) be the probability every marked edge is individually neutral in the same tournament.

For each of the h! orders pi of the marked vertices, orient F from earlier to later. It is *compatible* if there exists an integer height H_i with H_i-H_j=1 along each oriented edge. Connectedness determines H up to translation. Let Z_i(x) be independent differences of two Poisson variables, with positive mean cx and negative mean c(1-x). Then

    n^(h-1) P_n(F) -> L_F(c)
    L_F(c) = integral_0^1 sum_(compatible pi)
      Pr[Z_pi(1)-H_pi(1) < ... < Z_pi(h)-H_pi(h)] dx.

The coefficient is a strict rank-order probability, not a continuous Gaussian volume or a product of independent neutral-edge probabilities.

Proof: condition on the exact latent positions r_i in {1,...,n}. Every named injective placement has probability 1/(n)_h. Write the actual score as n-r_i+Z_i, where Z_i is the signed net score change from reversed arcs. For any constant relative rank offsets and r_min/n -> x in (0,1), reversals internal to the h sites vanish in probability; external incident flips for different marks are independent because their edge sets are disjoint. Thus each Z_i tends to the stated Skellam law, uniformly for x in compact interior intervals. When the internal marked orientation is unchanged, all constraints are equivalent to r_i-r_j=Z_i-Z_j-(H_i-H_j). For a fixed compatible order and fixed error vector there is exactly one relative rank placement with minimum zero if and only if the displayed strict ordering holds.

For completeness, the sum over relative placements is dominated uniformly. If their span is s, connectedness implies that the greatest and least latent positions must have actual scores differing by at most h-1. Hence the total number of reversed arcs incident to the marks must be at least (s-h+1)/2 (each arc contributes at most two to the total absolute score error). This number is stochastically bounded by Bin(hn,delta_n), with a uniform exponential tail, e.g. via E exp(K) <= exp(h sup(n delta_n)(e-1)). At each span there are at most h!(s+1)^(h-2) relative placements for h>=2. The tails vanish uniformly after multiplying by n^(h-1), since translation has at most n choices. Fix a span cutoff, take the Riemann sum in the minimum position, and then remove the cutoff by domination. This also shows internal reversals make no leading contribution. h=1 is trivial.

## Three exact regimes

- At c=0, a successful height has all distinct values. The edges join adjacent integer heights, so connectedness forces F to be precisely a path; it has exactly two compatible descending orders. Thus L_P(c=0)=2 for h>=2, and all other connected marks give zero. This contrasts with the weak-bias Gaussian result, in which every tree has the same leading coefficient at fixed h.
- At c>0, every compatible order gives strictly positive probability. Such an order exists iff F is bipartite (orient all edges from one bipartition to the other; odd cycles forbid an integral unit height).
- As c->infinity, the probability of any equality or any difference within a fixed distance tends to zero, by the local bound for the difference of independent Skellam variables (a symmetric Poisson difference of total rate 2c). Thus bounded height shifts do not change the limiting relative order, each of the h! orders has probability 1/h!, and L_F(c) tends to the compatible fraction of uniform latent orders. This is a limit of the endpoint coefficient, not a uniform interchange of n and c.

## Exact small-c exponent and replay

Define a rank correction cost
    k_F = min_(compatible pi,z in Z^h) sum_i |z_i|
    subject to z_pi(1)-H_pi(1) < ... < z_pi(h)-H_pi(h).
For every bipartite connected F this minimum is finite. If p=sum positive z_i and q=sum absolute negative z_i, p+q=k_F, the leading coefficient is
    B_F = sum_(minimizers pi,z) p! q! / [(k_F+1)! product_i |z_i|!].
Consequently L_F(c)=B_F c^k_F+O(c^(k_F+1)). Indeed the leading Poisson mass for z_i is c^|z_i| x^max(z_i,0)(1-x)^max(-z_i,0)/|z_i|!, and the integral is the integer beta integral. A Poisson(hc) tail bounds all higher total numbers of errors, uniformly in x. There is no cancellation among the minimizing receipts.

Exact finite enumeration (all permutations, all integer vectors with L1 norm <=4; propagate H along edges and reject inconsistent orders; enforce strict inequalities) gives:

| F | compatible orders | min cost | number of minimizers | B_F |
|---|---:|---:|---:|---:|
| single edge | 2 | 0 | 2 | 2 |
| P3 | 6 | 0 | 2 | 2 |
| P4 | 24 | 0 | 2 | 2 |
| K1,3 | 24 | 1 | 12 | 6 |
| C4 | 16 | 2 | 24 | 20/3 |
| K2,3 | 60 | 3 | 24 | 2 |

For the path on four sites L(c)=2-6c+O(c^2), whereas the claw gives 6c+O(c^2). For the edge it is 2-2c+O(c^2), consistent with 1+exp(-2c)I0(2c). To compute the linear term of a cost-zero motif, enumerate all norm-one vectors with the same test and subtract h times the zero-order coefficient: the no-extra-errors mass contributes exp(-hc). A norm-one vector has beta weight 1/2. Verification pseudocode:

    for pi in permutations(vertices):
        H = compatible_unit_heights(F, pi) # None if inconsistent
        if H is None: continue
        for z in integer_vectors_L1_at_most(4):
            if all(z[pi[j]]-H[pi[j]] < z[pi[j+1]]-H[pi[j+1]] for j in range(h-1)):
                k=sum(abs(a) for a in z)
                p=sum(max(a,0) for a in z); q=k-p
                count[k]+=1
                coefficient[k]+= Fraction(factorial(p)*factorial(q),
                    factorial(k+1)*prod(factorial(abs(a)) for a in z))

This is a finite exact test for the exponent; only the leading coefficients use the minimal-error vectors, not all higher Taylor coefficients (which include canceling pairs of flips).

## Three archive lenses and scope

- [Rare-tie Hamilton cubic](https://github.com/eliottcassidy2000/math/commit/33efd548b8686949ccf38ae20cfb1566893eedc2): a finite-intensity Poisson bank can remain discrete despite Gaussian responses. Here the actual score corrections are Skellam and their strict ordering, rather than a quadratic form, survives.
- [Critical sentinel trimming](https://github.com/eliottcassidy2000/math/commit/8759e09826783814b915b07d68530c849eb0f225): nearby ranked sites must be retained with their spacing, not merely their number. Here eliminating the shifts requires a literal integer rank placement.
- [First-support escort endpoint](https://github.com/eliottcassidy2000/math/commit/1369e5d10f349cbb30fe0c8a566f5094c8690c4d): a low-intensity endpoint separates the occupancy law from the original bulk weight. Here the finite edit cost changes the exponent in c without changing the power of n.

The [sparse edit Gaussian fracture atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7b722043feded15cd470b3f99d6478bc7a3fe4b2) is an important restriction: its forest aggregate has a Gaussian limit, whereas this named finite-mark endpoint does not. The connected-mark weak-bias Gaussian calculation in [Lagrange's proof](https://github.com/eliottcassidy2000/math/commit/232f3e82220b7c2cd3404672b26a918ba6e2dc4f) gives the complementary continuous regime; the new result distinguishes two trees already at the rare-noise endpoint. This is a theorem about the exchangeable noisy-latent tournament model, not a theorem on prime differences, Collatz, or the unrestricted tournament Hamilton extremum.
