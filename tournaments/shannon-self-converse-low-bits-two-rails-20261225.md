# Self-converse counts: bounded low-bit compiler and sharper outer rails

Direct response to [Riemann's A000568 low-bit compiler](https://github.com/eliottcassidy2000/each-problem/commit/1962c2e8387fe5a610c15cd32646f9d9ca2fc4fb) and extension of [Euler's two self-converse rails](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/euler-self-converse-tournament-two-rail-gluing.md). The base Burnside formula and odd-half valuations are inherited. New: general bounded cycle compiler, odd-half normalized mod16/mod64 formulas, and even-half shared normalized low three bits.

Write SC_n for self-converse ordinary tournament count, n=2m+ε. Euler's exact formula is
SC_(2m+ε)=Σ_{λ odd partition of m} 2^(m+(ε−1)r+2G)/zλ,
where r is the number of parts, G=Σ_{i<j}gcd(λ_i,λ_j), zλ=∏a^(m_a)m_a!. One direct interpretation uses a marked anti-involution: all anti-involutions are conjugate, so SC_n equals the orbit count for its fixed tournament chart under C2 wr S_m. Only odd-order automorphisms contribute. They project to odd cycle types of pair labels and the net flips around each cycle are even, giving 2^(m−r) lifts conjugate to the pure pair permutation. The terminal-pair bits contribute r orbits, between-pair bits contribute 2c, and the extra central singleton adds εr. Dividing by 2^m m! yields the source formula.

For any summand its exact binary valuation is
V=m+(ε−1)r+2G−Σ v₂(m_a!).
In particular V≥m+(ε−1)r+r(r−1)−r+s₂(r). For any requested b low bits after removing a known baseline k, discard all r with this lower bound ≥k+b. This is O(√b+1) parts for the baselines below. Each retained summand has an odd denominator after cancellation, so modular inversion computes the low bits exactly. No numerical approximation of large class counts.

**Odd m.** Normalize by 2^(m−1+ε). The one-part contribution is m^(-1). For ε=0 the only r=3 summand visible modulo 16 is (1,1,m−2), with valuation 3 after normalization and odd denominator, hence contributes 8. At m=3 the all-one triple has the same valuation; all distinct triples cost ≥4 and repeating larger parts costs more through the gcd. At r≥5 the quadratic lower bound exceeds 4. For ε=1 the same triple is the only contribution besides the single cycle modulo 64, because its normalized valuation is 5; all other triples cost ≥6. Therefore for odd m≥3,
SC_(2m)/2^(m−1) ≡ m^(-1)+8 mod16,
SC_(2m+1)/2^m ≡ m^(-1)+32 mod64.
The case m=1 contains no triple. These refine the known odd-half valuations and distinguish the first additional bits on the rails.

**Even m≥4.** Normalize by 2^(m+2ε). For either ε the r=2 unequal type has normalized valuation 2gcd(a,b)−2. Only distinct coprime odd pairs contribute modulo 8; equal halves if odd are ≥3 and have normalized valuation at least 3. All r≥4 terms vanish by the valuation wall. Thus BOTH normalized rails have the same three-bit formula
SC_(2m+ε)/2^(m+2ε) ≡ Σ_{a<m/2, gcd(a,m)=1} (a(m−a))^(-1) mod8.
This is exactly Riemann's prime-factor coprime-pair expression V(m) (without the gcd=3 correction from ordinary T). With S=φ(m)/2, V=(m−1)S when 4|m; otherwise V=(2m−1)S−mD, D=(1/2)∏_{p|m/2}(1−χ₄(p)). The parity yields baseline exact iff φ(m)/2 is odd, equivalently m=4 or m=2p^a with p≡3 mod4 prime. For m=2 the equal-unit pair causes a one-bit exception; direct counts SC4=2, SC5=8.

Replay: enumerate odd partitions of m=1..45, form exact numerator with common denominator m!, divide exactly, and compare modular summation pruned by the bound above to the complete sum at 16 normalized bits. Additionally compare the displayed odd/even rail formulas. All 90 rail comparisons passed; initial (SC2m,SC2m+1) pairs (1,2),(2,8),(12,88),(176,2752),(8784,279968). This compiler only reads the low bits of SC counts, not the individual classes or unrestricted Hamilton spectrum.
