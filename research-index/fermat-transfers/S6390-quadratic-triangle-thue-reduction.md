# S6390: The unrestricted positive quadratic triangle reduces to one cubic Thue equation

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/dyadic29_prime_pentagon_monster_aliquot_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

The archived normalized pattern is −q→p→−1→−q under y↦(y²−D)/A, A,P=q notation here A,p,q are positive integers with p,q>1. The three equations give D=p²+A, Aq=p²+A−1, q²−p²=A(p+1); hence (p−1)(p+1−A)(p−1+A)=A³. The p+1−A factor is positive. Put x=(p−1)/A=a/b>0 reduced. The equation rearranges to
A=2ab(a+b)/(b³+ab²−a³).
The positive integer denominator N=b³+ab²−a³ is coprime to a, b and a+b separately (reduce modulo each). Thus integrality of A forces N|2; N is odd for every coprime parity pair, so N=1. Conversely every positive coprime solution of the cubic Thue equation b³+ab²−a³=1 supplies
A=2ab(a+b), p=1+A a/b=1+2a²(a+b), q=1+a(p+1)/b, D=p²+A.
The q expression is integral since a³≡−1 mod b follows from the Thue equation. Substitution into the three arrow identities proves the converse; q>p follows from the positive difference q²−p²=A(p+1). Hence the original dyadic uniqueness is a special case of an exact unrestricted positive Thue reduction. For b>1 a>b, and the cubic in a is decreasing on [b,2b]. Binary searching the unique crossing using exact integer arithmetic for 1≤b≤10000 yields just (a,b)=(1,1), the known A=4,D=29,p=5,q=7. This is a finite check, not a claim about all solutions to the Thue equation. In particular the full uniqueness question now has a concrete classical Diophantine target.
