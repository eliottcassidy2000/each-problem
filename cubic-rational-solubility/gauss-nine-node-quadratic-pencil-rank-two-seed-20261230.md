# Nine-node symmetric cubic: explicit quadratic-root obstruction with a rank-two rational seed

Status: exact characteristic-zero certificate, not a general primitive-recursive decision. Complements the four-dimensional lift theorem and the peer's split-root Selmer obstruction (each-problem e0f24bb0a67aeda470ad32a029302c977c20ef86). Here the two selected roots are genuinely quadratic conjugates, neither is even locally soluble, and the rational witness has rank two.

## Form and seed

Write M=[[X,u,v],[u,Y,w],[v,w,Z]]. Take
g=x³−9z³, h=(3/2)y³−9z³, Q=g²+h², and
F=X³+(9/4)Y³+162Z³−9(3XZv−v³)−(27/2)(3YZw−w³)+(27/2)det M.
Its restriction at M=zz^t is g²+h². This is precisely the cross/internal contraction lift of the peers plus the free determinant. In fact any simultaneous diagonal form g=a x³+c z³, h=b y³+d z³ with Q=g²+h² admits the rational rank-two seed M12=M21=1, all other entries zero, for *every* determinant coefficient, since the x³y³ term of Q is zero. Under a supplied rational linear chart the seed transports by congruence. This is a PR witness in that chart, no search for a plane cubic.

The two pencil factors g±ih over Q(i) have valuations 0,1,2 on their three coefficients at the inert prime 3: 1, ±3i/2, −9(1±i). Every nonzero ternary vector has a unique least term valuation modulo 3, so neither factor has a local point there. The base intersection x³=9,z=1,y³=6 is reduced of cardinality nine. It is a single Galois orbit: over Q(ζ3), valuation at 2 forces the exponent of 6 to vanish mod 3 in any cube relation; valuation at 3 (ramification index 2) then forces the exponent of 9 to vanish. Kummer independence gives degree 9 over Q(ζ3), hence degree 9 over Q. No rational low-degree base mark.

## Exact global singular locus (no floating-point or sampling)

Over the algebraic closure scale via M=D M' D, D=diag(α,β,1), α³=9, β³=6, and divide by 81. Suppress primes. The polynomial is
F0=X³+Y³+2Z³−3XZv+v³−3YZw+w³+λ det M,
where r=2λ/3, r³=4. All singularities can be solved as follows.

At Z=0, the u equation gives vw=0. If v=0,w≠0, the w and X equations require X=w/r and 3X²=λw², hence r³=2, impossible. The swapped case is identical. If v=w=0, the X,Y,Z equations force X=Y=u=0. Thus no singularity at infinity.

At Z=1, the u equation gives u=vw. Put d1=v²−X, d2=w²−Y. The v,w derivative equations become d1+r v d2=d2+r w d1=0. If 1−r²vw≠0, X=v²,Y=w² and the X,Y derivatives give v(v³−1)=w(w³−1)=0. The Z derivative gives v³+w³=2, so v³=w³=1. These nine points are ordinary nodes: the three equations for u,d1,d2 have independent Jacobian directions, and after they are eliminated the X,Y derivatives are the simple equations v⁴−v=0 and w⁴−w=0 at cube roots of unity. Thus the affine Hessian rank is 5.

In the exceptional case vw=r^(−2), put t=v³≠0, e=r d2/v, s=r³=4. Then X=v²(1+e), Y=r^(−4)/v²−ev/r. The X,Y,Z equations, rescaled, imply
 t(1+e)²=1+e/2,
 (1−est)²−s²t+es³t²/2=0,
 2−t−1/(s²t)+3e/(2s)−3et/2−e²t/2=0.
The first implies e≠−1, so t=N/D with N=2+e, D=2(1+e)². Substitution in the last two, clearing nonzero denominators, yields
 A=8e⁴+32e³+16e²−96e−120,
 B=80e³+296e²+336e+120.
They are coprime: mod 101 the Euclidean remainder chain (ascending coefficient order) is
 [82,5,16,32,8], [19,33,94,80], [38,92,22], [38,51], [29], [].
Because leading coefficients survive, modulo-prime coprimality proves rational coprimality. Thus the exceptional branch is empty over the algebraic closure. This proves exactly nine ordinary nodes in a single orbit. A reducible hypersurface would have a positive-dimensional intersection of components in its singular locus; a cone with nine nodes would have a singular line. Neither occurs.

## Scope and transfer

This supplies an explicit arithmetic barrier to selecting a soluble pencil factor even after imposing irreducibility, noncone, precisely nine ordinary geometric singularities, and one transitive nine-site orbit. It also positively resolves the exhibited rank-two seed without any moving-plane search. It does not assert that an arbitrary Galois-conjugate pair of cubics is simultaneously diagonal or that all rank-two carriers have rational points. The determinant coefficient changes only the transverse geometry and cannot repair the locally empty rank-one pencil.

Three archive sources: [fixed-score versus ambient Hessian](https://github.com/eliottcassidy2000/math/commit/406564882ff2935cf6e823a31f11bcd6cb66c808) (differentiate the full ambient object, not only its restricted values); [Petersen joint binary/ternary polarization](https://github.com/eliottcassidy2000/math/commit/c0ac06e341718571f1345c858af6da7a36e941fd) (joint valuation registers rather than separate scalar marginals); [adjugate-precision dual cokernel](https://github.com/eliottcassidy2000/math/commit/94c59cc47f6b3ed1db6c1e3f8ced0cd3419b81c8) (keep singular determinant branch instead of dividing it out). These are structural analogies, not logical dependencies. The coefficient-trace and local-rank/global-height concept cards in abstract-structures distinguish field descent from actual rational solubility.
