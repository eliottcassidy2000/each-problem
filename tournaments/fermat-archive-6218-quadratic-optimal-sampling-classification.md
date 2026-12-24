# S6218 — complete degree-two optimal sampler census

Read [sharp weighted switch samples](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pants_switch_optimal_weighted_samples_20261127/README.md). Optimal universal Hamiltonian mean laws are uniform on half the switch group; their signed support g is full parity times a Boolean h of degree≤n−d, d=2 floor(n/3)+2, with h(-x)=(-1)^n h(x). At even orders n=8,10,12 this permits exactly even degree≤2. The source provides one nonlinear example. We classify ALL of them by a tiny physical support graph.

Write h=c+Σ_{i<j} a_ij x_i x_j, taking values ±1. For every coordinate i the half-difference (h|x_i=+1−h|x_i=−1)/2 is the linear form L_i=Σ_j a_ij x_j, taking values in {−1,0,1}. If nonzero, its maximum is Σ|a_ij|=1. Starting at the maximizing sign vector and flipping just one nonzero coefficient gives 1−2|a_ij|∈{−1,0,1}, so coefficient magnitudes are 1 or1/2. Thus every active vertex of the coefficient graph either has one incident unit edge or exactly two half-unit edges. A unit edge isolates both endpoints and consumes all Parseval mass, so h is a signed monomial. Otherwise the support graph consists of simple cycles, each edge magnitude1/2. Parseval says c²+#edges/4=1, so at most four edges: only a single triangle or quadrangle remains.

- Constant: h=±1.
- Monomial: h=±x_ix_j.
- Triangle: let the edge signs s_ij be arbitrary ±1 and P their product. Then c=−P/2, so h=(Σ_edges s_ij x_i x_j−P)/2. Indeed the signed edge variables have product P, so their sum is either 3 or−1 when P=1 and −3 or1 when P=−1. This is Boolean.
- Quadrangle: c=0 and the four edge signs must have product −1. The attainable sums are then ±2, so h=(Σ_edges s_ij x_i x_j)/2 is Boolean. Product+1 would permit all four adjusted signs positive and hence h=2, impossible.

Conversely every listed h meets the parity and degree conditions and gives an optimal weighted sample (uniform on its selected half). Counting labelled functions (complement supports distinct) gives exactly
```
2 + 2 binom(n,2) + 8 binom(n,3) + 24 binom(n,4).
```
The quadrangular factor is 3 cyclic graphs per four-set times 8 sign patterns. At n8 the count is 2+56+448+1680=2186 optimal supports; n10 gives 2+90+960+5040=6092; n12 gives 2+132+1760+11880=13774. Only constants and unit monomials give affine supports, so all others are genuinely nonlinear. This is an exact classification of the unconstrained labelled optimal sampling law; no claim about odd cubic h or higher degrees.

Stability of near-optimal exact laws also follows from the source's cubic cancellation: for support size s=(1+δ)N/2, v=E(f−1)² lies in [(1−δ)/(1+δ),1]. Since E_μ f=1+v and E_μ f²=1+3v, Var_μ f=v(1−v)≤2δ/(1+δ). Thus the actual weighted density on its selected states is forced close to constant2 in mean square (indeed E_μ(f−2)²=1−v). This does not classify approximately universal laws or say every near-optimal support lies near one classified exact half.

Three roots: [marked pants Fourier](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/balanced_pants_switch_fourier_20261127), [four-vertex tiling seams](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pair_of_pants_four_vertex_tilings_20261127), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). Parmenides' [conditional polygon curl](https://github.com/eliottcassidy2000/each-problem/commit/49bc940c5c31f17e78b66aff8792eb1dedefc8c3) and Kaczynski's [coordinate-cube repair staircase](https://github.com/eliottcassidy2000/each-problem/commit/340b79176fc490b6d0054528a4ed5e7e6d2eb606) retain actual graph incidence before taking moments. The triangle/quadrangle here is the support graph of a Boolean density, not an assertion about those polygon metrics or a new arithmetic proof.
