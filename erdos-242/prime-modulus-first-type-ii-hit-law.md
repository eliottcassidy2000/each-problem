# Prime-modulus first hits in the short Type II window

**Result.** Fix m≥4 and keep only rows Y≤K with q=mY−1 prime. In this explicit subbank, the Haar-unit probability of **no Type II hit** is exp(−Θ_m((log K)²)) as K→∞. For actual primes p in (X,2X], this same order for the **exact subbank miss rate** holds when K→∞ and K=O_m(log log X). In particular almost all primes have a Type II witness with smaller scaled denominator Y≤log log X. The lower bound is for misses of this **subbank**, not of the full window. No conclusion for every prime follows.

The divisor parametrization is [Jiang §6](https://arxiv.org/html/2609.09204v1#S6) with the [sharp two-collision refinement](https://github.com/eliottcassidy2000/math/blob/e1501f012abd1b258115955d2acef891b35a8944/research/erdos_straus_sharp_universal_short_type_ii_pell_descent_20261214.md). The older [Dahan depth/density theorems](https://arxiv.org/html/2608.24035v1#S4) measure other search coordinates. The point here is a two-sided first-hit law in the smaller scaled **denominator** coordinate, for explicitly independent prime-modulus rows. It complements rather than estimates the [rare nonbasic-double Haar tail](https://github.com/eliottcassidy2000/math/blob/066588dda45d9d12321e466c2c3a3fa1577d0307/research/erdos_straus_pell_haar_unit_euler_factor_23_20261214.md).

## The exact product

Let C(Y) be the number of distinct residues modulo q occupied by the positive divisors of Y². For p>mK² each such divisor u is equivalent to a literal solution for p in the class −u/Y modulo q: the primitive pair a,c from u=aY/c satisfies ac|Y and a+pc≡0, and (a+pc)/q≥a takes care of the order constraint. Distinct q are independent by CRT. Thus the exact miss probability is
```
P_m(K) = product_{q≤mK−1, q prime, q≡−1 mod m} [1−C((q+1)/m)/(q−1)].
```
No prime-modulus factor vanishes: C(Y)≤τ(Y²)≤2Y−1≤(q−1)/2. The sharp universal two-collision result also gives τ(Y²)/2≤C(Y). Hence minus the log of this product is comparable to the sum of τ(((q+1)/m)²)/(q−1).

## The squared logarithm

On a dyadic block q∈(Z,2Z], that sum has order log Z (for large Z). Here are the two bounds before dividing by q−1.

* Lower. For n≥1, τ(n²)=∑_{d|n}2^ω(d). Keep d≤Z^(1/3). The prime sum for each such d uses q≡−1 mod (md). The main term is ≫_m Z log Z since ∑_{d≤z}2^ω(d)/φ(md)≫_m log²z. Indeed 2^ω(d)=∑_{b|d}μ²(b), and separating b≤√z leaves a harmonic sum of size log z on each factor. For the weighted error use [Bombieri–Vinogradov](https://www.cambridge.org/core/journals/mathematika/article/abs/on-the-large-sieve/4AE92826645F6F3393D30AF0D2767346) in its prime-counting form and Cauchy–Schwarz: the unweighted sum of absolute errors is O_A(Z/log^A Z), while the sum weighted by 4^ω(d) is O_m(Z log^O(1) Z) by Brun–Titchmarsh and ∑_{d≤z}4^ω(d)/φ(d)≪log^8(2z). For the latter, 4^ω≤τ₄, d/φ(d)≤τ₂, and τ₂τ₄≤τ₈ (map any pair of factorizations of a prime power to a contingency array with the two prescribed marginal exponent lists). Then sum τ₈(d)/d by its eight harmonic factors. The squarefree harmonic lower bound used above follows from the positive density of squarefree integers and partial summation.
* Upper. τ(n²)≤τ₃(n) factor by factor. Sort a triple factorization n=abc with a≤b≤c; at most six orders are represented by one sorted triple. Then ab≤(2Z/m)^(2/3). For each (a,b), q≡−1 mod (mab); [Montgomery–Vaughan Brun–Titchmarsh](https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED) bounds the count by O_m(Z/(φ(mab)log Z)). Summing 1/φ(mab) over the allowed pairs is O_m(log² Z), using φ(mab)≥φ(a)φ(b) and ∑_{n≤z}1/φ(n)≪log(2z).

Sum dyadic blocks to get −log P_m(K)=Θ_m(log² K). For actual primes, the product of the prime moduli is at most exp(O_m(K)) by the Chebyshev bound. For K≤C log log X it is polylogarithmic in X, so [Siegel–Walfisz](https://link.springer.com/book/9780387950976) uniformly distributes the primes in (X,2X] over all its unit classes. Summing the errors over those classes gives O_{m,C,A}((log X)^(-A)) in the normalized fraction, for every fixed A. This is negligible relative to the lower bound on P_m(K). Thus the transfer applies to the missing event itself, not just a finite-row expectation.

## The ordinary double correction is logarithmic

There is a more precise way to separate the multi-count from the first-hit count. Set
```
κ_m = φ(m²)^(-1) product_{l prime, l∤m}(1+1/[l(l−1)]).
```
Then
```
−log P_m(K)
= sum_{q prime≤mK−1, q≡−1 mod m} τ(((q+1)/m)²)/(q−1)
  − κ_m log K + O_m((1+log log(3K))²).
```
The log expansion contributes bounded error because each row probability is O_ε(q^(−1+ε)). Basic doubled classes contribute exactly τ((q+1)/m²) when q≡−1 mod m², none otherwise. All higher Pell levels have finite total weighted collision mass by the [inverse Pell count](https://github.com/eliottcassidy2000/each-problem/blob/e07bbd3142a1b132bfc27e4ecb7aa107f0a18fe4/erdos-242/short-type-ii-complete-pell-collision-orbits.md), even without restricting q to primes. For the basic term, a dyadic divisor hyperbola at n=(q+1)/m² gives
```
sum_{Z<q≤2Z, q≡−1 mod m²} τ((q+1)/m²)
  = κ_m Z + O_m(Z log log(3Z)/log Z).
```
In detail, double the count of d|n below the square root. For d≤√Z/log^B Z use Bombieri–Vinogradov with modulus m²d; all these d fall below the square root when Z is large. The remaining d up to √(2Z+1)/m cost O_m(Z log log(3Z)/log Z) by Brun–Titchmarsh. The diagonal squares contribute O_m(√Z). Expand d/φ(d) only at the primes not dividing m to obtain ∑_{d≤z}1/φ(m²d)=κ_m log z+O_m(1), via the convergent Euler product and its convergent logarithmic moment. This gives the stated constant; summation by parts gives the logarithmic weighted correction. Neither the collision correction nor the squared-logarithm result claims an exact leading constant for the full τ(n²) sum.

**Finite control.** For m=4, direct divisor enumeration in the prime-modulus rows gives −log₁₀ P₄(K) approximately 2.46118, 4.24351, 6.51739, and 9.33758 at K=100, 1000, 10000, and 100000; the respective prime-row counts are 40, 280, 2117, and 16959. These numbers come from the exact residue product, not from sampling primes.

**What does not transfer.** Composite row moduli share prime factors, so the product is not their joint miss probability. The general conjecture asks to eliminate all misses for actual primes, not show a vanishing frequency over primes with this small window.
