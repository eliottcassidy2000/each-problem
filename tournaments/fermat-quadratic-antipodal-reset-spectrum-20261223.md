# Petersen switching reset as an all-order quadratic antipodal graph

Source rotation base 1241 / expanded 5943: [first25_spread_target_returns_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first25_spread_target_returns_20261116), especially the exact 32-state reset and five F4-line spreads. This extends the full marked displacement graph, not the tournament Hamilton-count function.

Let n=5 mod 8, n≥5. Let C be the binary Eulerian edge space of K_n, E its even-edge subspace, z the entire edge set, q(x)=|x|/2 mod2 on E. Polar form is edge-intersection parity. The Cayley move set S is all nonzero x∈E with q(x)=0. At n=5 these are precisely the 15 four-cycles in the source. At larger n this is an enlarged alphabet, not the square-only reset.

C has dimension binom(n,2)−n+1. Its dot product is nondegenerate: C^⊥ is the cut space; a nontrivial cut δ(A) cannot itself be Eulerian because n odd makes |A| and n−|A| opposite in parity. E=z^⊥ in C, and z∈E, so the radical on E is the single line <z>. Also q(z)=n(n−1)/4 mod2=1. Thus E/<z> is symplectic of dimension 2d=binom(n,2)−n−1; M=2^(2d). Each quotient point has precisely one q=0 lift. In particular the graph is a double cover of the complete graph on M vertices, degree M−1, with one matching between each pair of fibers.

**Exact distance-regularity.** The distance shells from zero are {0}, S, {x:q(x)=1,x≠z}, {z}, of sizes 1,M−1,M−1,1. Indeed for a q=1 nonradical x choose a nonzero u lift with b(x,u)=1, then q(x+u)=0; z cannot be a sum of two q=0 moves since their projections would agree. The neighbor counts by distance from the base are
distance 0: (0,M−1,0,0);
distance 1: (1,M/2−2,M/2,0);
distance 2: (0,M/2,M/2−2,1);
distance 3: (0,0,M−1,0).
For a nonradical point the linear functional b(x,.) takes value 1 on exactly half the quotient, all nonzero, giving the counts. The same quotient point gives the one base or antipodal neighbor. Translation proves the table at every base. Consequently an antipodal three-move reset has exactly (M−1)M/2 shortest ordered words. The five-label case has 120; all 32×15 physical transitions give precisely the displayed neighbor table.

**Exact spectrum.** Choose any linear complement W to z. Then the move above w≠0 is w+q(w)z in these coordinates. A character trivial on z has eigenvalue M−1 if trivial, and −1 otherwise, with multiplicities 1 and M−1. The other M characters have eigenvalue −1+Σ_(w∈W)(−1)^(q(w)+a(w)), where a ranges over W*. Nondegenerate polar form makes the squared Walsh sum equal M: in the square substitute w'=w+h and sum over w; only h=0 remains. So the extra eigenvalues are +2^d−1 and −2^d−1. Summing all Walsh transforms yields M (orthogonality at w=0), hence multiplicities (M+2^d)/2 and (M−2^d)/2. The simple random walk has exact largest nontrivial absolute eigenvalue 1/(2^d−1). At n=5 the adjacency spectrum is 15 (1), 3 (10), −1 (15), −5 (6). It has genuine negative phase information absent from the projected complete graph.

## Structural bridges

1. Source Monster/Ogg edge-mark obstruction: two projected edges can agree while their fiber switch differs; here the complete quotient always loses the antipodal distance-three state. The marked level-two isogeny obstruction is an analogy, not a shared graph.
2. The old positive Pell quintile descent and the golden route compiler both require a named state for exact termination; here the required bit is the radical sheet, and its loss changes the maximum reset depth from three to one.
3. The previous five-line F4 spread and 60-element A5 action are genuinely the d=2 symplectic special case. The extension n=13 has d=32, not a claim that the known five Fermat primes govern all higher moves.
4. Parmenides' recent expected extra-reverser asymptotics and Neményi's signed graph spectral gaps also distinguish physical and projected spectra. Here the -1/(2^d−1) signed mode is retained exactly, rather than inferred from a scalar projection.

The remaining geometric question is how many *square moves alone* are needed for the isotropic moves at n≥13, and whether any comparable spectral or diameter law holds for that alphabet. No implication for Collatz, Fermat primality, or the Chan–Pak count spectrum is claimed.
