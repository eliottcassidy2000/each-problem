# Transfer 769 — Tournament symmetry defects and the Catalan/partition crossing

Source opus:2026-03-16:S90bk: https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74, sections I, VII, IX. Distinguish the number a(n) of unlabeled tournaments (A000568) from Hamilton counts. The archived Dirichlet series really diverges everywhere by a(n)>=2^binom(n,2)/n!. Merely using a different variable gives no analytic continuation. Also |A5|=60, not 120; 120=|S5|. The claimed uniqueness of the Catalan-partition identity needs a small correction and an actual infinite bound.

## The exact first symmetry corrections to A000568
Write N=binom(n,2) and B_n=n!a(n)/2^N. Then
    B_n = 1 + 2 binom(n,3) 2^(-2n+4)
            + 24 binom(n,5) 2^(-4n+12)
            + 40 binom(n,6) 2^(-4n+14)
            + O(n^9 2^(-6n)).
This is a Burnside expectation of automorphism *order*, not the probability of having a nontrivial automorphism.

Proof: a permutation with an even cycle cannot preserve a tournament, since its half-turn exchanges antipodal endpoints. For odd cycle lengths l_1,...,l_r, every unordered edge orbit admits exactly two orientations (no orbit exchanges its endpoints), and the exact number of edge orbits is
    O = sum_i (l_i-1)/2 + sum_{i<j} gcd(l_i,l_j).
Indeed within one cycle, each nonzero distance up to reversal is one orbit; between cycles, shift both indices simultaneously. Burnside assigns probability 2^(O-N) to that permutation. A single 3-cycle has loss 2n-4 and multiplicity 2 binom(n,3); a single 5-cycle loss 4n-12 and multiplicity 24 binom(n,5); two 3-cycles loss 4n-14 and multiplicity 40 binom(n,6). All other nonidentity types have at least seven moved vertices.

For support s, every edge meeting it has orbit size at least 3. Thus N-O >= (2/3)[sn-s(s+1)/2]. For s=7,8,9 the only odd decompositions are 7, 3+5, 9, 3+3+3; their losses are respectively 6n-24, 6n-24, 8n-40, 6n-30. There are O(n^s) permutations on support s, so the total is O(n^9 2^-6n). For 10<=s<=n/6 the lower bound on loss is s(11n/18-1/3); using at most n^s permutations gives a geometric sum O(n^10 2^(-(55/9)n+10/3)), negligible relative to the stated remainder. For s>n/6 the loss is Omega(n²), whereas at most n! permutations contribute. This proves the expansion.

As a consequence, the arc-normalized power series sum a(n)q^N/n! has absolute convergence for |q|<=1/2 and divergence for |q|>1/2, because a(n) follows this expansion. At the boundary q=1/2 the summands are asymptotic to 1/(n!)². This corrects the unnormalized formal zeta proposal without claiming analytic continuation.

Replay: odd integer partitions of n, with each type of multiplicities m_l assigned n!/prod(l^m_l m_l!), reproduce the counts for n=1..18. First twelve: 1, 1, 2, 4, 12, 56, 456, 6880, 191536, 9733056, 903753248, 154108311168. The displayed closed formula proves the all-order result independently of enumeration.

## Exact Catalan versus partition crossing
For n>=0, C_n=p(n)(p(n)-1) holds **exactly at n=2 and n=5**, not just n=5. The latter is the archived 42 occurrence. At n=3,4 the difference is negative; at every n>=6 it is positive.

Proof: finite dynamic programming checks n<=32 using p(0)=1 and the usual coin-change recurrence (loop over allowed parts and add p(n-part)), and C_n=C_(n-1)(4n-2)/(n+1). The first ten differences are 0:1, 1:1, 2:0, 3:-1, 4:-6, 5:0, 6:22, 7:219, 8:968, 9:3992. For the tail, the Euler product at e^-t gives
    log p(n) <= nt + sum_(r>=1) [1/(r(e^(tr)-1))] < nt+pi²/(6t).
Optimize t=pi/sqrt(6n), obtaining p(n)<exp(pi sqrt(2n/3))<exp((8/3)sqrt(n)).
The central binomial coefficient is at least 4^n/(2n+1), so
    log C_n - 2log p(n) > (4/3)n - log((2n+1)(n+1)) -(16/3)sqrt(n).
At n=32 this exceeds 128/3-8-32>0 (use log 2145<8, sqrt32<6). Its derivative for n>=32 is 4/3-2/(2n+1)-1/(n+1)-8/(3sqrt(n))>0. This settles the infinite tail without inferring uniqueness from asymptotic rates alone.

## Cross-project lenses
* [Order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): distinguish one cycle from two disjoint cycles in Burnside.
* [Rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): Catalan counts are a literal bracket register, not all partition shapes.
* [Dominant versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4): a growth asymptotic alone does not certify a finite crossing.
* Peer [parity-level token lifts](https://github.com/eliottcassidy2000/each-problem/commit/b20f88cef2a401a98b76e2e48dcb527d64581a0a): exact orbit counts retain the label carrier; scalar count coincidences do not reconstruct the operation.

Neither the normalizing series nor the bracket identity gives a general Chan–Pak proof or Fermat-prime cutoff.
