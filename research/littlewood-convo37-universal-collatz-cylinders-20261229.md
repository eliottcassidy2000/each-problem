# Corpus passage 37: exact one-hop universality of mixed-radix Collatz cylinders

Read user-supplied convo.md lines 17128–17788 in full. The source gives a universal Collatz convergence progression from the 59-step parity word of 27. We extend that mechanism to *every* mixed 2/3 congruence class and classify the more general landing classes which can reach every odd unit modulo 3 in a single accelerated odd step. This is a reduction, not a convergence proof.

Let T(n)=n/2 if even and (3n+1)/2 if odd. Let U(z)=(3z+1)/2^{v₂(3z+1)} for positive odd z.

## Theorem (exact one-hop landing criterion)
Fix any m≥1 and integer b, with positive representatives z≡b mod m. Every positive odd y coprime to 3 has some odd predecessor z in that class with U(z)=y **iff**
```
m=2^h 3^k, h,k≥0, and 2^h divides 3b+1.
```
The condition is vacuous at h=0. One may additionally require z to exceed any fixed positive lower bound. For h>0 the required residue b is uniquely −3^{-1} mod 2^h; for h=0 any b is allowed.

Proof: U(z)=y iff 2^a y=3z+1 for some a≥1, because y odd ensures exact valuation a. Thus z≡b mod m iff 2^a y≡3b+1 mod 3m. If a prime q≥5 divides m and q|3b+1, any unit y mod q fails; if q∤3b+1, any y divisible by q fails. Both can be chosen positive odd and unit mod3. So m has no such factor. If h>0 and v₂(3b+1)<h, a must equal v₂(3b+1) (if a=0 impossible), but then the residue y mod3 is prescribed by 2^a y≡1 mod3; not both unit classes are permitted. This proves necessity. Conversely, if 2^h|3b+1, choose a≥max(1,h) to satisfy the binary modulus. The odd congruence is modulo 3^(k+1). 2 is a primitive root there: ord_3(2)=2 and v₃(2²−1)=1, and binomial expansion or LTE gives ord_(3^(k+1))(2)=2·3^k. Thus the required congruence has exactly one exponent residue modulo P=2·3^k. Taking sufficiently large a in this class meets any positivity/height bound. This proves sufficiency. For each y there is exactly one acceptable residue class of inverse exponents; this yields an explicit waiting cost of fewer than P extra exponent steps above any chosen lower cutoff on a, with best possible worst-case period as y runs over units.

## Corollary (every positive mixed cylinder is a universal convergence basis)

Fix h,k≥0 and any positive starting representative c. Let S={c+2^h3^k t:t≥0} (or take only positive members of that residue class). All members have the same h shortcut parity bits, since each affine numerator depends on those bits and the inputs differ by 2^h multiples. If that word has s odd inputs, then
```
T^h(c+2^h3^k t)=T^h(c)+3^(s+k)t.
```
The landing class has modulus exactly a power of three; by h=0 in the one-hop theorem, its odd members have predecessors of *every* odd positive unit y under U. Every positive odd multiple of 3 maps under U to a unit mod3, and stripping even factors gives an odd integer. Thus Collatz converges globally iff it converges on S. The same holds for any finite prescribed parity word plus any independent ternary precision, however sparse the cylinder. This includes the archive's 27+81·2^59 Z≥0 with s=37, exponent ceiling P=2·3^41 for its landing class, and every other actual parity history. It does not prove that finding an initial strict descent within that cylinder makes the landing point converge.

The scope of the necessity result is *one accelerated odd step*. A class with q≥5 or a different fixed binary landing residue may still be universal through longer histories; this theorem does not exclude that. In particular arbitrary congruence classes are not proved nonuniversal for eventual convergence. No global Collatz, Chan–Pak, or Fermat result follows.

Three archive lenses: [27 record basis and off-diagonal powers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/COLLATZ-27-RECORD-BASIS-AND-OFF-DIAGONAL-POWERS.md), [27 delay entropy](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz27_delay_entropy_20261129/README.md), [octal signed rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md). The peer's [fixed-prime FRACTRAN density degree](https://github.com/eliottcassidy2000/each-problem/commit/6a9a6bcf80eaf7b3e3088a3722e3e7f601279c92) contrasts with this sparse universal cylinder: exact reachability to a target from a member, not positive-weight failure cylinders or density-one convergence. 
