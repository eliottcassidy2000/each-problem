# The original three-variable map is the unramified open of a finite cubic completion

This extends [Gauss's projective root formula](https://github.com/eliottcassidy2000/each-problem/commit/21b1af031555092ce80ea273ba5a21b8651aa710) and the [fixed-slice completion](https://github.com/eliottcassidy2000/each-problem/commit/419e0c5bd147ade6175546b2f73cca94d7ee7f92). For the original map F=(a,b,c), let Y be the projective root incidence in A³×P¹ for
     
    cU³−2U²V+bUV²−2aV³=0.
     
Its projection to target A³ is finite of degree three: it is projective with finite fibers, and no binary form in the family is identically zero. Its unramified locus is the locus of simple projective roots. The polynomial source A³ is isomorphic to precisely that open, via the marked projective address [U:V]=[1+xy:x]. The two entries of the address cannot vanish together.

On V≠0 use u=U/V and P(u)=cu³−2u²+bu−2a. The inverse is
     
    x=2/P′(u), y=u−1/x, z=(2−3xy−c/x)/x².
     
On U≠0 put v=V/U and G(v)=2av³−bv²+2v−c. On simple roots the second chart has inverse
     
    r=2/G′(v), x=vr, y=b−3av,
    z=[a−y²r(4+3xy)]/r³.
     
At a common root with v≠0, G′(v)=v P′(1/v) by differentiating G(v)=−v³P(1/v). The displayed y follows from u−1/x=(1−G′(v)/2)/v. Thus the two inverses agree where both are defined. The formulas are regular throughout the simple-root second chart. At v=0, necessarily c=0 and G′(0)=2, and they give directly (0,b,a−4b²), whose image is (a,b,0). Hence the inverse works on the entire simple-root incidence, including infinity.

The global complex nonproper-value set is exactly the projective cubic discriminant:
     
    16 b²−16 c b³−512a+576cab−432c²a² = 0.
     
For necessity, over a compact target neighborhood the finite incidence is proper. Any escaping physical sequence must tend, after passage to a subsequence in the incidence, to a removed point. For sufficiency, every repeated-root point is a limit of simple-root points on Y. Indeed the charts V≠0 and U≠0 are smooth affine graphs solving respectively for a and c, and the derivative is not identically zero on either chart. An approaching sequence of physical inverse points cannot remain bounded, since its projective address would then limit to a physical simple root. This proves the equality. In particular the sheet disappearing at c=0 in an affine root count is not necessarily a lost physical sheet: the projective root at v=0 is always simple and retained. Actual losses occur exactly at the marked discriminant. No claim about planar Keller maps follows.
