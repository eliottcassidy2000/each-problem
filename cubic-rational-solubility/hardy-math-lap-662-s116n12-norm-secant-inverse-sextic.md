# S116n12 transfer: crystallization versus a six-sheet cubic reconstruction

[Archived crystallization](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66) uses a fixed point, an Eisenstein split prime, and a Cayley iteration as examples of deterministic transformation. Neither form change nor convergence proves irreducibility: the archived Q(x)=(1+x)/(1−x) has Q²(x)=−1/x and Q⁴(x)=x on the projective line. One Eisenstein factor π also recovers the split prime as N(π), no independently supplied conjugate needed. A sharper example of the distinction is [Riemann's actual dominant two-parameter binary norm cubic compiler](https://github.com/eliottcassidy2000/each-problem/commit/dcdc16d2d62e59cedf084808ea188a182402dc82). Here we derive an explicit inverse sextic and generic degree six, not a mere dimension count.

## Reconstruction on a nondegenerate port

Work in characteristic zero, with D,a nonzero and P(t)=at³+bt²+ct+d. Given a supplied point (T,X,Z) of X²−DZ²=P(T), seek a preimage (h,r) in the secant chart from Riemann's source. Write w=T−h. The rational line through (T,X,Z) with leaf slopes u,v is
 X(t)=X+u(t−T), Z(t)=Z+v(t−T).
At h+s for s²=D, the compiler requires X(h+s)+sZ(h+s)=r in the base field. Thus u=vw−Z, and r=X+Zw+v(D−w²). These identities remain valid in the split quadratic algebra, by comparing the two coordinates.

The norm-minus-P cubic restricted to this line must be
   −a(t−T)((t−h)²−D).
Matching its quadratic coefficient and its derivative at T gives
   (w²−D)v²−2wZv+Z²=b+3aT−2aw,
   2(Xw−DZ)v=P'(T)+2XZ−a(w²−D).
Put E(w)=2(Xw−DZ), K(w)=P'(T)+2XZ−a(w²−D), A(w)=w²−D and Q(w)=Z²−b−3aT+2aw. The complete ordinary-port inverse polynomial is
   F(w)=A K²−2wZ K E+Q E².
Its degree is exactly six, with leading coefficient a². Define R(w)=(X+Zw)E−A K.

Every chart preimage with E≠0 gives a zero of F. Conversely every root w of F with E(w)R(w)≠0 yields
   v=K/E, u=wv−Z, h=T−w, r=R/E.
It matches the desired quadratic coefficient and derivative; both cubics already have the same leading coefficient and value at T. Their difference has degree ≤1 and vanishing value and derivative at T, hence is zero. At h+s the split factor is exactly r≠0, and its paired factor is P(h+s)/r. The line is therefore exactly the one constructed by the source formula, and its third root is T, even in the multiple-intersection case. This establishes both directions with the exceptional denominator explicitly excluded.

Thus the ordinary port has at most six preimages over any characteristic-zero field. The exceptional E=0 locus is not silently counted as a valid F root: one must test K=0 and retain the slope equation directly. When X≠0 there is only one possible such w; when X=0,Z≠0 there is none. At X=Z=0 the port is wholly exceptional.

## Exact generic degree

On the universal parameter space including a,b,c,D and T,X,Z, d is determined by the norm equation, so the space is irreducible. The nonzero discriminant and resultants Res(F,E), Res(F,R) specify a Zariski-open subset. It is nonempty: specialize D=−1, P(t)=t³+1 and T=X=Z=1. Then
   F(w)=w⁶−3w⁴+12w³−24w+8,
   E(w)=2(w+1),
   R(w)=w⁴−w²+4w−2.
Over F5, the Euclidean algorithm gives gcd(F,F')=gcd(F,E)=gcd(F,R)=1 (the unnormalized constant remainders are all 3). Hence the three relevant integer resultants are nonzero. Every root of F over an algebraic closure is simple and valid on that open subset, yielding six distinct chart preimages. The rational map of the compiler has generic geometric degree six on the universal family. This does not claim exactly six for every specialization or six rational preimages of each rational target.

## Primitive-recursive inverse on the supplied nondegenerate point

Clear denominators in F. Use the ordinary rational-root theorem, separating any factor w^j first: each nonzero rational root in lowest terms has numerator dividing the constant coefficient and denominator dividing the leading coefficient. Enumerate that finite box and test F=0 and ER≠0. The rational arithmetic formulas above yield all ordinary-port rational preimages with explicit height bound. The sextic gives a bounded reconstruction *after a target point is supplied*; it supplies no global witness search for arbitrary smooth cubics. The source's forward dominant map and avoidance theorem remain in force for its norm-star subclass.

## Exact verification

For D in [−3,3] nonzero, a in [−2,2] nonzero, b,c,d in [−2,2], h in [−1,1], r=1,2,3, reconstructed w from the source's forward map using a common denominator, cleared the sextic identity and tested it on all 27,000 samples. All pass. The E=0 port occurred 386 times; on the other 26,614 samples the inverse formula recovers the precise r. The mod5 Euclidean calculation above certifies geometric degree on the generic family, independently of this finite enumeration.

Three archive lenses: [the previous inert/ramified/split arithmetic triad](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b), [marked denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8), and [neutral flip extension](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). [Our exact Eisenstein trace–norm observers](https://github.com/eliottcassidy2000/each-problem/commit/dc1a02e96a68a1ff62ea4e24655aa9d88f83c89d) have nonuniform arithmetic fibers despite paired conjugacy; the present cubic has a finite geometric fiber despite losing the original secant mark. Both distinguish deterministic forward maps, reconstruction budgets, and actual loss of information.

Next test: can a rank-one paired center inherit a marked auxiliary point satisfying the sextic without merely reintroducing the original rational-point decision problem? This note neither assumes that point nor resolves general cubic rational solubility.
