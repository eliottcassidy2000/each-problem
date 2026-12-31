# One-prime quantitative plane-bank obstruction for smooth rational cubic surfaces

December 31, 2026. This extends the seminar's finite-bank CRT obstruction with a single norm prime, an auxiliary smooth prime and a small triangular coordinate transform. It answers the coefficient-dependent question quantitatively, not by claiming a general cubic solver. Independent of the proposed Astra/Laver bound. Read the actual [Alpoge elimination source](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M54146.lean): it preserves support by a triangular substitution before a resultant; here a similarly marked triangular map controls coefficient height instead. No claim about its missing geometric definitions or a kernel replay.

## Theorem
For each integer k>=2 there is a smooth projective cubic surface X_k/Q, given by a homogeneous integer cubic of coefficient height <1000 k^7, such that
- P=(1:k:k²:k³) is an affine rational point in the chart x0!=0;
- P is the ONLY rational point of projective primitive height <=k³;
- every rational plane defined by any nonzero integral normal (a0,...,a3) with max|a_i|<=k−1 has X_k∩H(Q)=empty.
The construction is primitive recursive in k. Polynomial height, not polynomial running time, is asserted.

### One prime, all planes
Let R=k−1. No nonzero normal with |a_i|<k can vanish on P: reduce a0+a1k+a2k²+a3k³=0 modulo k, then successively divide by k. Moreover |a·P|<=R(1+k+k²+k³)=k⁴−1. Choose prime p with
(k+1)k³ < p < 2(k+1)k³
by Bertrand's postulate (this ensures p>5). Thus no normal in the entire height-R bank vanishes at P modulo p. This is a single prime regardless of how many planes are queried or in which order.

Use the unimodular triangular change of coordinates
u0=x0, u1=x1−k x0, u2=x2−k x1, u3=x3−k x2.
Its kernel in the three marked differences is P, and every coefficient of the forward map has absolute value <=k. Using direct x_i−k^i x0 instead would pay a much larger cubic height tariff. Choose an irreducible cubic over F_p by bounded search, identify (u1,u2,u3) with F_(p³), and let N_p(u1,u2,u3) be its field norm. It is homogeneous degree3, independent of u0, and vanishes over F_p exactly when all three differences vanish. Thus its reduction has **only P as a projective F_p-point**, even though the characteristic-zero lift will be smooth.

### Smoothness with one auxiliary prime, no discriminant grid
Over F_5 use G(u)=u0²u1+u1³+u2³+u3³. Its four partials (2u0u1,u0²+3u1²,3u2²,3u3²) have no common nonzero geometric zero in characteristic5: u2=u3=0, u0u1=0 then u0=u1=0. So G is geometrically smooth. Coefficientwise CRT lift N_p (mod p) and G (mod5) to an integer homogeneous cubic F_u with 19 coefficients in [0,5p−1], leaving u0³ coefficient identically zero, not just congruent to zero. Then F_x=F_u(u(x)) vanishes at P exactly and has smooth reduction mod5 because the coordinate change is unimodular. Smooth reduction implies smooth generic projective hypersurface: a common nonzero projective geometric zero of the partials in characteristic zero would specialize to one in characteristic5 after choosing integral coordinates over a finite local extension and scaling to a unit coordinate (properness). This is impossible.

For every primitive rational projective point X∩P³, its integer representative has nonzero reduction modp and F_u modp is the norm, so it reduces to P. A plane normal of height<=R cannot contain that reduction. This excludes *all* such planes simultaneously, not merely a prescribed finite list.

### Exact smallest rational height
If a primitive representative x has |x_i|<=k³, then |u_j|<= (k+1) k³ <p for j=1,2,3. They are multiples of p by the preceding norm argument; all are therefore literally zero. So x is a scalar multiple of (1,k,k²,k³), and primitivity gives scalar ±1. P itself has height k³, so the minimum is exact. This extra argument uses the actual magnitude beyond the residue.

### Coefficient tariff and PR
Each of the 19 u-monomials has coefficient l1 norm after substitution at most (k+1)^3, and coefficient <5p. Thus H(F_x)<95p(k+1)^3<190 k³(k+1)^4<= 962 k^7<1000 k^7, for k>=2. Taking primitive coefficients can only lower this height. Every step is PR: trial division bounded by 2(k+1)k³, bounded enumeration of monic irreducible cubics (finite fields guarantee one), finite multiplication/norm calculation, CRT modulo 5p, polynomial substitution. No GRH, smoothness search, or integer-point search is needed.

## Consequence for adaptive plane searches and height bounds
This diagonalizes any *adaptive* plane-section method whose queries have universal normal-height cutoff C H(F)^alpha with alpha<1/7 (for any fixed C), since on these F_x, C H(F)^alpha < k−1 for all sufficiently large k. Likewise no uniform projective solution-height upper bound C H(F)^beta with beta<3/7 can hold for this class. These are explicit lower bounds on possible exponents; neither is claimed optimal in the wider problem.

Conversely there is a sharp geometric compression of any **supplied** projective height H point into a plane bank. Choose integer q with (q+1)^4>4H q+1, e.g. q=ceil((4H)^(1/3))+1. Among the (q+1)^4 integer vectors in [0,q]^4, two have the same dot product with x because the diameter of all outputs is <=4Hq. Their difference is a nonzero plane normal of height<=q through x. Exponent 1/3 is sharp because for the moment-curve point P above the smallest possible normal height is exactly k (take coefficients (k,−1,0,0), and prove absence below k by the base-k reduction).

Thus if one actually had a primitive-recursive global projective point-height upper bound, the corresponding input-dependent finite plane bank could evade the fixed-bank diagonalization; bounded direct point search would already decide. A PR decision algorithm alone need not provide a PR witness bound absent an additional witness extraction theorem. Nor does the small-normal existence provide a solver for the plane cubic sections. The present result leaves the main primitive-recursive cubic problem open.

## Exact finite checks
For k=2,3,4,5 choose p=29,109,331,751 and irreducible f(T)=T³+A T+B with (A,B)=(1,4),(0,3),(0,2),(0,2) respectively, verified no root modulo p. Norm multiplication columns in basis (1,T,T²) are (u,v,w),(-Bw,u−Aw,v),(-Bv,−Av−Bw,u−Aw); check determinant nonzero for each projective vector in P²(F_p), normalized with first nonzero entry 1. Counts 871,11991,109893,564753, all pass. For the same k values, enumerate all nonzero normal coefficient vectors in [-k+1,k−1]^4; counts 80,624,2400,6560, all evaluate nonzero mod their single p. The proof handles every k, not merely these checks.

## Archive joins
- [Same-frame marked height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) uses the exact basis before reading Smith precision; the adjacent differences here are the sparsely supported unimodular basis that prevents a k⁹ cost.
- [Prime-power shifted gluing price](https://github.com/eliottcassidy2000/math/commit/1f5c4229be71e8166e64543b6f4e9f2b2fad8eac) keeps the entire residue system and its marked cost. Here the single p must distinguish all short normals simultaneously, not only individual residues.
- [S64 value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) notes that a finite forbidden-value bank is a different assertion from a general spectrum; our additional height guard upgrades a residue exclusion to an exact smallest rational point, with an explicit finite-bank scope.
- The seminar finite-bank field norm idea is retained but all exclusions are now charged against one norm prime; smoothness is guaranteed by the independent mod5 chart, and the coefficient cost is explicit. The weighted triangular resultant method in M54146 and the PR witness-bound problem are separate, not claimed to follow from this construction.
