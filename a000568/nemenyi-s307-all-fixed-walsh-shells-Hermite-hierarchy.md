# S307: all fixed Hamilton Walsh levels converge to one Hermite hierarchy

[Actual S307](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14) suggests the first two Hamming Krawtchouk coordinates recover independent Hamilton and triangle motion. In the independent-sign uniform full tournament, the actual leading hierarchy has a single Gaussian coordinate, not two independent ones. We extend the known quadratic and quartic limits to every fixed Walsh degree.

Let P_n=H/(n!/2^(n−1)) and let W_k be its homogeneous Walsh term of degree 2k, k≥1. Put Z_n=√(n/2)W_1. The [leading score CLT and even-forest coefficients](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give Z_n⇒N(0,1), and the [quartic fixed-level result](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) gives nW_2⇒Z²−1. For every fixed K the following joint limit holds:
  ((n/2)^(k/2) W_k)_(k=1)^K ⇒ (He_k(Z)/k!)_(k=1)^K,
where He_k are the probabilists' Hermite polynomials (He_0=1, He_1=z, He_(k+1)=z He_k−k He_(k−1)). More precisely each normalized shell differs from He_k(Z_n)/k! by a quantity tending to zero in probability. At degree six the limit of (n/2)^(3/2)W_3 is (Z³−3Z)/6.

## Dominant disjoint-wedge sector

Only even path forests occur in the full Hamilton Walsh expansion. A support of 2k edges in r nonempty even path components has coefficient magnitude 2^r/(n)_(2k); its sign is the product of the two-edge orientation signs from its decomposition into consecutive wedges. For fixed k, r<k uses exactly 2k+r≤3k−1 vertices; there are O_k(n^(3k−1)) such supports. Their total squared energy after multiplying by (n/2)^k is O_k(1/n). The sole dominant sector consists of k vertex-disjoint wedges.

Write Z_n=Σ_w Y_w, where each signed wedge monomial Y_w has coefficient magnitude a_n=√(n/2)·2/(n)_2=Θ(n^(-3/2)). Let U_k be the sum of products ∏_(w in F) Y_w over unordered k-sets of pairwise vertex-disjoint wedges, with U_0=1. On the dominant support the normalized coefficient differs from that of U_k by the common factor (n)_2^k/(n)_(2k)=1+O_k(1/n). The scaled squared norm of this sector stays O_k(1), from its O_k(n^3k) terms. Consequently
  (n/2)^(k/2) W_k−U_k →0 in L²
for fixed k.

## The Wick recurrence with controlled collisions

Multiply U_k by Z_n and sort the extra wedge w.
1. If w is vertex-disjoint from the existing k wedges, each (k+1)-set occurs k+1 times, giving (k+1)U_(k+1).
2. If w equals one of the existing wedges, cancellation leaves the remaining k−1 wedges. For each such set, the number of possible identical extra wedges disjoint from it equals (n−3(k−1))binom(n−3(k−1)−1,2), independent of their actual labels. Multiplying by a_n² gives 1+O_k(1/n). Thus this term is (1+O_k(1/n))U_(k−1).
3. If w intersects some earlier wedge but is not identical, the resulting remainder tends to zero in L². If there is no common edge, there are O_k(n^(3k+2)) labeled configurations (at least one vertex identification), the output Walsh support retains all used vertices, and a fixed output has at most O_k(1) preimages: only finitely many decompositions on its ≤3k+2 named vertices. Each coefficient product has magnitude O_k(n^(-3(k+1)/2)), so the squared norm is O_k(n^-1). If a common edge occurs, there can be only one (two would make w the identical wedge, or force two disjoint existing wedges to meet). At least two vertices are identified relative to k+1 independent wedges, so there are O_k(n^(3k+1)) configurations. Removing the common edge from the Walsh support can lose at most one vertex because the two other edges of the overlapping wedges touch a common edge endpoint. Thus any fixed resulting support has O_k(n) preimages, including the possible lost label. The squared norm again is O_k(n^(3k+1)·n·n^(-3(k+1)))=O_k(1/n). This uses literal union multiplicity, not independence of the wedge monomials.

We have proved
  Z_n U_k=(k+1)U_(k+1)+U_(k−1)+o_(L²)(1).
The U_j have bounded L² norms for each fixed j. Since U_0=1 and U_1=Z_n, induction using tightness of Z_n and the Hermite recurrence gives U_k−He_k(Z_n)/k!→0 in probability. Joint convergence follows, then the dominant-sector approximation transfers it to the normalized Walsh shells, as claimed.

## Meaning and scope
Triangle count is exactly an affine function of the squared centered score norm, hence precisely the degree-two coordinate plus a constant. The dominant fixed-degree Hamilton residuals after that coordinate are asymptotically nonlinear polynomials of the *same* normal variable, not independently tunable orthogonal geometric axes (Hermite orthogonality in L² is not probabilistic independence). This is a fixed-degree limit; it does not justify summing shells at growing k, a deterministic chart relationship, conditioning on regular scores, or a Krawtchouk identification in the class quotient. At regular scores the leading quadratic coordinate becomes constant and finite non-spectral theta effects need their own analysis.

Three archive lenses: [S307 Krawtchouk analogy](https://github.com/eliottcassidy2000/math/commit/37f0caf9fef85d55946c1e3346f972c35ba44c14), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [support-complement overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The actual Hermite recurrence prices both repeated wedges and overlap defects, rather than replacing a path-rich tournament by a one-dimensional deterministic projection.
