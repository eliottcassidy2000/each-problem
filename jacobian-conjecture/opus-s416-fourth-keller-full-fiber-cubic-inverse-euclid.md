# S416: exact cubic inverse chart, fiber cardinalities and missing curve of the fourth Keller presentation

Historical [S416 broadcast](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/agents/broadcast/MSG-2564-from-opus-2026-07-20-opus-2026-07-20-s416-owners.md) and actual [verification script](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/jacobian_verify_three_plus_fourth_opus_S416.py) give the 3D map
u=1-xy,
X=-3u^3 z+3y^2 u(4-3xy),
Y=y+3xu^2 z-3xy^2(4-3xy),
Z=-2x-3x²y-x³z.
It is the explicitly scaled and reflected version of the known three-variable example, not a new Jacobian-conjecture counterexample. Archive's composition degrees do not follow from the three listed collision witnesses alone.

## Inverse chart

On u!=0 put w=x/u. Since xX+uY=uy, one has y=Y+Xw and u^(-1)=D=1+Yw+Xw². Substituting the z expression from the first equation, using xy=1-u, gives
Z=-2w-Yw²-(2/3)Xw³.
Thus the entire inverse chart is
P(w)=2Xw³+3Yw²+6w+3Z=0, D=P'(w)/6!=0,
u=1/D, x=w/D, y=Y+Xw,
z=y²(1+3u)/u²-X/(3u³).
Conversely direct multiplication restores the map for each such w; this is bijective, not merely an elimination necessary condition.

Independent determinant computation: (x,y,z) -> (w,y,z) has determinant 1/u²; (w,y,z) -> (X,Y,w) with Y=y-Xw and X_z=-3u³ has determinant -X_z=3u³. The final derivative Z_w=-2D gives determinant -6 on the dense chart, hence identically as a polynomial. This re-proves the archive determinant without expanding it.

On u=0, xy=1, target necessarily X=0 and Y=-2y=-2/x nonzero. For any such target there is exactly one extra preimage:
x=-2/Y, y=1/x, z=(-5x-Z)/x³.
No other exceptional points exist.

## Complete complex-cardinality and rational-solubility ledger

For X!=0, the number of affine preimages equals the number of simple roots of P: three if discriminant nonzero; one for an ordinary double and simple root; zero for a triple root. The discriminant is
108 [3Y²-16X-3Y³Z-9X²Z²+18XYZ].
Triple root requires Y!=0, X=Y²/4, YZ=4/3 and is sufficient. Hence this curve is EXACTLY the missed complex image (no other targets disappear).
For X=0,Y!=0, P is quadratic; if YZ!=1 both roots are simple, and with the exceptional point the total is three. If YZ=1 the double root is excluded and only the exceptional point remains. For X=Y=0 there is just the linear root w=-Z/2 and no exceptional point. In particular the image is constructible, not surjective, and the map's generic degree is THREE. This differs from the previous session's other higher-degree seed.

For rational target coordinates this is an exact rational-solubility classifier: X=0 always has a rational preimage; X!=0 has one iff the explicitly given cubic P has a simple rational root, decidable by the rational root theorem after clearing denominators. Multiple roots never count. This is not a general multivariable cubic rational-solubility algorithm.

## Exact checks

With rational numbers represented by reduced BigInt pairs, exhaust X,Y in [-5,5] integers and w=k/3 for k=-6,...,6, omit D=0; compute Z from the cubic relation and substitute the recovered (x,y,z) into all three original coordinates. 1,547 exact equalities of triples. Separately Y nonzero integer in [-9,9], Z integer in [-9,9], X=0, substitute exceptional formula; 342 exact triples. These checks supplement the all-field algebraic proof. For instance (X,Y,Z)=(1/4,1,4/3) lies on the missed curve; (0,1,1) has just the exceptional point (-2,-1/2,-9/8); (0,0,1) has only (-1/2,0,0).

No planar conjecture resolution or arbitrary cubic height bound follows. The chart shows why both marked strata, simple affine roots and the exceptional divisor, must be kept.
