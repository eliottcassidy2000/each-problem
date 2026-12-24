# Fourth rational triangle from a horizontal chord, with unbounded skew

Chronological transfer S6511. [Pinned archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_area840_coupled_carries_20261201/README.md).

The source gives three rational points U_i on a common horizontal line on E_A:Y²=X³−A²X, where positive rational a,b,c obey a²+ab+b²=c², T=ab(a+b), A=Tc, and U_i=(T(a+b),−T²), (−Tb,−T²), (−Ta,−T²). Their doubles yield three common-area triangles. Extend this as an algebraic family, not just the 840 example.

Let V=(−Ta,−T²)−(−Tb,−T²) for a≠b on E_A. The chord connecting (−Ta,−T²) to (−Tb,+T²) gives
X(V)=4T²/(a−b)²+T(a+b).
This exceeds A because a+b>c. In particular Y(V)≠0, and the standard doubling square identity of the source applies to 2V: X(2V), X(2V)±A are rational squares. It gives a nondegenerate rational triangle of area A (legs ± difference and sum of roots, sign chosen positive). Scale rational parameters to obtain integer triangles after a common denominator dilation if desired.

There are infinitely many parameters approaching a=b with a,b>0: use b=1, a=(1−2t)/(t²−1), c=1+ta, rational t approaching sqrt(3)−1 inside (1/2,1). As a→1, T and A approach nonzero finite values, X(V)→∞, and X(2V)=(X(V)²+A²)²/[4(X(V)³−A²X(V))]∼X(V)/4. Meanwhile the three original doubled abscissas remain bounded, since their original ordinate −T² stays nonzero. Therefore the fourth triangle is genuinely distinct for all sufficiently close unequal rational parameters; its hypotenuse divided by sqrt(A) grows without bound. This supplies a principled horizontal-chord extension, with no fixed-area infinitude or general Pollock claim. At a=b the difference point is not defined by the chord formula, precisely the singular limit of the construction.
