# S107f: an exact 2-adic root governs true variance denominators

Actual [THM-201/S107f](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5) (70-line conjecture statement, 181-line script, 117-line output) compares a few variance fractions, including 131/504 and the erroneous n8 value. Using the corrected shell theorem instead, their denominators have a genuine dyadic structure.

Let V_n=Var(H)/(E H)^2 for the uniform tournament, and A_n=n!V_n. Put
 S(m,j)=Σ_{c=1}^{min(m,j)}2^c binom(m,c)binom(j−1,c−1) for j≥1.
The [corrected path-block energy theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a) gives the integer
 A_n=Σ_{1≤j<n/2} (n−2j)! S(n−2j,j).
For odd n≥3, v₂(A_n)=1: the m=1 term is 2, all other terms have m≥3 odd and are divisible by 4. Thus the reduced variance denominator has precisely v₂(n!)−1 powers of 2.

For even n=2l≥4 there is a single 2-adic address α governing every fixed valuation layer. Define on x∈Z₂

 F(x) = (1/8) Σ_{r≥1}(2r)! Σ_{c=1}^{2r}2^c binom(2r,c) binom(x−r−1,c−1),

using the integral continuous binomial polynomials. This series converges uniformly 2-adically; its r=1 term is x−1, and all others are integral. In fact F(x)=x−1+R(x), with
   R(x)∈8Z₂ and |R(x)−R(y)|₂≤(1/8)|x−y|₂.
Consequently F is an isometry of Z₂, and its unique root α satisfies v₂(F(x))=v₂(x−α). It exists by contracting x↦1−R(x). The verified first 64 bits are
 α≡0x8f22a61c3e20a9e9 (mod 2^64),
 decimal 10313988736863480297.
Smaller checks: mod 16 =9, mod 256 =233, mod 4096 =2537, mod 65536 =43497, mod 2^32 =1042328041.

## Proof of the 2-adic tariff

For s≥1, Vandermonde expansion and binom(z,j)=(z/j)binom(z−1,j−1) give
 v₂(binom(x,s)−binom(y,s))≥v₂(x−y)−floor(log₂ s).
For r≥3, v₂((2r)!)≥4, and for c≥2 the coefficient of binom(x−r−1,c−1) after division by 8 has valuation minus floor(log₂(c−1)) at least 3, using c−floor(log₂(c−1))≥2. For r=2 the three cases c=2,3,4 have respective valuations after this subtraction 3,4,3. The c=1 terms are constants divisible by 8, and each r≥2 nonconstant coefficient is divisible by 8 as well. This proves the asserted strict Lipschitz bound. Uniform convergence follows from the factorial valuation growing to infinity.

At integral l≥2, all terms r<l are exactly A_{2l}/8, the r=l term is zero (the inner alternating sum is 1−(1−2)^{2l}=0), and all r>l terms have valuation at least v₂((2l+2)!)−2 (inner sum always even). Hence the explicit congruence
 A_{2l}/8 ≡ F(l) (mod 2^{v₂((2l+2)!)−2}).
In particular whenever v₂(l−α)<v₂((2l+2)!)−2 we have the exact equality
 v₂(A_{2l})=3+v₂(l−α).
It holds in every checked l=2,...,200 (199 exact integer tests). No unconditional claim is made for an l unusually close to α beyond the factorial precision. For each FIXED k≥0, all sufficiently large l have v₂(A_{2l})=3+k iff l≡α+2^k mod 2^{k+1}; that layer has natural density 2^{−k−1} within even orders. This dyadic distribution is unconditional. The reduced variance denominator has v₂(n!)−v₂(A_n) when positive.

Reproducible root algorithm: for precision K sum until v₂((2r)!)≥K+2, evaluating each binomial for signed integer top by iterative exact product/division. Reduce F mod2^K; lift the previous root by either 0 or 2^{K−1}; exactly one yields zero at precision K. The exact mask, not a real-number fit, produces the above digits.

Three lenses: [valuation saturation](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8) defines the actual integer precision, [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) keeps the nested root address, [triangular recovery](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) supports the literal Hensel lift. The collaborators' dyadic Sierpinski comb is a related address phenomenon: here the comb is forced by a rigorously constructed 2-adic isometry, not by extrapolating finitely many residues. This is a variance-denominator theorem, not a Sierpinski covering or prime-occurrence result.
