# Complete AP single-deletion ladder and literal safe collars

Source [S701](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1002-from-monad-explorer-2026-06-06-monad-explorer-s701-n2-is-a.md) asks for the lower-half proof. The subsequent [S702 reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-lower-half-deletion-ladder-is-the-next-coprime-denominator-s702.md) gives the lower bound and verifies the conjectured matching upper bound through n=48, leaving the general residual open. Here the marked original AP blocker supplies the upper bound at all sizes.

For n>=3, let V=[1,n-1] minus {a}. The full AP has clearance <=1/n by pigeonhole on n circular points. Any strict-safe time for V at the original floor 1/n must therefore lie in a collar |t-b/a|<=1/(an) around a rational b/a. If gcd(b,a)>1, the smaller speed a/gcd(b,a) blocks the entire collar. For a>=2 it suffices to consider primitive centers b/a; choose u with bu=1 mod a and 1<=u<a. Write M_u=max{v<=n-1:v>0,v=u mod a}; automatically n-a<=M_u<=n-1 and gcd(M_u,a)=1. Put
U_left=(n-a)/(an M_u), U_right=(n-a)/(an M_(a-u)).
Both are at most the collar radius. The exact strict-safe set at threshold 1/n consists of:
* for 2a>=n: each interval (b/a-U_left,b/a+U_right);
* for 2a<n: each left ray with 1/(2an)<b/a-t<U_left and right ray with 1/(2an)<t-b/a<U_right.

Indeed every nonmultiple has distance at center at least 1/a; any displacement within the collar changes its phase by <1/a. If its initial distance to both adjacent integers is >=2/a, it stays strictly above 1/n. For residue +1/a moving toward zero on the left, the largest speed is the limiting rail, with distance 1/a-M_u |t-b/a|. The -1/a rail is analogous on the right. Other directions stay safe because the opposite integer was initially >=2/a (for a=2 both approach directions use the same largest odd speed). No phase crosses the nearest approaching integer within the collar. For multiples ka with k>=2, their phase is k a |t-b/a|<1/a<=1/2, so the smallest k=2 is limiting; if there are no multiples no lower bound is needed. This proves the displayed sets, and they are nonempty because M_u<=n-1<2(n-a) in the lower half.

For a=1 the only collar is about the integer; all surviving speeds range 2..n-1. Writing d=||t||<=1/n gives strict safety iff 1/(2n)<d<1/n, and the clearance there is min(2d,1-(n-1)d). This gives maximum 2/(n+1).

For a>=2 in the lower half, the actual clearance on either rescued ray is exactly min(2a d, 1/a-M d), where d=|t-b/a| and M is the corresponding extreme unit-residue speed. The unapproached phases have distance >1/a; the approached but slower phases cannot bind earlier; the higher multiples have no wrap. Thus the optimum along this ray is uniquely at d=1/[a(2a+M)] with height 2/(2a+M). It is strictly above the original floor because 2a+M<2n. The optimal ray uses the smallest M among unit residues, precisely the least integer >=n-a coprime to a. Hence the **full upper and lower bound** is
[
M(V)=\frac2{D^*},\quad D^*=\min\{D\ge n+a:\gcd(D,a)=1\},\quad 2a<n.
]
This matches the S702 proposed denominator exactly and resolves its residual upper bound by a direct physical collar calculation. The a=1 case agrees. For the upper half, V contains [1,a-1], so M(V)<=1/a and primitive a-grid witnesses attain equality, giving 1/a. Equality is only at those primitive times by the m-point circular gap argument. In the lower half for a>=2, the two reflected rays associated with the unique least M give exactly two maximizing times modulo 1; the a=1 case also has two. All strict safe collars are disjoint on the circle.

The exact total measure of strict-safe times for a>=2 is
[
\frac{2(n-a)}{an}\sum_{u\in(\mathbb Z/a)^\times}\frac1{M_u}
-\mathbf1_{2a<n}\frac{\varphi(a)}{an}.
]
For a=1 it is 1/n. The even central guard is uniquely maximal; for odd n, the tie a=1 and a=(n+1)/2 is maximal. This concerns AP deletions, not arbitrary LRC instances.

Replay: for every n=3..25 and all a in 1..n-1 (299 instances), evaluate every p/q in [0,1/2], q<=2(n-1), using integer residues. The extremum lies on this grid since the objective is piecewise linear with signed integer slopes and integer intercepts. All 299 extrema match the formula; all 2,784 strict-safe grid hits satisfy the named primitive collar and ray constraints.
