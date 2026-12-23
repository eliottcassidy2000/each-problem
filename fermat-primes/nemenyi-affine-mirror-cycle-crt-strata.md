# Exact self-mirror cycle support for the valuation-two Collatz permutation

Replay opus:2026-10-26:S58, [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s58_fermat_pepin_collatz_20261026/README.md). The archive proves the affine Pépin cycle, its half-turn, and identifies mismatched local 2-adic orders at F5,F6,F7. Extend from the one distinguished unit orbit to the full modular permutation, retaining every nonunit CRT stratum.

## Theorem

Let N>1 be odd, gcd(N,3)=1, and a=3/4 mod N. The affine map A(x)=(3x+1)/4 is translated by y=x-1 to multiplication by a, and reflection x->2-x becomes y->-y.

For each prime power p^e||N put s(p)=v2(ord_p(a)), and define N_s as the product of the full p^e factors having that value (empty product one). The exact number of vertices whose A-cycle is preserved setwise by reflection is

    V_self = 1 + sum_{s>=1, N_s>1}(N_s-1).

Equivalently a nonzero translated vertex is self-mirror iff the CRT support of its nonzero prime-power coordinates lies entirely in ONE positive order stratum s. No mixture of different s or of positive and zero s is allowed. The global cycle counts and self-mirror counts are

    C_all = sum_{d|N} phi(d)/ord_d(a),
    C_self = 1 + sum_{s>=1} sum_{d|N_s, d>1} phi(d)/ord_d(a),

with phi(1)=ord_1(a)=1. All remaining cycles are exchanged in pairs, precisely (C_all-C_self)/2 pairs.

### Proof

For a vertex y, let d=N/gcd(y,N), its additive order (d=1 for y=0). There are phi(d) vertices of order d, all with orbit length ord_d(a), since a^k y=y iff a^k=1 mod d. This proves the total cycle sum. Reflection sends the orbit to itself exactly if a^j y=-y for some integer j, equivalently a^j=-1 mod d.

For an odd prime p and any e'>=1, ord_(p^e')(a) is ord_p(a) times an odd power of p: the reduction homomorphism on units has p-power kernel. Hence its 2-adic valuation is s(p) independent of e'. In its cyclic subgroup, if the order h is even then a^(h/2)=-1 mod p^e', since the only residue of order two modulo an odd prime power is -1. If h odd, no such exponent exists.

For several prime powers the exponent j must satisfy j=h_i/2 mod h_i for every local order h_i. If h_i have different positive 2-adic valuations these congruences force different valuations of j, impossible. An odd h_i is already impossible. Conversely if all h_i=2^s u_i with the same s>=1 and all u_i odd, take j=2^(s-1) lcm_i(u_i); it is h_i/2 times an odd integer for each i, satisfying every congruence. Thus the local 2-part equality is necessary and sufficient. This is the same elementary synchronization mechanism as the archive's Moree-type halving-shift law, but applied to each nonunit orbit. Sum over d to obtain C_self.

In the CRT decomposition of y, its nonzero support uses exactly the primes dividing d. The vertices supported in one fixed stratum N_s number N_s (including zero), different such supports intersect only at zero. Subtract duplications of zero and obtain V_self. Since reflection commutes with A and has square one, every non-self cycle belongs to a two-element exchange orbit.

### F5 exact partial-mirror consequence

The archive gives F5=641*6700417 and local s values 7 and 4 for a=3/4. These two positive strata are distinct. Exactly 641+6700417-1=6701057 vertices are self-mirror, including the fixed center. The unit stratum (both factors nonzero) has no self-mirror cycle. This is far stronger than just detecting the distinguished mirror split: the whole modular space has self-mirror fraction about 0.0015602 (not a probability about integer Collatz trajectories).

For a prime Fermat modulus the archived Pépin cycle is self-mirror everywhere, yielding V_self=N and two cycles. A composite with common positive local s could also have V_self=N, so this new histogram is not itself an exact primality test. Likewise this proof assumes the fixed affine valuation-two branch on the residue ring, not actual unrestricted Syracuse dynamics.

The stratification connects the old signed-table carry boundary with S59 cyclic-unit fixed-point support, and the S58 invisible whole-orbit observer: uniform unit behavior is only one CRT chamber. It retains the prime-power support labels required to see the nonunit fixed-mirror cycles.
