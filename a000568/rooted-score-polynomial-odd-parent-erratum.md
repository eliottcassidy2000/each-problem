# Erratum and corrected low digits for the joint rooted score polynomial

The [original note](https://github.com/eliottcassidy2000/each-problem/commit/103037e394620d556a7776121db8a8bcfc531313) is correct modulo 4 and in its exact coefficient valuations detected there. Its optional modulo 8 line omits distinct pairwise-coprime triples. Hardy identified the error with m=9 and (1,3,5). The original is left intact for the append-only record.

Keeping the same notation, the corrected normalized polynomial modulo 16 is

    P_m/m + γ_m P_1^2 P_(m−2)
      + 4 Σ_{a<b<c odd, a+b+c=m, pairwise coprime} P_a P_b P_c/(abc)
      + 8 1_{m>=7, 3 ∤ m} P_3^2 P_(m−6),

where γ_3=2/3 and γ_m=2/(m−2) otherwise. All denominators are odd. Modulo eight the last term vanishes and each distinct triple denominator is irrelevant to the factor four.

Indeed the exponent for three distinct coprime parts is exactly two after normalization. A positive gcd excess is even, so all other distinct triples vanish modulo sixteen. For a repeated length a and third different length b, normalized valuation is 1+(a−1)+2(gcd(a,b)−1). Thus the repeated-1 term is always included, and the only further repeat at valuation below four is a=3 with gcd(3,b)=1; its denominator after division by 2 has odd part 9b, which is irrelevant to factor eight modulo sixteen. For three identical parts a, normalized valuation is 1+3(a−1); only a=1 survives. Five or more parts vanish by the original bound. For m=9 and one marked root the x^3 term is 4/15 modulo eight, furnishing Hardy's explicit regression check.
