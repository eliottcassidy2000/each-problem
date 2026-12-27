# Degree four survives fixed named scores, with sharp step 32 near regularity

Let S be the skew sign matrix, s=S1, and t=Ss. Use the [path-cube normalization](https://github.com/eliottcassidy2000/each-problem/commit/79d4a03a2dc1b651a70261a483b2178f400e99a4), G(z)=(1−z)^(n−1) F((1+z)/(1−z)). For n≥5, the quartic factorial coordinate Q=[z⁴]G/(n−4)! has variation on any fixed named score class exactly equal to the variation of

    −||t||² + 2∑_i s_i² t_i.

Degree two is determined by s. Thus degree four is already visible at fixed scores in general, although it vanishes as a difference on the regular class.

For even n≥6 and near-regular named scores s_i∈{−1,1}, the quartic differences are multiples of 32, and 32 is attained at every such order on a pair of strong tournaments with identical named scores. This is a statement about the projected fourth coordinate, not the full lattice or all score classes.

## Derivation

Let P be the sum of products along all ordered simple four-edge paths, and D the sum over unordered pairs of disjoint unoriented two-edge paths (wedges). The Walsh path-forest rule gives Q=P+4D. Write W_I for the signed sum of unoriented wedges having support containing I, and W=W_empty. Inclusion–exclusion for the two supports gives

    2D = W² −∑_u W_u² +∑_{u<v}W_uv² −∑_{u<v<w} W_uvw².

With s fixed, W is fixed. Directly summing over wedge centers gives

    W_u = 3(n−1)/2 − s_u²/2 + t_u,
    W_uv = 2 + S_uv(s_v−s_u) + (S²)_uv.

On a triple W_uvw is 3 for a directed triangle and −1 otherwise, so its squared total is score-determined (the triangle count is binom(n,3)−∑ binom(outdegree,2)). We write ≡ for equality modulo a function of n and the named s. Since ∑t_u=−||s||², the singleton part of 4D satisfies

    −2∑ W_u² ≡ −2||t||²+2∑ s_u²t_u.

For the pair part, ∑_(u≠v) S_uv(s_v−s_u)(S²)_uv=0 by the zero diagonal of S³; ∑_uv (S²)_uv=−||s||². Thus 2∑_(u<v) W_uv² ≡ tr S⁴.

To compute P, hold the two inner neighbors b,d of the middle vertex c fixed in a path a,b,c,d,e. Write z=S_bd, x=S_bc, y=S_cd, and T=(S²)_bd. Sum the endpoints a,e outside {b,c,d} and remove their diagonal a=e. Including the two central signs, the result for that c is

    xy[(-s_b+z)(s_d+z)−T]+(-s_b+z)x+(s_d+z)y+2.

Now sum over c≠b,d and then over b≠d. The second and third terms depend only on the scores after this summation, since ∑_c x=s_b−z and ∑_c y=−s_d−z. In the first term ∑_c xy=T; the mixed cubic trace term vanishes as above; the quadratic term contributes −tr S⁴ up to a fixed diagonal term; and −∑ s_b s_d(S²)_bd ≡ ||t||². Thus P≡||t||²−tr S⁴, proving the claim.

## Sharp near-regular integer step and strong padding

Take s_i=±1. Then ∑ s_i²t_i=∑t_i is fixed. Let h=n/2 be the number of +1 scores. From t_i=2∑_(s_j=1)S_ij−s_i, all t_i are congruent to 2h+1 modulo 4, for either sign of s_i. Write them as t_i=ρ+4u_i with a fixed representative ρ. The sum of the u_i is fixed because the sum of t_i is fixed. Differences of ||t||² are therefore 16 times differences of ∑u_i², divisible by 32 since u_i²≡u_i mod 2.

At order six use out-neighbor masks [48,33,3,7,14,28] and [48,9,3,37,14,22], related by reversing the triangle on 1,3,5. Both are strong and have s=(-1,-1,-1,1,1,1). Their t vectors are (3,-1,-5,-5,-1,3) and (3,-1,-5,-1,-1,-1), squared norms 70 and 38. Hence the quartic difference is 32.

To add two vertices, choose a balanced ±1 vector ε on the old vertices with ε_3=ε_5. The old-to-new sign columns are ε and −ε in both tournaments; point the edge from the first new vertex to the second. Each old score stays fixed and the appended scores are +1,−1. Both new vertices have incoming and outgoing arcs to the old strong core. The old t entries acquire the common increment 2ε, the new t entries agree across the boards, and the old difference is supported on 3 and 5 with opposite entries. Thus the squared-norm difference remains 32, and the construction iterates.

Independent exact signed path and wedge enumeration checked the fixed-score formula on 733, 4,000 and 25,445 same-score comparisons at orders 5, 6 and 7 respectively. This extends the [regular quartic cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17), uses the same named score-current norm as the [five-cycle irregularity correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), and distinguishes the near-regular fourth coordinate from the [degree-six theta obstruction on regular boards](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613).
