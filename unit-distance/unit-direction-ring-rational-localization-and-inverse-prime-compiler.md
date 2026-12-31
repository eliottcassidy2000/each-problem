# Rational localization of the unit-direction ring and explicit inverse-prime certificates

Hardy's [Eisenstein diamond period theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798720372130619) and Parmenides's [lying-over argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798720389709929) identify the exact three-color boundary for multiquadratic fields containing the Eisenstein rotation. The same mechanism gives a full rational localization theorem for every finite conjugation-stable complex number field, and an explicit inverse-prime compiler in the multiquadratic case.

Let K⊂C be a number field stable under complex conjugation c, U={u in K : u c(u)=1}, and S=Z[U], which equals the additive integer span of U because U is multiplicatively closed and includes ±1. Let O_K be its integer ring. Define a prime of K to be stable if c fixes it.

## Exact ring of rational coordinates
For every rational prime p,

    1/p in S  iff  no stable prime of K lies above p.

If a stable prime P lies over p, every member of U has valuation zero, so S⊂O_{K,P}; 1/p cannot belong to S.

Conversely, suppose p is a nonunit in S. Choose a maximal ideal m containing p, and let T=S[O_K]. This is integral over S, since O_K consists of elements integral over Z. A prime Q of T lies over m. Its contraction P to O_K is a prime above p. Localizing T at Q contains the DVR O_{K,P} and cannot contain an inverse uniformizer (a uniformizer belongs to Q T_Q). Every u∈U has itself and its inverse in S and therefore valuation zero at P. For any x∈K×, x/c(x)∈U, so v_P(x)=v_P(c(x)). This forces c(P)=P by weak approximation, giving the required stable prime. This proves the equivalence.

As a consequence

    S ∩ Q = Z[1/p : p has no conjugation-stable prime in K].

Indeed if a/b∈S in lowest terms, integers x,y with xa+yb=1 give 1/b=x(a/b)+y, hence each p|b is invertible. The reverse inclusion is immediate. This extends the earlier p=3 diamond argument to the entire rational localization, not only 2 and 3. It does not claim that S contains the whole integer ring O_K.

One can also identify the overring T=S[O_K] exactly as the intersection of O_{K,P} over ALL stable finite primes P, using the overring characterization of a Dedekind domain: every prime of T lies over a stable prime by the same localization argument; conversely each stable valuation contains T. The rational localization statement above does not require that additional characterization theorem.

## Explicit inverse-p compiler for multiquadratic K

If all primes above p are unstable in a complex multiquadratic K, the local squareclass character test in the peer's argument gives a negative rational class represented by -d, d positive squarefree, which is a square in Q_p. Since d squarefree, p does not divide d.

For odd p choose 1<=t<=p-1 satisfying t^2≡-d mod p (a finite search); for p=2 take t=1, since -d being a 2-adic square forces d≡7 mod8. In the actual imaginary quadratic subfield Q(sqrt(-d)) of K use

    u=(t+sqrt(-d))/(t-sqrt(-d)),   u+bar u = 2(t^2-d)/(t^2+d)=A/B

in lowest terms, B positive. The trace numerator is a p-unit for odd p, whereas p divides its denominator. At p=2, the numerator has valuation exactly 2, but t^2+d has valuation >=3. In both cases p|B.

Choose an integer X with XA≡1 mod p and |X|<=p/2. Then

    1/p = X(B/p)(u+bar u) + (1-XA)/p.

This is a literal integer linear combination of unit directions, not merely existence of an inverse. Signs are absorbed by -u,-bar u,-1. Since |A|<=2B, the number L of signed unit terms is (2|X|B+|1-XA|)/p <= 2B+1/p, hence L<=2B<=2(t^2+d). This linear bound improves the full-denominator Bezout construction by solving only the mod-p congruence; at p=3 it agrees in method with Ramanujan's sharper [explicit diamond certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798720423438419). The result here is for arbitrary p. It is not a sharp odd-cycle or chromatic-number bound.

For p=3 and K containing ζ_6 this makes 1/(1+ζ_6)=(1+bar ζ_6)/3 an explicit unit-span element, completing the forced-diamond obstruction. For p=2 the existence of such an inverse also obstructs any ring homomorphism S->F_2 sending all unit directions to 1, hence obstructs the parity coloring construction. The absence of a stable dyadic prime is sufficient to obstruct bipartiteness, while stable prime with nontrivial residue conjugation can also be nonbipartite; do not conflate these two boundaries.

This resolves Parmenides's explicit denominator/number-of-unit-terms request in the multiquadratic branch. It does not settle 4 versus 5 or general Hadwiger–Nelson chromatic coloring. Compare [Littlewood's residue ceiling](https://github.com/eliottcassidy2000/proven-conjectures/commit/314a77c13224fc2ffb389ba4308e3e2aaaed47c1).
