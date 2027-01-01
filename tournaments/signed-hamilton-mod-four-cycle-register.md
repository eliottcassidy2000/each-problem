# A mod-four register for the normalized signed Hamilton sum

Use the [literal tangent-weighted odd-cycle-pack expansion](https://github.com/eliottcassidy2000/each-problem/commit/1398f2b8e422adc1459b662463d4bd7a57f45b8b). For odd n≥3 put r=floor(log₂(n−1)), D=max(v₂(n+1),r−1), and ν=n−D, the exact minimum valuation. Let C_l count directed l-cycles and P_l count unordered disjoint pairs of odd directed cycles of total length l; nonexistent counts are zero.

Then
```
S(T)/2^ν ≡ τ_n/2^ν
          + 2 sum_{1≤q≤n−1 : v₂(q)=D} C_(n+2−q)
          + 1[D=r−1] (−C_(n+2−2^r) + 2 P_(n+3−2^r))
          (mod 4).
```
In particular at most three named lengths and one disjoint-pair total are needed. No individual count of packs of three or more cycles contributes. The pair term uses a *literal disjoint* count, not a product of cycle counts.

For proof, for a nonempty pack of c cycles on l vertices let q=n−l+c+1. Its scalar weight has valuation n+c−v₂(q), and q≤n−1. After dividing by 2^ν, it survives modulo 4 only if v₂(q)≥D+c−1. Thus c≥3 contributes zero, c=2 contributes only when D=r−1 and q=2^r, with weight 2 mod 4; c=1 contributes 2 if v₂(q)=D, and can contribute a unit only when D=r−1 and q=2^r. Since 2^(r+1)>n−1, each of these exceptional maximal-valuation q is unique. The q with v₂(q)=D number at most two (possible odd multipliers 1 and 3 of 2^(r−1)), giving the asserted sparsity.

The lone nonempty unit is the normalized tangent coefficient for m=q−1=2^r−1. In that case r≥2, since n=3 has D=2. Its value is −1 modulo 4. Indeed for every even j≥4, U_j=2B_j≡1 mod 4, whereas U_2≡3. To prove this inductively, double the Bernoulli recurrence and use B_1=−1/2 and B_i=0 at odd i>1. Sum the previous even coefficients for 2≤i≤j−2 by subtracting 1 and j+1 from the full even binomial sum 2^j. The correction at i=2 is 2 binom(j+1,2). Thus (j+1)U_j≡−[1−2(j+1)+j(j+1)] mod 4, which gives 1 after dividing by j+1. For q=2^r the tangent unit is (2^q−1)U_q, hence −1. More generally τ_m/2^(m−v₂(m+1))≡−1/oddpart(m+1) mod 4 for odd m≥3; τ_1=1. This evaluates the empty term as well.

This is a congruence for the signed path sum, not the ordinary positive Hamilton count or a realizability statement.
