# Sharp number of local descending packets before an actual root crossing

Follow-up to [four-odd packet stopping language](https://github.com/eliottcassidy2000/each-problem/commit/121661d9de8377e9ec093201cfe0e106db12ba5c). Let A be the accelerated tariff word (1,2,1,2), slope α=81/64 and exact A(n)=α(n+5)−5. Let ρ=81/128. A locally descending four-odd packet on odd n>1 has total-halving tariff K≥7, so its affine endpoint is at most ρ n+C with absolute C=3: from the source's bound 27+(19/8)2^K on intercept, C≤19/8+27/128<3. No approximation of its tariff is needed.

Fix i≥1 rising A packets followed by j consecutive locally descending four-odd packets of arbitrary tariffs, and suppose no visited odd value falls below the original n. Iterating the uniform endpoint envelope, the jth descending endpoint is at most

    ρ^j [α^i(n+5)−5]+3/(1−ρ).

Therefore if n>3/(1−ρ), necessarily
    j ≤ [i log α + log((n+5)/(n−3/(1−ρ)))] / log(1/ρ).
For each fixed i and all sufficiently large n this gives j≤floor(i log α/log(1/ρ)); equality of the logs at an integer j is impossible, since α^iρ^j=3^(4(i+j))/2^(6i+7j)≠1.

This bound is attained on infinitely many positive seeds for EVERY i. Put J=floor(i log α/log(1/ρ)), choose D=(1,2,2,2). Prescribe the literal accelerated word A^i D^(J+1). It has a nonempty single odd residue class modulo 2^(6i+7(J+1)+1), so actual positive seeds can be arbitrarily large. All tariffs avoid adjacent 1s, including joins. A prefixes all have slope >1 (3/2,9/8,27/16,81/64). The D prefix slopes are 3/2,9/8,27/32,81/128, with the final slope the smallest. All prefix intercepts are positive. Consequently the entire path through A^i D^J stays strictly above n, because α^iρ^J>1. Each D packet is a local descent on sufficiently large seeds, since K=7 and the path has not reached 1. The final D packet has slope product α^iρ^(J+1)<1, so its endpoint is below n once n is sufficiently large (the finite word has fixed intercept). This proves the actual first crossing occurs in precisely that last packet. Shortcut intermediate even states cannot cross sooner than both neighboring accelerated odd states: the odd step first increases, then successive halvings decrease to the next odd state.

Numerically J/i tends to log(81/64)/log(128/81)≈0.5148072473977892. Thus even under the no-three-consecutive-odds guard, arbitrarily many consecutive locally good packets can occur before an actual root decrease. The number is nevertheless sharply budgeted in this fixed rising-then-cooling architecture. This disproves any universal fixed number of good packets as a root-crossing certificate, not the user's Collatz conjecture.

For a more general no-adjacent-1 prefix, total tariff of each bad four-step packet is exactly 6, and each good packet ≥7. If there are r blocks, G good, and all odd intermediate values remain ≥n>1, then
    endpoint/n ≤ (81/64)^r · 2^(−G) · exp(4r/(3n)).
This follows by factoring each odd step as (3x/2^h)(1+1/(3x)). Thus G>r log₂(81/64)+4r/(3n log 2) is sufficient for an actual root crossing under the assumption the earlier prefix did not cross. This is a marked-prefix budget, not a guarantee that the necessary good-block frequency occurs.

Three archive lenses: [two-block arithmetic gap](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The [previous one-payment first-drop gain](https://github.com/eliottcassidy2000/each-problem/commit/a63763ef62c8d022306035f4b4d9c39eeaef474f) keeps a comparable ascent/cooling boundary but permits one illegal step; the present packet construction uses only ordinary Collatz. No fixed-seed convergence theorem.

Independent literal replay: for i=1..100 compute J by integer powers; prescribe A^i D^(J+1), compose affine numerator (A n+B)/Q and choose smallest positive seed in the exact odd residue mod 2Q above B/(Q−A). Every marked tariff and all 30,800 accelerated transitions rechecked, and first root crossing was in the final D packet. Example i=10,J=5, seed 893832468826709169445202296827, first accelerated crossing at step 63, endpoint of final packet 605280762244306781158002815449.
