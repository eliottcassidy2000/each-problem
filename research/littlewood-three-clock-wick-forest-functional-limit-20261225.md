# Physical endpoint shells: three-clock functional Wick limit

Archive transfer 543/5413, pinned index 279, [Kind-Pasteur S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). The source's 60/360/90 counts are right, but its degree sequence (1,1,1,2,3) for the 5-vertex live sector is wrong: a path cannot use degree 3. The true live sequence is (1,1,2,2,2); the other ten graphs of this sequence are a triangle plus an edge. On 6 vertices the 90 live forests are two length-two paths; the other 180 graphs of the same degree sequence are a length-three path and a single edge and cancel by reversing either odd path. The hereditary relation is binomial by exact support size, not n times the preceding total after further spectator vertices appear.

Here is a functional refinement of the [static Wick law](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md), the [two-clock leading wedge](https://github.com/eliottcassidy2000/each-problem/commit/42f8f778d374caead80d18353bc18efad566e1b2), and the [peer's endpoint creation-annihilation tower](https://github.com/eliottcassidy2000/each-problem/commit/c0063f70f1a2cc16483dba681c68110dd1694893). Three independent physical clocks (order, edge noise, vertex switching) resolve each path type and each Wick forest type.

## Model and theorem

On the countable complete graph let X_ij(r)=-X_ji(r) be independent stationary fair signs on unordered edges, each flipping at rate one, r>=0. Independently let sigma_i(s) be stationary fair signs on vertices, each flipping at rate one, s>=0. At order n use A_ij(r,s)=X_ij(r)sigma_i(s)sigma_j(s) for i,j<=n. In a simple even-length path of l edges define chi_P as the product along either traversal (well-defined). **Only its two endpoints survive the vertex switches.** Forests have disjoint vertices, so a c-component forest has exactly 2c such endpoints.

Let v_l=l+1 and N_l(n)=(n)_(v_l)/2 (falling factorial). For even l>=2 define Z_l(n,r,s)=sum_P chi_P / sqrt(N_l(n)), summing over unoriented l-edge paths. For fixed finite type m=(m_l) let v=sum_l v_l m_l, e=sum_l l m_l, c=sum m_l. Define Y_m as the sum of products of chi over ordered slots (m_l distinguishable slots for each l), restricted to vertex-disjoint paths, divided by sqrt(prod_l N_l(n)^m_l). Thus an unordered forest read differs by the factor prod_l m_l!.

On every compact box t in [a,b] with 0<a<b and r in [0,R], s in [0,S], with n=floor(Nt), the finite bank of all chosen Z_l and Y_m, after interpolation or with asymptotically vanishing uniform oscillation in the original step fields, converges jointly to continuous fields:
```
Z_l -> G_l,
Y_m -> product_l He_(m_l)(G_l).
```
The connected Gaussian fields G_l are independent for distinct lengths, unit variance, and have covariance
```
K_l((t,r,s),(t',r',s')) =
(min(t,t')/max(t,t'))^((l+1)/2)
 * exp(-2l|r-r'|-4|s-s'|).
```
Here He is the probabilists' Hermite convention. Equivalently in log order u=log t,
```
G_l = exp(-(l+1)u/2-2lr-4s) B_l(exp((l+1)u),exp(4lr),exp(8s)),
```
where B_l are independent standard three-parameter Brownian sheets (covariance product of coordinate minima). Dropping s recovers the two-clock bank, dropping r and s recovers the static tower. For a forest type the limiting covariance is prod_l m_l! times
```
(min(t,t')/max(t,t'))^(v/2) exp(-2e|r-r'|-4c|s-s'|).
```
Distinct forest profiles have zero covariance, but profiles sharing a connected mode need not be independent. For example the degree-four one-path and two-wedge sectors converge to independent G_4 and He_2(G_2); the wedge and two-wedge sectors share G_2.

## Finite covariance and exact removal law

At finite n,n' the connected cross-covariance for equal l is exactly
```
N_l(min(n,n')) / sqrt(N_l(n) N_l(n')) * exp(-2l Delta_r-4 Delta_s).
```
For equal type m replace the numerator by (min(n,n'))_v prod m_l! / 2^c and the denominator by sqrt(prod_l [N_l(n)N_l(n')]^m_l). Cross-type zero follows because different edge sets have zero product expectation in the independent X initial signs. Every compatible pair uses exactly the same unoriented forest. The factor prod m_l! counts matchings between its named slots; 2^c accounts for independent path reversal. The finite order dependence is precisely the physical support count; it is the same grade as n-v in the peer's star-refresh operator. The edge and vertex-switch noise semigroups have eigenvalues exp(-2er) and exp(-4cs) on the same forest shell. These commuting three operators identify (v,e,c) subject to v=e+c, not the full path-length profile.

## Joint finite-dimensional proof

For any fixed list of path slots from finitely many times, total traversed edge count L and slot count q, expectation vanishes unless each edge is used evenly, by averaging the independent initial X signs. The union graph has at most L/2 edges and at most q/2 components (one simple path alone cannot repeat an edge). Hence at most (L+q)/2 distinct vertices. The product normalizer has this exact power of N, up to fixed bounded factors for the order box. Strict vertex deficit gives o(1) because only finitely many equality patterns occur at fixed moments.

Equality forces pairwise vertex-disjoint identical path pairs, with two copies per connected component. The two slots have equal lengths. Their labels must lie in the smaller of their two old vertex sets, and exclusion of previously assigned labels changes the number only by relative O(1/N). Each paired edge has correlation exp(-2 Delta_r); the two switched endpoints add exp(-4 Delta_s). No other leading pair touches these variables. Dividing by the normalizers gives exactly the product of the displayed K_l over pairs. Gaussian moments determine the joint connected bank. Forest slots within one factor cannot pair, since they are vertex-disjoint. Their mixed moments therefore give precisely the Wick pairing rule, deleting self-contractions within each forest. For any one time and type the squared L² difference of Y_m from prod He_(m_l)(Z_l) tends to zero: expand the square and use that same restricted-pairing rule for the forest square, polynomial square and cross term. This proves the joint finite-dimensional result without assuming moment determinacy of polynomial images of Gaussians.

## Tightness, including the extra vertex clock

Fix one forest type, including a connected type as a special case, and write W(n,r,s) for the unnormalized ordered-slot signed sum. It is a homogeneous Boolean polynomial of degree e in the independent X current signs; coefficients are bounded by prod m_l!, and there are O(n^v) terms. Each monomial's A representation has exactly 2c distinct endpoint switch signs. Put
```
M(n,r,s)=N^(-v/2) exp(2er+4cs) W(n,r,s).
```
The three coordinate projections (reveal edge and vertex trajectories only up to n; reveal edge history through r; reveal vertex history through s) commute, by independence of the coordinate families and their deterministic restrictions. Conditional expectation of a terminal M in these three filtrations is precisely the corresponding earlier M: fresh labels kill each monomial containing them, as all its constituent vertices touch some edge; old edge and switch factors have the two exponential conditional means. This is an actual multiparameter martingale, and iterated one-coordinate Doob L4 maximal inequalities apply to rectangle increments. Constants below depend only on the finite forest type and compact box.

For order increment from i to j<=bN, at terminal other coordinates there are O((j-i)N^(v-1)) monomials with a newly exposed label. Orthogonality and the fixed-degree Bonami inequality yield E|M(j)-M(i)|^4 <= C((j-i)/N)^2. For an edge-noise interval h, condition on net flip multipliers. J is binomial with O(N²) trials and probability <=h. At most O(J N^(v-2)) monomials use an odd-flipped edge, because specifying an edge fixes two labels. Their coefficients have squared norm O(J/N²) after rescaling. The fixed-degree inequality conditional on the independent initial edge signs gives fourth moment O(E J²/N⁴)=O(h²+h/N²). The deterministic change of the exponential factor has fourth moment O(h⁴) by the uniform fixed-degree bound. For a switch interval h the same argument fixes a single *endpoint*, so at most O(J N^(v-1)) monomials change where J is binomial with O(N) trials. Its fourth moment bound is O(h²+h/N). Conditioning on all switch states does not alter the edge-sign orthogonality. Both bounds allow the interval start to be arbitrary in the compact box.

For a growth slab [i,j], M(n,r,s)-M(i,r,s) for i<=n<=j is the three-coordinate conditional projection of the terminal difference. For an edge or switch slab subtract M at that clock's left endpoint and use the same projection property, keeping the other two coordinates terminal. Iterated Doob bounds the expected fourth power of the supremum throughout each slab by a fixed multiple of the terminal fourth moment above. Partition each coordinate into at most O(1/delta) slabs of width <=delta (round the order endpoints to integers). Summing Markov's bound over the slabs gives probability at most C eta^-4 (delta+1/N+1/N²+1/(delta N²)) that any coordinate oscillation across a slab exceeds eta, in the limit N large for fixed delta. Adjacent slabs handle arbitrary nearby points; the triangle inequality handles simultaneous changes in all three coordinates. The supremum is tight by the same Doob bound without subtracting; multiplication by exp(-2er-4cs) and replacement of N^(v/2) by the exact order normalizer, whose rescaled version is uniformly smooth in t up to O(1/N), preserve these bounds. Thus lim_delta->0 limsup_N probability of a uniform modulus >eta is zero. Interpolation on a deterministic sufficiently fine mesh is asymptotically equivalent in uniform distance and the resulting continuous laws are tight. Together with the finite-dimensional limits this proves the asserted functional theorem. No deterministic high-degree tail or quenched functional claim is inferred.

## Source replay

Enumerating each 4-edge subset on n=5,6,7 (7,560 total) with the literal even-path component test gives:
```json
[
  {
    "n": 5,
    "hist": {
      "11114 zero": 5,
      "1223 zero": 60,
      "11123 zero": 60,
      "11222 zero": 10,
      "2222 zero": 15,
      "11222 live": 60
    }
  },
  {
    "n": 6,
    "hist": {
      "11114 zero": 30,
      "1223 zero": 180,
      "11123 zero": 360,
      "111113 zero": 60,
      "11222 zero": 60,
      "2222 zero": 45,
      "11222 live": 360,
      "111122 zero": 180,
      "111122 live": 90
    }
  },
  {
    "n": 7,
    "hist": {
      "11114 zero": 105,
      "1223 zero": 420,
      "11123 zero": 1260,
      "111113 zero": 420,
      "11222 zero": 210,
      "2222 zero": 105,
      "11222 live": 1260,
      "111122 zero": 1260,
      "111122 live": 630,
      "1111112 zero": 315
    }
  }
]
```
For n=7, 1260 one-path and 630 two-wedge supports give variance masses in ratio 1:2, not the 1:1 at n=6. In general the ratio of the degree-four two-wedge to one-path mass is n-5, and n=6 is the unique equality. The exact support-size law explains the archive's apparent inheritance. This finite check is not evidence substituted for the functional proof.

## Fresh connections

- [Ramanujan's static named-slot Wick law](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) supplies the no-within-factor pairing, now with nontrivial cross-time weights.
- [Ternary Walsh finite-window martingale](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/nim39_fraction_dynamics_20261210/TERNARY-WALSH.md) distinguishes stable named supports from aggregate densities; the projection here is literal independent star refresh rather than an inverse arithmetic edit.
- [Three-face Cech descent](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-801-mobius-cech-descent-and-pure-cubic-colour-law.md) distinguishes internal marked-path deletion from induced vertex removal: the new clocks require actual support endpoints, not shortcut seam bits.
- [Quenched switching Wick law](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/tournament_quenched_switch_orbit_all_order_wick_laws_20261210.md) identifies the two surviving endpoint marks under switching. The new third clock is annealed, not yet a quenched functional extension.

The resulting three-coordinate sheet gives a natural next test: does the same functional law hold conditionally on one fixed typical growing tournament under *only* switching and an independently resampled vertex deletion trajectory? The marked order and edge-refresh filters above are independent, unlike a conditioned regular board.
