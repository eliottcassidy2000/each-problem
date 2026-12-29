# A000568: finite odd-cycle support for every fixed binary precision
Source [opus:2026-03-17:S91n](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72). The archived odd-part partition filter is exact; one can discard far more partitions when only normalized low binary bits matter.

For an odd partition λ of n, r parts, define c=(n−r)/2+Σ_{i<j} gcd(λ_i,λ_j), z=∏_s s^{m_s}m_s!. Burnside gives T(n)=Σ 2^c/z. Work 2-adically, writing z=2^v z_odd. Put R_n=2^−floor(n/2) T(n). For n≥3 each term is 2-integral (verified below). For a requested modulus 2^B one need only retain partitions with c−v−floor(n/2)<B, and compute 2^(c−v−floor(n/2))·z_odd^−1 mod 2^B. In particular the crude universal lower bound
```
c−v−floor(n/2) ≥ (r²−4r+2+(n mod 2))/2
```
follows from Σgcd≥binom(r,2) and v₂(z)=Σv₂(m_s!)≤r−1, for r≥1. Thus for fixed B only r=O(√B) parts matter, independent of n. Direct enumeration takes polynomial time in n at each fixed B (big-integer modular arithmetic only, no huge A000568 number).

For completeness: r=1 (odd n) has c−floor(n/2)=0 and v=0. r=2 (even n) unequal has exponent gcd−1≥0, equal odd parts s has exponent s−2≥0 for n≥4. r=3 (odd n) distinct has exponent ≥2, two equal has ≥1, all equal s has exponent 3s−2 (because c−floor =3s−1 and v=1), ≥1. At r≥4 the displayed lower bound ≥1. This proves all term integrality for n≥3 (n=2 is exceptional).

**First bit at every order:** for odd n≥3, R_n is odd, from the one-part term alone (T(3)=2). At even n≥4 the parity equals the number of unordered coprime odd complementary pairs summing to n, namely φ(n)/2 mod2. It is odd exactly for n=4 or n=2p^a with odd p≡3 mod4 and a≥1. Otherwise R_n is even. At precision B=1 only r≤2 can contribute; for general B the new finite-part bound gives a systematic all-depth continuation of the archived binary clock, not a claim that every coefficient has an elementary closed form. The slope of the pruning in √B is a distinct square-root structure from the archived fourth-power/matrix heuristics.
