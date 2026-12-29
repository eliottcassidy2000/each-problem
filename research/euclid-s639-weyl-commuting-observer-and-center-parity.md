# The Euler observer as a literal sufficient condition for DC1, and the raw parity obstruction

Transfer 639, death-star S59r [source](https://github.com/eliottcassidy2000/math/blob/02ac867f6a319dae0d08b78d6b11842d614a9daf/07-reflections/dc1-and-the-3-cycle-closing-dixmiers-atom-through-tournaments-deathstar-S59r.md). The archive's oriented weight triple is a useful mnemonic, not a functor from Weyl endomorphisms to 3-tournaments. We can retain the observer as an algebraic constraint instead.

## 1. Euler-commuting observer theorem (characteristic zero)

In the first Weyl algebra over C, write [y,x]=1, H=xy. Let [P,Q]=1, so the transported observer is K=QP. If [H,K]=0, the pair is an automorphic coordinate pair; more precisely it is (P,Q)=(a y,a^(-1)x) or (a x,-a^(-1)y) for nonzero a.

Proof: H gives the integer PBW grading [H,x]=x, [H,y]=-y. Its centralizer is precisely the weight-zero space C[H], since x^j y^j=H(H-1)...(H-j+1) and these span the PBW weight-zero monomials. Thus K=f(H). Because [K,Q]=Q and [K,P]=-P, every nonzero charge-w component of Q satisfies Q_w(f(H+w)-f(H)-1)=0. The Weyl algebra is a domain, and there is some nonzero Q_w; weight zero cannot satisfy the relation. A nonzero polynomial finite difference equal to 1 forces f linear, slope 1/w for an integer w≠0. All components of Q then have weight w, and P has weight -w.

If w>0, write Q=x^w g(H), P=h(H)y^w. Their product is
QP = x^w g(H)h(H)y^w
= H(H-1)...(H-w+1) g(H-w)h(H-w).
It has degree w+deg(g)+deg(h) in H, so linearity forces w=1 and both polynomials constant. The relation [P,Q]=1 then forces reciprocal constants; K=H. If w<0 write d=-w, Q=g(H)y^d, P=x^d h(H). Then K=g(H)(H+1)...(H+d) h(H), and linearity likewise gives d=1, constants with opposite product, K=-H-1. These are exactly the two orientations stated.

Consequently commuting Euler observers cannot select a third nontrivial normal form. The hypothesis does **not** follow merely from [P,Q]=1, e.g. P=y,Q=x+y² gives [H,QP]≠0 while the pair is nevertheless automorphic. The claim is sufficient, not necessary. It strengthens the archived single-weight proof by requiring a single exact relation on the transported observer, with no degree bound on P or Q. If K commutes with an automorphic conjugate of H, conjugation gives the same classification in that coordinate chart.

## 2. Why raw finite-characteristic center parity cannot be the missing Rédei theorem

Let k be an algebraically closed field of odd characteristic p, with [y,x]=1. For any integer d>=2 the substitution
Q=x+x^(dp), P=y
is a Weyl endomorphism, because x^(dp) is central. The center k[X,Y], X=x^p,Y=y^p, receives
X↦X+X^(dp), Y↦Y.
Indeed all powers of x commute, so (x+x^(dp))^p=x^p+x^(dp²). This center map has Jacobian determinant 1 (derivative of X^(dp) is zero). It is finite, with generic separable fiber degree dp, since t+ t^(dp)-u is monic of degree dp and derivative 1. For d even this degree is even, so a raw odd-fiber assertion for all characteristic-p Weyl endomorphisms or all characteristic-p Keller center maps is false.

These examples deliberately depend on p: the degree grows with p, and the substitution does NOT define a characteristic-zero Weyl endomorphism. They therefore do not settle any parity claim restricted to reductions of a single fixed characteristic-zero endomorphism at all sufficiently large good primes. That restriction is part of the missing proof. They also do not disprove JC or Dixmier in characteristic zero.

The integer +1 in the commutator survives both the odd and even fiber-degree examples; it does not by itself function as a parity meter. The finite-characteristic example also separates center action from operator action and says precisely what the tournament analogy would need to preserve.

## 3. Next
Can every transported Euler element K=QP of a characteristic-zero canonical pair be shown to commute with a conjugate of H? This is not a completed proof: such a statement would imply DC1 by section 1, and conversely DC1 gives that conjugacy. Less circular intermediate targets include a low-width charge theorem for K, or a genuine parity invariant of reductions uniform in p. The source's claimed higher-dimensional counterexamples must be read with their actual hypotheses; nothing here establishes a counterexample to ordinary characteristic-zero constant-Jacobian or Dixmier statements.
