# Gilbreath: one extra difference admits gap 8 and marked larger gaps

Let D be adjacent absolute differences and let g₀,…,g_(h+1) be h+2 consecutive prime gaps, starting at a prime >5, with h=2^j≥8. Suppose every adjacent contrast |g_(i+1)−g_i| is at most 4. Mark all k gaps >8. If h+2>8k+7, then

    D^(h+1)(g) = (g₀+g₁+g_h+g_(h+1)) mod 4 ∈ {0,2}.

In particular the formula always applies if every gap is at most 8: the only possible contrast >4 in that alphabet is 2 next to 8, but two successive steps both congruent to 2 mod 3 visit all three residues. The contrast condition for larger gaps is a check on their named neighbors only. The k threshold is sufficient, not necessary.

## Proof

Put b_i=|g_(i+1)−g_i|/2. This is a word on {0,1,2}. Use the [dyadic three-letter lemma](https://github.com/eliottcassidy2000/each-problem/commit/e581b8f3d6ceacdf6faac9d71df3ee0ffc7d975b): for h dyadic the apex of b is 2 only if every b_i is even. In brief, at h=2r the r-step row would have to be all even and contain a 2. Its parity equation makes the original parity r-periodic, and the intermediate 2 certifies a zero-parity interval of r+1 sites by induction. Thus the entire input is even.

If all b_i are even, all g_i belong to one class mod 4. Each unmarked consecutive run has length at most seven:
* In class 2, all its gaps are 2 or 6. A gap 2 moves residue 2 to 1 mod 3 and cannot recur without a reset. No four consecutive gaps 6 are possible above 5.
* In class 0, all its gaps are 4 or 8. They alternate, since equal adjacent gaps traverse all residues mod 3. Eight such gaps give five every-other primes spaced by 12, traversing all residues mod 5.

There are at most k+1 unmarked runs and k marked sites, giving h+2≤7(k+1)+k, a contradiction. Now the b apex is 0 or 1 and is exactly b₀ XOR b_h modulo 2. Multiplying by 2 gives the claimed formula.

## Integer check and boundary of the claim

A direct sieve below 6,000,000 and exact difference replay at h=8,16 found 39 and 9 all-small windows respectively, with 22 and 4 nonzero apices. For h=8 the window beginning at 353 has one marked gap 10, with gaps (6,8,6,6,4,6,8,4,8,10); both the formula and its true apex give 0. This example lies below the sufficient bound on h+2. A single marked gap with no contrast check does not suffice: at 1063, the gaps (6,18,4,2,4,6,6,8,6,6) have depth-nine apex 8 despite four-endpoint sum 36.

This certifies an interior finite cone and does not certify the infinite leading column.
