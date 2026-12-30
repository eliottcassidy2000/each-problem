# Five-variable exact-cubic excess-one kernel via small tangent/secant identities

This sharpens the 3delta+3 protected-free coefficient deficit reduction https://github.com/eliottcassidy2000/each-problem/commit/12d0d7e336575c7bd8c3c01add273b9d58b0fc52. Use all its prior explicit positive branches. In particular at most one nonreciprocal clean source leaf survives, reciprocal pairs cannot coexist with squares or leaves, and pure sinks must obey the three-cube and mixed-square shortcuts. The remaining obstacle was the case of exactly three clean variables. We discharge every such configuration of an EXACT degree-three polynomial (quadratic inputs are a separate issue).

## New reciprocal-pair and cube identity by a quadratic point at infinity

Normalize the two reciprocal signs and the cube sign by sign changes. With two pair variables x,y and a clean cube z, set all exceptional and other variables to zero; the equation is
    F(x,y,z)=xy(x+y)+z^3+C=0, C>0 integer.
Homogenize with w. In Q(sqrt5) the point P=((1+sqrt5)/2,(1-sqrt5)/2,1,0) is on the surface. The line direction V=(1,-1,sqrt5/3,1) lies in the tangent hyperplane. Indeed along P+tV the constant and linear coefficients cancel, and the remaining polynomial is
    (2/3)t^2+(C+5sqrt5/27)t^3.
Thus its third point at t=-2/[3(C+5sqrt5/27)] is affine. Write its affine coordinates A+sqrt5 B, where
    A=(11/36-3C/4, -11/36-3C/4, -3C/2),
    B=(-3C/4-5/36, 3C/4-5/36, 1/18).
Both the point and its distinct conjugate lie on F. The rational line A+rB intersects F at r=+/-sqrt5 and its cubic leading coefficient is
    F_3(B)=5C^2/32-121/23328>0
for integer C>=1. Hence the third root is finite and rational: if c2 is the coefficient of r^2 in F(A+rB), it is r=-c2/F_3(B). This gives a native rational point using a fixed polynomial number of elementary rational operations with polynomial coordinate height. No Mordell-Weil, BSD or general cubic-surface algorithm is needed.

## Clean leaf at a cube target and other cube

If a clean source x points into a clean cube sink y, and there is a second clean cube sink z, normalize cube signs and selected leaf sign. The equation on these variables is C+sigma*x^2*y+y^3+z^3=0. Set x=1, y=-C/sigma, z=-y. This yields a rational zero of height <=S. If neither of the two cube sinks is the leaf target, specialize its actual target to +/-1, making the leaf a nonzero quadratic term. Incoming exceptional-source terms can contribute only linear terms in the two cube variables or leaf. Normalize the cubic signs, fix the sum of their two coordinates so their cubic leading terms cancel and their resulting quadratic coefficient is opposite that of the leaf. Completing squares and taking a rational difference of squares proves the shortcut. The targets cannot be selected source leaves themselves, and any other selected terms vanish when their marked source is zero.

## Clean leaf at a square target and a cube

The only case not handled by the independent-square-plus-leaf shortcut is that the clean square is the target itself. Normalize signs (in particular absorb the leaf coefficient into y and the cube sign into z) and set all other variables zero. The affine equation is
    x^2 y+epsilon*y^2+z^3+C=0, epsilon=+/-1.
At infinity P=(1,1,-1,0); the line direction V=(0,-epsilon,0,1) is tangent. Substitution gives -2t^2+(C+epsilon)t^3. If C+epsilon!=0 take t=2/(C+epsilon) and divide by t, giving the rational zero ((C+epsilon)/2,(C-epsilon)/2,-(C+epsilon)/2). If C+epsilon=0, then C=1,epsilon=-1 and (x,y,z)=(0,1,0) works. This is a direct bounded positive branch.

## Three pure square sinks for exact degree three

This uses the independent three-square observation from the project. Three clean squares of mixed signs give a difference of squares. Otherwise normalize the common sign positive by multiplying the polynomial by -1 if needed. If a selected exceptional arrow hits a clean square, set its source to a sufficiently large odd integer t, other exceptional variables zero. There is only one selected arrow from that source, its coefficient is unit since the target is clean, and after completing squares the three-square target multiplied by 4 is t^4-4R(t)>0, congruent to 1 or 5 modulo 8. Legendre's theorem supplies the three integer squares; divide by 2 and undo the shift.

If no such arrow exists, the squares are isolated. After the prior exclusions, all three clean variables are these square sinks, so the residual exceptional polynomial R has genuine degree three. Choose an integer vector v on a four-value interpolation grid so R(tv)=a t^3+b t^2+c t+d with a!=0. Choose k>v2(a) such that v2(a)-3k is odd. Choose a suitably large odd M with sign giving R(M/2^k)<0. The leading cubic term uniquely has least 2-adic valuation (k>v2(a)); hence the positive rational number -R(M/2^k) has odd 2-adic valuation. Its reduced positive numerator times denominator also has odd valuation, so cannot have shape 4^j(8h+7). Apply Legendre and divide by the denominator. The grid search, k, M and three-square enumeration are bounded PR. It is not necessary to assume any quantitative lower bound on q.

## Exhaustion at three clean variables

A remaining reciprocal pair cannot coexist with another pair, square or leaf, by earlier shortcuts; the third vertex could only be a cube, now solved. If a leaf remains, the other two clean vertices are pure sinks: two cubes, two squares, or one square and one cube. The two-square case has an independent square; the mixed case either has an independent square or the square-target identity above. Two cubes are covered above. Without a leaf or pair, three pure sinks are either three cubes (Ryley), a mix (prior secant/completion), or three squares (above). Therefore any exact cubic not solved by these explicit positive branches has at most TWO clean vertices. Together with the e<=3delta exceptional vertices this proves the direct positive-witness-or-residual bound
    r <= 3delta+2.
At delta=1 at most FIVE active variables remain. This is not a decision procedure for the remaining five-variable cubics. Quadratic inputs are not included in the new three-square assertion; they have their separate arithmetic theory and the abundant-square PR minimization of the previous note. The exact q(S+5) comparison for the polynomial-height positive branches still requires a separate bound on q.
