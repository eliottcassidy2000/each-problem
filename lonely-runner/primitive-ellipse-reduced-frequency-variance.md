# Group the frequencies before squaring: primitive ellipse variance

For fixed α,β>0 and R≥2, write H=floor(R/√β), w_h=√((R²−βh²)/α). Let t be uniform over a common real period L=lcm(1,…,H), with the empty case harmless. Put

    N_R(t)=2 Σ_{1≤h≤H} Σ_{a∈Z, gcd(a,h)=1} 1[|a+h/2−t|≤w_h/2].

For the [bounded-radius primitive ellipse](https://github.com/eliottcassidy2000/each-problem/commit/f321e130954d4c099f359b3a54362d00b2cd9e71), this uses half its displayed phase. The exact mean is 2Σ w_h φ(h)/h. We have

    Var N_R ≪_{α,β} R log⁴(2R).

The centering is by that actual mean, not a leading area. No Möbius cancellation is assumed. The same estimate works if the Möbius coefficients below are replaced by any weights of modulus ≤1 and the discrepancy is centered accordingly.

## One grid

Insert Σ_{d|a,h}μ(d) for coprimality. In the d-grid put h=dl and a=du. Its sum of centered interval counts, without μ(d) or the overall 2, has coefficient at positive frequency n/d

    c(d,n)=(πn)^(−1) Σ_{1≤l≤H/d} (−1)^(nl) sin(πn w_(dl)/d).

The two bounds needed are

    |c(d,n)| ≪ min(R/(dn), √(R/(dn))).

The first is trivial. For n≤R/d write Q=R/d. Each exponential phase in cycles is nl/2 ± (n/2)√((Q²−βl²)/α). Partition by distance from Q/√β comparable to Q·2^(−j), down to a terminal bounded interval. On a band the absolute second derivative is comparable to λ=(n/Q)2^(3j/2), of constant sign. The second derivative estimate there is O(Q·2^(−j)√λ + 1/√λ) for bands of length at least one. To see this directly when λ<1, the derivative crosses at most O(1+length·λ) integer neighborhoods of radius √λ. Near them count O(1+1/√λ) sites per neighborhood, and in each intervening arc use the monotone first derivative bound O(1/√λ) (telescope reciprocal exponential differences). For λ bounded below use the trivial estimate instead. Sum the two geometric series in 2^(−j/4), 2^(−3j/4) and pay O(1) for the terminal end. This gives O(√(nQ)+√(Q/n)+1), proving the second bound after division by n. For n>R/d the trivial term already wins.

## One reduced frequency

At a positive frequency a/b in lowest terms **all** representations are n=ar, d=br. Write X=R/(ab). The entire coefficient of N_R there is bounded by

    O(Σ_{r≥1} min(X/r², √X/r))
    = O(√X log(2X)) for X≥1, and O(X) otherwise.

This is where summing individual grid norms would waste a power. Apply Parseval over the common period, drop coprimality and sum the two ranges:

    Σ_{ab≤R} R/(ab) log²(2R/(ab)) ≪ R log⁴(2R),
    Σ_{ab>R} R²/(ab)² ≪ R log(2R).

For the second inequality sum first over b>R/a for a≤R and treat a>R separately. Negative frequencies double the sum. Endpoint conventions do not affect continuous phase averages.

## Finite nonlinear seam, on full common periods

Use the [actual seam defect](https://github.com/eliottcassidy2000/each-problem/commit/f3408d0a9a41b59c8d2531725d9c29f25c7c8035) at width M: count ordered primitive pairs with (1944/125) M² (2/27−D)≤R². Take M uniform on [M₀,M₀+5L'/3] with L'=lcm(1,…,ceil(2R)), M₀≥R⁴ and R sufficiently large. Its variance is also O(R log⁴(2R)).

Indeed here α=15, β=1, t=3M/5. On the O(R) neighborhood forced by the exact positive defect, Taylor expansion with bounded third derivatives gives 15(2a+h−2t)²+h²+O(R³/M₀). Thus the actual count is sandwiched pointwise by the two ellipse counts of radii squared R²±C R³/M₀ (constraints a,b>0 and <M are automatic near the center; there is no primitive diagonal). The means differ by O(R√(R³/M₀))=O(√R) via the square-root modulus in each lane, including appearing or disappearing lanes. Both ellipse phases see whole periods. Bound the second moment around the smaller mean by the two variances and squared mean difference. No discrete phase sampling or short-width average is claimed, and this concerns the averaged three-gap chart, not unrestricted Lonely Runner.
