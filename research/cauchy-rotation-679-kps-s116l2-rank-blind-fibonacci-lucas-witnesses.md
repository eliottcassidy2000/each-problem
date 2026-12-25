# Transfer 679 — rank-blind simultaneous Fibonacci–Lucas witnesses

Source: [kind-pasteur S116l2](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc), the Fibonacci/Lucas probable-prime tests and rank-of-apparition factoring procedure. This resolves a limitation of the procedure, not general primality or factoring.

## Exact divisor-layer extraction

Let Q=[[1,1],[1,0]], F_0=0,F_1=1, and L_d=tr(Q^d). For positive n, define alpha(n) as the least positive d with n|F_d. The formula Q^d=[[F_(d+1),F_d],[F_d,F_(d-1)]] shows Q^d is scalar modulo n exactly when n|F_d (the diagonal difference is F_d). Q is invertible, so these indices form a subgroup of Z; n|F_d iff alpha(n)|d. CRT gives alpha(n)=lcm(alpha(p^e):p^e||n).

For each r|alpha(n) put B_r=product of p over all pairs (p,j) with p^e||n, 1<=j<=e and alpha(p^j)=r. Then
```
gcd(n,F_d) = product_{r|d} B_r
B_r = product_{d|r} gcd(n,F_d)^mu(r/d).
```
The latter follows by multiplicative Möbius inversion of positive integers (evaluate the rational product exactly). Every d reduces to gcd(d,alpha(n)). For squarefree n this recovers precisely the partition into equal prime-rank blocks: the blocks are coprime, with no further prime separation possible by these queries. A non-squarefree n has prime-power layers, not necessarily pairwise coprime blocks. In particular the archived recursive procedure must stop and report an unsplit composite when its proper-divisor scan produces no split, rather than recursively call itself on the unchanged residual.

## A structured obstruction even with full return and Lucas probes

**Theorem.** Let m>=7 be an odd prime, N>1 any divisor of F_m, and epsilon=(N/5), the Jacobi symbol. Then
```
Q^(N-epsilon) = epsilon I (mod N)
F_(N-epsilon) = 0 (mod N)
L_N = 1 (mod N).
```
For every positive d, gcd(N,F_d) is N if m|d and 1 otherwise; gcd(N,L_d)=1. Even gcd(N,det(Q^d-I)) is N iff 4m|d and 1 otherwise, and gcd(N,det(Q^d+I)) is N iff d=2m mod 4m and 1 otherwise.

Proof. Neither 2 nor 5 divides F_m (their ranks are 3 and 5). Every p|N has alpha(p)=m by prime m and F_1=1. In F_p or its quadratic extension, let phi,psi be the roots of X^2-X-1. Their ratio has order m by Binet's identity. Frobenius either fixes both or swaps them according to chi=(5/p), so m divides p-chi. For every p^a|N, Q^m is scalar u modulo p^a and det Q^m=-1 gives u^2=-1. Thus p=1 mod 4 and Q^(2m)=-I, Q^(4m)=I modulo every p^a and hence N. Quadratic reciprocity gives (5/p)=(p/5), so multiplying the prime factors with multiplicity gives N=epsilon mod m and N=1 mod 4. If epsilon=+1 then N=1 mod 4m, Q^N=Q; if epsilon=-1 then N=2m-1 mod 4m, Q^N=-Q^(-1). Both matrices have trace 1, and the asserted scalar identity follows. Each alpha(p^a)=m since it divides m and is a multiple of alpha(p). The F gcd law follows. If p|L_d, F_(2d)=F_d L_d forces m|2d, hence m|d; now L_d^2-5F_d^2=4(-1)^d gives a contradiction. Finally psi=-phi^(-1); ratio=-phi^2 has odd order m prime. The order of phi^2 is 2m (since phi^(2m)=-1, while phi^(4m)=1) and phi has order 4m, as does psi. Thus p divides det(Q^d-I) exactly at multiples of 4m, and det(Q^d+I) exactly at d=2m modulo 4m. At those indices the entire corresponding matrix is zero modulo N, not just modulo p. This proves the gcd assertions.

Composite divisors of F_m are simultaneous pseudoprimes for both historical tests and are opaque to the entire listed bank. For instance F_19=4181=37*113 and F_31=1346269=557*2417; F_37=24157817=73*149*2221 also supplies N=10877. This does not assert infinitely many composite prime-index Fibonacci numbers, nor does it exclude factoring with different probes.

## Replay

Exact integer examples (index, F_m, factors, F_(N-epsilon) mod N, L_N mod N):
```json
[
  {
    "k": 7,
    "N": "13",
    "fs": [
      "13"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 11,
    "N": "89",
    "fs": [
      "89"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 13,
    "N": "233",
    "fs": [
      "233"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 17,
    "N": "1597",
    "fs": [
      "1597"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 19,
    "N": "4181",
    "fs": [
      "37",
      "113"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 23,
    "N": "28657",
    "fs": [
      "28657"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 29,
    "N": "514229",
    "fs": [
      "514229"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 31,
    "N": "1346269",
    "fs": [
      "557",
      "2417"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 37,
    "N": "24157817",
    "fs": [
      "73",
      "149",
      "2221"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 41,
    "N": "165580141",
    "fs": [
      "2789",
      "59369"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 43,
    "N": "433494437",
    "fs": [
      "433494437"
    ],
    "f": "0",
    "L": "1"
  },
  {
    "k": 47,
    "N": "2971215073",
    "fs": [
      "2971215073"
    ],
    "f": "0",
    "L": "1"
  }
]
```
An independent integer scan of odd composite N<10^6 coprime to 5 returns 155 Fibonacci-test passes, 75 Lucas-test passes, 56 simultaneous passes, and 27 simultaneous passes whose distinct prime factors have equal rank. Reproduce by a sieve of least prime factors, fast doubling F_(2k)=F_k(2F_(k+1)-F_k), F_(2k+1)=F_k^2+F_(k+1)^2, L_d=2F_(d+1)-F_d, and for each p|N stripping prime factors from p-(5/p) whenever its reduced index still zeros F modulo p. For example 6721=11*13*47 passes both but its ranks (10,7,16) differ: the witness obstruction is structural, not just simultaneous-test acceptance.

## Cross-topic transfer

- [Primitive controllers](https://github.com/eliottcassidy2000/math/commit/7107d2f1448db52e6ce111125dd0b7d033a3642a): the phase certification needs actual commutator/state information; the scalar return here offers a concrete case where even the entire scalar-return clock is shared.
- [Signed Fibonacci matrix-minor lift](https://github.com/eliottcassidy2000/math/commit/74beef8112d4058228174d5d3e2ec67962dbb6fb): upgrading a coordinate read to the matrix return still does not separate these ranks.
- [Pair-divisor Möbius convolution](https://github.com/eliottcassidy2000/math/commit/57da8845f0fc3964f40d59c893602b57a5966a4a): exact inversion of the divisor incidence matrix extracts the maximal rank partition, rather than presuming prime-factor recovery.
- Peer [small-block stock lattice](https://github.com/eliottcassidy2000/each-problem/commit/149e4a91fd56063bd6ffdda341d8ba5d297b9f7c): a marked multiplicity profile is stronger than a scalar total; in the present case even the named rank stock collapses two or more primes into one block.
- Atlas: [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) and [divisor symmetry](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient).

Next test: can a fixed number of non-return marked matrix entries separate all equal-rank prime factors, or are there families opaque to a finite register of such probes too? This is a deterministic structural question, not a claim of a polynomial factoring algorithm.
