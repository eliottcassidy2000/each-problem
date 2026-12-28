# Exact six-factor owner normalization for integer fruit scores
Extends the independently matched active-owner obstruction https://github.com/eliottcassidy2000/each-problem/commit/a3bfd2313a03f8b627dd2273840a5df33e454c75 and https://github.com/eliottcassidy2000/each-problem/blob/316954849b13b5d135c992aceb50c73df6d2933c/number-theory/rational-fruit-denominator-prime-ownership.md.

Let a+b+c=M be primitive, T=2(N+3) integer. Then every prime p|M is active iff v_p(M)>v_p(T). Indeed if inactive, none of a,b,c is divisible by p, so M(ab+bc+ca)=Tabc gives v_p(M)<=v_p(T). If active, precisely one numerator has p-adic valuation positive and ab+bc+ca is a unit, hence that valuation is exactly v_p(M)-v_p(T)>0. The constraint is bidirectional for actual solutions. Thus total active product U=uvw=M/gcd(M,T), with u,v,w assigning the full positive exponents to their respective numerator owners. The factors outside M are paired with equal valuations as proved earlier, so
 a=uAB, b=vAC, c=wBC,
where u,v,w mutually coprime, A,B,C mutually coprime, and gcd(ABC,M)=1. Write K=gcd(M,T), D=T/K. Both are fixed finite divisors of T and
  uAB+vAC+wBC=K uvw,
  Auv+Buw+Cvw=D ABC.
In reciprocal triangle variables x=A/w, y=B/v, z=C/u these become
 xy+xz+yz=K,    (x+y+z)/(xyz)=D.
Proof: divide the first by uvw and the second by ABC respectively. Positivity remains the strict triangle inequality. In particular for score 4, (K,D) is one of (1,14),(2,7),(7,2),(14,1). This is a finite arithmetic separation of the scale parameter that preserves the exact numerator prime supports; it does not settle rational points on the resulting curves.

There are also local inactive-prime restrictions: if p|M is inactive and p≡2 mod3, then v_p(M)=v_p(T) (for odd p, a²+ab+b² has no nontrivial zero mod p; use c≡−a−b). If p=2 divides M it cannot be inactive since three odd numerators sum odd. For p=3 inactive with v3(M)>=2, the unit numerators must all agree mod3. Then a²+ab+b² has valuation exactly one while M(a+b) is divisible by 9, so v3(T)=v3(M)+1. These tests sharpen the admissible denominator factorization without assuming any prime distribution. No unrestricted fruit existence or nonexistence proof is claimed.
