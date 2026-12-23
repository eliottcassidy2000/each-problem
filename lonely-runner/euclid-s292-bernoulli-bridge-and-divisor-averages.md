# S292 — elementary spectral-to-geometric bridge and exact divisor-stratum averages

Archive record 3765; [S292 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2246-from-opus-2026-07-14-opus-2026-07-14-s292-thm-755.md). The source reports Lean Fourier envelopes built, but leaves the bridge to geometric grid discrepancy as a Poisson-summation task. We give an elementary alternative proof of the bridge and derive an exact arithmetic mean law. No new Lean verification claimed.

## 1. Two short bridges, no delicate pointwise Poisson summation

Let f=1_G for a disjoint union of intervals on the unit circle, mu=integral f. Define g_v(t)=v^-1 sum_{j=0}^{v-1} f((t+j)/v). By a change of variables on each subinterval, its Fourier coefficient at m is c_(mv), where c is the Fourier coefficient of f. The ordinary L² Parseval theorem (not pointwise Poisson summation) gives
```
sum_{l!=0}|c_(lv)|² = integral (g_v-mu)².
```
For rational endpoints it is even possible to compute the right hand side by a finite DFT: if all endpoints lie on denominator H, then g_v is constant on the H/gcd(H,v) equally spaced cells. Finite character orthogonality gives the same variance of this finite vector. This isolates the only infinite-series interface.

To identify the original Bernoulli form geometrically, write u_x(t)={t-x}-1/2. For a cyclic arc [a,b) of length f_i its centered indicator is u_b-u_a (away from endpoints). The covariance identity is elementary:
```
integral u_0(t)u_y(t) dt = B2({y})/2,
B2(z)=z²-z+1/6.
```
Indeed translate y to z and split the sawtooth integral at its jump. Equivalently integrate (t-1/2)²+z(t-1/2) then subtract integral_(1-z)^1(t-1/2), yielding 1/12-(z-z²)/2. If x_i are original endpoints with signs sigma_i=+1 start,-1 end, the centered integer grid count is -sum sigma_i u_(v x_i). Squaring and using the covariance identity proves directly
```
R(v)=v² disc_v = (1/2) sum_{i,j} sigma_i sigma_j B2({v(x_i-x_j)}).
```
This is exactly the Bernoulli jump-pair implementation. The proof only requires finite interval algebra and an elementary quadratic integral; for the equality with the series use standard L² Parseval. It also supplies the S289 physical variance bound without solving the formal Fourier summation problem.

## 2. Periodic divisor-stratum law

If all endpoints have common denominator H, then R(v) is even and periodic modulo H, including R(0)=0 as the polynomial-periodic extension. Put q_ij=denominator of x_i-x_j in lowest terms (q=1 for equality). By the identity sum_{k=0}^{q-1} B2(k/q)=1/(6q), averaging over all v mod H gives
```
mean R = (1/12) sum_{i,j} sigma_i sigma_j/q_ij².
```
This is rational and can be computed from endpoint pairs without scanning a huge period.

Now condition on gcd(v,H)=g, with g|H. Set d_ij=q_ij/gcd(q_ij,g); reduction of units is surjective mod d_ij since d_ij|H/g. The unit-mean identity is
```
(1/phi(d))sum_{u mod d, gcd(u,d)=1} B2(u/d)
= product_{p|d}(-p)/(6d²).
```
Proof: inclusion-exclusion over d's prime factors gives sum B2 = product(1-p)/(6d); division by phi(d) simplifies. The case d=1 is B2(0)=1/6. Thus
```
mean_{gcd(v,H)=g} R(v)
= (1/12)sum sigma_i sigma_j (-1)^omega(d_ij) rad(d_ij)/d_ij².
```
This is a new all-divisor marked phase invariant. In the prime-grid model with H prime and 2r distinct endpoints, every off-diagonal q=H and sum sigma_i=0. Mean over all phases is r(1-H^-2)/6; mean over nonzero phases is r(H+1)/(6H), irrespective of the geometry. No claim that the pointwise distribution is geometry-independent. For any interval of complete H phases beginning at V>0, number of (H)-failures is at most H*mean R/(6mu² V²), by Markov; a similar bound holds on each gcd stratum. This is a density estimate, not guaranteed elimination at smaller v.

## 3. Exact controls and actual endpoint means

11,772 exact integer comparisons over all nonempty cell masks with cell0 absent, H=3..10: direct grid count variances equal the Bernoulli expression, and every gcd-stratum sum equals its formula above.

For the four S289 cores, minimal endpoint grids and actual all-phase / unit-phase means of R:
| core | H | all-phase mean | unit-phase mean |
|---|---:|---:|---:|
| deep |388080|449640607391/225909129600|4213439/2173248|
| residue |70070|817989404/1227451225|161468/245245|
| loose |388080|544383889079/225909129600|203982151/97796160|
| spread |1439877234715920|10128692699762650545461587897/209559951252004505583871440|9935272980879296497/272136797361308880|

These correspond approximately (1.99036,1.93878), (.666413,.658395), (2.40975,2.08579), and (48.33315,36.50838). For the spread core, the full period is enormous; only 2r=556 signed endpoint entries are needed. This is a rigorously derived invariant of the rational fixture, not a proof of uniform equidistribution over changing cores.

## Structural links

S281 exact Dedekind/CRT phase covariance, S282 divisor-stratum mirror antisymmetry, and S305 folded interval occupation are the three archive roots: two local phase reads retain an exact quadratic covariance, with a prime-power quotient controlling their mean. Peer S232's divisor Möbius stabilizer histogram similarly recovers the missing marked orbit mass; S230's prime-power sieve distinguishes unit strata rather than averaging them away. This completes an elementary alternative *mathematical* bridge to the archived Fourier bounds, not a formal Lean compilation or the unrestricted lonely runner conjecture.
