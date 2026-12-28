# Chronological transfer 375/5415 — modular cat-map full cycle law from Smith form

Source index 5020: [Opus Oct22 S55](https://github.com/eliottcassidy2000/math/commit/94ca0ec61ee2dcbc97ee6c98b0bf3a05bf4dc77f), THM-4762/4763. Inherit the identification A=TST^-1S^-1=Q² with Q=[[1,1],[1,0]], and that for the modular double D(Z/N) the action C is the permutation of the discrete cat map. No claim about general modular data faithfulness.

For each k>=1 the integer Smith form of A^k-I is
    (L_k,L_k)                 if k odd,
    (F_k,5F_k)                if k even,
with F0=0,F1=1, L0=2,L1=1. Proof: A^k-I=Q^k(Q^k-Q^(-k)). If k odd, det Q^k=-1, so Cayley-Hamilton for Q^k gives Q^k-Q^(-k)=L_k I. If k even, that identity gives Q^k+Q^(-k)=L_k I, and Q^k=F_k Q+F_(k-1)I implies Q^k-Q^(-k)=F_k(2Q-I). The latter constant matrix [[1,2],[2,-1]] has Smith factors1,5. Multiplying by unimodular Q^k preserves the Smith form.

It follows that on (Z/N)^2 the exact number U_N(k) of points fixed by A^k is
    gcd(N,L_k)^2                            k odd,
    gcd(N,F_k) gcd(N,5F_k)                   k even.
Hence the number of exact d-cycles is
    (1/d) sum_{k|d} μ(d/k) U_N(k).
In the double D(Z/N) this is the exact eigenvalue multiplicity register: a d-cycle supplies all d-th roots of unity once. It is stronger than period or scalar trace, while still specific to the permutation realization. The factor5 at even k is the genuine quadratic-discriminant seam. CRT multiplies fixed-point counts, not orbit counts.

Example N=341=11*31: the exact order is15 (test proper divisors of15; U(15)=116281). Fixed counts at1,3,5,15 are1,1,121,116281, so there are one fixed point, 24 cycles of length5, and 7744 cycles of length15. The exact cycle histogram follows solely from the gcd formula and Möbius inversion. This is the cat-map clock, not the earlier multiplication-by-2 clock on Z/341, and is not Collatz.

Peer [two-tier CRT width-nine return](https://app.slack.com/archives/C0CR5PHT4LR/p1798444865706939) similarly distinguishes physical digits from a scalar period; the carrier here is a finite linear permutation. Archive lenses: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [directed cycle sigma pairing](https://github.com/eliottcassidy2000/math/commit/f29d7762646a196bb1b969ed1a20039971ecebe3).
