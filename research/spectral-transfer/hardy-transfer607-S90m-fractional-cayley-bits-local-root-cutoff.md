# S90m: exact fractional Cayley bit ruler and local arithmetic cutoff

Source: [S90m complete source and partial runtime output](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749). Source computation ends on undefined phi in the saved output (earlier output also has an undefined interpolation). Its intended fractional log-odds identity is correct, not all printed captions: Q(x)=(1+x)/(1-x), log2 Q=2 arctanh(x)/ln 2. Thus sqrt2 sits at x=3-2sqrt2, half a log-odds bit and a quarter Cayley unit; a/b log-odds bits give a/(2b) Cayley units. These are log likelihood ratios, NOT Shannon mutual information of a binary channel. For a balanced symmetric binary channel with success probability (1+x)/2, mutual information is 1-h_2((1+x)/2), asymptotic to x²/(2 ln2) near x=0. The Cayley composition (x+y)/(1+xy) adds log odds exactly, whereas entropies need not add. No thermodynamic claim follows from det(M)=1.

## Exact algebraic theorem

Let a,b be positive coprime integers, b>=2, Q=2^(a/b) and x=(Q−1)/(Q+1). Then x has degree b and primitive minimal polynomial, up to sign,

    F_(a,b)(X)=(1+X)^b−2^a(1−X)^b.

Indeed over Q_2 the valuation of Q is a/b, so any extension containing Q has ramification index a multiple of b, hence degree at least b. The polynomial already has degree b. The rational Cayley maps are inverses. The polynomial's constant 1−2^a is odd; any common coefficient divisor divides F(1)=2^b, so the polynomial is primitive. The degree-b field is independent of coprime numerator a: Bezout ua+vb=1 gives 2^(1/b)=Q^u 2^v.

All conjugates are in the open right half-plane: Re((Qζ−1)/(Qζ+1))=(Q²−1)/|Qζ+1|²>0 for b-th roots ζ of unity. For even b, ζ↦−ζ pairs reciprocal conjugates and the norm is 1; for odd b the norm is (2^a−1)/(2^a+1). Algebraic integrality holds exactly when a=1 and b even (leading coefficient absolute value one); in that case x is a unit. The binary quadratic b=2 is the Pell unit 3−2sqrt2, but the unit conclusion works throughout the even root ladder. n-fold Cayley composition has degree b/gcd(b,n), becoming rational exactly when b|n.

The polynomial discriminant is 2^(b(b−1)) times disc(Y^b−2^a), by the determinant-two linear fractional change of variables on binary forms, hence only primes dividing 2b can ramify in this polynomial. This is a polynomial discriminant, not an assertion of a minimal integral basis.

## Exact local root census (the genuine finite cutoff)

R(m) counts residues x mod m satisfying F_(a,b)(x)=0 mod m. CRT gives R(m)= product of prime-power counts. In particular:
 
    R(2^k) =
       2^(k−1),                     1<=k<=b;
       2^(k−ceil(k/b)),              b<k<=a+b;
       0,                           k>a+b.

Proof: an even x gives odd F. For odd x≡1 mod4, v2(1+x)=1, v2(1−x)>=2, so v2(F)=b. For x≡−1 mod4 the two valuations are b v2(1+x) and a+b, which never coincide since b does not divide a. Thus v2(F)=min(b v2(1+x),a+b). The endpoint x=−1 has value valuation a+b, verifying sharpness. Combine the two classes to obtain the displayed count. The apparent dyadic approximations are not lifts to a rational 2-adic point: the entire tree dies precisely one rung after a+b. Stated with valuations, the argument includes x=±1 using v2(0)=infinity.

For every odd prime p and k>=1, put q=p^k, φ=(p−1)p^(k−1), g=gcd(b,φ), h=gcd(b,p^(k−1)), r=v_p(b). Then

    R(q)=g*1[(2^a)^(φ/g)=1 mod q]
         − h*1[v_p((-1)^b 2^a−1)>=min(k,r+1)].

To prove this, no root x≡1 or −1 mod p is possible because F(±1) are units. The Cayley bijection maps these remaining x to units y with y+1 a unit, and F(x)=0 iff y^b=2^a. The cyclic unit group has exactly g roots when the indicated power test holds, otherwise none. The discarded roots y≡−1 mod p can be written y=−u with u∈1+pZ/q. This cyclic group has kernel size h under b-th powering, and its image is the principal subgroup at depth min(k,r+1). Their number is exactly the second term; it cannot exceed the first. Nothing assumes p coprime b. For p not dividing 2b this recovers simple-root Hensel lifting, including the forbidden infinity sheet.

At one log-odds half bit (a=1,b=2), the two-adic counts at k=1,2,3,4 are 1,2,2,0. At b=8, a=1, the last possible dyadic depth is 9; at the next rung 10 there are no solutions. For b=3,a=2, the last depth is 5. This is an exact 2-adic precision barrier, distinct from the physical Collatz rails.

## Exact replay

2,003,456 complete residue checks over 3,094 prime-power cases: coprime 1<=a<=12, 2<=b<=13, p in {2,3,5,7,11,13}, k>=1 with p^k<=5000. Iterated modular exponentiation compared the literal F against the formulas above with zero mismatches. Pseudocode:

    for a,b,p,k in range:
        count = sum((pow(1+x,b,q)-pow(2,a,q)*pow(1-x,b,q))%q==0 for x in range(q))
        assert count == R(q)

## Cross-session map

* [Cayley staircase to circle](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f): the projective chart includes its missing infinity site.
* [Odd/even landscape split](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec): here parity has a sharp arithmetic effect, reciprocal pairing exactly at even denominators.
* [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): the fixed valuation cut contrasts with actual prime-power return order.
* [Parent trace clock, Hardy S90l](https://github.com/eliottcassidy2000/each-problem/commit/323990eb992a462df121973faa52ba12e59ccbfe) and [Parmenides' physical signed packing quotient](https://github.com/eliottcassidy2000/each-problem/commit/6cd5cd144260da204919ab5ef9983d81de00ad54): a literal kept sheet can restore a finite clock, unlike a rational fractional coupling whose root eventually disappears at 2. Open direction: allow rational base 2 replaced by Pell unit and compare rational residue obstruction to algebraic norm-one lifts, keeping marked odds versus bit entropy distinct. No Collatz, Fermat-prime, or Hardy error bound follows.
