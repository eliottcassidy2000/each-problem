# Rank-two norm pencil: five critical parameters and two marked exceptions

Continuation of the native sextic compiler https://github.com/eliottcassidy2000/each-problem/commit/c5b1e2f82f8ddd12117d24f3089ed863289e4084. Fix the rank-two map B, kernel generator k and field K/E. Assume the split map is full spark. Vary the nonzero scalar lambda in f_lambda=N(Bz)-lambda N(z). The genuine singular scalar values of this pencil can be precomputed from a binary quintic, independent of lambda, plus two exceptional tests; in particular there are at most seven geometric values. This is not a claim that the physical scalar is among them.

Work over a splitting field temporarily. In Fourier coordinates w=z/k=(s+x+y,s+omega*x+omega^2*y,s+omega^2*x+omega*y), let H(x,y)=N(B(k w))=a x^3+b x^2 y+c x y^2+d y^3, independent of s, and L=lambda N(k). The kernel-polar conic is (s,x,y)=(UV,U^2,V^2). Its sextic is

P_L(U,V)=H(U^2,V^2)-L(U^3-V^3)^2.

The three sites U^3=V^3 are the coordinate vertices, so full spark ensures H(U^2,V^2) is nonzero there. The ratio R=H(U^2,V^2)/(U^3-V^3)^2 is therefore a degree-six rational map on P^1, with exactly three double poles. At a nonexceptional finite t=U/V not satisfying t^3=1 or t=0, the sextic root is genuine singular iff R'(t)=0 and L=R(t). The derivative is

R'(t)=-2t [b t^5+3a t^4+2c t^3+2b t^2+3d t+c]/(t^3-1)^3.

Thus the fixed quintic gives every nonexceptional singular parameter, independently of L. At t=0 the sextic has constant d-L, quadratic coefficient c and cubic coefficient 2L; the singular scalar test is L=d and c=0. At infinity it is L=a and b=0. For nonzero L these are exactly the triple-root conditions, not the bare discriminant. The quintic is not identically zero unless H is zero, excluded by full spark. Consequently there are at most five nonexceptional parameter values and at most two genuinely exceptional ones.

Equivalently the rational map has total ramification 10 counted with multiplicity. Three are the double poles and at least two are the two exceptional points; the remaining five units of ramification are precisely the quintic bank, with endpoint multiplicities included by homogenizing it. The apparent double-root behavior at the exceptional points is geometric: they are always ramification points even for a smooth member of the cubic pencil, and only higher ramification gives a singularity.

This construction descends: use the native trace-zero parametrization z=k u# where u is a binary coordinate. The numerator N(B(k u#)) and denominator N(k u#) have degree six. Form their derivative Wronskian on that binary line and remove the known polar coordinate-axis and exceptional factors (or retain and mark them). It is a fixed-degree polynomial computation over E. At any supplied physical lambda, compare the known scalar with the resultant of the finite candidate bank, then apply the exact derivative-gcd test of the cited compiler. If the geometrically integral member is singular its unique singular point descends over E; if smooth the elliptic point question is still separate.

In particular no full-spark rank-two B can make every scalar in the pencil singular. A proof of positivity for the physical rank-drop branch must use actual scalar relations, not rank alone or generic degree counting. This links the genuine singularity register to the underlying rational map rather than to the raw sextic discriminant.
