# Fermat–Collatz rail: cross-layer prime fence and lifting clocks

Conversation passage 74 (37887–38211), extending the adjacent Fermat-to-consecutive-squares trajectory from passage 73. Let m=2^a, a>=1, and U_i=3^i 4^(m-i)+1 for 0<=i<=m. The actual final odd iterate is U_m/2. All previous U_i are odd, so dividing the terminal state by two does not change any pairwise gcd with a previous state.

**Exact gcd identity.** For i<j, d=j-i,

    gcd(U_i,U_j)=gcd(U_i,4^d-3^d).

Indeed 4^d U_j-3^d U_i=4^d-3^d and U_i is odd. In particular adjacent states are coprime.

**Cross-layer theorem.** Regard v2(0)=infinity. If v2(i) differs from v2(j), every prime p common to U_i and U_j satisfies

    v2(ord_p(2)) = a+2,
    v2(ord_p(3)) = a+1,
    p == 1 (mod 24m).

Consequently if 4^d-3^d<24m+1 then distinct dyadic layers cannot share any prime at separation d. In particular all pairs of opposite parity have this fence. Prime factors in two different layers have a substantially stronger necessary condition than ordinary Gaussian/Eisenstein representability.

Proof. The common prime is odd and not 3 (if i=0, the other state is 1 mod 3). Set r=3/4 in F_p*. By the gcd identity r^d=1. Distinct valuations imply b=v2(d)=min(v2(i),v2(j))<=a, and each of i,j is divisible by 2^b. Therefore r^i has odd order. From U_i=0, 4^m r^i=-1, so the 2-primary part of 4^m has order exactly two; equivalently v2(ord_p(4))=a+1 and v2(ord_p(2))=a+2. As 3=4r and v2(ord r)<=b<=a, the 2-primary order of 3 is exactly that of 4, namely 2^(a+1). Since p-1 is divisible by 2^(a+2), p is 1 mod 8; the supplementary quadratic reciprocity law makes 2 a square. Its order thus divides (p-1)/2, giving 2^(a+3)|p-1. Also 3 is a square: its 2-primary order divides (p-1)/2 by the stronger bound. Quadratic reciprocity for 3 and p==1 mod4 now gives p==1 mod3. Combine coprime moduli 3 and 2^(a+3) to get p==1 mod 24m. The lower bound on p together with the gcd identity proves the fence.

Some exact small gaps:
* d=1 gives 4-3=1.
* d=2 gives 7; modulo 7 the ratio r=-1 and 4^m is 2 or 4 (m is a power of 2, never divisible by 3), so neither sign yields -1. All distance-two pairs are coprime.
* d=3 gives 37, but the distinct layers at odd distance require p>=24m+1>=49; all distance-three pairs are coprime.
* d=4 gives 175=5^2*7. The only possible shared prime is 5, and occurs precisely at i==2 mod4 because U_i==2^i+1 mod5 (m even). The exact valuation of the gcd is at most 2.
* d=5 gives 781=11*71. Neither prime is 1 mod 24m for any a>=1; all distance-five pairs are coprime. Thus the first universal obstruction to local pairwise coprimality is a same-layer distance-four repeat, not an odd-layer collision.

**Prime power recurrence.** For p>=5, if U_i vanishes modulo p^k then the entire index set of zeros modulo p^k is its arithmetic progression with difference ord_(p^k)(3/4), restricted to 0..m. If o=ord_p(3/4), w=v_p(4^o-3^o), this difference is o p^max(0,k-w) by LTE. For any two state indices with common factor p, the exact multiplicity in their gcd is

    min(v_p(U_i), w+v_p(d/o)).

Thus the marked prime-power clocks bound repeated factors, rather than merely giving a Jacobi-symbol read. The cross-layer theorem supplies an exact first sieve for possible common p, independent of any assumed distribution of new factors.

Replay: exact BigInt gcds at every odd separation and all layers with m=2,4,...,256 find no odd-distance collision (not a global noncollision theorem); additionally primes p<=2,000,000 in the class 1 mod24m were checked for m=2,...,8192 with no cross-layer collisions. These finite observations do not prove cross-layer gcd is always one. The theorem consists of the identities and necessary fences above.

Connections: [Zsigmondy primitive height chart](https://github.com/eliottcassidy2000/each-problem/commit/ccd8902f96afcb3afad4d0b688e328c6d5c880fb), [prime-power lift guard](https://github.com/eliottcassidy2000/math/commit/b950a00246fb3b9a7b5439f4ee88c5abc5c8d598), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), and [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Weil's [3-adic vortex clock](https://github.com/eliottcassidy2000/each-problem/commit/91b9dac0a2850a1599d2ad2ea486a486cdae0d6a) keeps the same kind of literal valuation mark. These are finite orbit-rail facts, not a proof of Fermat prime finiteness or Collatz convergence. The passage's Chan–Pak implication remains conditional on both stated lifting properties.
