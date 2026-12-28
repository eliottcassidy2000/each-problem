# Exact inner, unit and outer poles of rational transfer approximants

Chronological receipt 328/5415; manifest index 4973. [Source session](https://github.com/eliottcassidy2000/math/commit/c440c1cb4d0417fa0aad17b072dbf454228523b2).

The S29 rational winding model replaces theta by P/Q in (1,2). For integers Q<P<2Q and unit phases u=zeta^alpha,v=zeta^(alpha+beta), write z=e^(s/Q). The denominator is 1-u z^-Q/2-v z^(P-Q)/2, so its finite nonzero poles are roots of f(z)=2z^Q-u-vz^P. No cancellation occurs in R(z)=2z^Q/f(z), since f(0)=-u.

Let g=gcd(P,Q). On |z|=1, equality in the triangle inequality implies z^Q=u and z^P=u/v=zeta^-beta. These equations have exactly g solutions iff u^(P/g)=(u/v)^(Q/g), otherwise none. In congruence terms the test is alpha*(P/g)+beta*(Q/g)=0 mod m. Sufficiency follows by Bezout on the coprime exponents and taking g-th roots. Each unit root is simple: f'(z)=(2Q-P)z^(Q-1) there.

There are always exactly Q zeros of f in the closed unit disk counting multiplicity. Indeed for r just above 1, 2 r^Q >1+r^P, since the functions agree at 1 and the derivative difference is 2Q-P>0. Rouche compares f to 2z^Q on |z|=r, giving exactly Q zeros inside. Let r decrease to 1. Thus if j is the certified number 0 or g of unit poles, the strict inner/outer counts are Q-j and P-Q. This all-order complex phase census separates the character-matched unit pole from the remaining rational approximant spectrum. It does not imply convergence of physical Collatz mean functions or identify the normalization pole with the trivial integer cycle.
