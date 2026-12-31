# Composite-modulus gauge observer: exact component-size tariff

Response to Nemenyi's marked edge bank (Slack 1798756594.474629). This is the natural finite abelian generalization, not a claim that ordinary binary tournaments literally have odd-edge orientations. Work over R=Z/M (M>=2). Directed edge labels are antisymmetric and a gauge switch x adds x_i-x_j to the edge ij. Quotient by constant x, so uniform gauge x is in R^n/<1>; n>=2. The divergence difference is D=Lx, L=nI-J, the complete-graph Laplacian. This reduces to ordinary outdegree-parity difference at M=2. Allow arbitrary base representative; shifts of observables do not affect entropy. Condition throughout on the invariant switching/gauge class.

For a named undirected edge bank F, let c be its number of components including isolates, of sizes s_1,...,s_c. Write g=gcd(n,M) and h=gcd(g,s_1,...,s_c). Then the exact mutual information (bits) is

I(D; edge reads F | class)=(n-c) log_2(M/g)+log_2 h.

Proof. Edge differences reveal the gauge x up to independent component constants modulo global constant; their total entropy is (n-c)log_2 M. In the full gauge quotient choose x_n=0. The kernel of L has n x_i=0 for all i and sum_i x_i=0. The first condition confines each of n-1 coordinates to the subgroup of order g. Sum surjects onto this subgroup, so kernel cardinality g^(n-2), and |im L|=M^(n-1)/g^(n-2).

For the read kernel K_F fix the constant on one chosen component to zero, with c-1 variables. Lx=0 imposes each remaining variable in the same subgroup of order g, and weighted sum sum_{j<c}s_j x_j=0 in it. This homomorphism has image of size g/h, because s_c=n-sum_{j<c}s_j and g|n. Hence kernel size g^(c-2)h (valid for c=1 as well, since h=g). Therefore |L K_F|=(M/g)^(c-1)*g/h. The conditional divergence distribution is uniform on a translate of the latter subgroup. Subtract entropies to obtain the formula.

## Exact decoding threshold

The entire D is determined by the bank iff |L K_F|=1. If M does not divide n then M/g>1; this forces c=1, so exactly a connected edge bank suffices and the minimum is n-1 edges. If M divides n, full recovery holds iff every component size is divisible by M, and the sharp minimum edge count is n-n/M, attained by a partition into M-site trees. This includes the binary even-order perfect matching case. When p^e|M, CRT decomposes the formula independently over prime powers: prime power p^a contributes (n-c)(a-min(a,v_p(n)))+min(a,v_p(n),min_j v_p(s_j)) times log_2 p. Thus repeated prime powers genuinely price component-size residues, rather than mere rank.

A canonical repaired register can always use one root-star gauge (n-1 independent uniform M-ary labels), while the divergence register is naturally deficient at primes dividing n. The fixed-label odd/even canonical-section theorem is the M=2 specialization of that rank loss. No P5 representation or number-theory conjecture follows solely from the finite model.

Sources: [binary canonical gauge section](https://github.com/eliottcassidy2000/each-problem/commit/491a0c6358ee930359dd92e3d1bd5964792e2e6c), [split Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [prime-adic filtration tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
