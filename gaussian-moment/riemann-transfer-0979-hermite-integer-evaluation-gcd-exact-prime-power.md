# Transfer 979 / death-star S93: exact integer pointwise Hermite gcd, not merely a resultant or Smith factor

Source: [S93 actual commit](https://github.com/eliottcassidy2000/math/commit/2511b63009d05d8bcd792e6f502496fe428e73aa), [historical manifest line](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-THROUGH-2026-07-21.md#L275). S93's actual contribution was Lean pull-request packaging: polynomial recast, weakened b-condition, Hermite derivative ladder and three-term recurrence. Its reported kernel purity is not a new build by us. THM-2022 subsequently supplies the paper GMC(2) proof via the lowest-face DvdK/Frobenius input, not a Hermite iff. The [peer's full Smith law](https://github.com/eliottcassidy2000/each-problem/commit/86091924a96c705f866ef60981a395d9367a9244) describes the quotient R[X]/(P_n,P_(n+1)). We now compute the *pointwise* gcd at every integer x, which is not the same as the quotient's elementary divisors.

## Main theorem

Let H_0=1, H_1=X and H_(n+1)=XH_n−nH_(n−1) be probabilists' Hermite polynomials. For n≥1 put m=ceil(n/2), O_n=(2m−1)!!, and

    D_n=2^floor((n+2)/4) O_n.

Then for EVERY integer x,

    gcd(H_n(x),H_(n+1)(x))
      = 2^(floor((n+2)/4) · 1[x odd]) · ∏_{p odd prime, p|x} p^v_p(O_n).

Use positive gcd and v_p(0)=infinity. In particular D_n is the EXACT largest modulus admitting simultaneous roots. Every divisor formed by taking entire primary factors of D_n, and only such a divisor, occurs as a pointwise gcd; CRT gives all of them. For arbitrary positive M, the number of simultaneous roots modulo M is

    M/rad(M)  if M divides D_n, and 0 otherwise.

The roots are exactly x≡0 modulo every odd prime dividing M, and x≡1 mod2 if 2|M. Thus for any M with roots the simultaneous root set is one CRT class modulo rad(M), including all its lifts. This gives a primitive-recursive exact congruence certificate, not an ordinary cubic rational point criterion.

## Odd primes

For odd p, the explicit coefficient formula
    H_n(X)= Σ_j (−1)^j n! X^(n−2j)/(2^j j!(n−2j)!)
gives H_p ≡X^p mod p since all nonleading coefficients have a factor p. The recurrence then gives H_(p+1)≡X^(p+1), and the b_n coefficient is periodic mod p, so
    H_(qp+r) ≡ X^(qp) H_r mod p   (0≤r<p).
At a nonzero x mod p the two consecutive values cannot both vanish: for r≤p−2 use the nonzero off-diagonal coefficients 1,...,r and backward induction, while r=p−1 uses H_(qp+p)≡X^((q+1)p). Therefore p∤x implies common gcd has no p.

When p|x, write n=2r or 2r+1. Relative to the constant coefficient of H_(2r) and the linear coefficient of H_(2r+1) respectively,
    H_(2r)(x)/[ (−1)^r(2r−1)!! ]
      = Σ_{l=0}^r (−1)^l 2^l (r)_l x^(2l)/(2l)!;
    H_(2r+1)(x)/[ (−1)^r(2r+1)!! x ]
      = Σ_{l=0}^r (−1)^l 2^l (r)_l x^(2l)/(2l+1)!.
Both normalized sums are units in Z_p: l=0 is 1; every l≥1 has valuation at least 2l−v_p((2l+1)!)>0 since p≥3 and Legendre's formula gives v_p((2l+1)!)≤l. Interpret the second formula by polynomial quotient at x=0. Hence even-value valuation is exactly v_p((2r−1)!!), and odd-value valuation is v_p((2r+1)!!)+v_p(x). In either parity of n, the even member of the pair has valuation v_p(O_n); the odd member has no smaller valuation. This proves the odd-primary law, including p|x=0.

## The 2-adic four-beat clock

If x is even, every even-index H has odd constant/evaluation modulo 2, so no common 2-factor. If x is odd, inductively for every r≥0,
    v₂(H_(4r)(x))=v₂(H_(4r+1)(x))=r,
    v₂(H_(4r+2)(x))≥r+2,
    v₂(H_(4r+3)(x))=r+1.
Base H0=1,H1=x. Write A=H_(4r)/2^r and B=H_(4r+1)/2^r. They are odd and B≡xA mod4: at r=0 this is exact, otherwise recurrence gives B−xA=−4r H_(4r−1)/2^r, divisible by4 using the preceding valuation. Then H_(4r+2)/2^r=xB−(4r+1)A≡(x²−1)A=0 mod4. The next recurrence subtracts (4r+2)H_(4r+1), of exact valuation r+1, from a term divisible by 2^(r+2). Thus H_(4r+3) has valuation r+1; H_(4r+4) likewise because its other term is (4r+3)H_(4r+2); H_(4r+5) likewise because the other term is (4r+4)H_(4r+3). This closes the induction and the four-state adjacent minimum is floor((n+2)/4). Possible exceptional H_(4r+2)=0 cause no problem.

## Exact marked consequences

Over x uniform modulo rad(D_n), the indicators of selecting the full prime-primary factors in the gcd are mutually independent Bernoulli(1/p) by CRT. Hence its normalizing moment is ∏_{p|D_n}(1−1/p + p^(s v_p(D_n))/p) for any real s (positive gcd). The largest modulus and support size are sharply distinct from the universal resultant ∏j^j and the Hermite Smith product ladder. For example n=3, D=6, roots modulo6 are just x=3; gcd at x=3 is gcd(18,30)=6, whereas the resultant is 108. At n=4, D=6; at n=5, D=30; at n=6, D=60; at n=7, D=420. The arithmetic 60 and 420 echo the user's divisor-balance ladder through an actual double-factorial and a 2-adic four-clock: not a conjectural group order interpretation.

Exact replay: n=1,...,160 and x=−100,...,100, recurrence in arbitrary precision integers, compare positive gcd with the product of all odd factors of (2ceil(n/2)−1)!! supported on primes dividing x and the stated power of 2. All 32,160 checks pass, including x=0 where one polynomial vanishes identically at that input. The proof establishes every n and prime power, unlike finite testing.

Three archive lenses: [divisor board F=U+S](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1) separates support from multiplicities; [two-sheet square-class halving](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decoder_prime_square_20260925.md) retains one marked prime-power register; [mod-six carry resonance](https://github.com/eliottcassidy2000/math/commit/7595dbcab85a70cc2f41941c991b0b52f3641b0c) motivates the short dyadic clock. The peer's [quadratic coordinate recognizer using exterior sums and products](https://github.com/eliottcassidy2000/each-problem/commit/2140bb85279de30b5a44e41e918f9367dd4743d1) likewise distinguishes the existence of an actual root tuple from a large algebraic quotient. No general cubic decision, NC2-to-LRC implication, or new Lean validation is asserted.
