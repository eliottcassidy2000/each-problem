# All-modulus composition clock of the 527 spectrum (S173 extension)

Source: [S173 counts527](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/counts527/RESULT.md). Inherited finite census supplies N(n,527)=8n(n+1)+C for n>=11, C=1152-W still unknown. Its mod72 least period 9 is extended to every modulus, with exact histogram and ambiguity sizes independent of the undiscovered translation C.

Let M>=1, g=gcd(M,16), L=M/g, T_n=n(n+1)/2. Then N=C+16T_n. The possible residues are confined to C mod g; within that coset the normalized residue is T_n mod L followed by an invertible multiplier 16/g modulo L. Write L=2^s m, m odd.

**Exact least period:** P=m if s=0; P=2^(s+1)m if s>=1. Proof: difference T_(n+d)-T_n=dn+d(d+1)/2. A period must have L|d by taking consecutive n. At odd primes that is already sufficient. For s>=1 a period d is even, so its second term has 2-valuation v2(d)-1, requiring v2(d)>=s+1. Conversely these conditions suffice. This also handles M dividing16, period one.

**Histogram:** for the 2^s coordinate, each triangular residue occurs equally often in a full period, twice if s>=1. For s>=1 solve (2n+1)^2=8u+1 modulo 2^(s+3). Every number 1 mod8 has exactly four odd roots modulo 2^(s+3): induction starting at modulus8, where all four odd residues work; among four roots modulo 2^k, pairing x and x+2^(k-1) changes the next bit of the square for k>=3, so two roots lift and each has two lifts. Reducing root x modulo 2^(s+2) identifies pairs differing by 2^(s+2), yielding two classes of n modulo 2^(s+1). For s=0 the trivial coordinate occurs once.

For p^e || m, number of preimages at u modulo p^e equals the square-root count of D=8u+1:
- D=0 modulo p^e: p^floor(e/2).
- v_p(D)=2j<e with unit part a nonzero square mod p: 2p^j.
- otherwise zero.
Proof: write x=p^j y, reduce y^2 to a unit equation mod p^(e-2j); the two mod-p roots lift uniquely by the invertible derivative, and p^j free higher digits remain. The zero case requires valuation at least ceil(e/2).

CRT multiplies these counts, using the full period P and its coprime factors 2^(s+1) (if present) and p^e. Consequently the number of distinct residues of the spectrum clock is exactly
    2^s product_(p^e||m) [1 + (1/2)sum_(j=0..floor((e-1)/2)) phi(p^(e-2j))].
In particular surjectivity within its own C mod g coset happens precisely for m=1. For M=72, g=8,L=9, the image has four residues, with multiplicities 3,2,2,2 in some order; for M=144, g=16,L=9 the identical four-state clock persists. For M=1440, L=90, the period is180 and image24 (2*4*3). The actual normalized-44 (H=89) count 23n-149 instead has least period M/gcd(M,23), uniform on precisely that many residues. Its linear clock can distinguish phases concealed by the quadratic 527 clock.

The exact histogram factors are the arithmetic analogue of S173 runner CRT mask overlaps, S145 common-port matching factors, and S143 independent odd-carousel bit masks. They keep named local factors, not just scalar clock period. Peer two-ended Fibonacci register product laws offer another case where independent coordinates compose a nonuniform output distribution. No value of W is inferred and no uncomputed strong-527 class is claimed; the whole result is conditional on the inherited census formula.

Finite control: direct enumeration of every full period for M=1..1000 (335039 phase values), plus every proper divisor of each predicted period, agrees with the image and least-period laws.
