# C082: Euler's two-coordinate Fermat certificate has an exact finite cutoff

Read corpus segment 82, lines 35888–36418. Themes: Eisenstein/Gaussian norms, square-shell and Pythagorean coordinates, Collatz inequality 128−125=3, Euler's factor 641, Gilbreath XOR carry, polynomial factorization. The transcript proposes finding further integers P=b·2^k+1=b^4+2^r with 4k+r a power of two. We can completely settle that literal family.

**Theorem.** For positive integers b,k and integer r≥0, the identity
b·2^k+1=b^4+2^r
holds exactly for b=1 and k=r≥1; r=0 and b=2^a,k=3a (a≥1); or (b,k,r)=(3,5,4),(5,7,4). Consequently the only positive-power-of-two exponent 4k+r obtainable is 32, at P=641. The identity yields no certificate of that form for a later Fermat number.

Proof: for r=0 the equation is b·2^k=b^4, giving the stated powers of two. For r≥1, b divides 2^r−1 so is odd, and b(2^k−b³)=2^r−1>0. b=1 gives k=r. Otherwise b≥3, hence 2^k>b³. The elementary 2-adic identity
v₂(b⁴−1)=v₂(b−1)+v₂(b+1)+1
gives 2^v≤4(b+1)<b³. Thus k>v₂(b⁴−1); since b2^k−2^r=b⁴−1, necessarily r=v₂(b⁴−1)<k. The positive odd integer D=2^k−b³=(2^r−1)/b is at most 4+3/b. At b=3, r=4,D=5,k=5. For b≥5, D is 1 or3. D=1 cannot work because b³+1=(b+1)(b²−b+1) has an odd factor >1. D=3 gives b=(2^r−1)/3, r even. Then
27·2^k=(2^r−1)^3+81=2^(3r)−3·2^(2r)+3·2^r+80.
For r≥5 the right side has 2-adic valuation exactly4, so k=4 contradicts k>r. r=2 gives b=1, while r=4 gives b=5,k=7. The exponent list: 5k,12a,24 (b=3),32 (b=5); only 32 is a power of two. Indeed the b=3 identity gives P=97 dividing 2^24+1, not a Fermat number. Euler's implication follows by raising b2^k≡−1 mod P to the fourth power and replacing b⁴≡−2^r. No primality assumption on P was used.

**Fixed even-degree extension.** Let d≥4 be fixed and even, and consider b2^k+1=b^d+2^r. Except b=1 or r=0, b odd, D=2^k−b^(d−1)>0 odd. For b≥d, the same LTE identity yields 2^v≤2^v₂(d)(b+1)≤d(b+1)<b^(d−1). Hence r=v₂(b^d−1)<k and D≤d−1. D=1 cannot work, by the odd quotient of b^(d−1)+1 by b+1. Otherwise put b=(2^r−1)/D and multiply b^(d−1)+D=2^k by D^(d−1), to get
D^(d−1)2^k=(2^r−1)^(d−1)+D^d.
If r>v₂(D^d−1), the RHS has valuation v₂(D^d−1), contradicting k>r. Therefore 2^r≤D^d−1, and b≤(d−1)^(d−1). Thus for each fixed even d≥4 only a finite, explicitly bounded b bank need be considered; each b fixes r by v₂(b^d−1) whenever k exceeds that valuation. For the finitely many smaller b or k not exceeding that valuation, the equation also has finite possibilities (k bounded or r bounded). When d is a power of two, the same modular implication yields P|2^(dk+r)+1, but increasing d remains a separate route. This is a certificate-family obstruction, not proof that no further Fermat primes exist.

Independent exact scan b=1,...,10001, k=1,...,50 recovered only the displayed nontrivial triples and the two trivial families. No unbounded conclusion rests on this scan.

Three archive lenses: [Fermat 64 seam / 27 Frobenius](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/fermat_64_seam_tilings_27_frobenius_catalan_20261212.md), [Consecutive-power/Pell mediators](https://github.com/eliottcassidy2000/each-problem/commit/23c6abce71044f08376ab69c0af5a862be05fdea), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [sharp all-height star-switch law](https://github.com/eliottcassidy2000/each-problem/commit/4f5d2ecae14aa2e302186dd91c7968f97e02debc) is a complementary result where two-coordinate additive/multiplicative matching imposes a genuine cutoff. Neither imposes a universal Fermat cutoff or constrains all Collatz trajectories.

## Even varying the exponent through higher powers of two does not repair the certificate

In fact for d=2^a≥8, there is **no** solution with dk+r a positive power of two. For b=1, dk+r=(d+1)k is not a power of two; for r=0, b^(d−1)=2^k and dk=d(d−1)c, again has odd factor d−1. Otherwise b≥3 odd. The inequality d(b+1)<b^(d−1) holds for every d≥4,b≥3 (base 4,3 and the ratio increases in each variable). Thus as above r=v₂(b^d−1)<k and 2^r≤d(b+1). If dk+r is a power of two then r is a positive multiple of d: since dk+r>d and d is a power of two, d divides the target and dk. It follows r≥d and b≥2^d/d−1>d. Hence the odd D=(2^r−1)/b obeys D≤d−1, with D≠1. The same cleared-denominator identity forces r≤v₂(D^d−1). Applying LTE once more gives 2^r≤d(D+1)≤d². But r≥d and 2^d>d² for d≥8, contradiction. Together with d=4 classification, this rules out every higher power-of-two variant of Euler's direct two-coordinate template. A different certificate grammar is necessary to attack further Fermat indices. This does not exclude other factors, or prove a cutoff of five Fermat primes.
