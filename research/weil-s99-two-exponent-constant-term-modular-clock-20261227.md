# Transfer 145 — death-star S99, exact modular clock before asymptotics

Source: frozen math revision 7aa86d85a019c1b5744e217af7c38e608234b470, historical session log line 109 (index 4790). The old mixed example z²+z⁻¹−1 has an exact all-length certificate independent of saddle estimates.

**Theorem.** For coprime positive a,b and integer coefficients U,V,W with gcd(W,a+b)=1, every constant term of (Uz^a+Vz^(-b)+W)^m is nonzero. In fact CT ≡ W^m (mod a+b), no positivity assumption on U,V. More generally divide the two exponents by gcd(a,b) before applying the theorem.

Let L=a+b. In a constant-term word the multiplicities of the two nonzero powers have the form bj,aj. Thus
CT = sum_{0≤j≤m/L} binom(m,Lj) binom(Lj,aj) U^(bj)V^(aj)W^(m−Lj).
For j>0, a binom(Lj,aj)=L binom(Lj−1,aj−1). Because gcd(a,L)=1, L divides the binomial factor. The j=0 term gives the asserted residue. In particular for every prime p|L, valuation is zero if p∤W. This certificate survives arbitrary integer scaling of U,V, even if the mixed saddle phases cancel. For (a,b)=(2,1), W=−1, the residue is (−1)^m mod 3. For (3,2) the clock is mod 5. These are mathematical realizations of the 3→5 transition, not an implication for Moore graphs or Fermat primality.

Combinatorial proof: nonconstant terms group by words of length Lj containing aj marks; circular rotation has each orbit length divisible by L because any stabilizer repetition count divides gcd(Lj,aj)=j. This is the cyclic clock behind divisibility, not a claim that every orbit has exactly L elements.

**Scope correction.** The archived coalescence example z+z⁻¹−2 does have a zero at the positive saddle z=1, but CT = (−1)^m binom(2m,m), by z+z⁻¹−2=(z−1)²/z. The dominant point is z=−1, not the zero at +1. The modular certificate above does not apply because W is even; the exact factorization supplies a different certificate.

No new general Mathieu/GMC theorem or reduction to Lonely Runner: this finite-support arithmetic proof uses the two nonzero exponents and a unit constant coefficient. Compare the previous off-face jet and coefficient-height transfer, and the peer's dyadic Glaisher shell escape clock: the clock may survive without a scalar asymptotic.
