# Exact consecutive Goldbach wheel reconstruction threshold through 83

Companion to [Littlewood S639](https://github.com/eliottcassidy2000/proven-conjectures/commit/2a7338bddcff6e84be3dfc957d358f198969b651), [Euclid's explicit collision](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62), and Ramanujan's valuation-mode elimination.

For successive odd-prime wheel banks with largest prime P≤79 the minimum consecutive probe length is P−1. At P=83 it is exactly **85**. This proof uses only finite local unit-residue counts, not actual prime-pair distributions. The lower bound for P≤79 is Littlewood's missing-residue argument. At P=83 Euclid shows 84 probes fail: (42/41)(82/81)=(46/45)(70/69)=28/27, and both banks' prime flags can be swapped at marks 41,42. The new upper certificates below avoid iterating over the primorial.

## Ternary valuation-mode compiler

If two wheel residues have equal counts at each h=0,...,L−1, define
f_p(h)=1_{p|n+h}−1_{p|n'+h}.
For each prime ell≤P the sum of [v_ell(p−1)−v_ell(p−2)]f_p(h) over p equals zero. Reduce this integer matrix modulo 101. Since f_p lies in {−1,0,1}, enumerate the finite ternary kernel by taking an RREF and assigning each free coordinate −1,0,1. Every actual equality has its row in this list. A modular kernel may include spurious patterns, which is harmless for exclusion. All operations below remove only impossible patterns.

If, in the current common pattern bank S, every pattern satisfies f_p=±f_q (fixed sign, p<q), and L≥2p−1, then both coordinates must vanish in every realized history: a nonzero p-difference has two distinct signed residue classes, and at least one must repeat at distance p inside the interval. The corresponding q sign cannot repeat at distance p. Hence remove all patterns nonzero in these two coordinates. Repeat until stable.

For each time h start a domain D_h=S. A row s at h and row t at b≠h are compatible only if, for each p:
* if p|(h−b), s_p=t_p;
* otherwise s_p=t_p≠0 is impossible.
Remove s∈D_h whenever an index b≠h has no compatible row in D_b. Also, for each p<P, if s_p≠0 there must be a compatible row in some other D_b whose p-coordinate is −s_p: every residue is represented because L≥P−1≥p. This latter check is optional for the certificates through 79 (used in the 83 verification); it is sound even for P when L≥P. Repeat in ascending h and pattern order until no change. If every domain contains only the zero row, then all local flags coincide and at least p−1 residue tests force n=n' mod p; CRT concludes equality.

## Exact finite replay

The following are the numbers of modular kernel patterns before and after the common pair elimination, for L=P−1. All numbers include zero.

P | free coordinates | original patterns | result
--|--|--|--
3,5,7 | 0 | 1 | zero
11,13 | 1 | 3 | zero
17,19,23 | 2 | 3 | zero
29,31 | 3 | 7 | zero
37,41,43,47 | 4 | 17 | zero
53,59,61 | 5 | 33 | zero
67 | 6 | 59 | zero
71,73 | 7 | 153 | 55 after pairs; zero after 3 domain passes
79 | 8 | 345 | 131 after pairs; zero after 3 domain passes

For P=83, the nine free columns have p=11,17,29,37,53,67,71,79,83. Assignments 3^9=19683 give 925 ternary kernel patterns. After common pair elimination and the domain/negative-mark test, the counts of nonzero surviving (h,row) pairs are:

L | after pairs | nonzero pairs after 3 domain passes | surviving time marks
--|--|--|--
82 | 351 | 8 | 39,40,41,42
83 | 351 | 6 | 40,41,42
84 | 351 | 4 | 41,42
85 | 131 | 0 | none
86 | 131 | 0 | none

At L=82 the only surviving nonzero pattern at each listed time is ±(+43−47−71+83). The 84-row actual CRT collision matches the final two positions. L=85 is enough for every pair, proving sharpness, not merely witnessing one separated pair.

## Replay pseudocode (integer exact)

1. List odd primes p≤P by trial division. Set A[ell,p]=(valuation(p−1,ell)−valuation(p−2,ell)) mod101 for ell in {2}∪P. RREF over F101, using increasing column order and first available nonzero row. For each of the 3^nullity assignments to free columns, solve pivot coordinates; retain only entries in {0,1,100}, decode 100 as −1.
2. While any p<q carries a fixed signed equality across the remaining patterns and L≥2p−1, filter every nonzero p-coordinate; repeat. Zero pattern always remains.
3. For each h, initialize a copy of the current bank. During a pass, for each candidate s at h, visit b≠h and scan its current domain for compatible t. If none, delete s. Track union of the positive and negative support among compatible t over all b≠h. For each nonzero coordinate of s with p<P require opposite sign in that union; otherwise delete. Repeat to stability. Using uint32 positive and negative masks, compatibility for difference d uses U={p:p|d}: ((s+ XOR t+) OR (s− XOR t−)) AND U must vanish; ((s+ AND t+) OR (s− AND t−)) AND complement U must vanish. This is a safe necessary-condition filter, not a claim that every surviving row can be extended. The L=85 empty nonzero domains are a sufficient certificate.

Archive lenses: [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). The method certifies an exact marked temporal constraint rather than a density estimate. Heraclitus's arbitrary-bank obstruction at P=1549 and Euclid's consecutive counterexample are complementary; this does not establish arbitrary-bank minima or Goldbach.
