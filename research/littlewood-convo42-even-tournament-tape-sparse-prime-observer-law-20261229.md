# Corpus passage 42: sparse-prime observer law on the even tournament tower

Read user-supplied convo.md lines 20085–20688 in full. The even normalized tournament class-count bit is the indicator of j=2 or j=p^a for primes p≡3 mod4. The odd tower's first bits instead form a fixed alternating background. We quantify what fixed cellular automata and multiple named reads can learn from the even tape.

Let b(j)=1 iff j=2 or j=p^a with p prime ≡3 mod4, a≥1, and 0 otherwise. This is the archive's even low-bit theorem for j≥2, independent of Gilbreath. Given any finite set of distinct fixed integer offsets E, let b_E(j)=(b(j+e):e∈E); ignore finitely many indices with j+e<2. For a fixed Boolean observer F on {0,1}^E with arbitrary finite output alphabet and zero input output z0=F(0):

**Theorem.** For every output z≠z0, as X→∞
```
#{j≤X:F(b_E(j))=z}
 = #{e∈E : F(unit_e)=z} · X/(2 log X) + o(X/log X).
```
If the coefficient vanishes, the count is o(X/log X) (not necessarily zero). The complementary zero-output mass is determined by subtraction. Thus every fixed finite collection of linear, nonlinear, or named automaton reads has a one-address first-order law. It is not an independence theorem.

## Proof

The singleton and higher prime powers contribute O(√X log X) indices and hence o(X/log X), uniformly over the finitely many translates. Each individual shifted prime3-mod4 indicator has count asymptotic X/(2log X) by PNT in arithmetic progressions, with constant offsets irrelevant.

For distinct offsets e,f, set d=f−e≠0. The overlapping first-power events require primes p and p+d, both 3 mod4. Fix any finite list of odd primes ℓ not dividing 2d. For p>max ℓ, require p≠0 modℓ and p≠−d modℓ. Among unit residues modulo ℓ the forbidden second class is nonzero, so surviving proportion is (ℓ−2)/(ℓ−1). The CRT and PNT in progressions modulo the fixed product 4∏ℓ imply
```
limsup_{X→∞} #{p≤X:p≡3 mod4, p+d prime}/(X/(2log X))
 ≤ ∏_(chosen ℓ) (1−1/(ℓ−1)).
```
Let the finite list grow; divergence of prime reciprocal sum gives limit0. This is only an upper density bound, requires no prime-pair conjecture and is valid for fixed negative d as well. Including higher powers does not change the order o(X/log X). A union bound over finitely many pairs of offsets shows that all inputs with at least two marked bits have negligible count at this scale. Each singleton bit input therefore has count X/(2log X)+o(X/log X). Summing the outputs proves the theorem.

## Consequences

1. Open XOR difference D=I+S satisfies D^t = Σ_{a submask t} S^a (binary binomial/Lucas), so for every fixed t≥0,
```
#{j≤X : D^t b(j)=1} ∼ 2^popcount(t) X/(2 log X).
```
For t=2^r the two-address mask has exactly twice the raw first-order density. In particular the even tower's fixed-depth signals do not vanish like the alternating odd background.

2. For any fixed binary matrix M whose columns correspond to the distinct named raw addresses, F(v)=Mv gives every nonzero output word a first-order coefficient equal to the number of columns equal to that word. In particular for two output parity reads with supports E1,E2, the simultaneous-one coefficient is |E1∩E2|, not the product of their sizes. The limiting normalized covariance (average over j≤X multiplied by 2log X) equals |E1∩E2|, since product of two marginal densities is lower order. Thus the relevant information at first order is physical overlap of the read bank itself, not merely a marginal entropy statistic.

3. A finite nonlinear observer that annihilates every one-address input (e.g. detecting a genuine pair of prime-power marks) has output density o(1/log X). It can still be nonzero infinitely often; no upper bound uniform in growing depth follows from this argument. In particular this does NOT control Gilbreath's actual consecutive-prime half-gap boundary, which is a different input tape. It isolates why a parity-only first-order law can miss the rare actual arithmetic interaction.

Three archive lenses: [even-sector low bits](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md), [Coxeter three-bit correction](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md), [period-four Gilbreath receipts](https://github.com/eliottcassidy2000/math/blob/main/research/euler-gilbreath-period-four-dyadic-receipts.md). The [Rule90/150 primary classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/7648deafa9adfb311b8582352152a32c695aafb9) concerns invertible and nilpotent cyclic operators; the present open-boundary theorem separates a specific arithmetic tape from that algebra. No prime-distribution uniformity or Gilbreath conjecture claim.
