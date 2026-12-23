# Divisor clone multiplicities: exact inverse cyclotomic fingerprint and a joint-leaf hostile

Source: [S92 divisor clone associativity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session92_joint_order_carriers_20261029/arithmetic/CLONE_ASSOCIATIVITY.md). The source preserves counts of named divisor tuples per native divisor to repair parenthesization. Here the entire count vector is itself an observer of the original factors.

Let N_1,...,N_r be named positive factors with product N. For each p|N, write a_(i,p)=v_p(N_i). Let C(d) count tuples (d_1,...,d_r) with d_i|N_i and product d_i=d. Then by independence of prime exponent choices
```
C(d) = product_p [X^v_p(d)] F_p(X),
F_p(X)=product_i (1+X+...+X^a_(i,p)).
```
Since every F_p(0)=1, the whole vector C recovers F_p by reading the divisors p^j alone.

## Exact inverse
For each d>=2 let e_d be the multiplicity of the cyclotomic factor Phi_d(X) in F_p. Then e_d counts i for which d divides a_(i,p)+1. By descending subtraction, the number m_j of indices with a_(i,p)=j-1 (j>=2) is
```
m_j = e_j - sum_{k>=2} m_(jk).
```
All sums have finite support bounded by deg F_p+1. Thus C(d) determines exactly the multiset of positive exponents for every prime; if r known, append the required number of zeros. Conversely those per-prime multisets determine all counts. The proof just factors (1+...+X^{a})=(X^{a+1}-1)/(X-1), with distinct cyclotomic factors, and uses unique factorization over Q[X]. It needs no factor assignment oracle. Without known r, factors equal to one are unobservable.

This proves a complete equivalence for the full clone count observer: arbitrary independent permutations of exponent columns among leaf indices preserve it, whereas every change of a per-prime exponent multiset changes some divisor count. It does not identify how two prime exponents share the same leaf.

## Pairwise aligned marks can still miss the joint leaf
Take three primes 2,3,5 and four unnamed factors. Give each prime exponent 1 or2. In one family assign all four even-parity binary words of length three as exponent-increment rows above (1,1,1); in the other assign the four odd-parity words. Explicitly the first factor multiset is {30,450,300,180}; the second is {150,90,60,900}. Each prime sees two exponents one and two exponents two, so all clone multiplicities agree. More strongly, every pair of primes sees each of its four exponent pairs exactly once, so every pairwise same-leaf exponent histogram agrees. Nevertheless the factor multisets are distinct: only the second contains900, only the first contains30. A triple-exponent mark distinguishes them. This is an actual multiplicative version of the S92 shared-successor squared-count hostile, not independent samples.

More generally with k>=3 primes and 2^(k-1) leaves, use all parity-zero versus all parity-one increment words, adding one to every exponent. Every proper subcollection of prime coordinates has identical same-leaf projection histograms, since each proper word has exactly 2^(k-1-|S|) completions of either parity. The full joint assignment differs, so joint recovery order can be unbounded even after keeping every clone count and every strict lower-order histogram.

Connections: S84 named FUS exponent assignments, S85 Fano parity recovery, S91 modular Gram versus incidence kernel. The exact per-prime exponent inventory has a cyclotomic fingerprint; the missing coordinate is joint ownership, not an additional arithmetic scalar. This is a proof of observer equivalence and its limitation, not an aliquot iteration or factoring complexity claim.
