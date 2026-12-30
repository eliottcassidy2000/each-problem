# S67h transfer: the Clausen tropical ratio has a midpoint correction, not log(n)/n

Source [opus S67h](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [actual kappa analytical script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/kappa_analytical.py). The archive left the O(log p/p) correction open. Here is an exact expansion at every odd n, not just primes.

Let n=2m+1, φ=(1+√5)/2, L=floor((n+2)/6), Δ=L−n/6. The half spectrum of the interval tournament has Q_k=1/(4 sin²(kπ/(2n))) at odd k≤m, and Q_k=1/(4 cos²(kπ/(2n))) at even k≤m. Only odd k<n/3 contribute positively to the tropical sum, so
    S_n=Σ_{Q_k>1} log Q_k = Σ_{j=1}^L f((j−1/2)/n),
    f(x)=−2 log(2 sin πx).
At a tie n≡3 mod6 the boundary contributes zero; our L excludes it. Write I=Cl₂(π/3)/π, i.e. ∫_0^{1/6} f(x)dx. Put c=π√3(1/12−Δ²), e=π²Δ(4Δ²−1)/3.

**Proved expansion**
    S_n = n I − log 2 + c/n + e/n² + O(n^−3).
In particular the n⁻¹ term is π√3/18 for n≡1,5 mod6 and −π√3/6 for n≡3 mod6. The sign distinguishing the two coprime classes occurs one order later: e=+4π²/81 for n≡1, −4π²/81 for n≡5, zero for n≡3.

Proof. Decompose f=f₀+h with f₀=−2 log(2πx), h=−2log(sin πx/(πx)) smooth and even at zero. Put b=L/n. The singular midpoint sum is explicit from Γ(L+1/2)/Γ(1/2). Stirling with remainder gives
    Σ f₀((j−1/2)/n) = n∫_0^b f₀ − log2 + 1/(12L)+O(L^−3).
The smooth midpoint Euler–Maclaurin sum satisfies
    Σ h((j−1/2)/n) = n∫_0^b h − (h'(b)−h'(0))/(24n) + O(n^−3).
Since h'(0)=0 and h'(b)=−2πcot(πb)+2/b, the 1/(12L)=1/(12bn) terms cancel, giving
    S_n=n∫_0^b f −log2 + πcot(πb)/(12n)+O(n^−3).
Now b=1/6+Δ/n, f(1/6)=0, f'(1/6)=−2π√3, f''(1/6)=8π². Taylor expansion of the integral and cotangent gives c,e exactly as above.

From the [all-order determinant formula](https://github.com/eliottcassidy2000/each-problem/commit/f8454d34ba1a3aa98cdf9ea207ad1d9770a2b04c), log(∏(1+Q_k))=log F_n. Binet gives n logφ−(log5)/2+O(φ^−2n). The archived ratio κ_n=S_n/log F_n therefore satisfies
    κ_n=κ∞ + [κ∞·(log5)/2−log2]/(n logφ)+O(n^−2),
    κ∞=Cl₂(π/3)/(π logφ).
There is **no log(n)/n term**: midpoint placement of the singularity removes it. The finite correction has negative sign (approximately −0.318/n). Full higher coefficients follow by dividing the displayed expansion by n logφ−log√5. The modular class effect first enters at order n^−2 in the ratio, and the coprime reflection split at order n^−3.

Illustrative floating-point replay for n=1001,1003,1005: n(S_n−nI+log2)≈.3018124,.3027853,−.9068985, compared with c=.3022999,.3022999,−.9068997. These are checks, not the proof. No assertion holds here about Hamilton amplification, quantum algorithms, or RSK asymptotics.
