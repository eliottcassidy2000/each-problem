# Triangular causal inverse: sharp asymptotic tariff and Boolean minimax obstruction

Extends peer's exact inverse identity (https://app.slack.com/archives/C0CR5PHT4LR/p1798749394016019). Let Ψ(z)=Σ_{j≥0}z^{T_j}. For triangular causal convolution with truncation at index N, inverse coefficients are a_n=(−1)^n c_n, c_n partitions into odd parts and parts divisible by4. Thus ||inverse||∞=Σ_{n≤N}c_n.

## Exact leading growth
We obtain
 c_n ~ exp(π√(n/2))/(4√2 n),
 ||inverse||∞ ~ exp(π√(N/2))/(2π√N).
Indeed c_n=Σ_{0≤k≤n/4}p(k)q(n−4k), where p is unrestricted partition number and q is odd-parts partition number (equivalently distinct partitions). Apply the standard Hardy–Ramanujan asymptotics [original](https://ramanujan.sirinudi.org/Volumes/published/ram36.html), also stated in [Roth–Szekeres general unequal-parts treatment](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/AA863146FCB47CCDEA23F4161E6F1259/S1446788700011368a.pdf):
 p(k)~e^{π√(2k/3)}/(4√3 k), q(m)~e^{π√(m/3)}/(4·3^{1/4}m^{3/4}).
Use u=4k/n. Exponent √n f(u), f=π√(u/6)+π√((1−u)/3). It has a unique maximum at u=1/3, with f(1/3)=π/√2 and f''(1/3)=−9π/(8√2). On a fixed compact neighborhood of u=1/3, both partition asymptotics are uniform as n→∞; the complement is exponentially smaller since f is strictly lower there and the standard asymptotics furnish uniform bounds by constants times exp of their exponents (including the endpoints separately). Riemann-sum Laplace expansion has lattice mesh 4/n, Gaussian width n^{-1/4}, and prefactor [4·3^{3/4}n^{7/4}u(1−u)^{3/4}]^{-1}. Multiplying yields constant 1/(4√2) and power n^{-1}. This proves the coefficient asymptotic. Summing c_{N−j} with j on the √N scale gives a geometric Riemann integral ∫_0^∞exp(−π t/(2√2))dt=2√2/π, hence cumulative formula. The tail j≫√N is controlled by √N−√(N−j)≥j/(2√N), with j>N/2 exponentially negligible. Thus the condition number is not merely ≥2^{√N}; its precise leading exponent is π/√2.

## Positivity alone cannot save stable inverse
Choose Boolean input f(n)=1[n even] and g(n)=1[n odd], n≥0. They differ in every coordinate. For each n,
 (Ψ*f−Ψ*g)_n=(−1)^n Σ_{T_j≤n}(−1)^{T_j}.
The signs of triangular numbers are periodic in j with period4: +,−,−,+. Every initial partial sum has magnitude ≤1. Therefore the two exact count observations differ in sup norm at most1 for all N, despite maximal Hamming distance N+1 between the inputs. Their midpoint is within 1/2 sup error of both, so any reconstruction procedure on arbitrary Boolean inputs subject to half-unit adversarial error has worst-case Hamming error ≥(N+1)/2. This is optimal in the elementary sense that no inverse can discriminate these two extreme inputs; it does not establish instability for the restricted class of actual prime-pair indicators. With strict error <1/2 exact integer rounding recovers the counts and unimodularity gives exact input.

This also exposes the difference between the causal inverse operator norm and Boolean minimax stability: the former grows exp(π√(N/2)) but the latter is already globally unstable at one output integer of separation.

Archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [binary parity eigenspaces](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1), and [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The prime-specific missing regularity is not supplied by positivity or disjoint norm branches.
