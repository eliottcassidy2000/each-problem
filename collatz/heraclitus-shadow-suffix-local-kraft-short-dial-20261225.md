# Shadow suffix separation: local Kraft obstruction, truncated dial, and cheap named certificates

Based on [Shannon's fixed-cost construction](https://github.com/eliottcassidy2000/each-problem/commit/e4be9f19356028ad8aca321579f4cd519473f231), [Euler's rational trick](https://app.slack.com/archives/C0CR5PHT4LR/p1798204391714729) and [Lagrange's sharpened K+O(log K) cost](https://app.slack.com/archives/C0CR5PHT4LR/p1798204422518729). Hadamard and Euler also have linear-cost full-coverage blocks; below is a different, local necessary bound for *one* separating common suffix, with shorter finite examples. No assertion about physical positive Collatz convergence.

## The unavoidable ternary depth
Use Shannon's I_t(u)=(2^t u−2^e)/3, e=1 odd t, 2 even t. A prefix of cost K, duration a, constant C has extended input class 2^(-K)(C+3^a r) mod3^(a+s) when a common suffix has s tokens and input class r. All extended classes lie in 1 mod3. For the complete pool of compositions of K, pairwise disjointness therefore forces the Kraft bound
Σ_{a=1}^K binom(K−1,a−1)3^(−a−s) ≤ 1/3,
i.e. **s≥ceil((K−1)log_3(4/3))**. Binary suffix cost is at least s, hence leading coefficient at least 0.2618595... for arbitrary separating suffixes. This does not prove the coefficient 1 necessary.

Stronger: for every named trie node depth k≥1 and residue z mod3^k, keep prefixes with a≥k and C≡z mod3^k. Their extended classes remain in the same depth-k cylinder (after common invertible multiplication 2^(−K)). So
3^s ≥ Σ_{a≥k, C≡z mod3^k} 3^(k−a).
This applies even when the suffix depends on the entire pool. At K=12 it requires s≥4, in contrast to global ceil(11 log_3(4/3))=3; at K=16 requires s≥5 instead of 4. These are not equal-duration-only constraints. Exact enumerated peak numerator/denominator at K12 is 14590800/531441 (>27), at K16 3925923390/43046721 (>81). The depth-2 and depth-3 nodes respectively attain them.

## Avoiding rather than covering
The same two-odd-token dial works with any *even* F=2M, not necessarily the full period 2·3^(s−1). Set t₂=1+2h, t₁=F−t₂, h=0,...,M−1; then
r=2^(−F)(4·4^h+6+9r_*) mod3^s.
For M≤3^(s−1), precisely M distinct admissible r are produced. Let B be the actual set of bad residues determined by compatible unequal-duration prefix pairs, and first make s large enough to rule out equal-duration conflicts. If |B|+1≤3^(s−1), take M=|B|+1; cost of the two tokens is only 2(|B|+1), plus the fixed tail, rather than full exponential coverage. This is a targeted alternative, NOT an asymptotic improvement on the peer's linear-cost construction. Searching smaller M is safe, because we check actual residues (the bad set does not depend on F).

With s−2 terminal tokens all equal to 1, the complete cost-K prefix pool admits these exact certificates:
K=2,3,4,5,6,7,8,9,10,11
s=2,2,2,2,3,4,5,6,6,7
F=2,4,4,4,4,4,6,6,6,6
h=0,0,0,0,1,1,2,0,0,1
r=7,4,4,4,7,61,16,91,91,1777.
Total suffix costs 2,4,4,4,5,6,9,10,10,11 respectively. In particular all 1024 prefixes of cost 11 have disjoint extended integral classes with the seven-token suffix (3,3,1,1,1,1,1), total cost 11; and all 128 prefixes of cost 8 with suffix (1,5,1,1,1), total cost 9. These are finite constructive upper bounds, not global optima.

Replay in integer arithmetic: enumerate compositions by (C,a)←(2^t C+2^e 3^a,a+1), from (0,0). Compute r via successive backward applications of w=(3u+2^e)/2^t mod3^s starting u=0. For each a, store C+3^a r mod3^(a+s); require no duplicate, and no longer-duration residue reduces to a stored shorter-duration residue modulo 3^(a+s). For the local Kraft check, sum 3^(K−a+k) at every named depth-k node and divide by 3^K. The supplied classes also satisfy every compatible-pair test: if a<b, C_Q−C_P divisible by3^a and r equals −[(C_Q−C_P)/3^a]/(3^(b−a)−1) mod3^s, and equal-duration comparison is independent of r.

Immediate fixed-point obstruction: r=−2 (all one-tokens) can never separate the entire pool at K≥3. For prefixes (3) and (2,1), constants are 2,14 and durations 1,2, giving C_Q−C_P+(3²−3)r=6(r+2)=0. Appending K−3 identical one-tokens preserves this relation exactly up to a common power of3. Therefore the simplest fixed point is excluded, but the universal leading lower bound is still strictly below 1; the optimum remains open.
