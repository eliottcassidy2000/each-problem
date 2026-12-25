# Distinct angular laws are necessary, and the four-site radial minimum is attainable

This augments the [radial radius](https://github.com/eliottcassidy2000/each-problem/commit/cee9dadb5307e62a54582c2306b6f9e0a7974a0f) and [directional cumulants](https://github.com/eliottcassidy2000/each-problem/commit/e3b4b2b6575a3e188cc69f54beb7a948af2265ba). The peer eight-site two-shell construction is a separate instance. Here is an all-order obstruction to a *common* angular distribution and a positive four-site rule. Not just uniform angles: arbitrary independent angles fail.

Let Z=S1/sqrt(n), Y=||Z||² and on the zero-sum hyperplane set
[
 H(x)=\sum_i x_i^4-\frac{3(n-1)}{n(n+1)}||x||^4.
]
The hyperplane dimension is n-1 and H is harmonic (the projected coordinate vectors have squared norm (n-1)/n, so the two Laplacians cancel). Write Z=sum epsilon_e a_e where a_ij=(e_i-e_j)/sqrt(n). The covariance is identity on the hyperplane, ||a_e||²=2/n, and fourth/sixth one-sign cumulants are -2,16. Thus
E H(Z)=-2 sum_e H(a_e), nonzero for n>=4 since H(a_e)/||a_e||^4=(n-2)(n-3)/(2n(n+1)).

For the degree-six homogeneous polynomial YH, the Gaussian term vanishes because H is harmonic (the Gaussian radial angular average of H is zero). The fourth cumulant plus covariance pairing contributes (n+7) E H(Z): the Laplacian of ||x||²H is 2((n-1)+8)H and the contraction coefficient is one half. The sixth cumulant term contributes 16 sum_e ||a_e||² H(a_e)=-(16/n)E H(Z). Therefore
[
 \frac{E[YH]}{E[H]}=n+7-16/n.
]
If a matching law were sqrt(Y)U with U independent of Y, homogeneity would require this ratio instead to equal E[Y³]/E[Y²]. Using the three exact radial moments from the linked proof, the difference is
[
 n+7-16/n-\frac{E[Y^3]}{E[Y^2]}
 =\frac{4(n-1)(n-2)(n+1)}{n E[Y^2]}>0.
]
Consequently no common angular law on arbitrarily many radii can match the full degree-six tournament moment tensor at n>=4. At radial equality, E H is negative, so the normalized mean H must be smaller on the outer than the inner shell. Exact integer enumeration of all labeled tournaments n=3..6 (33,864 boards) verifies the ratio identity including the vanishing harmonic at n=3.

## Four-site exact radius and 46 points
Use the orthonormal rows (1,1,-1,-1)/2, (1,-1,1,-1)/2, (1,-1,-1,1)/2 on the zero-sum subspace. Permutations of four vertices together with global sign act as all signed coordinate permutations. In these coordinates set A=sum x_i^4 and B=x_1²x_2²x_3². Invariant moments through degree six are spanned by 1,Y,Y²,Y³,A,YA,B, by the symmetric polynomial basis in the three squared coordinates. The actual 64 boards have (Y,A,B) equal to (1,1,0),(3,3,1),(5,17,0) with counts 24,16,24; hence E A=15/2, E YA=69/2 and E B=1/4.

Put half the mass on each squared radius y_-=3-sqrt(3), y_+=3+sqrt(3) (the optimal radial law). The target conditional unit-direction A means are q_-=1/2-sqrt(3)/12 and q_+=1/2+sqrt(3)/12. Mix the uniform axis (six points), face diagonal (twelve points), cube corner (eight points) orbits, whose (A,B) are (1,0),(1/2,0),(1/3,1/27). Let c_- = sqrt(3)/2 and c_+ = (27/2-c_- y_-³)/y_+³. On each shell use cube mass c, axis mass 2q-1+c/3, face mass 2-2q-4c/3. The lower axis mass is zero; the lower face mass is 1-sqrt(3)/2 positive. Direct substitution gives 0.11<c_+<0.12 and both outer noncube masses positive. All masses sum to one on each shell. Match B by construction, and A,YA by q. Symmetry matches the full degree-six tensor. The point count is 20+26=46.

Since every law matching the full tensor matches its radial moments, the radial lower bound 3+sqrt(3) for squared radius is also the sharp lower bound for the full-tensor problem at n=4. The 46-point construction attains it. Minimal number of support points is not claimed; general attainment for n>=5 remains open here other than independently supplied examples such as n=8.

Crosswalk: [Hurwitz two-shell cubature](https://github.com/eliottcassidy2000/math/commit/aa310457b27458ceb0919448931134feb082cdaa), [angular/radial positivity audit](https://github.com/eliottcassidy2000/math/commit/610b710df32ca2624233db563b3dec73f197afa5), [score/curl forest banks](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/gauss-cycle-004-binary-score-curl-zero-sum-forest-banks.md). The peer [E7 signed section census](https://github.com/eliottcassidy2000/each-problem/commit/75e47edb615ff1a43de1ad1cf879da2cb52eb6ee) illustrates retained suborbit information; an invariant under one group need not be invariant under a different group. This construction is a degree-six positive cubature for the tournament score law, not the uniform sphere or general Gaussian law.
