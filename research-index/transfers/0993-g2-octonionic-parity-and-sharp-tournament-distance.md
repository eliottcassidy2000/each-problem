# Archive pass 993 — an exact octonionic obstruction, even after rotating G2

Source [Opus March 21 S97](https://github.com/eliottcassidy2000/math/commit/3eec17bd98a1f74f2816dd973f8a7b662e4449bb), index729/raw730. The 7+14 decomposition of so(7) from a chosen octonion form is genuine; dimension coincidence does not make tournament matrices themselves exceptional derivations. Below is an exact parity obstruction in the named Fano frame, and a much stronger sharp distance obstruction even if the embedding is allowed to rotate.

## 1. The seven disjoint signed Fano triples

Fix the positive 3-form
    φ=e123+e145+e167+e246−e257−e347−e356
in Euclidean R^7 (the conventional octonionic G2 form; eijk denotes the exterior basis covectors). Define g2 as the real skew matrices preserving this form infinitesimally. For skew B write b_ij=B_ij for i<j. The seven contractions c_k=Σ_(i<j) φ(k,i,j)b_ij are

    c1 = b23+b45+b67
    c2 = -b13+b46-b57
    c3 = b12-b47-b56
    c4 = -b15-b26+b37
    c5 = b14+b27+b36
    c6 = -b17+b24-b35
    c7 = b16-b25-b34.

These are seven disjoint triples of all 21 edge coordinates. The infinitesimal preservation equation is exactly c=0. This can be verified without a representation-theoretic assumption: expand φ(Bu,v,w)+φ(u,Bv,w)+φ(u,v,Bw) in the 35 ordered triple slots i<j<k. Seven rows vanish; the 28 other rows are signs of these seven contractions, each encountered four times. The explicit contraction rows are independently supported, so the kernel dimension is14.

For a tournament all b_ij=±1, each c_k is ODD, hence no tournament lies in this named g2. With the Frobenius norm on full skew matrices, the squared distance to that linear subspace is exactly (2/3)Σ c_k², since each contraction row has squared coordinate norm 3 and the Frobenius norm is twice the upper-triangle norm. For uniformly chosen labeled tournament each of the seven independent triples has |c_k|=3 with probability1/4 and |c_k|=1 with probability3/4. Therefore

    dist_F(B,g2)^2 = (2/3)(7+8J), J~Bin(7,1/4).

In particular min squared distance is14/3 with exactly 6^7 attaining labeled boards; max is42 with exactly2^7 boards. Each kth shell has binom(7,k)2^k6^(7-k) boards. These are named octonion-coordinate counts, not unlabeled tournament counts.

## 2. Quartic invariant veto in every rotated exceptional subalgebra

For every B in g2 one has the exact identity

    4 tr(B^4) = (tr(B²))².

Here is a finite symbolic proof using only the seven displayed independent rows. In each triple, choose its last two coordinates free x,y, and solve the first coordinate by the signed linear equation. The resulting 14-variable skew matrix B has linear entries. Squaring and expanding 4Σ_(i,j)(B²)_ij²−(Σ_i(B²)_ii)² gives identically zero (336 accumulated degree-four monomial keys, every resulting coefficient zero). Reproducible exact expansion:

    for each of the seven rows c:
        with coefficients s0,s1,s2 in {−1,+1}, use
        b0=−s0*s1*x−s0*s2*y; b1=x; b2=y
    skew-complete the 21 entries to B
    Qij = sum_k Bik Bkj (polynomial multiplication over Z)
    P = 4*sum_i,j Qij² − (sum_i Qii)²
    assert every monomial coefficient of P == 0

The signs and 35-row action check above are independently replayable by the formula φ(k,i,j), alternating on indices, using exactly the seven listed nonzero coefficients. Thus the calculation is a proof of a polynomial identity on the whole linear kernel, not a numerical sample.

The identity is basis invariant. For a seven-site tournament tr B²=−42 would force tr B⁴=441, impossible: B² is integral symmetric and has diagonal entries −6, so its squared Frobenius trace is even (indeed offdiagonal entries are odd, giving trace B⁴≡6 mod16 by pairing offdiagonal terms). Hence **no seven-tournament skew matrix lies in ANY orthogonal conjugate of g2**, not merely the chosen Fano frame. In particular the raw Paley orientation being suitable for a multiplication table does not make its skew adjacency an infinitesimal automorphism of that table.

## 3. Exact nearest distance to the union of all rotated G2 Lie algebras

For a general real skew 7x7 B, let 0<=x<=y<=z denote its three rotation frequencies including zeros if needed, so eigenvalues are 0,±ix,±iy,±iz. The quartic identity is equivalent to

    (x+y+z)(-x+y+z)(x-y+z)(x+y-z)=0.

Thus for ordered nonnegative frequencies the necessary condition is z=x+y (including the all-zero case and degenerate triangles). Conversely in the above standard form, rotate the coordinate planes (2,3), (4,5), (6,7) at signed frequencies x,y,-z, fixing e1. This preserves e1 wedge the standard Kahler form and the real part of the complex volume form, since the signed frequency sum is zero. It therefore lies in g2. Any real skew matrix with these absolute frequencies is orthogonally conjugate to that normal form; SO(7) conjugacy can also be used because the sign of the fixed axis can compensate an orientation reversal. Consequently the entire union of conjugate subalgebras is exactly the signed-frequency cancellation locus.

Apply the Hermitian eigenvalue distance inequality to iB and iC for any skew C: ||B-C||_F² >= 2[(x-x')²+(y-y')²+(z-z')²] for their ordered frequency triples. Equality is achievable in simultaneous orthogonal normal forms. Project the point (x,y,z) orthogonally onto the plane z'=x'+y'. If d=z-x-y, the projection is (x+d/3,y+d/3,z-d/3), still ordered and nonnegative: d>=-x, and z'-y'=z-y-2d/3>=0 for either sign of d. Thus

    dist_F(B, union_g Ad(g)g2)^2 = (2/3)(z-x-y)^2.

This exact nonlinear distance does not require choosing an octonion identification in advance. It is already strictly positive for every tournament by section 2.

## 4. Sharp minimum over all seven-site tournaments

Enumerate the 456 ordinary tournament isomorphism classes on seven sites, by BFS on all 2^21 arc masks under adjacent vertex transpositions (relabeling swaps the adjacent incident coordinates and reverses their shared edge). For each compute tr B⁴, tr B⁶ exactly and the cubic for the three squared frequencies. The polynomial is
    t³ -21t²+c4 t-c6,
    c4=(441-tr(B⁴)/2)/2,
    c6=(-tr(B⁶)/2-21 tr(B⁴)/2+21 c4)/3.
There are exactly 11 distinct cubics. To certify the minimum use rational brackets for each squared frequency, by exact polynomial sign evaluation; simple roots have disjoint brackets, repeated roots checked by exact factorization. The following table gives root intervals of width <=3/10^6 for simple roots and exact integers for repeated roots. Count is the number of unlabeled classes with that polynomial.

[{"c4":115,"c6":183,"count":32,"ints":[[2.999998,3.000001],[4.527863,4.527866],[13.472134,13.472137]]},{"c4":115,"c6":119,"count":128,"ints":[[1.343144,1.343147],[6.999999,7.000001],[12.656853,12.656856]]},{"c4":99,"c6":135,"count":16,"ints":[[3,3],[3,3],[15,15]]},{"c4":115,"c6":55,"count":16,"ints":[[0.527863,0.527866],[9.472134,9.472137],[10.999999,11.000001]]},{"c4":99,"c6":71,"count":64,"ints":[[0.871643,0.871646],[5.610813,5.610816],[14.517539,14.517542]]},{"c4":99,"c6":7,"count":24,"ints":[[0.071795,0.071798],[6.999999,7.000002],[13.928202,13.928205]]},{"c4":131,"c6":231,"count":64,"ints":[[2.999998,3.000001],[6.999999,7.000001],[10.999999,11.000001]]},{"c4":83,"c6":23,"count":64,"ints":[[0.299475,0.299478],[4.843243,4.843246],[15.857277,15.85728]]},{"c4":67,"c6":39,"count":32,"ints":[[0.753787,0.75379],[2.999999,3.000002],[17.24621,17.246213]]},{"c4":147,"c6":343,"count":6,"ints":[[7,7],[7,7],[7,7]]},{"c4":35,"c6":7,"count":10,"ints":[[0.231913,0.231916],[1.572415,1.572418],[19.195668,19.195671]]}]

To distinguish distances entirely rationally, bound each square root by consecutive integer multiples of 10^-5 using integer squaring; then subtract the endpoints with the correct signs. These are rigorous enclosing intervals for d multiplied by 100000:
[{"c4":115,"c6":183,"count":32,"lo":"-18950","hi":"-18947"},{"c4":115,"c6":119,"count":128,"lo":"-24707","hi":"-24704"},{"c4":99,"c6":135,"count":16,"lo":"40886","hi":"40889"},{"c4":115,"c6":55,"count":16,"lo":"-48762","hi":"-48759"},{"c4":99,"c6":71,"count":64,"lo":"50784","hi":"50787"},{"c4":99,"c6":7,"count":24,"lo":"81833","hi":"81837"},{"c4":131,"c6":231,"count":64,"lo":"-106120","hi":"-106117"},{"c4":83,"c6":23,"count":64,"lo":"123412","hi":"123416"},{"c4":67,"c6":39,"count":32,"lo":"155257","hi":"155261"},{"c4":147,"c6":343,"count":6,"lo":"-264577","hi":"-264574"},{"c4":35,"c6":7,"count":10,"lo":"264573","hi":"264577"}]

The minimum absolute d is uniquely attained by the cubic (c4,c6)=(115,183), occurring on 32 of the 456 isotypes, with roots 3, 9−2sqrt(5), 9+2sqrt(5). The next smallest absolute gap is strictly larger by the brackets. Thus the exact smallest possible squared distance of ANY seven-tournament skew adjacency to ANY rotated g2 is

    (2/3)(sqrt(9+2sqrt(5)) - sqrt(9−2sqrt(5)) - sqrt(3))²
      ≈ 0.02393708293.

The minimizing matrix may be rotated continuously; this is not the same as the fixed-coordinate distance14/3. For the defining cubic the square-root gap is strictly negative. The closest exceptional matrix is obtained by the projection formula in section 3. This exact algebraic gap is a substantive connection to the golden/spherical theme, not a claim that the golden ratio is an eigenvalue of a weighted tournament flip operator.

## 5. What the golden rapidity question actually permits

For the ordinary flip quotient every eigenvalue 1−2k/M is rational. Its finite rapidity is one-half log of a positive rational ratio. Since φ=(1+sqrt5)/2 has conjugate -1/φ, no nonzero rational power of φ is rational (clearing a rational exponent and applying the nontrivial conjugation proves this). Hence golden rapidity (3/2)log φ cannot be a rational linear combination of prime logs or occur as a literal finite flip rapidity. That statement is separate from the general adjacency spectrum and from the algebraic distance just established.

## 6. Archive lenses, replay and boundary
* [Paley-Fano octonion design replay](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/04-computation/experiments/collatz_mod6_20260922_paley_fano_octonion_design.py) gives the Fano-line multiplication table and seven-site orientation atlas. The odd triple contraction is an infinitesimal stabilizer criterion instead of an orientation/multiplication isomorphism.
* [Octonions at the S6/Bott center](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/07-reflections/octonions-at-the-center-s6-bott-lyapunov-and-class-rank-frontiers-root-20260824.md) explicitly distinguishes Lambda²_7 and Lambda²_14 after choosing the form. The quartic obstruction shows the named decomposition cannot be assigned merely from matrix dimensions.
* [Seven K3 quotients and distinct Fano seven](https://github.com/eliottcassidy2000/math/blob/8b742f07c221e444118932adfa8ed83972afd15f/05-knowledge/results/six_seven_gale_cube_20261025/CHARACTERS.md) keeps the two kinds of seven separate, with a literal character carrier. Here the seven contraction equations partition the actual 21 edges; no surface or F1 descent is inferred.
* [Pass 992 adjoint spectrum and triality](https://github.com/eliottcassidy2000/each-problem/commit/602665eba9f7eb7899effc72b68871ee590c1cb4) similarly separates root spectrum from a defining matrix; here the obstruction is invariant under continuous conjugacy even though orientation labels change. The peer's completed [binary flip contraction](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2) concerns a different discrete operator.
* Exact symbolic control: {"groups":[[[[2,3],1],[[4,5],1],[[6,7],1]],[[[1,3],-1],[[4,6],1],[[5,7],-1]],[[[1,2],1],[[4,7],-1],[[5,6],-1]],[[[1,5],-1],[[2,6],-1],[[3,7],1]],[[[1,4],1],[[2,7],1],[[3,6],1]],[[[1,7],-1],[[2,4],1],[[3,5],-1]],[[[1,6],1],[[2,5],-1],[[3,4],-1]]],"rowCounts":[7,4,4,4,4,4,4,4],"coeffs":336,"nonzero":0}. Searched the supporting repositories for G2/Fano numeric and structural links; no direct same-statement match. Prior orientation construction used only as context, not a priority assertion.

No proof about Pollock representations, absolute shtuka, Hopf's problem, or any Hamilton extremal conjecture follows.
