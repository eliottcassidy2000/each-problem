# Erdős #1111: sharp parameter window for the ordered-block proof method

Dec 30, 2026. Read Adam McKenna's [proof.md](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md), building on Liu–Meng, arXiv:2611.24735. The unrestricted El-Zahar–Erdős problem has already been disproved; this source lowers the small side from six to four. Its c=4 case remains open. This is an extension of its random construction, not a new c=4 disproof.

**Theorem (parameter compression).** Fix r>=2, g>=4, 0<epsilon<=1/2 and lambda>2+1/epsilon. There are arbitrarily large r-partite graphs H with independent blocks of n vertices, having the source's deterministic properties with exponents (a,b,c) instead of (8,1/3,1/4), and with
  |E(W_X)| < (1+epsilon)|X| for every nonempty X.
The block parameters need increase only by the lambda-th power, not the 36th power. After deleting at most sqrt(n) vertices we obtain girth >=g, chromatic number **exactly r**, and every anticomplete pair has a side of chromatic number at most four. For any lambda>4 an epsilon<=1/2 satisfying the hypothesis exists. For lambda=5 take a=13/4,b=9/10,c=27/40, epsilon=1/2, theta=5/16.

## Proof

Choose a>1+1/epsilon and b<1 positive with lambda*b>a+1. Choose a/lambda<c<b-1/lambda and 1/a<theta<epsilon/(1+epsilon). Parameters D_e grow by lambda-th powers in the source's order; take D_min arbitrarily large depending on the fixed margins and r. Write t_e=nD_e^-a and s_e=nD_e^-b. For all e<f,
  s_f<t_e, and r*n*D_f^-c <=t_e,
by lambda*b>a and lambda*c>a (increase D_min to absorb r). In the source's deterministic proof, every use of the original exponents is through just these two inequalities. The weak-piece condition gives average degree less than 2+2epsilon<=3, so every induced subset has a vertex of degree at most two, hence is 3-colourable. The source's independent late portion still gives the fourth colour. Thus it suffices to prove the three probability estimates, keeping all named block indices.

Use edges independently with probability D_e/n.

(L) If a pair has no edges across two subsets of size >=s_e, it has none across subsets of size ceil(s_e). Their number is at most exp(2nD^-b(1+b log D)+o(n)), with D constant as n tends to infinity. The failure exponent is at most n[2D^-b(1+b log D)-D^(1-2b)]+o(n), strictly negative for D sufficiently large because b<1. The exact rounding terms are o(n). This improves the source's 4^n entropy bound and is essential to b near one.

(S) For X of size m, N=rn, a weak pair with smaller part u and larger v has expected edges Duv/n. Since u<=nD^-a and u<=m,
  D*u/n <= D^(1-a theta)*(m/n)^(1-theta).
Summing the larger parts v over block pairs bounds the mean by
  D_min^(-delta) r^(2-theta) m (m/N)^(1-theta),
where delta=a theta-1>0. Choose D_min so the prefactor, after multiplying by e/(1+epsilon), is at most C=1/(4e). For q=ceil((1+epsilon)m), the factorial-moment union bound gives
  P(|E(W_X)|>=q) <= [ C (m/N)^(1-theta) ]^((1+epsilon)m).
Union over at most (eN/m)^m sets gives
  (e C^(1+epsilon))^m (m/N)^(gamma m), gamma=(1+epsilon)(1-theta)-1>0.
Split at sqrt(N) as in the source: the first sum is O(N^(-gamma/2)); the second is a geometric tail. So (S_epsilon) holds with probability tending to one.

(N) For i<x<y let E=D_iy,D=D_xy<=E^(1/lambda). For U⊆V_y of size <=nE^-b, edges to V_x have mean <=n E^(1/lambda-b). Let q be the least integer >nE^-c. The tail base e*mu/q <= e E^(-eta), eta=b-c-1/lambda>0, hence at most E^(-eta/2) for E large. For fixed maximal U this gives exp(-eta/2*n E^-c log E). The number of maximal U has log at most n E^-b(1+b log E)+o(n). Since b>c this is smaller than half the negative term for sufficiently large E. Union over the fixed r^3 triples proves (N). The number of short cycles has bounded expectation because the D's are fixed, so with probability tending to one there are at most sqrt(n).

Finally alpha(H) <= n+(r-1)nD_min^-b by (L), since at most one independent-set block can have size >=nD_min^-b. Choose (r-1)^2 D_min^-b <1/2. After the girth deletion, (r-1)alpha(G)<(r-1/2)n<rn-sqrt(n)<=|V(G)| for n>4. Hence chi(G)>=r, while the block partition gives chi(G)<=r.

## Reading the boundary

The open c=4 problem is NOT a consequence of these improvements. A weak graph with |E(Y)|<(1+epsilon)|Y| can still contain an odd cycle for every epsilon>0. Taking epsilon close to zero only gives near-forest density, not bipartiteness. The simultaneous threshold in this particular entropy proof is lambda>2+1/epsilon: its strict inequalities require a>1+1/epsilon and lambda*b>a+1 with b<1. This is a boundary of this parameter argument, not a necessity for arbitrary constructions. The new flexibility shrinks parameter heights while allowing a controlled near-forest weak structure.

Connections to earlier repo: [disjoint four-clique seams](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/hadamard_erdos151_disjoint_four_clique_seams_through39_20261212.md) retains actual named nonneighbors; [omission rational shore density](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/heraclitus-erdos-omission-rational-shore-exception-density.md) distinguishes the two shore coordinates; [signed structural disk budget](https://github.com/eliottcassidy2000/each-problem/commit/56a00f71674aaf02345ed6ecb2c15f35fdfbb0bc) gives Parmenides's explicit witness bound for the original parameters. These are different guards, not equivalent problems.
