# All supplied prime-to-three degrees: a square-root count of specialization stages

Use the [effective specialization compiler](https://github.com/eliottcassidy2000/each-problem/commit/b2800c5fc620d8dc3912402667baf96c1fc21544) and the actual geometric effectivity operators in [Voisin, §3–4](https://arxiv.org/html/2509.17996v2#S4). The earlier compiler treated degree 10. This note handles ANY supplied effective zero-cycle of degree d coprime to 3, with a controlled number of algebraic stages. The geometric existence assertions are Voisin's, and degree-four descent is the team's audited Alexeev--Schreieder compiler. We do not claim a primitive-recursive bound on obtaining the first cycle.

Let h_m=1+3m(m+1)/2. Two constructive operations follow from the cited source and specialization compiler:
* Complement C_m: if d<=h_m-2, generic complete intersection of two mH divisors through an effective degree-d cycle gives after specialization an effective degree 3m²-d.
* Subtract S_{m,s}: if h_(m-1)<d and h_m-d>=2s, the rank-two extension and section method gives effective degree d-s, using an already supplied degree-s effective cycle. For s a multiple of 3, add ordinary line-section cycles of X. This is a resource on every cubic surface, not a point assumption.

The Hilbert schemes now vary with d and m. The bounds in the previous compiler are uniform PR in these arguments: the degree-d finite length Hilbert polynomial gives a Grassmannian truncation bound (Gotzmann number d). For all needed operations one can use a larger truncation to accommodate m. Polynomial-ideal and graded-module elimination degree/size bounds (for varying variables/degrees) are PR, rather than constants; bounded linear algebra over finitely generated fields and the hyperplane specialization guards therefore are uniform PR as well. The number of variables/coordinates of the Grassmann models is bounded by binomial expressions in the truncation degree. The generic maps are constructed by the same explicit extension, section, sieve of nonzero algebraic guards, and finite-cycle residual as in the degree-ten note.

## A numerical control law

For d>=20 choose the unique m>=4 with h_(m-1)<d<=h_m.

Case A: d=h_m or h_m-1. Add an ordinary triple to get d'=d+3. Then d'>h_m, and h_(m+1)-d'>=3m. Use S_(m+1,s) with
    s=3 floor((h_(m+1)-d')/6).
This is allowed because 2s<=gap; s>=6. The new degree is d+3-s<d. It decreases by at least m/4: for m>=5, s-3>=1.5m-6>=m/4 for m>=5 (at m=5, 1.5>=1.25); for m=4 directly s>=6.

Case B: d<=h_m-2 and d>1.5m²+m/4. Use C_m. The new degree 3m²-d is positive (d<=h_m<3m² for m>=4) and smaller by >m/2.

Case C: d<=h_m-2 and d<=1.5m²+m/4. The gap h_m-d>=1+1.25m>=6. Use S_(m,s) with
    s=3 floor((h_m-d)/6).
Then s>=3 and s>=m/4: for m>=8, s>0.625m-2.5>=m/4; for 4<=m<8 the s>=3 bound suffices. The new degree is positive since s<= (h_m-d)/2 and d>h_(m-1), whose value exceeds h_m/3 for m>=4.

Each operation either preserves d mod3 (subtract/add triples) or changes its sign mod3 (complement), so coprimality is preserved. We obtain in every d>=20 a strict decrease by >=m/4. Also d<=h_m<=2m² for m>=4, hence
    sqrt(d)-sqrt(d_new) >= (m/4)/(2 sqrt(d)) >= 1/(8 sqrt(2)).
So no more than ceil(12 sqrt(d_initial)) high-degree stages are required. Every intermediate supplied degree is <= d_initial+3.

## Small terminal bank

For d=19 use Voisin's 19→28→20: add three triple cycles, then C_4; apply the high-degree rule to 20. It returns degree 17 (with m=4,gap=11), so no loop.

For d<=17 coprime to3, if d is 14,16,17 use C_3 to reach 13,11,10 respectively. For d=11 or13 use S_(3,3) to reach 8 or10, since 10<d and 19-d>=6. The remaining degrees are 1,2,4,5,7,8,10, all covered by the audited fixed-degree decoders (or simply C_2 on degree 7/8, specializing if necessary, and the 10→16→11→8→4 compiler).

This gives an explicit PR positive-decoder from ANY literal effective cycle of prime-to-three total degree on a smooth cubic surface over Q. In particular, a supplied extension point of degree coprime to3 may be traced down as a literal finite supported cycle and processed without a case specific to its Galois group. One may choose a PR resource function B(N,H) for the generic specialization/elimination at format and height bounded by N,H and iterate that function at most 12 sqrt(d)+O(1) times. No assertion of small numerical heights or an IΣ₁ formalization.

The still open arithmetic task is to bound the height of at least one such initial cycle in terms of the cubic coefficients alone when a rational point exists. This is exactly why the decoder is a downstream theorem, not a complete decision algorithm.