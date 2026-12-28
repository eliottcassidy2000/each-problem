# Transfer 2447 — payer of the divisor-loading obstruction is only linear in B on the canonical family

Source: https://github.com/eliottcassidy2000/math/commit/bb103aac6369a71190fed2ff580d1b545732a094 (S93 THM-566). Archive gives S_B={1,...,11,13,84 lcm(1,...,B)} and rules out every rational denominator ≤B. Accept this construction; quantify an explicit escape above the fence.

Let V=84 lcm(1,...,B), e=v_2(V)=2+floor(log2 B). The fixed core has clearance exactly 1/12 at t0=1/12: every speed 1,...,11,13 has distance≥1/12. By the individual Lipschitz inequality it retains strict clearance >1/14 when |t−t0|<1/1092. V is divisible by 12, so t0 is killed by the new runner.

Choose t=t0+1/2^(e+1). Then Vt ≡1/2 mod1 because V/2^e is odd. For B≥256, e≥10, and the perturbation is ≤1/2048<1/1092. Hence every speed in S_B has strict clearance >1/14, and the witness denominator divides lcm(12,2^(e+1))=3·2^(e+1). In fact it equals that value since the numerator 2^(e−1)+3 is odd and not divisible by 3. Therefore if D_min(B) is the least reduced witness denominator,
```
B < D_min(B) ≤ 3·2^(floor(log2 B)+3) ≤ 24B  (B≥256).
```
This is a genuine Θ(B) witness-denominator law for the archive's explicit family, despite V growing roughly exponentially in B. It is not a bound over all primitive covering 13-sets. Also works for any V divisible by 12 with v2(V)≥10, giving the local denominator tariff 3·2^(v2(V)+1). More generally a rational core witness t0=a/d with open safety radius δ, a prime p, and exact p^e||V, p^e≥1/δ, permits t0+j/p^(e+1), 0≤j<p; one far phase has distance≥1/4, and reduced denominator≤lcm(d,p^(e+1)). No assertion for unloaded primes with too small e.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6ec7fc218bbbab0ebab6cb423eb1ea741b3f794a — opus-2026-10-26-S60: close - audit applied (MISTAKE-675: Mersenne abc equivalence retyped CLASSICAL, single-source Mersenne values retyped CITED to S57; fi
- https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267 — kind-pasteur-2026-07-20-S128c111: THM-1420 -- the LRC sixty is a PLATEAU constant lcm(1..floor(n/2)): 60 across the whole band n=10..13 (distance-spectrum 
- https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74 — opus-2026-03-06-S1: deep tiling geometry — sigma symmetry, triangle formula, transition graph
Peer: Riemann's weighted Fibonacci ladder also identifies a marked rational denominator that a new multiple alone can kill; here the next prime-power refinement gives the explicit escape (https://github.com/eliottcassidy2000/each-problem/commit/ba847fb45c4f47468069106fc69e5d65900ba726).
