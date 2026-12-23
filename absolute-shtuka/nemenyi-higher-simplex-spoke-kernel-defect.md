# Higher binary simplex spoke matchings and the seven-label Lagrangian threshold

S60 [seven-line quotient census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session60_six_seven_geometry_20261025/seven-lines/RESULT.md) proves the 30 Fano kernels and the 16/12/2 dependency census, with separate complex-surface consequences. Generalize the binary combinatorial carrier, not the surface classification.

## 1. The exact higher-dimensional defect

For d>=3 put n=2^d-1, G=F2^n/<1>, E={v:sum v_i=0}, and label the coordinates bijectively by the nonzero vectors of F2^d. The parity map G->E, [v] -> v+(sum v_i)1, is an isomorphism because n is odd. The dot product on E is symplectic (alternating and nondegenerate). Write H for the matrix with the nonzero labels as columns and S=rowspan H, the binary simplex code.

Every nonzero member of S has weight 2^(d-1). Distinct nonzero codewords meet in exactly 2^(d-2) positions, by evaluating two linearly independent functionals on F2^d. Thus for d>=3, S is isotropic and lies in E. The quotient H:G->F2^d is well defined because all columns sum to zero, and its kernel K corresponds exactly to S^perp inside E. Its dimension is n-1-d. In particular

    S subset K,   dim(K/S)=2^d-2-2d.

The quotient K/S inherits a nondegenerate alternating form: its radical comes precisely from S=(S^perp)^perp. Consequently S=K (and is Lagrangian) at d=3, but not at ANY higher d. At d=4, n=15, simplex dimension is 4, kernel dimension is 10, and the genuine leftover symplectic dimension is 6. No higher simplex quotient can be treated as its own kernel by analogy with the seven labels.

Additionally the number of Lagrangian subspaces of E containing a specified S is

    product_{i=1}^{(n-1)/2-d} (2^i+1).

Indeed these correspond to Lagrangians of K/S. In a 2g-dimensional binary symplectic space, each nonzero vector is isotropic and its orthogonal quotient is 2(g-1)-dimensional. Double-count pairs (nonzero vector, Lagrangian containing it): L_g(2^g-1)=(2^(2g)-1)L_(g-1), with L_0=1. This gives the product. At d=4 there are exactly 135 completions of each named simplex S, not one. These completions are geometric code choices, not asserted quotient-surface isomorphism classes.

The number of labelled simplex kernels is n!/|GL(d,2)|: any two label bijections yield the same kernel exactly if their quotient maps differ by an invertible target map. Equivalently one may count S since K determines it. This gives 30 at d=3 and 64,864,800 at d=4.

## 2. Exact spoke-dependency distribution in every dimension

Distinguish label 0 and fix an arbitrary perfect matching M on the remaining 2m=2^d-2 labels (m=2^(d-1)-1). This defines a family of m three-label spokes through 0. Under a uniform labelled simplex kernel, each Fano-style dependent triple through 0 corresponds to a pair of labels whose nonzero vectors sum to a_0. The induced perfect matching P of the remaining 2m labels is uniform: all perfect matchings can be realized by assigning the cosets of <a_0>, and the symmetric group on the remaining labels acts transitively.

Every fixed matching occurs equally often, namely

    n! / [ |GL(d,2)| (2m-1)!! ].

This is 2 at d=3 and 480 at d=4. This count concerns label systems modulo target linear relabelling, not actual curves.

The number J of dependent spokes equals |M intersect P|. Its exact distribution is

    Pr(J=j) = binom(m,j)/(2m-1)!! *
              sum_{i=0}^{m-j} (-1)^i binom(m-j,i) (2(m-j-i)-1)!!,

with (-1)!!=1. Choose the exact j common edges, then exclude the other specified pairs by inclusion-exclusion. In particular J=m-1 is impossible for every m: the last unmatched pair is forced. For m=3 this gives the archived 16/12/0/2 counts after multiplying by 30. For m=7 it gives the following exact counts of possible matchings and of higher simplex kernels:
- J=0: 79008 matchings, 37923840 kernels.
- J=1: 42280 matchings, 20294400 kernels.
- J=2: 11424 matchings, 5483520 kernels.
- J=3: 2100 matchings, 1008000 kernels.
- J=4: 280 matchings, 134400 kernels.
- J=5: 42 matchings, 20160 kernels.
- J=6: 0 matchings, 0 kernels.
- J=7: 1 matchings, 480 kernels.

The exact factorial moments are

    E[(J)_s]=(m)_s / [(2m-1)(2m-3)...(2m-2s+1)], 0<=s<=m.

For any fixed s this tends to 2^(-s) as d tends to infinity. Each factor (m-i)/(2(m-i)-1) is <=1, so the factorial-moment expansion E[z^J]=sum_s E[(J)_s](z-1)^s/s! is dominated uniformly by exp(|z-1|) on bounded z. Hence it converges to exp((z-1)/2), and J converges in distribution to Poisson(1/2). For example the fraction with no dependent spoke tends to e^(-1/2), not the seven-label fraction 16/30.

This extends the archive's S60 spoke incidence via the actual perfect-matching clock, ties the 15-label defect to the earlier nine-clock named partner memory, and makes the six-dimensional symplectic residue in the higher code explicit. It also relates to S56's middle-rank affine hierarchy obstruction: isotropic does not mean maximal. The original K3/Campedelli/Enriques assertions require their specific seven-line arrangement and are NOT transferred to higher d.
