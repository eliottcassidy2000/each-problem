# Arbitrary-sign constant runs in the prime difference triangle

**Theorem (fixed depth and modulus).** For every fixed integer (tge1), modulus (qge3), and (epsilon>0), a consecutive run of one residue modulo (q) in row (t) of the iterated absolute differences of the consecutive primes, starting at underlying prime (x), has length (O_{q,t,epsilon}(x^{7/12+epsilon}/log x)). No comparison signs are assumed coherent. This is a fixed-depth bound, not a proof of Gilbreath.

## 1. Local constant-residue strings of actual consecutive primes

For fixed (m,q,a) with ((a,q)=1), all sufficiently large intervals of length (x^{7/12+epsilon}) contain at least (m) consecutive primes congruent to (a) modulo (q).

Use Theorem 3.4 of [Maynard, Dense clusters of primes in subsets](https://compositio.nl/Content/prize2018_maynard.pdf#page=5), which concerns fixed admissible linear forms over short intervals. Choose its tuple size (k=k_m); take a positive multiple (P) of (q) and of every prime at most (k). The offsets are (H={0,P,ldots,(k-1)P}), with (D=(k-1)P). For each integer (jin[0,D]\setminus H) choose a distinct prime (p_j>D+q+k). The CRT gives an integer class (N=bmod A) with (Nequiv amod q), (Nequiv -jmod p_j) and (Nequiv1mod p) for each prime (ple k) not dividing (q). All marked forms (L_h(n)=An+b+h) are coprime to (A), and any prime outside (A) exceeds (k), so it cannot be a fixed divisor of their product. Thus the forms are admissible. All nonmarked positions in the bounded packet are composite once (N) is large. Apply Maynard at exponent (7/12+epsilon/2) in the (n) coordinate (all coefficients are fixed). The resulting cluster of at least (m) marked primes is literally consecutive between its first and last members, not just a list of simultaneous primes. Its fixed diameter and rescaling by (A) fit inside the indicated interval for sufficiently large (x).

## 2. The absolute triangular obstruction

Write (A_i^{(0)}=p_i), (A_i^{(j+1)}=|A_{i+1}^{(j)}-A_i^{(j)}|). In a block of (t+1) primes in one residue class, every fully supported entry of every positive row up to (t) is divisible by (q).

Suppose (A_i^{(t)}) is constant modulo (q) throughout a run whose underlying prime interval covers two strings of (t+1) primes, the first in residue 1 and the second in residue -1. One string forces the constant to be zero. Because (qmid |u-v|) iff (uequiv vmod q), row (t-1) is then constant across its whole supporting interval. If (t-1ge1), the same first string forces that constant to be zero; iterate down to row 1. Now all base primes in the support must be in a single residue class, contrary to the second string. This uses no signs and works for composite (q) too.

Use Section 1 in the first and second halves of a short interval starting at (x), with exponent margin, to place those two strings. No constant run can cover both. The ordinary short-interval prime count (or Brun--Titchmarsh upper bound) is (O(x^{7/12+epsilon}/log x)). The fixed number of supporting endpoints contributes only (O(t)). This proves the theorem.

## Scope and next test

The [signed period argument](https://github.com/eliottcassidy2000/each-problem/commit/f4fd7da12c9df39b32f61e67f3846a782976e6b6) uses Frobenius and prime-residue imbalance; the new transfer uses an actual marked homogeneous block instead, so it bypasses the alternating residue-tape obstruction. [The archived prime clean ruler](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-709-prime-clean-ruler.md) retains the distinction between permitted and actual prime addresses. The tuple and CRT modulus depend very badly on (t,q), so the proof does not establish a growing-depth bound. Maynard's Theorem 3.3 gives growing strings globally but not the short-interval uniformity needed for this argument. No claim about the first entry of an unbounded row follows.
