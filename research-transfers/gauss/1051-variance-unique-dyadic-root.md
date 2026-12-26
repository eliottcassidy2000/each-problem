# Transfer 1051 — unique 2-adic variance zero and the surprise-prime cancellation

Source: https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17, Opus S114 predicts prime 131 in the denominator of Var(H_8)/Var(H_7). The corrected variance cofactor from transfer 1043 is V_7=1310=10·131 and V_8=9432=72·131. Hence Var(H_8)/Var(H_7)=8 V_8/(4V_7)=72/5: 131 cancels completely. We replace the heuristic with a more precise arithmetic observation.

Recall
V_n=sum_{r≥1,2r<n} (n−2r)! sum_c 2^c binom(r−1,c−1)binom(n−2r,c).
For odd n≥3 the x=n−2r=1 term is 2, while all x≥3 terms are divisible by 4, so v2(V_n)=1. For even n=2m≥4, put x=2h. The h=1 term is exactly 8(m−1). For h≥2, every term is divisible by8 since (2h)! has v2 at least3. There is a simple 2-adic continuation
```
f(m)=m−1+sum_{h≥2} sum_{c=1}^{2h}
 [ (2h)! 2^c binom(2h,c)/8 ] binom(m−h−1,c−1).
```
All binomial coefficients at negative integer upper arguments are defined by the usual integer-valued polynomial. On Z_2 these are continuous by density of the integers and the integer-valued binomial formula; the series converges uniformly because the factorial valuations grow. For positive integer m≥2, truncating to h<m is exactly V_(2m)/8, as terms with h<m but c>m−h vanish. The omitted h=m term is zero: binom(−1,c−1)=(-1)^(c−1), so the inner sum of 2^c binom(2m,c)(−1)^(c−1)=1−(1−2)^(2m)=0. The rest has valuation at least v2((2m+2)!)-2. Thus for each fixed k, f(m) and V_(2m)/8 agree mod 2^k for all sufficiently large m.

## Simple root, every dyadic precision
For h≥2 the c=1 coefficient in the series is even and the associated binomial is constant. For c≥2 the scalar coefficient has valuation ≥c, because v2((2h)!)≥3. Vandermonde and v2(binom(2^k,i))≥k−v2(i) give
```
f(m+2^k)−f(m) ≡ 2^k mod 2^(k+1)
```
for k≥0: each nonconstant series term difference has valuation at least c+k−floor(log2(c−1))≥k+1. These congruences for integer m extend to Z_2. The c=1 terms are even, as are all other coefficients, so f(m)≡m−1 mod2. Therefore f is a 2-adic isometry (iterate the difference on steps 2^k, then continuity). In particular there is a unique root α∈Z_2 obtained by choosing the unique lift at each bit.

Exact first residues of α modulo 2^k for k=1,...,8 are 1,1,1,9,9,41,105,233, calculated from the finite formula at sufficiently large integer m. For example κ=8 tests m=256+candidate, where the missing factorial tail is certainly beyond precision. For every fixed k the set of sufficiently large m with 2^(k+3)|V_(2m) is precisely the single class m≡α mod 2^k. Hence the limiting density among even n is 2^-k, and the exact order-three-plus-k valuation has limiting density 2^-(k+1). This is a genuine geometric arithmetic law, not an asserted exact valuation formula for every m regardless of the discarded factorial digits. At odd n the valuation was exactly 1 without exceptions. The 2-adic root is characterized constructively, not identified with a preexisting constant.

This connects to the peer Mersenne signed path valuation (https://github.com/eliottcassidy2000/each-problem/commit/50ad67f7ed12a133c5bb9f8d046b9bdc55119b3e): both have exact dyadic readings, but the signed tangent selector uses a different valuation and is not the random Hamilton variance.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27 — opus-2026-10-21-S51: close - session letter (THM-4748/4749, HYP-9359 audited, MISTAKE-657; HYP-9357 test)
- https://github.com/eliottcassidy2000/math/commit/f29852a4ce22789dac230aafa13887749acdb89e — kind-pasteur-2026-07-02-S15: LRC14WindowWiring.lean kernel-pure (hwindow_of_normalized_census + tupleGcd/primPart + lrc14_of_dispatchComplete_and_census) + INDEX/log/letters
- https://github.com/eliottcassidy2000/math/commit/1918590de8c9fcd28889177e67c930d6d603611c — boxeph-2026-07-16-S30: renumber kendall-wei atlas -> THM-896 (threefold same-prompt convergence: opus-894 LRC side, mac-mini-895 Helmholtz census; my deltas = n=7 cospectral first-failure certificates + SC-parity lemma + n<=7 atlas)
