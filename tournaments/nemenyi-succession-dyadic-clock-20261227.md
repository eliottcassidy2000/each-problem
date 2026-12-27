# The corrected succession sequence has a two-rail 2-adic clock

Source: [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd). D_8(2)=49752, not 49760. The exact difference eight is the start of a more robust arithmetic pattern in the CORRECT sequence.

Write n=2m+ε, ε∈{0,1}. For any fixed modulus only the small spectator sizes matter, because D_n(2)=Σ_{s≡n mod2}s! A(s,(n−s)/2), including the s=n constant-level term. Once n is above the first s! divisible by the modulus, that term and every larger s vanish. This extends the two rails to continuous 2-adic functions
F_ε(m)=Σ_{s≥1,s≡ε mod2} s! Σ_{c=1}^s 2^c binom(s,c) binom(m−floor(s/2)−1,c−1)
using generalized integral binomial polynomials (also at negative arguments). The factorial makes the sum uniformly convergent in Z₂, and F agrees with D on positive n sufficiently large for each residue accuracy.

For integer increment h of v₂(h)=t, Vandermonde and j binom(h,j)=h binom(h−1,j−1) give
v₂[binom(x+h,r)−binom(x,r)]≥t−floor(log₂ r) for r≥1.
In every nonconstant summand c≥2, c−floor(log₂(c−1))≥2. Thus for s≥4 the difference valuation is ≥t+5 (since v₂(s!)≥3); c=1 contributes no difference.

Even rail: s=2 gives s! A(2,m−1)=8(m−1). Every higher even s changes by a multiple of 2^(t+5). Hence **v₂(F_0(m+h)−F_0(m))=t+3 exactly** for h≠0, and F_0(m) is divisible by 8 since each term is. The map F_0/8 is a 2-adic isometry and bijective on each finite binary residue bank: distinct residues map distinctly, and the finite sets have equal size. There is a unique 2-adic root. Its residues modulo 2^j for j=1,...,20 are
1, 1, 1, 9, 9, 41, 105, 233, 489, 489, 489, 2537, 2537, 10729, 10729, 43497, 43497, 43497, 43497, 43497.
These are obtained by successive exact binary lifts, evaluating sufficiently far along the positive rail for the modulus. Consequently each congruence F_0≡0 mod2^(q+3) singles out exactly one half-index mod2^q; the higher valuations have geometric residue distribution. The eventual least half-index period modulo 2^q is 1 for q≤3 and 2^(q−3) for q≥4.

Odd rail: s=1 is the constant 2, s=3 gives 24(m−1)²+12. Its difference is 24h[2(m−1)+h], while s≥5 changes by a multiple of 2^(t+5). When h is odd the exact valuation is 3. For h even it is at least t+4; equality holds for some m (choose m−1 even at t=1 and odd at t≥2). Also F_1≡6 mod8: s3 contributes 4 mod8, higher s!2^c terms vanish. It follows that the eventual least half-index period is 1 for q≤3, 2 at q=4, and 2^(q−4) for q≥5. The full sequence has least eventual period 1 modulo2, 2 modulo4, and 2^(q−2) modulo2^q for q≥3, since the two parity rails are distinct already mod4. This is an all-order valuation proof, not an extrapolation of the initial 8 deficit.

Exact modular replay through q=12 gives half-index periods: [[1,[1,1]],[2,[1,1]],[3,[1,1]],[4,[2,2]],[5,[4,2]],[6,[8,4]],[7,[16,8]],[8,[32,16]],[9,[64,32]],[10,[128,64]],[11,[256,128]],[12,[512,256]]]. These are genuine modular permutation counts; no implication about Fermat-prime completeness follows.