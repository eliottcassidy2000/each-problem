# The physical alternating-zero guard needs exponentially many states

Use the [ordinary first-visit convention and alternating Grundy mask](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd). Start at 4 after two doublings from 1. Here the input symbols are **blocks** D=EE and R=OE, not individual inverse letters. D(y)=4y; R(y)=2(y−1)/3 is allowed when the odd predecessor is integral and not 1. Call even y≡1 mod 3 active. We treat both the full valid block language and the language requiring activity throughout. This concerns literal arithmetic feasibility, not the language of the single observed zero indicator.

For either language, at every sufficiently large horizon N there is a cut t and an identity submatrix of the length-N acceptance table (rows: t-letter prefixes, columns: N−t-letter suffixes) of order at least

    (1000/929)^(N−161)/(N+1).

Thus any exact NFA even for this one length has at least that many states. A deterministic one-pass reader needs at least 0.106 N−O(log N) bits; this is linear, as is the obvious upper bound by carrying y≤4^(N+1). The identity also bounds the dimension of any linear representation computing the exact 0/1 answers over any field, not merely recognizing them by a threshold. These claims use no asymptotic analytic input or probabilistic model.

## Separating any bank below a height

D cycles the active classes 1,4,7 mod 9. At 7, R stays active and is legal: the smallest positive even input in the class is 16. For each active y produce k active R's with at most two D's before each R. This suffix costs ≤3k. If the same suffix is even integral starting at z, then 3^k divides y−z: the endpoint difference is 4^a 2^k(y−z)/3^k with a the number of D's. So for distinct endpoints below 3^k these suffixes separate all rows, even for the full language. Padding after this test with D's preserves the decision. Endpoints of distinct valid prefixes of the same length are distinct because the ordinary forward orbit is deterministic.

Already the [two choices per three blocks](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) give an elementary exponential bound: after 3b blocks there are at least 2^b active endpoints at most 4^(3b+1), separable with k=4b+2. Thus we get 2^b states at horizon 15b+6 without a computer. What follows improves the constant.

## Charge prefix duration and ternary test together

For every current active endpoint select c_j distinct active words of length 32 with exactly j letters R, j=0,...,11. The uniform minima c_j and costs d_j are

    c = 1,10,51,165,378,666,923,1041,963,724,452,214
    d = 155,149,146,140,134,131,125,119,116,110,107,101.

Here d_j=32+3a_j where a_j is the least integer with 3^a_j ≥ 4^32/6^j. This is an upper bound for the height multiplier in ternary units because every R subtracts a positive constant from its linear part. The recurrence uses i=(y−1)/3 mod 3^j for j remaining R's. D changes i to 4i+1. An active R requires i=2 mod3, then changes i to (2i−1)/3 with one fewer trit needed. The following integer replay verifies all minima and the discount.

~~~python
c=[1,10,51,165,378,666,923,1041,963,724,452,214]
d=[155,149,146,140,134,131,125,119,116,110,107,101]
b=[[0]*(3**k) for k in range(12)]
b[0]=[1]
for _ in range(32):
    for k in range(11,0,-1):
        M=3**k
        e,f=b[k],b[k-1]
        b[k]=[e[(4*i+1)%M]+(f[((2*i-1)//3)%(M//3)] if i%3==2 else 0)
              for i in range(M)]
assert list(map(min,b))==c
assert d==[32+3*next(a for a in range(65) if 3**a*6**j>=4**32) for j in range(12)]
assert sum(v*929**w*1000**(155-w) for v,w in zip(c,d))>1000**155
assert 1000**500>2**53*929**500
~~~

Set z=929/1000. Starting with budget cost zero, branch by the selected words, stopping each path when its cost C first reaches N−161. Each expansion replaces z^C by at least z^C in total child weight. Costs are positive integers bounded by 155, so the tree is finite, its leaves have C≤N−6 and their number is at least z^(−(N−161)). Keep the most frequent literal prefix length t, losing at most a factor N+1. All retained endpoints are below 3^k for the same k=2+floor((N−6−t)/3), since y≤4·3^((C−t)/3). The test suffix for each fits in the remaining N−t blocks. Pad to exactly N, obtaining the asserted identity. If accepting computations for two different diagonal entries shared a state at the cut, splicing would accept an off-diagonal entry, impossible.

Restriction to the two-run pattern alone need not see the cost: it takes exponentially many D's to select a deep ternary residue by waiting. Here the growing family of distinct physical endpoints supplies exponentially many residues in linear time, and adaptive test suffixes read them back in linear time. This limits exact guards for [finite-memory offset models](https://github.com/eliottcassidy2000/each-problem/commit/216206d08d50f53edc3c82337148a2c19133524b), not approximation in probability or actual convergence.

Archive analogies: [status vs route](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37670-L37674), [deletion-sensitive Nerode refinement](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L73071-L73078), [cutting a staircase at a stopping time](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14337).
