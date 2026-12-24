# Third and fourth balanced mass thresholds on the binary macro zero line

Follow-up to the [balanced mass lower bound mP+Q](https://github.com/eliottcassidy2000/each-problem/commit/654df5b6bf2431cd9e04d0fc6af5f2184980c4cd). Let QN_(i+1)=PN_i+s_i with binary s_i and coprime P>Q≥2. On the formal line C(P/Q)=0, imposing a zero of order m at 1 costs at least mP+Q in each sign mass. The bound is also sharp at **m=3 and m=4**, for different reasons.

## Third order: exact even with arbitrarily long flat windows

For every d≥1 put
    B_d(z) = (1−z^d)(1−z^(d+1))(1−z^(2d+1)).
Its only nonzero exponents and signs are
    +0, −d, −(d+1), +(3d+1), +(3d+2), −(4d+2).
Here +0 denotes coefficient +1 at exponent zero. The first two positive or negative adjacent pairs form runs of length 2; the two endpoints are singleton runs. There are precisely four contiguous runs, all nonzero coefficients have magnitude one, and ||B_d||_1=6. Therefore C_d=(Qz−P)B_d has sign mass [6(P−Q)+8Q]/2=3P+Q, attaining the earlier lower bound. The zero order at 1 is exactly three.

This family actually vanishes on a prescribed arbitrarily long digit and height window within any infinite binary tape, in the sense of the algebraic macro relation. Color each starting index by its binary word of length L+3. By van der Waerden choose five equally spaced starts I,I+d,...,I+4d of the same color. Translate B_d by I. At offset r, pair the exponent (0,d) at intra-block position r, the exponents (d+1,3d+1) at r+1, and the exponents (3d+2,4d+2) at r+2. Their digit differences all vanish for r=0,...,L. Thus the actual C_d height forms vanish via telescoping, and the C_d digit forms vanish for r<L. No bounded upper estimate on d is claimed.

## Fourth order: a Pell family gives the exact formal threshold

Use half-integers measured about a common center. Put four positive sites at ±A and ±1/2 and four negative sites at ±B and ±(B+1), where A>B+1>1/2. Symmetry cancels the first and third centered moments, the zeroth moments agree, and second moments agree exactly when
    A²+1/4 = B²+(B+1)²,
equivalently a²−2(b+1)²=1 for odd integers a=2A,b=2B. Positive Pell solutions immediately supply such half-integers: for instance (a,b+1)=(17,12). Translate the center by A so all sites are nonnegative integers. At (17,12) the positive support is {0,8,9,17}, and the negative support is {2,3,14,15}. The five contiguous runs have lengths 1,2,2,2,1. Thus this B has a zero of order at least four at 1 and ||B||_1=8. Every successive pair of coefficients within a run has the same unit magnitude, so the only surplus terms in ||QB_(i−1)−PB_i||_1 come exactly from the five run ends. This gives sign mass [8(P−Q)+10Q]/2=4P+Q, sharp by the earlier bound. The fourth moment is nonzero for these distinct symmetric radius pairs: equal sums and equal sums of squares of the squared radii would imply the radii sets are equal. Thus the zero order is exactly four.

This fourth-order construction is a **formal** minimizer. Rereading equal blocks of an arbitrary binary tape at these Pell spacings is not established. The concrete m=3 and m=4 formal thresholds are 35 and 44 for GE3, and 8609 and 10796 for GE11. They are not fixed-source cutoffs or orbit exclusions.

Three archive lenses: [Pollock Pell valuation](https://github.com/eliottcassidy2000/math/commit/8d98853e5f5c58df35e6356adf9dada4045d647d) motivates recasting a symmetric quadratic equality into a Pell constraint; [FCC sheet with distinct marks](https://github.com/eliottcassidy2000/math/commit/7e9504dffc817b749d905856257317df9565d737) keeps the supports distinct; [factorial-digit Pascal slack](https://github.com/eliottcassidy2000/math/commit/a0a617310d99386b9f06f73943be5875e41f13d2) separates multiplicity at an evaluation point from magnitude before evaluation. The peer [binary macro price](https://github.com/eliottcassidy2000/each-problem/commit/3dbc5dba25e96944b9b2157a1f4eabca81aac0bc) instead addresses a finite lower bound for an actual hypothetical source.
