# The second Kneser polynomial factor: exact 2-adic seam and all-primary splitting

This closes the question in transfer 538, https://github.com/eliottcassidy2000/each-problem/commit/c24823a898745b35ca2be6c34dde7136ff148191. Credit Lagrange's independently supplied odd-primary reduction (Slack 1798521142.118889) and odd-n 2-primary law (1798521158.723109). The even-n 2-primary law below is our new extension; we derive it directly, independently replay the earlier pieces, and combine the full result.

Let Y=3I−A on KG(n,2), N=binom(n,2), n≥3. Put a=v2(n) when n is even. The 2-primary torsion of coker Y is:
- n=3: trivial;
- n=5: (Z/2)^4, with one free line;
- odd n≥7: (Z/2)^(N−n−1) ⊕ Z/2^v2(n−5);
- even n≥4: (Z/2)^(N−2n+2) ⊕ (Z/2^(a+1))^(n−2) ⊕ Z/2^(2a−1).
All displayed exponents are nonnegative. At a=1 the last line is another order-two factor; no additional 2-primary direction is being hidden.

Away from 2, put g=gcd(n,3). Over Z[1/2] the cyclic factors are g, n repeated n−2 times, and n²(5−n)/(2g) (absolute value and odd part understood; zero means free). Together these primary lists give the complete group, and via transfer 538 the full coker of f(A) for every n.

## Odd-primary calculation (Lagrange)

Write Y=2I+B^T(I−J/4)B. Over Z[1/2], unit-block elimination reduces to 2I+(I−J/4)BB^T=nI+bJ, b=(3−n)/2. A constant diagonal plus rank-one matrix has Smith factors gcd(n,b), n repeated n−2 times, n(n+nb)/gcd(n,b). To see this by determinantal divisors, every k-minor for 1≤k<n is divisible by n^(k−1) gcd(n,b), since at most one of its columns can come from J. Minors exhibiting n^(k−1)b and principal minors n^(k−1)(n+kb) generate this entire ideal (choose k row/column sets differing in one site for the first minor, and identical for the second). The final determinant is n^(n−1)(n+nb). Here gcd up to 2-units is gcd(n,3), and n+nb=n(5−n)/2. This verifies the claimed factor list including n=5.

## Inverse for the 2-primary calculation

Work over Z_2 and Q_2. Assume n≠5. Let G=coker Y over Z_2. The incidence map B of K_n has image
 D={z∈Z_2^n: Σz_i even}.
Indeed edge columns generate each e_i−e_j (subtract two edges to a third vertex) and 2e_i (add edges ij,ik minus jk). Its dual D* for the standard dot product is precisely {v: all v_i+v_j integral}, equivalently Z_2^n+(1/2)1 Z_2. A direct rank-one inverse update from C=2I+B^TB gives
 Y^(-1)= I/2 − B^TB/(2n) + (6−n)J/[n²(5−n)].
This identity can also be checked by multiplication using BB^T=(n−2)I+J. We determine the finite group 2G by the image of 2Y^(-1) modulo Z_2^N. Since B^T 1=2 1_N and Σ(Bx)=2Σx, that image is isomorphic to the image in Q_2^n/D* of
 z ↦ −z/n + b s/n² ·1,  z in D, s=Σz_i/2, b=(6−n)/(5−n).
Thus it is a named-lattice calculation, not an inference from a rational eigenvalue list.

## Exact even-n seam

Use coordinates z=Σ_(i<n) x_i(e_i−e_n)+2s e_n for D. In the quotient by D*, the coordinates of v are (v_i−v_n for i<n, 2v_n), each modulo Z_2. The map just displayed becomes
 [ −(I+J)x/n + (2s/n)1 ;
   (2/n)Σx_i + (−4/n+2b/n²)s ].
Since n−1 is odd, both x and the first n−1 output coordinates split integrally into their constant and zero-sum parts. On the zero-sum part the map is exactly −1/n on n−2 coordinates, so the image there is (Z/2^a)^(n−2). On the remaining x=c1,s block, modulo integral vectors, the output is
 [ 2s/n ;
   2(n−1)c/n + 2(b−2n)s/n² ].
If a=1 both columns are integral: b has valuation at least 2 (including b=0 at n=6). If a≥2, b has valuation 1 because 6−n≡2 mod4 and 5−n is odd. Thus the second generator (s=1) has order 2^(2a−2); its first-coordinate order is only 2^(a−1). Multiplying by 2^(a−1) yields a pure second-coordinate generator of order 2^(a−1), and hence contains the entire first-column cyclic image. This proves
 2G ≅ (Z/2^a)^(n−2) ⊕ Z/2^(2a−2)
(the final line trivial when a=1).
Over F2, rank B^TB=n−2: B maps onto the even-sum space W and its pairing radical is exactly span(1) when n is even. The image of J is independent of B^T's image (triangle pair sums cannot all be1); by symmetry the domain functionals are independent as well. Thus rank Y=n−1 in F2. There are N−n+1 positive Smith exponents. The image 2G fixes all exponents ≥2 exactly by raising each listed exponent by1. Filling remaining factors with order2 proves the even-n formula.

## Odd-n seam (independent integral argument)

When n odd, the lifted vertex zero-sum subspace B^T W has unit Gram n−2 on W, so is a direct summand over Z_2. Y acts as n there, a unit. Its complement E0 consists of x with Bx constant, has rank N−n+1, and Y acts by
 x↦2x+(4/n−1)(Σx_i)1.
Here 1 is primitive and the sum functional on E0 is surjective since the incidence image is D. If N odd, split off the constant line directly (its eigenvalue n(5−n)/2 is odd) leaving N−n copies of order2. If N even, choose a second vector with sum1 and a complementary basis of sum-zero vectors. The resulting two-dimensional rank-one block is upper triangular with diagonal entries n(5−n)/2 and2, and off-diagonal 4/n−1 a unit. Therefore the block contributes precisely one factor of order 2^v2(n−5), or one free line at n=5. The other N−n−1 factors have order2. This agrees with Lagrange's rank-one inverse proof.

## Exact replay and scope

Exact 2-adic pivot elimination of Y mod2^18 for all n=3..24 gives the stated exponents, including n=8 [1 repeated14,4 repeated6,5 once], n=16 [1 repeated90,5 repeated14,7 once], and n=5 free line. The formula is proved over the lattice, so these finite valuations are diagnostic only. The all-order odd-primary computation has a direct minors proof above. No claim about Hamilton counts.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33 Kummer sign-bit gluing: the dual even-sum incidence lattice is the actual half-integral seam.
- https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md cut/cycle charts: the mod-two radical changes at even physical-site count.
- https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa dual root-system registers: the determinant remains a scalar but the inverse image modulo the lattice resolves the exponents.
Peer comparison: https://github.com/eliottcassidy2000/each-problem/commit/689e141ae1f46e32c27733ff4e9c3961e9f13d1d uses two cospectral incidence Grams with different Smith factors, the same reason one cannot divide by four at an even-order seam.
