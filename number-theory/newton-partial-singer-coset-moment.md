# Partial Newton projective clocks: exact index-three moment law

Input [Shannon's partial Singer zero-clock](https://github.com/eliottcassidy2000/each-problem/commit/940ff2ced24d06f9eb5da87c392b243102f7dfa1), actual proof read. At an irreducible prime, the full projective cyclic group G of order N=p²+p+1 has Singer trace-zero set D, |D|=p+1, each nontrivial difference occurs exactly once. Let H=<[alpha]> of index t in G, with length L=N/t, and let d_j count D in each coset of H.

Then
[
 \sum_j d_j=p+1,\qquad \sum_j d_j^2=p+L,\qquad
 \sum_j d_j d_{j+a}=L\quad(a\ne0 \bmod t).
]
Proof: each difference in a fixed coset occurs exactly once, except zero which contributes p+1, so push the exact Singer difference law through G/H. This retains all coset counts, not just the actual trace-clock count d_0. The first two equations give variance about the uniform mean (p+1)/t:
\[
 \sum_j (d_j-(p+1)/t)^2=p(1-1/t).
\]
The case t=3 therefore implies (d_0-d_1)^2+(d_1-d_2)^2+(d_2-d_0)^2=2p. In particular choosing A=d_0-d_2, B=d_1-d_2 gives A²−AB+B²=p, the exact Eisenstein norm constraint. Thus if supplied only p and one possible d_0, the other counts are strongly constrained by the sum, norm, and integrality; their order and identification with the actual recurrence still need the named multiplicative cosets. This is an exact complement to the Sidon bound on one partial clock.

Independent field arithmetic for f=X³−X²−X−1 modulo p: reduce X³=X²+X+1, enumerate the projective alpha orbit and choose a lexicographically first representative of each missing coset. Evaluate trace of a+b alpha+c alpha² as 3a+b+3c. Counts unordered except for d0:
p=31: (12,7,13);
p=37: (9,13,16);
p=67: (21,19,28);
p=97: (39,31,28).
All have L=N/3, satisfying the exact two moments. This is a finite arithmetic statement, not a proof of infinitely many primes with maximal partial period, nor an integer Hamilton seed obstruction.
