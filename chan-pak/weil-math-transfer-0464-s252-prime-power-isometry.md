# Transfer 464 / 5415 (S252): prime-power isometries and the exact repeated-word composite clock obstruction

Source: math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session252_fivefold_bridges_20261111 (arithmetic/PROOF.md, algebra/PROOF.md, golden/PROOF.md, HISTORICAL_ATLAS.md). The source proves synchronized Fermat-product modular coverage with (100)^t, and explicitly asks for costed lifts. We strengthen the elementary repeated-word clock, not the general five-core coverage.

## 1. Every one-then-zero-run word has two exponential/drift coordinates

The positive one-apex compiler uses (g,n,e), initialized (1,0,0), with 0: (g+n+e,2n,0), 1: (g,2n+1,1). Fix r>=1, B=2^(r+1), u=2^r. One block 10^r gives
n'=Bn+u, g'=g+(B−2)n+u, e'=0.
By geometric summation, after t blocks,
n_t=u(B^t−1)/(B−1),
g_t=1+ (B−2)u(B^t−1)/(B−1)^2 + u t/(B−1).
These are exact integer identities even at primes dividing B−1, though the following modular theorem explicitly assumes coprime denominator.

## 2. Exact prime-power isometry and image for arbitrary coprime-denominator composite moduli

Let M be odd, gcd(M,B−1)=1. L=lcm_{p|M} ord_p(B), with the product over distinct primes. Restrict to t=Lk, k>=0. For distinct nonnegative k,k', and every p|M,
v_p(g_(Lk)−g_(Lk'))=v_p(L)+v_p(k−k').

Proof: subtract the previous formula. The linear term has valuation v_p(L)+v_p(k−k'), since u/(B−1) is a p-unit. The exponential difference has valuation at least 1+v_p(L)+v_p(k−k'): for L_p=ord_p(B) dividing p−1, use B^(L(k−k'))−1 and the elementary odd-prime lifting-the-exponent identity v_p(B^(L_p h)−1)=v_p(B^L_p−1)+v_p(h); L_p is a unit. Multiplication by (B−2)u/(B−1)^2 does not lower valuation. This gives strict separation of the two terms and hence the equality; it also covers p|B−2. No cancellation is possible.

Consequently the entire image of this repeated-block subfamily modulo M is exactly the congruence class **1 modulo gcd(M,L)**. Indeed for p^a||M the values lie in that class modulo p^min(a,v_p(L)), and the isometry gives a bijection on k modulo p^max(0,a−v_p(L)). CRT combines these bijections; the number of distinct scalar residues is M/gcd(M,L), achieved by k=0,...,M/gcd(M,L)−1, each once. This is a scalar output theorem, not a joint n,g reset.

For every odd prime power p^a select r=1 except p=3 use r=2. The denominator is then p-unit, L=ord_p(B) is p-unit, and k↦g_(Lk) is a literal p-adic isometry. It covers all residues at every depth with **one fixed word** and k modulo p^a. One never needs to enlarge the phase L to ord_(p^a)(B). A target residue can be lifted digit by digit; the output count at a lifted address may still be huge.

## 3. When can a single repeated block give full composite coverage?

Let L0=lcm_{p|M} ord_p(2) and D=∏_{p|M}p^v_p(L0) be the part of L0 supported on M. Write ell=r+1≥2. Then L=L0/gcd(ell,L0). Coprime denominator requires ord_p(2)∤ell for each p|M. The image above is full iff gcd(M,L)=1, i.e. D|ell. Hence some such ell exists iff **no ord_p(2) divides D**. Necessity is immediate; if D>=2 choose ell=D, otherwise choose any integer prime ell>L0. For example all Fermat-product clocks have D=1, as do all prime-power moduli. But M=21 has L0=6, D=3 and ord_7(2)=3; no single block of this restricted coprime-denominator family can give full scalar coverage modulo21. This is not an obstruction to the full one-apex grammar, whose joint modular universality was inherited in S251.

Explicit 39 prime-power controls for p in {3,5,7,11,13,17,19,23,29,31,37,41,43} and p^a<=6000 enumerate k=0,...,p^a−1; precisely all 26,859 residues observed, no duplicate. Separate 78 BigInt direct word checks on r=1..6, t=0..12 verify the exact arithmetic expression. The proof is unconditional and does not depend on this bound.

## Cross-index
- THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md: order/lift distinction; the prime-power isometry here does not need primality of Fermat factors.
- THM-3364-cyclotomic-boolean-clocks-berggren-t4-xor-and-crt-phase.md: simultaneous operator phase rather than one marginal count.
- THM-4847-fermat-primes-barriers-to-proving-exactly-five-the-function-field-analogue-and-why-tournament-counts-are-blind-while-three-state-counts-are-pepin.md: a compiler accepting residues cannot certify a Fermat prime or exclude a later one.
- Peer strong mixed two-register work c5aacaee96466a9169e81481676e5f96bf8f93ff and 3-adic isometry in direct rail discussion retains primitive valuations. Here the exact scalar isometry derives from an additive unit drift versus a deeper exponential term.

Neither the known five Fermat primes nor all-target Chan–Pak coverage follows. The improvement is a fixed-phase scalar digit-lift and an exact clock compatibility criterion; the actual integer-output height remains the missing resource.
