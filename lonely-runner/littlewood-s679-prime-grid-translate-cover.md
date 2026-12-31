# Claude S679: exact prime-grid obstruction capacity and doubling-cycle cover polynomial

[Actual S679 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69035-L69040) and [source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc19_sieve_apex_involution_s679.py) use denominator q≤19 and the fixed residue zero to sieve possible 18-runner obstructions. Here is an exact capacity law for larger prime denominators and a constructive limit to finite grid tests.

For n total runners and moving speeds v_i, every unit a modulo q≤n supplies a lonely time a/q if all v_i are nonzero mod q: nonzero residues have circle distance at least 1/q≥1/n. Conversely if some speed is divisible by q then every unit a/q is killed. Thus the original sieve statement is exact for each small denominator, prime or composite.

## Larger prime grids as translate covers

Let q>n≥3 be prime, and assume each speed is nonzero mod q. Work in the multiplicative group G=F_q^*/{±1}, order g=(q−1)/2. Let ℓ=floor((q−1)/n) and D={ [1],...,[ℓ] }, where brackets denote the signed residue class. These classes are distinct (ℓ≤(q−1)/3), and a grid point a/q fails the target iff [a][v_i]∈D for some speed. Therefore all unit grid points are blocked exactly when the translates D[v_i]^-1 cover G. This turns the needed number of distinct speed residue classes into the minimum translate-cover number τ(G,D). Since 1∈D and D⊆H=<D>, translates live in separate cosets of H; τ factorizes as [G:H]τ(H,D). If q divides some speed, the entire grid instead fails trivially; do not apply the nonzero-residue capacity in that case.

For ℓ=1 (n<q<2n), τ=g and blocking demands every signed class. In particular for n=19, q=37, exactly 18 distinct classes are necessary and sufficient.

For ℓ=2 (2n<q<3n), D={1,2}. Multiplication by [2] splits G into g/r cycles of length r=ord_G(2). Each translate of D covers the two consecutive vertices of a cycle; distinguish the edge labels even for r=2 (two parallel choices). Thus
τ(G,{1,2})=(g/r)ceil(r/2).
The exact entire support enumerator per doubling cycle is obtained by noting that the omitted edges must be an independent set in the cycle. With k omitted edges, 0≤k≤floor(r/2), their number is
(r/(r−k)) binom(r−k,k);
for r=2 the same formula gives the two choices of single omitted edge. This follows by separating whether a marked position is chosen (or equivalently counting cyclic arrangements of k marked sites with at least one unmarked gap). For r=1 the unique edge must be chosen. Multiply the polynomials across the g/r cycles. In particular there are two minimum covers on each even cycle and r on each odd cycle (r≥3). This counts distinct signed residue supports, not ordered speed lifts with multiplicity.

Actual n=19 primes:
| q | ℓ | g | r for ℓ=2 | minimum distinct speed classes |
|---:|---:|---:|---:|---:|
|23|1|11|–|11|
|29|1|14|–|14|
|31|1|15|–|15|
|37|1|18|–|18|
|41|2|20|10|10|
|43|2|21|7|12|
|47|2|23|23|12|
|53|2|26|26|13|

For these q a row with fewer than the capacity number of distinct nonzero signed classes must have an explicit unit witness, obtained from an uncovered [a]. Having sufficient classes alone is not a certificate of blockage: the actual translate supports matter.

## Finite-grid obstruction, even with primitive integer speeds

Let k≥2 be the number of moving speeds, and choose a finite bank of distinct primes q>n such that τ(G_q,D_q)≤k at each q. There exist infinitely many primitive k-tuples of distinct positive integer speeds that block every rational unit grid q in the bank without any speed divisible by q, and also block every unit grid of denominator 2..n. At each large prime choose a translate cover of size≤k, assign speed residues from the inverses of its selected translate representatives (repeat arbitrary nonzero classes to reach k). Put L=lcm(2,...,n). Assign the first speed 0 mod L and all others 1 mod L, so every small denominator grid is blocked. Since the large primes are coprime to L, apply CRT separately to each speed. Fix a positive first speed; for the second add constraints 1 mod each prime dividing the first but not the common CRT modulus. At every prime of the common modulus dividing the first, the second is already nonzero (small-prime constraint, or all large residues nonzero). The extra CRT constraints ensure the first two speeds are coprime. Choose positive representatives distinct from all others by increasing by their moduli; vary the second along its combined modulus for infinitely many solutions. The gcd of the resulting speed tuple is one.

Thus for n=19,k=18 the entire listed prime bank plus all small denominators can be blocked simultaneously by primitive rows. This is a limitation of any proof using only those grids, not a counterexample to the Lonely Runner conjecture. It is also not a claim that all finite unrestricted rational grids can be blocked: primes with τ>k and no speed divisible by them supply immediate witnesses.

The source's zero-residue apex is a separate degenerate obstruction; nonzero larger grids carry the exact multiplication-cycle structure above.
