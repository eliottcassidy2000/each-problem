# S67: exact degree-two and degree-four Walsh energies of the fourth spectral moment

Source: [archived S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5). The archive's Hamilton-path Walsh dominance is a numerical hypothesis; the following is an exact spectral-moment theorem, not a Hamilton-path identity.

Let p>=7 be prime, m=(p-1)/2, and choose independent uniform signs sigma_i for i=1,...,m. Set y_t=sum_i sigma_i sin(2pi it/p) and Q=sum_{t=1}^m y_t^4. With the uniform normalized Walsh transform, V_j=sum_{|I|=j} hat Q(I)^2. Then

    V_2=m p^2/4,
    V_4=9p^2(p-1)(p-5)(p-7)/192,
    V_4/V_2=3(p-5)(p-7)/8.

There are no positive-degree terms other than these. In particular V_4 overtakes V_2 at p=11, whereas archived Hamilton dominance crosses at p=13. Spectral energy dominance is therefore not the same criterion.

Proof: write s_i(t)=sin(2pi it/p), and use sum_i s_i(t)^2=p/4 and sum_{t=1}^m s_i s_j=p delta_ij/4 (sign changes for negative residue representatives). The quadratic coefficient for i!=j is
4 sum_t(s_i^3 s_j+s_i s_j^3)+12 sum_t s_i s_j sum_{h not i,j}s_h^2
=-8 sum_t(s_i^3 s_j+s_i s_j^3).
Since sin^3 x=(3sin x-sin 3x)/4, this equals +/-p/2 exactly for the undirected edges of multiplication by 3 on F_p^*/{+/-1}, zero otherwise. This permutation has no 1- or 2-cycles for p>=7, so there are m distinct undirected edges.

The quartic coefficient for four distinct indices is 24 sum_t s_i s_j s_k s_l. Expand the sines using roots of unity. Nonzero iff their four signed residues sum to zero, and then magnitude 3p/2. There can be at most one antipodal sign pair: two inequivalent relations would yield a proper subsum zero, forcing a zero residue or repetition modulo sign. To count such quadruples, choose ordered nonzero a,b,c distinct up to sign: (p-1)(p-3)(p-5) choices. Put d=-a-b-c. The invalid cases d=0,a,b,c are mutually disjoint, and d=-a,-b,-c already impossible. For d=0 exclude b=-2a,-a/2 in addition to b=0,+/-a; hence (p-1)(p-5) invalid. For d=a exclude b=-2a,-3a in addition to b=0,+/-a; again (p-1)(p-5); symmetry handles d=b,c. Divide remaining (p-1)(p-5)(p-7) by 48 (24 orderings and two antipodal sign choices). Squaring the coefficients proves the formula. Constant coefficient is not included.

Exact sign census p=7 through 61 (15 primes): [[7,0,0],[11,5,9],[13,12,18],[17,40,45],[19,63,63],[23,132,108],[29,308,198],[31,390,234],[37,720,360],[41,1020,459],[43,1197,513],[47,1610,630],[53,2392,828],[59,3393,1053],[61,3780,1134]]. Independently numerical Walsh transform p=7,11,13,17,19: [[7,36.75000000000001,null,null],[11,151.24999999999997,1361.2500000000002,9.000000000000004],[13,253.4999999999995,4562.999999999997,18.000000000000025],[17,577.9999999999962,26010.000000000022,45.00000000000033],[19,812.249999999998,51171.750000000015,63.00000000000018]]. The proof uses exact roots-of-unity orthogonality, not floating thresholds.

Structural bridge: the archive’s [quartic quotient](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0) keeps marked products, the [Paley 27 phase budget](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c) separates addition from doubling, and [joint Kummer charts](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) preserve information not visible to individual projections. Here the zero-sum relations supply a literal signed quartic bank; Littlewood's shared-owner coupling seam in the divisor product bank likewise cannot be reduced to separate counts. No monotonic Hamilton Walsh ratio or topological implication follows.