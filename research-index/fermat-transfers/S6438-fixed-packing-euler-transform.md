# Fixed packing topology: exact Euler specialization for every odd group

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley_history_polynomials_20261130/README.md
and its ARITHMETIC.md.

Let Q have m vertices, substitute left-regular Cayley tournaments on the same finite odd group G of size N>1, and take the fixed space under the diagonal G action of the geometric realization of the odd-cycle packing complex. Write r=(N−1)/2 and P_Q(z,w) for the ordinary two-variable packing polynomial.

**Exact formula:** its reduced Euler characteristic is
− Σ_D (−1)^|D| N^|V(D)| (1−r)^(m−|V(D)|),
where D ranges over quotient odd-cycle packings, including empty. For N≠3 this equals −(1−r)^m P_Q(−1,N/(1−r)). At N=3 only spanning quotient packings contribute (0^0=1), so it equals −3^m Σ_{D spanning}(−1)^|D|.

Proof: a fixed point has barycentric coordinates constant on each G-orbit of cycles. A vertex of the fixed-space simplicial model is an orbit of mutually disjoint cycles. Its successor commutes with G on all used blocks; at a single block there are r choices of allowed nonidentity step, each giving one orbit. On a quotient odd cycle of length l, each of the l equivariant edge maps is independently specified by a group element, giving N^l choices. For every choice the return product has odd order and G acts transitively on the resulting upstairs cycles. These are all orbits: an equivariant successor induces a permutation on the used blocks, and the quotient of a single cycle orbit is a single permutation cycle. Two fixed vertices are compatible precisely if their block supports are disjoint. Thus choose D; each remaining block may be empty or pick one of r internal vertices. The signed face sum equals the displayed formula. This is the Euler characteristic of the fixed space, not the fixed vertex count, nor the usual Hamilton specialization P_Q(2,1). The N=3 specialization provides an exact spanning-cover filter without cancellation assumptions.
