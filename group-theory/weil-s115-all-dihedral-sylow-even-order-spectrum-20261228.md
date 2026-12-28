# S115: every dihedral Sylow 2-depth has a three-value even-order spectrum

Chronological transfer 483. Extend the [S115 Sylow D8 formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md). Let G be finite with Sylow 2-subgroup P dihedral of order 2^k (k≥3). Let c be the number of G-conjugacy classes of involutions. Then c∈{1,2,3}, and

E(G)=(c+1)/4−2^(−k).

The exact centralizer odd-order weight deck is one 2^(−k), c−1 copies of 1/4, and 2^(k−2)−1 copies of 2^(−k+1). All three values occur at every k≥3.

## Proof

Write P=<r,s> with r of order 2^(k−1), s²=1, srs=r⁻¹. Let z=r^(2^(k−2)). The source's weighted identity E(G)=Σ_{[x] nonidentity 2-element classes} ρ(C_G(x)), with ρ the odd-order fraction, follows by unique commuting 2-part and odd part of every group element.

The central-type weight is the essential new step. Put J=C_G(z); its Sylow subgroup is P, and z is central in J. Apply the classical Frobenius normal 2-complement criterion in its automizer form: if N_J(U)/C_J(U) is a 2-group for every nontrivial 2-subgroup U then J has a normal odd complement. See Kurzweil–Stellmacher, [The Theory of Finite Groups, §7.2.4 and exercise 6 in §7.2](https://homes.psd.uchicago.edu/~sethi/Teaching/P342-W2017/Kurzweil-Stellmacher_Theory%20of%20finite%20groups.pdf#page=183). Check every hypothesis: conjugate U into P. Each subgroup is cyclic, dihedral of size at least 8, or V4. The cyclic 2-group and dihedral groups of size≥8 have automorphism group a 2-group (for the latter, the unique rotation subgroup is characteristic and the images of r,s have respectively 2-power many choices). Every V4 in P contains z, since two different commuting reflections differ by the central involution. Conjugation by J fixes z, so its induced automorphisms in GL₂(2) have order dividing two. Thus all automizers are 2-groups. Frobenius gives a normal odd complement in J, so ρ(J)=2^(−k). Indeed all odd-order elements are exactly that complement.

For an involution x not G-conjugate to z, place x in P. Its centralizer has Sylow V4: C_P(x)=V4 and a Sylow centralizer of order 2^k would make x central in a Sylow P; more carefully, choose a Sylow 2-subgroup Q of C_G(x), extend Q to a Sylow P' of G; x∈Q, and since x is not central-type in P', it has centralizer V4 there, so |Q|≤4. The normalizer action on the V4 fixes x, hence has order dividing2 and is odd because the abelian Sylow V4 lies in its centralizer. It is trivial, so Burnside's criterion gives ρ(C_G(x))=1/4. There are at most three involution classes because P itself has three; at least one exists.

For a rotation x of order≥4, C_G(x) has cyclic Sylow R=<r> of order 2^(k−1). To see the upper bound on Sylow size use the same embedding into a Sylow P': any element of order≥4 is a rotation there. The automizer of cyclic R is both odd (as R centralizes itself) and a 2-group, so Burnside applies and weight is 2^(−k+1).

There is no extra fusion of these higher rotations. If two such rotations x,y in R are G-conjugate by t, then tRt⁻¹ and R are Sylow subgroups of C_G(y). Align them by an element of that centralizer, so the conjugator may be taken in N_G(R). Its action on R lies in Aut(R), a 2-group. The Sylow P≤N_G(R) already induces the inversion group of order 2. Hence the entire image is precisely inversion. There are (2^(k−1)−2)/2=2^(k−2)−1 higher-rotation classes.

Sum the weights:
E=2^(−k)+(c−1)/4+(2^(k−2)−1)2^(−k+1)
 =(c+1)/4−2^(−k).

## Realizing all three values

c=3: the dihedral group P itself. For c=1 use PSL₂(q) with q=3^(2^(k−2)). By elementary repeated squaring v₂(q−1)=k and v₂(q+1)=1. The split diagonal torus modulo scalars, together with the Weyl swap, has a dihedral 2-subgroup of order 2^k, which is Sylow by the group order q(q²−1)/2. All involutions lift to determinant-one matrices satisfying X²=−I; their eigenvalues are distinct roots of −1 in F_q. They are GL₂-conjugate, and one can adjust the conjugator determinant arbitrarily using the diagonal centralizer. Thus exactly one PSL₂ involution class.

c=2: at k=3 use S4 as in the source. For k≥4 take PGL₂(q), q=3^(2^(k−3)). Now v₂(q−1)=k−1 and v₂(q+1)=1, so the split projective torus and its Weyl involution give Sylow dihedral of size 2^k, from order q(q²−1). Every projective involution has trace-zero matrix representative squaring to a nonzero scalar d; multiplying the representative by a scalar changes d by a square. Each squareclass gives exactly one conjugacy class by the companion matrix normal form, and both occur (one split, one nonsplit).

Thus the full even-order spectrum for Sylow order 2^k is exactly {1/2−2^(−k),3/4−2^(−k),1−2^(−k)}. At k=3 this is precisely the archived odd eighths; the limiting branches approach 1/2,3/4,1. The result does not require a classification of finite simple groups or of all possible global fusion systems.

For tournament switching, this determines the weighted contribution whenever the actual switching automorphism group has that Sylow type. It does not establish which switching classes have that group, or a Hamilton realization theorem.

Three archive roots: [S115 affine-cube centralizer deck](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md), [S109 distinct preserving/reversing groups](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/tournaments/results.md), [S111 signed quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/SIGN_QUOTIENT.md). Peer [second symmetry-probability coefficient](https://github.com/eliottcassidy2000/each-problem/commit/2d68ded0631105b1909b27939e69d6e62ab43bb3) similarly retains actual conjugacy/symmetry weights instead of merely group size.
