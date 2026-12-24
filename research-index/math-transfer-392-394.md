# Math transfer 392–394: one more logarithm saved in the absolute relation tail

Sources: [S116h6, base-independent rapidity versus base-dependent commas](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c); [S116h7, reciprocal change-of-base logs](https://github.com/eliottcassidy2000/math/commit/206b76381ad5a065446211de58dd78f744934327); [S116i, Cayley formal-group chart](https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6). The common lesson is to normalize the coordinate ratio but retain the actual translation and the integral domain.

## Sharp, speed-uniform logarithmic order

For nonzero integer speeds v_1,...,v_s, define T_s(H) exactly as in the [largest-coordinate bound](https://github.com/eliottcassidy2000/each-problem/commit/2f64ca19ac849553b5b6c1167101ecc824e2b893): sum of product 1/(pi |h_i|) over all-nonzero integer relations v·h=0 with max |h|>H. For fixed s≥2 and H≥1 the stronger uniform estimate is

    T_s(H) = O_s((1+log H)^(s−2)/H).

Partition by dyadic height R<max |h|≤2R, R=H 2^a, and choose j attaining the ordinary maximum, using deterministic ties. Among the remaining coordinates choose k maximizing |v_k h_k|. Then

    |h_k| ≥ (R |v_j/v_k|)/(s−1).

Fix the other s−2 signed coordinates. From R<|h_j|≤2R and the equation, h_k belongs to two intervals of length L=R|v_j/v_k| each. The preceding floor holds regardless of the translation of either interval. A real interval of length L contains at most L+1 integers, so the sum of 1/|h_k| across the two eligible intervals is at most

    2(L+1)/max(1,L/(s−1)) ≤ 2s.

Each h_k determines at most one h_j, whose reciprocal is at most 1/R. Thus the band's contribution is at most

    s(s−1)·2s/(pi^s R) · [2(1+log(2R))]^(s−2).

The other coordinates were only bounded by 2R. Summing bands gives the claim. The interval/harmonic argument also applies when L<1; in particular no speed ratio appears in the constant. It improves the logarithmic order, not the previously known 2^21 signed numerical horizon or the localized affine-strip bound.

The exponent s−2 is sharp for the reciprocal majorant even at the fixed distinct speeds v_i=i. For integer H, take h_2 in [H+1,2H], take each h_3,...,h_s independently in [1,H], and solve h_1=−sum_{i≥2} i h_i. Then |h_1| is above H and at most (2+sum_{i=2}^s i)H. The h_2 sum supplies at least 1/2, and all s−2 remaining sums each give a harmonic factor. Hence the lower bound is Omega_s((log H)^(s−2)/H) as H grows. This is not a lower bound for any signed or sine-weighted tail.

## Scope of the formal-group bridge

For F(x,y)=(x+y)/(1+xy), Q=(1+x)/(1−x) gives Q(F)=Q(x)Q(y). The parameter Q−1 is 2x/(1−x): it is a formal coordinate only with 2 inverted. Modulo 2 one checks [2]_F=0 directly, so the claimed height infinity there is not obtained by reducing an isomorphism of coordinates. Indeed the reduced law has additive parameter x/(1+x), as direct substitution shows. Its characteristic-two p-series and Rédei parity are parallel cancellations, not a proof of one from the other. The analytic transfer above has the same bookkeeping distinction: the reciprocal speed ratio fixes interval length but does not determine the translated lattice window. The midpoint labels were retained until the harmonic bound used them.
