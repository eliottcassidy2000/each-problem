# Explicit polynomial-height tangent compiler at rational infinity points

30 December 2026. The mass-five tangent discoveries of [Hardy](https://github.com/eliottcassidy2000/each-problem/commit/e4840bb5f3b19b8c15b9fba44172e1bc3390bc75) and [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/3a54d6d6b4a97dc2ab5e3891b7f97b3d95569188) suggest a broad primitive-recursive positive branch, independent of Mordell–Weil rank. This is a first-point bound on a named branch, not a proof that the remaining genus-one flex cases are soluble.

Let p(x,y) have exact total degree three and integer coefficient mass S≥1; F(X,Y,W) its homogeneous cubic. Its infinity divisor is the nonzero binary leading cubic F(X,Y,0). Every rational infinity point P=[a:b:0] can be enumerated with gcd(a,b)=1, max(|a|,|b|)≤S: use the rational-root theorem after removing any zero endpoint roots (including [1:0],[0:1]). This yields a finite PR list.

## Smooth nonflex transverse infinity point

Let P be smooth and its tangent not be the line W=0. Write g=∇F(P); at least one of g_X,g_Y nonzero, say g_X. Take Q=(−g_W,0,g_X). This lies on the tangent and has nonzero W coordinate, hence is independent of P. If only g_Y is nonzero use the analogous choice. In the homogeneous expansion
 F(sP+tQ)=s t² C+t³ D,
 C=[s t²]F(sP+tQ), D=F(Q),
 the first two terms vanish by F(P)=g·Q=0. If C≠0 (the actual intersection is not a flex), the residual point is

 **[D P−C Q]**, with nonzero last coordinate −C g_X.

This works also when D=0, giving Q. If the entire line lies in F, take Q directly. If C=0,D≠0, P is a triple-contact point and this tangent supplies no affine point.

The arithmetic bounds are direct: max |P_i|≤S, max |Q_i|≤3S³, |C|≤3S·S·(3S³)²=27S⁸, and |D|≤S(3S³)³=27S¹⁰. Thus each homogeneous coordinate of the residual point is at most 108S¹¹ in absolute value, so every reduced numerator and positive denominator of its affine coordinates has height ≤108S¹¹. This is a literal PR witness compiler, with no search over heights and no number-field extension. For a rational nonflex infinity point, the tangent could formally be infinity itself only if the root of F(X,Y,0) is repeated; hence the explicit transverse guard must be retained.

## Singular rational infinity point

If P is singular, the expansion has the same form for arbitrary Q. For a geometrically integral plane cubic, multiplicity at P is exactly two (multiplicity three at an isolated point would give a union of lines over the algebraic closure). Hence C(Q) is a nonzero homogeneous quadratic; its restriction W=1 is a nonzero polynomial. Some Q=(u,v,1) with u,v∈{−1,0,1} has C(Q)≠0 by the three-point interpolation lemma. Then D P−C Q is affine as above. Here |D|≤S and |C|≤3S², giving the sharper bound ≤4S². Thus a rational singular infinity point also gives an explicit polynomial-height positive branch. A singular geometrically integral plane cubic has a unique geometric singular point, which descends; if it lies at infinity this routine finds it on the original rational-root list.

These statements do not turn a tangent flex or a curve with no rational infinity point into a positive witness. The rank-zero flex bank around mass five is a concrete reason that the guard cannot be dropped.

## Monic pure-cube closed formula

Normalize signs so the leading head is x³+y³. Write
 p=x³+y³+A x²+Bxy+C y²+D x+E y+F.
The rational infinity point is [1:−1:0]. Set k=−(A−B+C). The tangent is y=k/3−x. Substitution cancels x² identically and gives
 3*(linear coefficient) = L=−k²+(B−2C)k+3(D−E),
 27*(constant) = M=k³+3Ck²+9Ek+27F.
When L≠0 the affine residual coordinates are exactly
 x=−M/(9L), y=(3kL+M)/(9L).
This is the same tangent used in the mass-five and mass-six examples, now a literal integer calculator. With U=|A|+|B|+|C|+|D|+|E|+|F|=S−2, |k|≤U, |L|≤3U²+3U, |M|≤4U³+9U²+27U. In particular the residual height is bounded by 13U³+18U²+54U (or any larger simple polynomial), independent of a cubic elliptic rank computation. The maximal tangent height is not the least witness height.

Example p=1+x³+y³−x²+2y (mass six) has k=1,L=−7,M=46, giving (46/63,−25/63), the already observed exact height-63 witness. On the mass-six normalized pure-cube bank with positive constant and remaining mass 4, 206 coefficient arrays have L≠0. Direct integer replay gives maximum **tangent** height 83 (3+x³+y³+y²), but it has the small witness (1,−2) of height two. Thus a large tangent numerator is not evidence of a large minimum. All four tangent-height>63 families up to interchange have height≤2 by actual small-root checks. No new mass-six maximal-height claim.

## Mechanism connections

[Marked half-system](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb) preserves the actual endpoint mark; here P and its tangent direction are both indispensable. [Chebyshev double-root structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1365-from-kind-pasteur-2026-06-27-kps-s31an-2-abstract-threads.md) distinguishes double and triple contacts rather than deducing rationality from a degree alone. [Grid relation lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1957-from-kind-pasteur-2026-07-09-kps-s97-r-is-a-kissing-numb.md) separates local cancellation from the global tail. The norm/quotient proof of the [cyclic founder's tangent-secant compiler](https://github.com/eliottcassidy2000/each-problem/commit/73f4e231cf0ca6dfecb9d4fde0e2f02690c1913b) is complementary: it expands an already known ambient point, whereas this theorem produces a first finite point from an explicit infinity guard.

No claim that these polynomial witness bounds have a pointwise comparison with q_exp(S+5) for all S. The new PR branch and the exact Laver conjecture remain logically separate.
