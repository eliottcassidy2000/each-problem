# S115: all odd-eighths extend to an exact all-dihedral Sylow mass spectrum

2026-12-23. All n>=3, finite groups with dihedral Sylow 2-subgroup of order 2^n. The theorem extends the archive's D8 classification. This is a group-order observer result; switching realization is conditional on the actual automorphism group.

Source: [S115 odd-eighth groups](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md). We use the same classical Burnside normal-complement criterion, with its normalizer hypothesis verified below. No classification of finite simple groups or dihedral Sylow theorem is needed.

## Main theorem

Let P=D_(2^n) be a Sylow 2-subgroup of arbitrary finite G, n>=3; z its central involution. Let c be the number of G-conjugacy classes of involutions. Then c∈{1,2,3} and

    E(G)= 1/2 - 1/2^n + (c-1)/4,

where E is the proportion of elements of even order. Thus the complete spectrum at every n is

    (2^(n-1)-1)/2^n, (3·2^(n-2)-1)/2^n, (2^n-1)/2^n.

All three are attained at every n. The centralizer odd-order decoration weights are exactly:
- one central-type involution class of weight 2^-n;
- c−1 additional involution classes, weight 1/4 each;
- 2^(n-2)−1 rotation classes of order at least 4, weight 2^(-(n-1)) each.

For n=3 this is precisely 3/8,5/8,7/8.

## 1. A parity constraint forbids merging the two reflection classes away from z

Write P=<r,s | r^(2^(n-1))=s²=1, srs=r^-1>. There are precisely three P-involution classes: z=r^(2^(n-2)) and the two reflection parities.

If x is an involution not G-conjugate to z, conjugate it into P. A Sylow subgroup of C_G(x) has order 4: it contains C_P(x)=V4, and any larger Sylow of C_G(x) can be extended to a Sylow D_(2^n) containing x in its centralizer. If x were a reflection in that D-group, the centralizer there would have order 4; if x were central, it would be conjugate to z. Thus larger is impossible.

On G/P, x fixes an odd number of cosets because the coset space has odd size and nonfixed orbits have size 2. For each P-conjugacy class represented by y that belongs to the G-class of x, the number of fixed cosets contributed is |C_G(x)|/|C_P(y)|: count conjugating elements and divide by |P|. Since both reflection centralizers have 2-part 4, each reflection class in this G-class contributes an odd integer. As the number of such classes is at most two and their total is odd, there is exactly ONE. Thus the two reflection classes cannot fuse to each other without also fusing to z. This simple marked coset parity is the missing higher-dihedral mechanism.

## 2. Noncentral weights and all high-order rotation classes

For x of reflection type not fused to z, C_G(x) has abelian Sylow Q=V4 as above. Its normalizer action on Q fixes x, so its image has order dividing 2. The image also has odd order because Q lies in its own centralizer and is Sylow in C_G(x). Hence normalizer centralizes Q, Burnside gives a normal odd complement, and rho(C_G(x))=1/4.

A 2-element x of order >=4 may be conjugated into the rotation subgroup R=<r> of P. All such elements of a fixed order generate the same characteristic subgroup S of R. If two generators of S are G-conjugate their conjugator belongs to N_G(S). The action quotient N_G(S)/C_G(S) embeds in Aut(S), a 2-group. P≤N_G(S) and P is Sylow there. Therefore its image is the whole action quotient; that image consists of identity and inversion. Consequently the G-classes of rotations of each order 2^j≥4 are exactly the inverse pairs, giving sum_(j=2)^(n-1) 2^(j-2)=2^(n-2)−1 classes.

For each such rotation, C_G(x) has Sylow R of order 2^(n-1): a larger Sylow D-group would centralize x, contradicting the fact that its center has order 2. Its normalizer action on cyclic R has both 2-power order and odd order, so it is trivial. Burnside again gives rho(C_G(x))=2^(-(n-1)).

## 3. Central involution weight by the same observer equation

Let J=C_G(z). Its Sylow is P and z is central. The two reflection parities cannot fuse with z in J and, by the fixed-coset argument, cannot fuse together. Thus J has exactly three involution classes. Its noncentral weights and high-order rotation classes are exactly as above.

For any finite group H, the proportion E(H) is the sum over nonidentity 2-element conjugacy classes [x] of rho(C_H(x)). Indeed every even-order element has a unique commuting product of its nonidentity 2-part and odd part (powers of itself); conversely any such commuting pair yields that element. Counting by the conjugacy class of the 2-part establishes the weight identity.

Apply it to J, writing rho=rho(J). The central z itself contributes rho, while the other classes contribute 2·1/4 +(2^(n-2)−1)/2^(n-1). Hence

    1-rho = rho + 1/2 + 1/2 - 2^(-(n-1)),

so rho(J)=2^-n. This avoids invoking a global classification or assuming J has a normal odd complement. The same identity for G now gives the theorem.

## 4. Every value occurs, including all sizes

For c=3 take the dihedral 2-group itself.

For c=1 take PSL_2(q) with q=3^(2^(n-2)). Repeated squaring gives v2(q−1)=n, v2(q+1)=1. The group has order q(q²−1)/2, giving 2-part 2^n. Its split diagonal torus mod center has 2-part 2^(n-1); the determinant-one swap matrix [[0,1],[-1,0]] inverts it and has order two in PSL. Thus the Sylow is the required dihedral group. An involution lifts to a noncentral determinant-one matrix M with M²=−I; if M²=I the determinant condition forces M=±I. Since q≡1 mod4, all such matrices have distinct eigenvalues i,−i and are GL-conjugate. The conjugation determinant can be adjusted arbitrarily by the diagonal centralizer, so all are SL-conjugate and c=1.

For c=2 and n>=4 take PGL_2(q), q=3^(2^(n-3)). Then v2(q−1)=n−1 and v2(q+1)=1; the split torus with a swap again gives the full dihedral Sylow. Every projective involution can be lifted to trace zero with M²=aI, a nonzero. Rescaling changes a by a square; square and nonsquare a give two GL conjugacy types (after scaling to common a, the characteristic polynomial and rational canonical form agree), both realized by the companion form. Thus c=2. At n=3 use S4, whose Sylow is D8 and involutions have exactly two cycle types.

The constructions rely only on elementary finite-field matrix facts and orders, not an unproved existence of special primes.

## Archive links and scope

- [S115 relative Fano gauge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/quadratic/ODD_EIGHTH_PHASES.md): gauge orbit sizes 1,7,7,1 retain the exceptional Fourier character. Here reflection parity is the named class information that cannot fuse without the central type.
- [S115 word unitary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/unitary/WORD_UNITARY_CLASSIFICATION.md): the first odd-eighth half-character defect differentiates opposite frequencies. Its carrier is distinct from our coset fixed-point parity, but both give a nontrivial named sign rather than an average.
- [S115 harmonic completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/lrc/HARMONIC_COMPLETION.md): 88/105+(32/105)chi2 retains the actual quadratic-character endpoint weight; our centralizer weights similarly must not be replaced by unweighted classes.
- The peer's mod8 merged-cut receiver also retains an actual marked reflection direction that a scalar layer count cannot reconstruct. Here the coset parity theorem upgrades that principle to an all-rung finite-group result.

If the older switching contribution theorem E(Aut C) applies and Aut C has this Sylow subgroup, the level contribution is now an explicit one of three rational weights at every dyadic rung. No construction claims that every example realizes a tournament switching class.

Finite audit: enumerate canonical scalar-normalized invertible 2x2 matrices mod primes 3,7,17,31, using square determinant to select PSL, and test whether each matrix raised to the odd part of its group order is identity. Across the seven tested groups, 52,512 actual elements: PGL3 (15/24), PGL7 (231/336), PSL7 (63/168), PGL17 (3519/4896), PSL17 (1071/2448), PGL31 (21855/29760), PSL31 (6975/14880). Here the number after PSL/PGL is the field size, not matrix dimension. All ratios agree with the formula at the appropriate Sylow depth; these are checks, not the all-depth proof.
