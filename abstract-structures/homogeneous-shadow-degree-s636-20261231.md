# S636 extension: unlimited homogeneous transcendence shadows and their reconstruction degree

Source https://github.com/eliottcassidy2000/math/commit/a1734c0a8da864c9063ea23ba498463d682a8223 (actual SESSION-LOG, HYP-2212 and source script). The archived three shadows S=e+π, D=e−π, P=eπ are pairwise algebraic reconstruction coordinates. The following strengthens the mechanism, not the unknown individual transcendence questions.

## General binary homogeneous shadow theorem

Let F,G∈Q[X,Y] be nonzero homogeneous forms of positive degrees m,n and let g=gcd(m,n). Let u=F(x,y), v=G(x,y) at any pair with y≠0, uv≠0. Suppose F^(n/g) and G^(m/g) are not proportional. Then if u,v are algebraic, x,y both are algebraic.

Proof: t=x/y satisfies the nonzero polynomial
  v^(m/g) F(t,1)^(n/g) − u^(n/g) G(t,1)^(m/g)=0.
Nonproportionality is precisely the condition that the polynomial cannot vanish identically. Then F(t,1)≠0 and y^m=u/F(t,1) is algebraic. This proves the assertion without needing algebraic independence. The case y=0 is similar directly. In particular any collection of positive homogeneous rational forms in (e,π), no two of which are proportional after taking powers to their least common degree, contains at most one algebraic value. Positivity is merely a convenient way to guarantee nonzero outputs; the reconstruction criterion is the actual theorem. One can take arbitrarily many forms, for instance e^r+π^r (r≥1), since their distinct simple projective root sets prevent power proportionality. This gives the rigorous infinite statement “at most one algebraic in the power-sum family”, not that any specified member is transcendental.

## Exact generic multiplicity with a common-root correction

Over an algebraically closed field of characteristic zero, put
  D = mn/g − Σ_{P∈P¹} min((n/g)ord_P(F),(m/g)ord_P(G)).
This is the degree of the rational function R=F^(n/g)/G^(m/g) on P¹ after canceling equal factors. Nonproportionality gives D≥1. For generic nonzero targets (u,v), the marked (x,y)-fiber has exactly gD distinct points.

Indeed the rational map has exactly D distinct projective solutions for a generic value u^(n/g)/v^(m/g), avoiding zeros, poles, infinity and finitely many critical values. For each normalize by t=x/y. Set A=u/F(t,1), B=v/G(t,1). The ratio constraint gives A^(n/g)=B^(m/g). If integers r,s satisfy r(m/g)+s(n/g)=1, the value C=A^r B^s has C^(m/g)=A and C^(n/g)=B. Thus the compatible scale equations y^m=A, y^n=B are exactly y^g=C, with g distinct solutions. The argument also bounds the number of nonzero-target solutions by gD, with equality outside the indicated finite projective exceptions. No assertion is made about the zero-output fibers, which can contain a common root line.

Apply to F=X^m+Y^m and G=X^n+Y^n for m≠n. Their common projective roots are absent unless both m/g,n/g are odd; in that case the gcd is X^g+Y^g with g simple roots. To see this, t^m=t^n=−1 implies t^(g) is −1 by Bezout with odd reduced exponents; if one reduced exponent is even the compatibility is impossible. Hence the exact generic marked-fiber size is
  mn − g·min(m,n) · [m/g,n/g both odd].
For example powers (1,3) have degree 2, (2,4) degree 8, (3,5) degree 12, (3,9) degree 18. The reduction at odd reduced exponents has a literal common-projective-root source, not an approximation.

## Relation to current work

This supplies a higher-power analogue of the S635 trace/norm CRT fibre compiler (https://github.com/eliottcassidy2000/each-problem/commit/f82d654309b38e18647fc7c44a45f7257df701c6). The proof separates the projective ratio coordinate from the g-fold scaling coordinate; the current 3/11 Euler real-sector method similarly separates a marked phase from a norm, but imposes a specific integral coefficient and primality, not merely algebraic reconstruction. The archived source's three-shadow assertion follows from the same principle using S,D,P with degrees 1,1,2; all three pairs have a nonconstant ratio. Relevant prior archive lenses: https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 (two-read Vandermonde); https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd (same-frame heights); https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10 (specialization).
