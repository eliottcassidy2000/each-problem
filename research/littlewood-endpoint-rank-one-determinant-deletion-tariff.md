# Rank-one determinant transfer, exact vertex deletion, and the scalar-rail information tariff

Transfer 312/5413, actual index 48, [KPS S23b](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28). The archive tested possible ordinary cofactors and sought a deletion recurrence. [Pass 311](https://github.com/eliottcassidy2000/each-problem/commit/e35b9a5802bf4068c3ce21d0c04f7d4f62edb4c6) gave the forest-cut involution; the determinant solution is more compact and exposes a separate exact information tariff.

## Squarefree rank-one factorization

Fix q named roots and an exterior E of N sites. Work in the commutative squarefree ring R[x_i:i in E]/(x_i²). Let X=diag(x_i), S the exterior skew matrix, J=11^T, G=(I−SX)^−1, g=1^T X G1, and A_a=1+s_a X G1, where s_a is the row of skew weights from root a to exterior. The finite geometric inverse enumerates weighted directed walks; squarefreeness discards every revisit. Thus A_a is exactly the exterior-subset generating polynomial of paths starting at a, including the singleton. g enumerates nonempty skew paths entirely in E. One could allow diagonal scalar weights in the next calculation because no squarefree term can use a self-loop.

For an outward path using arc weights s_ij+rho, including from its root, the path polynomial is
F_a(rho)=1+(s_a+rho 1^T) X (I−(S+rho J)X)^−1 1
=A_a/(1−rho g).
The last equality is Sherman–Morrison, or direct geometric multiplication: G1 is sent to G1/(1−rho g). All inverses exist over any commutative ring, constant term one. By the determinant lemma define D=det(I−SX) and D_a=det(I−SX+1 s_a X). Then
F_a(rho)=D_a/det(I−(S+rho J)X).
This answers the old determinant question as an all-order *ratio of marked squarefree determinants*, not an ordinary single cofactor.

For the two-root signed M, reverse the incoming path to trade the alternating subset sign for scalar −r; hence
M_ab=[x_E] A_a A_b/(1−r²g²)
=[x_E] D_a D_b/[ det(I−(S−rJ)X) det(I−(S+rJ)X) ].
The pointwise parity and symmetry follow instantly, in every characteristic, without positivity or acyclicity. For q roots the corresponding polynomial (all subset coefficients, called the marked deck below) is
P_rho=(prod_a A_a) prod_a(1−rho_a g)^−1=(prod_a A_a) sum_{j=0}^N h_j(rho) g^j.
This also gives the multi-root complete homogeneous factor from pass 311.

## Exact deletion register

Delete exterior v, and evaluate every symbol in the smaller ring. Let A_v be its outward skew-path generating polynomial through the remaining exterior; let bar A_v be the same with every skew weight negated (equivalently path prefix ending at v). Let B_av=s_av+s_a X G s_(E,v), the weighted paths starting at root a and ending at v, with all intermediate vertices in the smaller exterior. Cutting a path at v proves the exact derivatives:
[x_v]g=A_v bar A_v, and [x_v]A_a=B_av A_v.
Each coefficient is a squarefree product of the two disjoint halves, so these identities do not assume independent path families. Put Q=1−r²g². The complete transfer after returning v is
M_ab(E)=[x_(E−v)] { A_v(B_av A_b+B_bv A_a)/Q + 2r² g A_a A_b A_v bar A_v/Q² }.
Thus deletion preserves evenness termwise at the level of these two registers, although the archived individual-path partitions need not preserve it. The 2 in the second register is genuine; it vanishes mod 2.

## Exact scalar-rail observer

Fix S and all root rows. Two parameter vectors rho,sigma give identical marked decks iff h_j(rho)=h_j(sigma) for 1≤j≤N over characteristic zero, and over Z/m iff
h_j(rho) == h_j(sigma) mod m/gcd(m,j!) for every 1≤j≤N.
Reason: g has zero constant term and linear part sum x_i. Every coefficient of g^j is divisible by j!, as the j nonempty disjoint supports can be permuted freely. Hence the congruences suffice. For necessity take the first failed j. All prior terms vanish mod m, all later terms have degree >j, and the coefficient on **any** j-site subset is exactly j! times the difference in h_j (the common numerator has constant term one). No averaging or positivity is needed. At a prime p, h_j for j≥p disappear altogether; at p^a the precise visibility condition is v_p(j!)<a. This is the tariff for the *complete deck*, not a lower bound for a single full-size board evaluation or for physically realizable integer profiles.

For a known q, N≥q and characteristic zero, the first q complete homogeneous functions recover the multiset of rho by reciprocal generating polynomial. However, the root labels of those scalar parameters are not recoverable: arbitrary permutations of rho leave every deck coefficient unchanged, even for an asymmetric skew board. Therefore no bank of scalar sign patterns at fixed roots can distinguish same-degree forests or tie a scalar rail to its root. One must change named roots, attach nonconstant bridge weights, or read actual skew-edge marks. This answers the limitation of the prior forest tariff explicitly.

## Exact replay

126 integer-weight controls at n=3…9, two through four roots. Use a deterministic signed integer stream in [−4,4]. Direct DP enumerates rooted weighted paths on each exterior subset and unrooted skew paths; compare squarefree convolution of the direct path polynomials with the factorized product, all 3,094 coefficients. On the same controls test coefficients of g and both A_a at a named deleted vertex against the two derivative identities; all pass. The argument holds over integral rings because the determinant inverses have constant term one.

Archive lenses: [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [root observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a). The [factorial Smith adaptive-read tariff](https://github.com/eliottcassidy2000/math/commit/6c093554dd05e370313cc9a5c10b2e16e26bc8a5) supplies a close independent analogy: its formal profile factors are (j−1)!j!, while the scalar-rail squarefree observer has j! owing to disjoint support permutations. This also complements the [peer's signed position reciprocity](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4). Neither theorem evaluates the deterministic high-degree Hamilton remainder.
