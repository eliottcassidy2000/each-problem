# Four-site reflection: five primitive strong renewable ±2 rays

Builds on [boxeph's eight-site Kendall–Wei switch](https://github.com/eliottcassidy2000/each-problem/commit/cf92464394a96e80fc67850da1cfd307419b3744), Hadamard's [first two rungs](https://app.slack.com/archives/C0CR5PHT4LR/p1798186777265759), [Euler's infinite first ray](https://app.slack.com/archives/C0CR5PHT4LR/p1798186834952469), and [Fermat's stock obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6a4d956a884182541783a1a63638b33affe886e2). The first infinite ray was independently reproduced here, and then the remaining same-length renewal branches were tested for additional rays. Five distinct primitive rays result, not one. This only supplies a sparse family of consecutive odd Hamilton counts.

## Exact one-sided port criterion

Let A be a strong tournament, and append a transitive block of b≥1 new vertices all beating exactly one old vertex v (or all losing to exactly one old vertex v, by converse). Order the new vertices transitively. A path uses at most two block runs: every nonterminal run must exit through v, and v is used once. Let C_r count paths on all old vertices with r identical block placeholders, each separated from the next by an old vertex and with the named incoming/outgoing contacts. Then

H_b=C_1+(2^b−2)C_2.

One-block histories have exactly one way to place all transitive labels. Two blocks have 2^b−2 ways to split those labels into ordered nonempty parts, each internally forced. If A and B are two strong boards with matched contact and C_2(A)=C_2(B), then a difference ±2 in C_1 is preserved at every b. The converse also holds if the absolute gap stays 2 for all b. The one-sided assumption matters; for general contact use Σ_r C_r r! S(b,r) with Stirling numbers. For the 31 order-nine first hits of the four-site gauge, all repeated identical general-contact inflations fail at b≥2: ΔC_2 has magnitude at least 3, and all nonzero ΔC_r, r≥2, have its sign, so |ΔH_b|≥3(2^b−2)−2>2. A different preliminary contact is necessary.

## Five distinct rays

Use these pairs of eight-board upper-triangle masks with increasing (i,j), i<j, bit 1 meaning i→j. Match B to A by the named permutation p, with Q=I−uuᵀ/2 extended by identity on all new coordinates.

| A mask | B mask | p | u |
|---:|---:|---|---|
|17965208|84459684|0,1,2,3,5,4,7,6|0,0,0,−1,1,1,0,−1|
|17896460|25514385|0,1,3,2,4,6,5,7|0,−1,0,1,1,0,−1,0|
|17641889|17928458|0,2,3,1,6,5,4,7|0,0,1,0,−1,−1,0,1|

Append each listed preliminary mask (outgoing from new vertex to old labels). The B mask is its reflection: if x the 0/1 mask, y=x−(u·x)u/2. Only masks with u·(2x−1) divisible by 4 are legal. Append b repeated copies of the final mask, with bits zero for earlier new clones so they are in a transitive order. Every printed final mask is fixed by Q.

| A founder | preliminary masks | final mask | C_1(A),C_1(B) | equal C_2 | H_A(b),H_B(b) |
|---:|---|---:|---|---:|---|
|17965208|3,464|2|16467,16469|8259|8259·2^b−51, +2|
|17965208|253,200|1021|16693,16695|9272|9272·2^b−1851, +2|
|17896460|251,479|511|7375,7377|2959|2959·2^b+1457, +2|
|17641889|226,1,985|1|57689,57691|28974|28974·2^b−259, +2|
|17641889|226,153,3|256|137777,137779|86973|86973·2^b−36169, +2|

The first row was independently found by Euler and Hadamard. The other four have distinct offsets and hence cannot be time shifts of the first or each other. At each b≥1 the boards remain strong because the added block has both incoming and outgoing contacts with the existing strong base. The reflection preserves spectrum and every named Kendall–Wei row, since each appended contact is its prescribed image and Q1=1. The absolute Hamilton counts grow unboundedly and remain separated by exactly two. This is not just source/sink padding.

## Exhaustive scoped census
All 768 compatible first contacts on the six founders give 31 ±2 hits. The next layers exclude both source and sink contacts and require every intermediate pair to retain absolute gap two. From the 31 first hits: 7,874 mixed contacts yield 134 branches at n=10. From those, 68,340 yield 538 at n=11; 549,836 yield 1,364 at n=12. Noncanonical labelled histories counted separately. Among the one-sided contacts, the counts of immediate ±2 hits / renewable identical-port hits are 18/0 from nine-site bases, 60/5 from ten-site bases, 84/9 from eleven-site bases. Deduplicating converse or label repeats and shifts of the dyadic origin gives exactly the five coefficient/offset rays in the table *within this tested bank*. No classification beyond these bases.

For each of the five, independent direct endpoint subset DP checked b=1,2,3,4, giving exactly the formulas. The first two values determine C_1 and C_2 by the proved two-run structure (difference divided by 2); the next two values are independent verification.

### Reproducible exact count evaluator
```python
def board(m,n=8):
    A=[[0]*n for _ in range(n)]
    k=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=(m>>k)&1
            A[j][i]=1-A[i][j]
            k+=1
    return A
def extend(A,m):
    n=len(A)
    return [row+[1-((m>>i)&1)] for i,row in enumerate(A)]+[[(m>>i)&1 for i in range(n)]+[0]]
def reflected(m,u):
    d=sum(v*((m>>i)&1) for i,v in enumerate(u))
    assert d%2==0
    y=m
    if d:
        for i,v in enumerate(u):
            if v:y^=1<<i
    return y
def H(A):
    n=len(A); N=1<<n
    D=[[0]*n for _ in range(N)]
    for s in range(1,N):
        for i in range(n):
            if s>>i&1:
                t=s^(1<<i)
                D[s][i]=1 if not t else sum(D[t][j]*A[j][i] for j in range(n) if t>>j&1)
    return sum(D[-1])
# Build each row from its founder and p; extend A with m and B with reflected(m,u).
# For b=1,2 the final mask is fixed, so append identical masks to both boards.
```
The many-contact census uses the cheaper exact quadratic transfer: for a new root contact x, H(new)=Σ_i[(1−x_i)G_i(V)+x_iF_i(V)] + Σ_{i≠j}(1−x_i)x_j M_ij, M_ij=Σ_{S containing i, excluding j}G_i(S)F_j(V\S). The endpoint tables are computed once. Evaluate this Boolean polynomial over all compatible masks, then retain ±2 and repeat.

## Three archive bridges
- [Even-power/path reversal audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62607): the unique-incoming contact is exactly the converse of unique-outgoing, preserving the two-run coefficient.
- [C27 two-hole splice](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48137-L48145): two preliminary physical contacts can unlock a renewable port invisible in either alone, a structural analogy rather than an LRC implication.
- [Five-branch residual assembly](https://github.com/eliottcassidy2000/math/commit/eecba7cc8ef577791152568fca98b9243c2454f9): separate a certified special grammar from the remaining unrestricted coverage obligation.
- [Peer's exact quadratic strip](https://github.com/eliottcassidy2000/each-problem/commit/5b771f02be143b0d29772c43db5487586086b701) provides the efficient marked contact observer behind all the branching, while the equal two-run coefficient gives the genuine infinite certificate.

The finite union of five rays has O(log X) distinct counts ≤X. The next step is a two-parameter or branching regenerative carrier that changes the offset, not simply more time along one ray. Chan–Pak remains open.
