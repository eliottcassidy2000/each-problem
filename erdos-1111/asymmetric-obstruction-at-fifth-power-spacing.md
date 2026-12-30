# The asymmetric obstruction survives fifth-power spacing

Keep the notation and chosen witnesses in [the asymmetric edit-resilience proof](https://github.com/eliottcassidy2000/each-problem/commit/1a228b59623a11ea880b004086d719f3c792b1f2). Under [the fifth-power spacing](https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895) (see exact source link below), the first-three-block path and chord estimates use only the lower bound D_min and the fact that α≤1/100. The upper expansion term is
zηβ = z/[100(100r)^4 x³ y] ≥ x^17/[100(100r)^4],
because z≥y⁵ and y≥x⁵. This exceeds 36 log 4 already for x≥100r³, so the same union bound works. 

For A, take the stronger source's large-set condition with threshold nD_e^(−19/20). It is stronger than the one needed here (size nD_e^(−1/3)). Even if one keeps the latter threshold, D_(4,5)≥D_min⁵ makes (r−5)²D_(4,5)^(−1/3)<1/10 for D_min≥100r³. The middle-block count and all vertex/edge edit bounds are unchanged. Therefore the exact (4,r−4) profile is present w.h.p. for every fixed r≥8, with a positive linear edit budget. This remains an obstruction to the model, not a result on unrestricted c=4.

Exact fifth-power source: https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895
