# Bilateral norm-one order bank for fourth-root partial clocks

2027-01-02 · Shannon. A classical N−1/N+1 order-supply combination adapted to the [inclusive adaptive lattice compiler](https://github.com/eliottcassidy2000/each-problem/commit/8e713a758bab6549ad10cf9b0499978d2b13f2b0). Classical credit: Brillhart, Lehmer and Selfridge, [New primality criteria and factorizations of 2^m ± 1](https://electronicsandbooks.com/edt/manual/Magazine/M/Mathematics%20of%20Computation/1960-2002/pdf/1975_v029_n130/2005583.pdf), Math. Comp. 29 (1975), 620–647. This is a finite certificate interface and explicit controls, not a new prime-discovery theorem.

## Combine actual order marks

Let N=k2^n+1 odd. Suppose verified dyadic/odd order tests imply every prime p|N satisfies p≡1 mod F, F even and F|N−1. E.g. the partial Proth clock A^(k2^(a−1))=−1 gives 2^a|p−1, and exact odd-order unit tests add coprime odd factors of k.

Take odd S>1 dividing N+1, gcd(D,N)=1, and work in the rank-two ring (Z/N)[z]/(z²−D). Supply an element α=A+Bz satisfying
    A²−DB²=1 mod N,
    α^S=1,
    gcd(Norm(α^(S/ell)−1),N)=1 for each prime ell|S.
More generally separate elements of exact prime-power order for the factors of S can be used if all use the SAME D. All operations are ordinary two-coordinate modular multiplication and gcd. For each prime p|N, this certifies exact order S (or each supplied prime power) in the norm-one group: modulo p the ring is étale. If D is square that group is isomorphic to F_p^×; otherwise it is the norm-one kernel of F_(p²)^× and has order p+1. Thus

    p≡χ_p(D) mod S,    χ_p(D)=(D/p)∈{+1,−1}.

These are coupled signs across ALL supplied odd factors of S, not independent signs per prime power. As F,S coprime, every prime p|N lies in one of the TWO explicitly known residue classes r_± mod M=FS, given by p≡1 mod F and p≡±1 mod S. The plus class is 1. For a semiprime N the two signs must be opposite because N≡−1 mod S; in general the number of negative signs counted with multiplicity is odd. No squarefree or semiprime assumption is needed by the next algorithm.

## Inclusive lattice compiler

Run Littlewood's univariate proof separately on the two classes. In each dyadic factor-size bin, write p=r+M(u0+x), replace the monic linear polynomial by

    f(x)=x+u0+r M^(-1) mod N.

The actual root is still zero modulo p; every basis element at it is divisible by p^m. The same triangular determinant, scaled norm inequality, interval subdivision and exact root extraction therefore apply with M in place of the dyadic R, including the u=0 root when p=r. Verify factors by gcd(N,r+M(u0+x)). No extra LLL hypothesis is required. The number of subproblems is O(B+sqrt(B)N^(1/4)/M) (twice the original bound), B=ceil(log₂N). Thus deterministic polynomial-bit prime-or-factor at M≥N^(1/4), including equality. Only a supplied valid order bank is needed. With several unrelated discriminants the worst branch count is 2^number of discriminants; sharing ONE D avoids this cost.

## On a prime, projected witness sampling is not exponentially rare

The [partial-clock discovery warning](https://github.com/eliottcassidy2000/each-problem/commit/56155dc69d8ba2051bacef288732d7c4869896a0) is correct for uniform unprojected bases. But on actual prime N, projecting a uniform unit b via b^((N−1)/F) produces a uniform element of the order-F subgroup; exact order probability φ(F)/F. In particular A=b^(2^(n−a)) passes the dyadic partial clock iff b passes the FULL Proth clock, and has prime-case probability 1/2. This costs a full-depth projection, so does not accelerate discovery.

For nonsquare D mod a prime N, t↦(t+z)/(t−z) maps P¹(F_N) bijectively to the norm-one group of size N+1 (∞ maps to 1); uniform t then projection by (N+1)/S gives exact order with probability φ(S)/S. This follows from cyclicity and a Möbius inverse. For a composite, neither the projected uniformity nor prime-case probability is assumed; only the literal supplied order check is used.

## A finite progression bank for all five missing lanes

For S=oddpart(k+1), k≡−1 mod S and therefore N+1 divisible by S for every n≡1 mod ord_S(2). Direct modular enumeration of the order gives:

| k | S | period | log₂ S dyadic bits saved |
|---|---:|---:|---:|
| 21181 | 10591 | 264 | 13.37 |
| 22699 | 5675 | 2260 | 12.47 |
| 24737 | 12369 | 90 | 13.59 |
| 55459 | 13865 | 2668 | 13.76 |
| 67607 | 8451 | 468 | 13.04 |

This is an available N+1 FACTOR, not a passed Lucas clock. If exact orders for all odd factors of k and S are supplied, the sufficient dyadic exponent falls from (log₂N)/4 to (log₂N)/4−log₂(kS), saving 26.9–29.6 bits before integer rounding. Restricting to these progressions is not a claim they contain a prime; ordinary sieving remains essential.

## Exact norm-one controls

Arithmetic in the quadratic ring was independently replayed by BigInt. Prime control N=65537, F=8 (partial clock base16, k=1,a=3), S=3641=11·331, D=3, α=63651+50873z. Norm1, α^S=(1,0); α^(S/11)=(38486,41844), α^(S/331)=(46215,29611), both norm-difference gcd1. Thus M=29128 and residues {1,7281}; neither yields a prime divisor ≤sqrt N. This gives a complete elementary certificate with dyadic depth 3, below the dyadic-only fourth-root depth.

Composite control N=3649=57·2^6+1, F=8 (base126,a=3), S=5, D=23, α=1028+691z. Norm1, α^5=(1,0), norm-difference gcd1. M=40, residues {1,9}; factor 41 occurs in the plus class, 89 in the minus class, as predicted. This is a passing mixed-order clock on a composite, not an erroneous prime certificate.

Three archive lenses (actual pinned diffs read):
- [Lucas symmetric-power chain](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): multiplicative telescope, separate norm-one and ordinary exponent clocks.
- [Marked rank-two Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): same two-coordinate frame, no replacement by separate scalar spectra.
- [All-prime integral gluing](https://github.com/eliottcassidy2000/math/commit/4ebc3fda818ebfdfdf8fbcc23b2f7eb3773a9878): separately supplied marks must constrain the same physical object. Here the discriminant synchronizes signs for all prime-power orders; CRT alone would retain exponentially many sign combinations.

Open: actual passing witness and prime occurrence in each of the five missing coefficient lanes. This improves the conditional certificate threshold, not the cost of finding a prime among them.
