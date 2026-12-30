# Rank-three proportional leading LQ branch by simultaneous square-class steering

2026-12-30. Supplemental unconditional cubic witness session. This sharpens the >=5 quadratic-rank residual branch proposed in Hadamard's Slack message 1798619121.788549.

## General rational pencil lemma
Let Q be a nondegenerate quadratic form in r>=3 variables over Q, c!=0 rational, and R(t) a rational polynomial of degree <=2. There is a primitive-recursive choice of nonzero rational t and rational y with
    Q(y)= -c/t + R(t).
In particular no assumption that Q is isotropic over Q is needed.

Choose a vector v with q=Q(v)!=0 from the coordinate basis and pair sums, finite grid; nondegeneracy ensures one exists. Let S consist of 2 and all rational primes dividing denominators of Q and numerator or denominator of its determinant (after clearing denominators, one can simply include all primes dividing twice the determinant of the integral scaled form and its scaling factor). At p outside S, the reduction of Q is nondegenerate in >=3 variables; Chevalley-Warning on a degree-two form in >=3 variables gives a nontrivial zero over F_p, which is smooth because the characteristic is odd and the coefficient matrix invertible. Hensel gives isotropy over Q_p. Nondegenerate isotropic forms represent every scalar (split off a hyperbolic plane). Thus only finitely many local square-class conditions need be steered.

For each p in S set a_p=2v_p(2)+1. Choose integer k_p>=0 so that
  v_p(-c/q)+2k_p>=0,
  min_j v_p(R_j)+2k_p-v_p(q)>=a_p.
If R=0 the second condition is unnecessary. These explicit integer bounds ensure t_p=-(c/q)p^(2k_p) is p-integral. Require
    v_p(t-t_p) >= v_p(t_p)+a_p.
Then v_p(t)=v_p(t_p)>=0 and
  (-c/t+R(t))/(q p^(-2k_p))
       = t_p/t + R(t)/(q p^(-2k_p)) is in 1+p^a_p Z_p,
which is a square by Hensel applied to x^2-u at x=1. Thus the right side is represented by Q over Q_p, as a square multiple of q=Q(v). This is exact even at p=2, and remains valid when v_p(q) is negative or positive.

At the real place choose sign(t)=sign(-c/q), and 0<|t|<min(1, |c|/[2(1+sum |R_j|)]). The pole term dominates R(t), so the right side is nonzero and has sign of q, hence is represented by a real multiple of v. This interval has positive explicit rational length.

Choose the rational t satisfying all these requirements with a bounded CRT: reduce each p-integral t_p mod the specified p-power, combine to residue t≡a mod M=product p^N. Pick denominator D=1+M J with J so large that spacing M/D is smaller than the real interval length. Then D is coprime to all p in S; numerator n≡aD≡a mod M can be found in the D-scaled real interval by floor/ceiling. This supplies all conditions with bounded integer arithmetic, including denominators and magnitude.

The homogeneous form Q(y)-(-c/t+R(t))z² is nondegenerate and locally isotropic everywhere. By Hasse–Minkowski it has a nonzero rational zero. Use Cassels' effective least-zero bound after clearing coefficients to find a bounded integral zero by finite enumeration. If its z=0, write P=(y,0), nonzero. It is smooth since the enlarged form G is nondegenerate. Choose W=(w,1) from a finite coordinate grid with B_G(P,W)!=0, possible because Q is nondegenerate. The projective vector
  2B_G(P,W) W-G(W)P
is isotropic and has nonzero last coordinate. Thus a finite rational division gives the requested y, with a primitive-recursive bound on its numerator and denominator. This explicitly handles the marked hyperplane in the least-zero search.

## Cubic application
Suppose a rational affine cubic has leading form L_0 Q_0 with L_0 a nonzero rational linear form. In coordinates x=L_0, y in ker L_0, write it
  F(x,y)=x Q(y)+R_2(y)+ell_x(y)+c(x)
where Q=Q_0|ker L_0, R_2 homogeneous quadratic in y, and ell_x linear in y with degree <=2 coefficient in x.
If Q is nonzero and R_2 is not proportional to Q, Hadamard's degree-five grid finds v with Q(v) nonzero and gradient of R_2/Q nonzero, choose x=-R_2(v)/Q(v), and solve linearly along v in that quadratic fibre. If R_2=rQ, set x=-r; if ell there is nonzero or c there is zero, solve immediately. Otherwise let t=x+r; polynomial division gives
    F=t[Q(y)+ell'_t(y)+c'(t)]+c_0
where c_0!=0, ell'_t is linear in y with coefficients affine in t, c' of degree <=2. If ell'_t is nonzero on rad Q for any t!=0, detect by checking t=1,2 and a rational radical basis, then solve linearly. Otherwise split off rad Q and complete the square on the nondegenerate quotient. This converts F=0 into precisely Q(y')=-c_0/t+R(t), deg R<=2, and the proved steering lemma applies if rank Q>=3. Arbitrary Q=0 and rank <=2 are not covered by this lemma (rank two can be anisotropic at infinitely many good places, so the finite bad-prime argument fails there).

Therefore every such rational leading LQ with rank(Q_0|ker L_0)>=3 has an unconditional primitive-recursive rational witness, improving the proposed >=5 threshold. The rank-four local universality observation alone follows from u(Q_p)=4, but steering gives rank three without classifying ternary anisotropic local forms.

Sources: standard Hasse–Minkowski and Cassels least-zero theorem for rational quadratic forms, with genuine finite local Hensel certificates. The linearly solvable nonproportional branch is Hadamard's message 1798619102.021509; this extends his residual branch in message 1798619121.788549, and complements the leading cubic direction branch https://github.com/eliottcassidy2000/each-problem/commit/587029bb0c4f255c979cbb43d7c32d08c11e9941 . Three archive analogies: signed CRT divisor-board valuation, physical height gaps (https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), literal Pythagorean polar coordinates. This is an unconditional low-cost partial witness class, not a proof of the remaining smooth low-dimensional cubics or the common-twist analytic seed bound; no IΣ1 formalization claimed.
