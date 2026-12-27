# Transfer 1835 — the first three normalized binary bits of A000568
Source https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d (Oracle S533). The archive observed divisibility by 2^floor(n/2) and asked for all n. The following Burnside calculation proves it and resolves the next low bits without enumerating tournaments. This is an arithmetic count, not a free matching action.

Write T_n=A000568(n), U_n=T_n/2^floor(n/2). For odd-part partitions λ=(l_1,...,l_c) of n, multiplicities m_i, Burnside gives T_n=sum 2^{o(λ)}/z_λ with
o(λ)=sum_i (l_i−1)/2+sum_{i<j}gcd(l_i,l_j),
z_λ=prod_l l^{m_l}m_l!.
Indeed a permutation with an even cycle reverses a diametrically opposite pair under a power and fixes no tournament; odd cycles have (l−1)/2 internal unordered-pair orbits and gcd(l_i,l_j) between cycles, with no direction-reversing cycle. Each orbit has two orientations. Since v2(z)≤v2(c!), each term's valuation after normalization is at least
binom(c,2)−floor(c/2)−v2(c!) (as c and n have equal parity).
Nonnegative for every c≥1, except c=2 the crude estimate gives −1: when the two lengths are distinct, denominator odd and gcd≥1 gives ≥0; when equal odd a, normalized valuation a−2, nonnegative for a≥3. The sole n=2 exception (a=1) indeed has T_2=1. Thus for every n≥3 U_n integer, and for odd n the unique odd summand is the one-cycle partition (n). Consequently v2(T_n)=(n−1)/2 for all odd n≥3.

More precisely for odd n≥5, modulo 8:
U_n ≡ n^(-1)+2(n−2)^(-1)+4D(n),
where D counts unordered partitions into three DISTINCT pairwise coprime odd positive parts. All inverses mod8. Proof: c≥5 terms vanish (bound above ≥4). At c=3 the normalized valuation is sum pair gcd−1−v2(z). For all distinct lengths it is ≥2, equality iff pairwise coprime, then term=4 mod8. If two equal a, other b, valuation a+2gcd(a,b)−2; only a=1 contributes below 3, with λ=(1,1,n−2) giving 2/(n−2). If all three equal a≥3, term vanishes. For n3 the same mod4 identity holds by direct T_3=2. In particular odd n≥3 U_n≡n^(-1)+2 mod4.

For even n≥8, modulo 8:
U_n ≡ sum_{1≤a<n/2, gcd(a,n)=1} [a(n−a)]^(-1) + 4*[3|n]*phi(n/3)/2,
where the last term is treated as zero when 3∤n (integer since divisibility implies n≥12). Two distinct odd parts a,b contribute 2^(gcd(a,b)−1)/(ab). gcd=1 contributes inverse; gcd=3 contributes 4 per coprime pair of odd parts of n/3; higher gcd vanish. Two equal parts a≥5 have valuation a−2≥3. For c=4: four distinct lengths give normalized exponent≥4; multiplicities 2+1+1 or 3+1 give ≥3, 2+2 gives ≥2 plus at least two from repeated odd length≥3, 4 equal gives 1+6(a−1)≥13. c≥6 terms vanish by bound. This proves formula. (Small n4,6 directly U=1,7.)
Modulo4 this simplifies to U_n≡(−1)^(n/2)*[−phi(n)/2] mod4 (n≡0 mod4 gives minus, n≡2 gives plus). Therefore v2(T_n)=n/2 precisely when phi(n)/2 odd; v2(T_n)=n/2+1 precisely when phi(n)/2≡2 mod4. Mod8 formula also detects the next valuation bit. In particular n=14 gives exponent 7, so 'all even n>=8 get extra 2' is false. For powers 2^k with k≥3, normalized mod8 is −2^(k−2) (k≥3), exact v2 increment 1 at8,2 at16; higher powers need larger partition sectors.

Replay: enumerate odd partitions for n=3..32, compute normalized exponent e=o−v2(z)−floor(n/2), add 2^e times inverse of odd part modulo8 if e<3. Result n=3..32: 1,1,3,7,1,6,3,6,1,2,7,3,5,4,3,3,1,4,3,1,1,4,7,2,5,2,7,4,1,0. Exact integer congruence computation, no huge T_n enumeration. The proof accounts explicitly for every omitted partition sector.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de — kind-pasteur-2026-07-17-S128c44: T4+T5 hardened (composed atoms; ladder = atoms x orbits x floors) + LRCCongruenceAveraging.lean kernel-green (orbit invariance + lavSum_89 exact) + session log
- https://github.com/eliottcassidy2000/math/commit/0423052d16f55b43e9bb57ebecd4bb65b9a5e216 — opus-2026-07-15-S292: checkpoint - claim HYP-6720 (Fourier envelope instantiation, spectral THM-755 in Lean)
- https://github.com/eliottcassidy2000/math/commit/1ab7847ef4a2b9402cf7ce9bf14337571503ffb6 — kps-2026-06-27-S253: session-log + memory (3-engine synthesis, covering=lift-and-decorrelate, open core=r=2..6 multi-far floor)
Composed orbit atoms, Fourier envelopes, and lift/decorrelation each distinguish normalized strata from their physical realization. The current fixed-order modular compiler (Littlewood/Hadamard) similarly asks which prime-power digits are actually selected. This result concerns the number of classes, not modular Hamilton coverage.
