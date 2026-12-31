# C101 — a marked discriminant-form decomposition for root gluing

## Source and scope
Conversation rotation C101 was read in full at the authorized source F0D0483V8P9, UTF-16 offsets [1013465,1014508), source length 1,147,554, FNV-1a d581282c. It closes the prior conversation's product-to-addition forest example. Its preceding context defines the root gluing of A-type lattices, conditional factorial-triangular result, Chan–Pak generators (not a solution), and scalar example 4·5·6 to 4+5+6−2. The following is a new exact lattice-form refinement; neither the conversation nor this note proves Chan–Pak, Collatz, the factorial classification unconditionally, nor absolute shtuka identification.

Atlas: [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md). A useful independent peer comparison is [Erdos's Petersen integral seam](https://github.com/eliottcassidy2000/each-problem/commit/c7991d2c3c1f002fda619dd7553a04f351e4579c): rational orthogonal directions do not generally split the integral lattice.

## Theorem: exactly which marked lines remain when roots are identified
Let c≥1, each size n_i=a_i+1 with a_i≥1. For any partition P of the c named components, identify the chosen vertex of every component in each block B∈P into a common root, independently by block. Let L_P denote the resulting integral zero-sum lattice on each connected component and its standard scalar product. (For a tree, edge differences form an integral basis of this lattice, by eliminating leaves.) In the common coordinate module Z^A, A=Σa_i, keep all nonroot coordinates x_i, with s_i=Σ_j x_ij. Then

    q_P(x)=Σ_i ||x_i||² + Σ_{B∈P}(Σ_{i∈B}s_i)².

Set N_B=1+Σ_{i∈B}a_i. The common primitive neutral lattice M=⊕_i A_(a_i−1) consists of s_i=0 for every i (A_0=0). All metrics restrict identically there. Its orthogonal complement K_P consists of nonroot vectors that are constant in each named group i: x_ij=z_i. In the integral basis z_i, each block Gram matrix is

    G_B=diag(a_i)+a a^T,  a=(a_i)_(i∈B).

The orthogonal decomposition over Q is not ordinarily an integral decomposition: the quotient L_P/(M⊕K_P) is canonically ⊕_i Z/a_i, by x↦(s_i mod a_i). This map is onto using a single nonroot coordinate in each group; if s_i=a_i z_i, subtract the constant vector to get M. Its kernel is exactly M⊕K_P. Thus the index is ∏a_i, independent of the root partition.

**Marked discriminant-form splitting.** For every block B,

    D(K_B) ≅ (⊕_(i∈B) Z/a_i) ⊕ Z/N_B,

orthogonally for the discriminant bilinear pairing Q/Z. The local factors have generator square 1/a_i mod Z, and the block root line has square −1/N_B mod Z. For the quadratic discriminant form Q/2Z (these lattices are even), explicit generator squares are (a_i+1)/a_i and (N_B−1)/N_B, respectively.

Proof: identify the discriminant group with Z^B/G_B Z^B. Over Q, direct multiplication gives G_B^{-1}=diag(1/a_i)−J/N_B. In its cokernel let r=[a] and d_i=[e_i+a]. Then G_B 1=N_B a and G_B e_i=a_i(e_i+a), so their orders divide N_B and a_i. Their pairings are
    <r,r>=(N_B−1)/N_B,
    <r,d_i>=1,
    <d_i,d_j>=1+δ_ij/a_i.
Indeed G_B^{-1}d_i=e_i/a_i and G_B^{-1}a=1/N_B. These squares force the exact orders by their reduced denominators, including trivial order one. These elements generate since [e_i]=d_i−r. A relation can be paired individually with each generator to see every coefficient is divisible by its specified order. This proves the direct orthogonal sum without any coprimality hypothesis. The displayed rational self-pairings also give the even quadratic form, since each G_B has even diagonal a_i(a_i+1).

The discriminant form of M_i=A_(a_i−1) is cyclic of order a_i with generator square (a_i−1)/a_i (take the projection of a coordinate vector onto the zero-sum space). Its bilinear pairing cancels the corresponding d_i factor, and its quadratic sum with d_i is 2=0 mod 2. More precisely the gluing element represented by a single nonroot basis vector e_ij decomposes over Q into its neutral projection and the constant vector with z_i=1/a_i. The latter has dual coordinate G_B e_i/a_i=e_i+a, i.e. exactly d_i. Hence the actual index-∏a_i gluing identifies the pair of local lines for each i, independently of the root partition, as a maximal isotropic diagonal in their sum. The surviving root lines are exactly ⊕_(B∈P) Z/N_B, with their indicated quadratic form. This recovers the usual A_(N_B−1) discriminant form but now with a common named integral neutral register and a literal gluing map.

## The triple and an independent check
For n=4,5,6 the common neutral sizes are 3,4,5; the gluing index is always 60. The orthogonal-complement determinant changes 7200=60·120 to 780=60·13. Before gluing, K has diagonal 12,20,30 and root lines 4,5,6; after gluing its Gram matrix is
    [[12,12,15],[12,20,20],[15,20,30]].
The local factors of orders 3,4,5 and their exact forms remain unchanged. Only the three root lines are replaced by the line of order 13. The five partial partition states give root determinant products 120,48,45,40,13. At a merge of blocks of root counts u,v, the exact scalar loss before multiplying other factors is uv−(u+v−1)=(u−1)(v−1)>0. This is not an isometry between the old and new full lattices; it is an equality of the neutral gluing data and a change of the common-root form.

Exact replay: all ordered tuples with 1≤c≤4, 1≤a_i≤7 (2,800 tuples), 107,688 integer checks of G_B inverse and all named generator pairings, multiplying by N_B∏a_i to clear denominators. A direct reproducible loop is to form G, H with H_ij=(δ_ij/a_i−1/N)·(N∏a_i), check GH=(N∏a_i)I, then pair each generator a,e_i+a using H against the formulas above. Identity for a general partition follows by processing each block.

## Cross-topic use and boundary
This is marked rather than a numerical coincidence: the unchanged local discriminant register depends only on the individual nonroot groups, while the root register depends on their partition. The multiplicative-to-additive arithmetic is a determinant of a literal family of lattices; no claim that Hamilton paths of a tournament transform under this carrier is justified. The next test is whether an actual rooted-tournament construction realizes the same two-register transformation while preserving a specified Hamilton observable.

Three independent archived lenses: [five Pascal labels with one corner state](https://github.com/eliottcassidy2000/math/commit/b3dfa840a171ff3d37dd957f6d0e575d967f7fa7), [one-sided operator-algebra swap rank](https://github.com/eliottcassidy2000/math/commit/fe7799a10dab12d428311e69a69473bd961c77be), and [finite-prime Schur defect after the quaternionic seam](https://github.com/eliottcassidy2000/math/commit/7bfb63e92664287a5a10b496db27ff841e823eef). Each distinguishes retained local marks from a coarse global read.
