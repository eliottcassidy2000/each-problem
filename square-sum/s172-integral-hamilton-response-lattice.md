# Complete integral lattice of one-arrival Hamilton responses (S172 extension)

Source: [S172 squares](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/squares/NOTE.md), which gives rational rank D=n(n+1)/2 for n>=3. The integral index, all characteristic ranks, and Smith factors follow here.

Use its E_i endpoint counts and K_ij=K_ji ordered two-piece cover counts, one coordinate per unordered pair. Let L be the Z-span of coefficient records (E,K) of *all* labelled undirected simple graphs on [n]. Then exactly
    L = {(E,K) in Z^D : sum_i E_i even, sum_(i<j) K_ij even}.
In particular index 4; Smith invariant factors 1^(D-2),2,2.

Necessity: sum E is the oriented Hamilton count, even by reversal for n>=3. Sum K equals the number of partitions into two unordered oriented nonempty paths. To see the bijection in counting, each partition gives two orders of its paths, producing one term in the ordered-port sum; switching and reversing pairs pairs the two ordered-port counts K_ij=K_ji. Equivalently sum K = half the number of ordered oriented covers. Every unordered unoriented two-piece cover has at least one nonsingleton and gives 2 or 4 oriented covers, even. Thus both parities vanish separately.

Sufficiency: an isolated i plus a spanning path on the other n-1 vertices with endpoints j,k has E=0, K=e_ij+e_ik. These wedges generate the even-coordinate-sum lattice on the edges of K_n. General fact: in a connected nonbipartite graph Q on coordinate names, the edge vectors e_u+e_v generate exactly the even-sum lattice. Along a walk alternating sums yield e_u+/-e_v depending on odd/even length. An odd closed walk produces 2e_u, propagating along edges; one obtains e_u-e_v along any path and hence every even-sum vector. Take Q=line graph of K_n, connected with a triangle for n>=3. This proves the entire K parity lattice is generated at E=0.

A spanning path with endpoints i,j has E=e_i+e_j and even K sum. Subtract an integral combination of the previous graphs to remove K. Use the same connected nonbipartite graph fact on K_n itself to generate the entire even-sum E lattice at K=0. Combining proves equality.

For every subset S the response R(S)=2 sum_(i in S)E_i+2 sum_(i<j in S)K_ij. Integer column elimination subtracts singleton responses from each pair and then removes all higher subset columns using these singleton/pair differences. Thus the full integer response matrix has nonzero Smith factors
    2^(D-2),4,4
where exponent denotes multiplicity. For half-responses, rank modulo 2 is D-2, rank over every odd prime is D, and there are exactly two independent parity checks on the coefficient vector. This is strictly more precise than rational rank. It is not an assertion that every nonnegative lattice point is an individual graph record.

Archive links: the p^2qr zero-product board's triangular unimodular complement contrasts with precisely two surviving order-two factors here; S169 cubic guard interpolation loses only powers of two, similarly all odd fields are safe; S170 nonorientable transport uses a named involution to remove a sign, whereas these two signs cannot be removed by integral graph combinations. Physical square-sum arrivals form a special restricted source set; no equal-lattice claim is made for that subset and no all-order Hamilton existence conclusion follows.
