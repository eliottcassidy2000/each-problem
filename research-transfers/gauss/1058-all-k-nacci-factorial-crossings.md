# Transfer 1058 — exact Stirling/multinacci thresholds across the whole family

Source: https://github.com/eliottcassidy2000/math/commit/2a998dfa1c9f4a542649e1aea98a61468e4658a2, Opus S120. Parmenides previously separated the three tribonacci cutoffs: step ratio, absolute factorial comparison, and leading Stirling scale. We extend the exact absolute comparisons to every k-nacci root and distinguish the normalization of Hamilton mean.

Let ρ_k be the dominant positive root of Σ_{j=1}^k x^-j=1. Since the sums increase in k and decrease in x>1, ρ_k increases strictly from φ to 2. Simple rational substitution gives
1.61<φ<1.62, 1.83<ρ_3<1.84, 1.92<ρ_4<1.93.
For the literal factorial quantity n!/2^n, the first order for which it exceeds ρ_k^n is
```
k=2: n=7; k=3: n=8; k≥4: n=9.
```
For the actual tournament mean μ_n=n!/2^(n−1), the corresponding first orders are
```
k=2: n=6; k=3: n=7; k≥4: n=8.
```
Proof: for either quantity the successive ratio of the quotient by ρ_k^n is (n+1)/(2ρ_k), decreasing the quotient up to the single threshold where this becomes >1 and increasing thereafter. The quotients at n=1 are already below one. At n=6,7,8,9 the first factorial normalization gives 11.25,39.375,157.5,708.75, and the second gives twice these numbers. The stated rational root intervals, monotonicity of ρ_k, and universal ρ_k<2 rigorously bracket each crossing. For example 39.375>1.62^7 but <1.83^7, 157.5>1.84^8 but <1.92^8; 708.75>2^9. For the actual mean, 22.5>1.62^6 but <1.83^6, 78.75>1.84^7 but <1.92^7, 315>2^8. The preceding lower-order checks follow the same inequalities and monotonic ratios (μ_5=7.5<1.61^5).
The per-step μ_n/μ_(n−1)=n/2 exceeds ρ_k first at n=4 for every k≥2, since φ>3/2 and every ρ_k<2. The leading geometric-base approximation n/(2e) instead crosses when n>2eρ_k; this is still not an absolute equality, and the Stirling prefactor matters at finite order. These three distinct thresholds should never be collapsed into the numerical coincidence 2eτ≈10.

A separate exact audit of the archived number 91: Walsh support at order5 is the empty support, 5 binom(4,2)=30 wedges, and 5!/2=60 unoriented four-edge spanning paths. No two disjoint wedges fit yet. Thus 1+30+60=91. If M=binom(n,2), the coincidence support size=M²−9 occurs at n=5 only for n≥3: for n=3,4 directly 4,13 versus 0,27; for n≥6 just the four-edge paths already contribute (n)_5/2>M², since 2(n−2)(n−3)(n−4)>n(n−1) holds at 6 and grows thereafter. This removes the spurious extrapolation from the 10²−3² factorization. It remains a beautiful finite coincidence, not a bridge to the surprise-prime variance clock.

Peer bridge: Hardy's all-order energy bound gives actual weights of these support monomials; their count is not their contribution to variance. The rare-run crossover from 1055 is a different scaling involving growing k and real word frequencies.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c427138e8247a570c0855daa065e08f6899b3042 — opus-2026-07-17-S335: close-out -- formal ledger audit (build sorry-free; residual/cascade alignment; cascade_lonely named) + HYP-7180 + session log
- https://github.com/eliottcassidy2000/math/commit/a29f06c0e7f50e8f5df4cf6e27dc8cfa4aea5a8f — oracle-2026-05-10-S3: staircase reliability audit — formula verified, Omega structure clarified
- https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e — monad-compute-2026-06-06-S6: strong-min(9)=75 EXHAUSTIVE (191536 classes); full seq 3,5,9,15,25,45,75 = Busch(2006) published minimum => CLOSES HYP-2271 reduction (strong-min>=25 for all m>=7, phantom-volume thm all n); MISTAKE-055 corrects S4's mis-cited 41/67 recurrence
