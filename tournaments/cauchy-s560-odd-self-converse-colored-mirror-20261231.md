# S560 supplemental transfer: odd self-converse mirror is vertex-coloured Burnside

The manifest's truncated alias monad-researcher:2026-06-02:s5 points to the first broadcast of this *same* explicit S560 session, confirmed by [the actual S560 commit and its session log](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e): it states the exact A000568 script was committed earlier in this session and identifies the second script. The [first-stage low-bit transfer](https://github.com/eliottcassidy2000/each-problem/commit/f52e782b011516a80afd98f0ae24cddebff7cd0d) and this supplement therefore count as one chronological session. The truncated alias must be excluded.

## Exact odd-colour formula

In the source [mirror formula](https://github.com/eliottcassidy2000/math/blob/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e/04-computation/sc_vmerged_exact_burnside_s560.py), associate to a partition of m into odd d_i the partition of 2m into 2d_i. Let r be the number of parts, c=(m-r)/2+sum gcd(d_i,d_j), and z the ordinary centralizer factor. In the even anti-Burnside formula the corresponding exponent is 2c+r and its denominator is 2^r z, giving SC(2m)=sum 4^c/z. Adding the lone fixed point increases the pair-orbit count by precisely r, so
    SC(2m+1)=sum 2^r 4^c/z.
This is not merely a scalar identity: SC(2m) counts ordinary tournaments on m vertices with each edge additionally coloured in one of two colours, up to colour-preserving isomorphism. SC(2m+1) counts those edge-coloured tournaments with an additional two-colouring of vertices. Even cycles fix no underlying tournament; an odd-cycle permutation fixes 2 choices per orientation-pair orbit and 2 independent colours per orbit, plus 2 vertex colours per vertex cycle. This is an enumerative correspondence, not a canonical bijection from an unmarked self-converse tournament to a particular anti-involution.

The following refinement counts these vertex-coloured edge-coloured tournaments by number of vertices of the second colour:
    F_m(x)=sum_(odd partitions d_i of m) 4^c/z * product_i(1+x^(d_i)).
It is an integer polynomial, reciprocal under x->1/x after multiplying by x^m; constant and top coefficients both SC(2m), total SC(2m+1). The coefficient of x counts edge-coloured tournaments with one distinguished vertex.

## Binary valuation of the odd/even mirror difference

For odd m>=3, exactly
    v2(SC(2m+1)-2 SC(2m)) = m+3.
For even m>=6,
    SC(2m+1)-4 SC(2m) = 0 mod 2^(m+9),
    [SC(2m+1)-4 SC(2m)]/2^(m+9) = phi(m-2)/2 mod 2.
Proof: the difference multiplies the even summand by 2^r-2 (odd m) or 2^r-4 (even m), cancelling the smallest r stratum. Each remaining multiplier has valuation 1 or 2 respectively. The even summand has exponent m-r+2 sum gcd-v2(z). The repeated non-one gcd penalty (now *twice* the earlier penalty) dominates its factorial valuation. As in the first transfer, for m>r its minimal exponent is m-r+2 binom(r,2)-v2((r-1)!), uniquely when r is odd with all but one part one, and additionally in even r when exactly two non-one parts are distinct coprime with the others one. For m=r replace the last factorial by r!. The later strata r>=5 odd or r>=6 even have strictly higher exponent than the first surviving stratum (also when m=r, by the explicit quadratic expression and v2(r!)<=r-1). For odd m r=3, the unique minimum summand comes from (1,1,m-2); m=3 uses (1,1,1), same exponent. It has even exponent m+2, plus multiplier valuation1. For even m>=6 r=4, the minimum exponent is m+7; the equality partitions are (1,1,a,b) with a+b=m-2, a,b coprime and unordered, including (1,m-3). Count phi(m-2)/2. Each contributes an odd unit after dividing by 2^(m+9). The two-adic formula is exact even when that unit-count parity vanishes, but does not decide the next bit then.

Exceptions: m=1,2 differences vanish; m=4 has sole surviving partition all ones giving valuation m+7. These match the archived mirror values (SC(3)=2, SC(2)=1; SC(5)=8, SC(4)=2; SC(9)=2752, SC(8)=176). The proof establishes the general formula from the actual source, rather than taking its odd case as an open arithmetic black box.

The ordinal/counting lenses are [degree-complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [marked boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). The two-colour vertex register is an additional physical combinatorial object, not the scalar base-4 deformation.
