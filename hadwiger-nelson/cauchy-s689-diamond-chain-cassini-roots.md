# S689 — induced unit-distance diamond-chain spindles with exact Cassini chromatic zeros

Source [S689](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69089-L69094) uses the wheel/Moser spindle zero cloud. First a sign correction: for a wheel with n rim vertices, choose center color then color its cycle with q−1 colors, giving P=q(q−2)[(q−2)^(n−1)+(−1)^n]. (The source wrote power n+1 on the last sign.) The rim-derived roots still lie on the claimed shifted circle.

Here is an infinite family of actual induced unit-distance graphs all of chromatic number 4, whose nontrivial chromatic roots sweep a noncircular curve and reach radius arbitrarily close to 2 about q=2.

## Geometry
Place a chain of k consecutive diamonds (K4 minus its long diagonal) on a straight line with endpoints j sqrt(3), j=0,...,k, and the two middle sites of each diamond (j+1/2)sqrt(3)±i/2. Each diamond has its intended five unit edges; between nonincident diamonds the horizontal projection separates sites by more than 1, and no extra edges occur. After a common rotation these points lie in the integral Eisenstein lattice.

Take a second copy rotated about the common first endpoint by α with Re(α)=1−1/(6k²). Their terminal endpoints are a unit distance apart. The squared terminal distance from the origin is N=3k². By [S688's exact two-lattice cross-edge classification](https://github.com/eliottcassidy2000/each-problem/commit/9b9bc42cb8a787db306c6fdef1addc147a9818fb), the copies have only the origin in common and the sole nonorigin CROSS unit edge joins corresponding named points of norm N. Only the last endpoint of each chain has that norm (the middle points of the last diamond are strictly inside the endpoint circle, as are all earlier sites). Thus this is exactly the intended induced graph: two k-diamond chains sharing origin, final endpoints joined. For k=1 it is the Moser spindle.

Every three-coloring of a diamond has its two long-diagonal endpoints the same color, since the other two sites are adjacent and see both. Equality propagates to the two tips, whose joining edge requires a fourth color. Four colors suffice by recoloring one tip with a fresh color. Hence χ=4 for every k.

## Chromatic polynomial transfer
For fixed colors at the two long-diagonal endpoints of one diamond, the number of interior colorings is
    
    g_s=(q−1)(q−2) if the endpoint colors coincide,
    g_d=(q−2)(q−3) otherwise.

For integer q≥4 its q×q endpoint transfer matrix D has eigenvalues
    
    λ_0=g_s+(q−1)g_d=(q−1)(q−2)²,
    λ_1=g_s−g_d=2(q−2)  (multiplicity q−1).

Fixing the shared origin and summing both chain-tip colorings without the joining-edge restriction gives total q λ_0^(2k). Subtracting the coincident tips gives trace(D^(2k))=λ_0^(2k)+(q−1)λ_1^(2k), since D is symmetric. The chromatic polynomial (valid by polynomial identity) is exactly

    P_k(q)=(q−1)(q−2)^(2k) [ ((q−1)(q−2))^(2k) − 2^(2k) ].

At k=1 this is q(q−1)(q−2)²(q−3)(q²−3q+4), recovering the spindle roots. For general k the nontrivial zeros are the quadratic preimages

    (q−1)(q−2)=2 exp(π i j/k),   j=0,...,2k−1,

besides the factors q−1 and q−2. As k ranges, they are dense along the full Cassini oval |q−1|·|q−2|=2 (continuity of the two polynomial roots, or direct parametrization). In particular choose j=1 and the branch tending to q=0 as k→∞. For k>1 these roots are nonreal, and their distance to q=2 tends to 2, even though all the graphs have χ=4. Conversely on the oval |q−2|≤2 by the triangle inequality |q−1|≥|q−2|−1. Hence even ignoring the usual real roots q=0,1,2,3, the zero-cloud radius approaches 2 within a fixed chromatic class. The largest real crossing stays q=3.

This corrects the interpretation that a larger root radius itself should locate the next chromatic jump. It does not eliminate 5,6,7 as possibilities for the full plane. It supplies an exact infinite geometric test family for any proposed root-radius or Lee–Yang heuristic.
