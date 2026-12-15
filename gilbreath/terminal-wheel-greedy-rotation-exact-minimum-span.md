# The weighted terminal prime wheel is an ordered greedy process

**Scope correction.** The [archived reverse-Lucas proof](https://github.com/eliottcassidy2000/abstract-structures/blob/cb665889ef48a52ff4f7cfe0b37ea9323e381e55/cards/marked-ray-escape/gilbreath-two-unit-mersenne-reverse-word.md#unconditional-exclusion-of-every-odd-two-unit-first-failure) already excludes every odd first wall failure with exactly two units of loss, without any cap, including this Mersenne specialization. The wheel inequalities here apply to arbitrary actual-prime residue bands, including unanchored bands; they do not open or close a remaining case in that anchored two-unit branch.

Read [the actual-prime Mersenne terminal band and 15-wheel](https://github.com/eliottcassidy2000/each-problem/blob/2e52a07e74ece44f67c7c436ca86e615ff5ed6de/gilbreath/mersenne-two-unit-terminal-band-fifteen-wheel.md), [Fermat's strict eleven-wheel slack](https://github.com/eliottcassidy2000/math/blob/b0bcb0f8bdb96c4501c7d2410db3ccb23ceea929/research/gilbreath-terminal-band-eleven-wheel-strict-slack.md), and [Weil's capped three-letter path test](https://github.com/eliottcassidy2000/math/blob/d67be294ae5b544838138d634786ed3e5930bcdb/research/gilbreath-mersenne-terminal-band-third-unit-exact-wheel.md). The new operation optimizes the **sum** of quotients, not the number above a cutoff or the longest path with an alphabet restriction. It uses a monotone lift even though the residue graph alone looks like a weighted complete graph.

## Exact finite span and unique asymptotic mean

Fix odd wheel W coprime to M and an odd start x with gcd(x,W)=1. At each step require an increment 2(1+Mt) with t a nonnegative integer and require the new integer to be a unit modulo W. Write T(x) for the **first** eligible integer strictly above x. Then T^L(x) is the least possible end of any L-step walk from x, for every L.

Indeed the i-th vertex of any competing walk has the same class modulo 2M as the i-th greedy vertex. If a≤b are those vertices, the next vertex chosen from b is also a legal next vertex from a: it is higher and has the same required residue modulo 2M. Induct. The affine identity `end−start = 2L+2M Σ t` turns minimum endpoint into exact minimum quotient sum. No such domination is claimed for counting large letters.

The reduced greedy map on units modulo W is a functional digraph. **All its cycles have the same quotient mean μ.** To see this, use CRT to lift any two starting residues to odd integers in the same class modulo 2M, and translate one lift by a multiple of 2MW to place both within distance 2MW. The residue-restricted monotonicity just proved, and T(x+2MW)=T(x)+2MW, sandwich their distance by the same constant at every step. Thus their means agree. If p/q is μ in lowest terms, form the edge deficits p−q t. Every greedy cycle has total zero deficit. Let C be the largest deficit of any finite greedy walk from any state. To find C, compute maximum forward partial sums on each cycle from its cyclic prefix sums, then recurse backward along its incoming trees using F(u)=max(0,p−qt(u)+F(T(u))). It follows that **q Σ t ≥ p L−C** for every wheel walk. Both the best slope and the least intercept at that slope are exact in the wheel. The same algorithm permits a weaker common slope, using a sliding maximum on each cycle since a whole lap then has nonpositive deficit.

## Exact data for powers of two

| Odd wheel W | exponent phases | minimum μ over phases | optimal uniform C at that minimum slope | first minimizing exponent |
|---:|---:|---:|---:|---:|
| 15 | 4 | 7/8 | 13 | 0 |
| 105 | 12 | 1 | 3 | 2 |
| 1155 | 60 | 32/31 | 298 | 6 |
| 15015 | 60 | 1156/1091 | 30458 | 6 |
| 255255 | 120 | 101/81 | 7443 | 6 |

For W=105, the minimum phases are k=2,6,10 mod 12. In each later wheel the minimum phase is unique modulo the listed period. On W=255255 and M=64 mod W the greedy cycle has 3159 vertices and total quotient 3939 (mean 101/81). The largest phase mean is 3, first attained at M=128 mod W. The uniform theorem for actual primes above 17 is therefore
```
81 Σ t_j ≥ 101 L − 7443,
p_end − p_start ≥ 2L + 2M(101L−7443)/81.
```
This strengthens the 15-wheel mean bound without treating small residues as independent. Combined with the long-run short-interval diagnostic in the first source, it changes the upper scale on M from (4/7+o(1))log p_end to (81/202+o(1))log p_end. It is still a necessary condition on a prospective first-failure band, not an uncapped exclusion or an assertion that the extremal residue walks occur on consecutive primes.

## Reproduce the table

Traverse each orbit of multiplication by 2 on W starting at 1. For each reached M, compute the maps on units u:
```
t[u] = min { j >= 0 : gcd(u+2+2*M*j,W)=1 }
next[u] = (u+2+2*M*t[u]) mod W.
```
Find every cycle by walking from each not-yet-visited u, stopping at a labeled vertex; a cycle begins at the first repeated vertex of the current walk. Record and compare exact rational sums/lengths. The following finite check verifies the sharp uniform finite bound once the minimum p/q is known:
```
for each phase:
  for each cycle C of next:
    D = [0]; append increments p - q*t[u] around C twice
    assert D[|C|] <= 0
    for i in [0, |C|):
      F[C[i]] = max(D[i..i+|C|]) - D[i]
  for tails in reverse walk order:
    F[u] = max(0, p-q*t[u]+F[next[u]])
  retain max_u F[u]
retain the maximum across the phases
```
At W=255255 the final maximum is attained at phase M=64 and starting residue 42242. The whole computation uses integer labels; the cyclic maxima can be maintained by a deque. This is a rotation-number calculation for a monotone arithmetic lift, not an assertion that the actual prime dynamics is a deterministic rotation.

## Literal rotation coordinate and common cycle length

There is an even shorter implementation using only one precomputed successor array for the entire wheel. Multiply the prime residue by (2M)^(-1) modulo W. The unit set is unchanged and the transformed next residue is (z+B+t), where (B=M^{-1}mod W) is chosen in (1,ldots,W-1). Thus on the integer lifts the map is (F_B(z)=\min\{y\ge z+B:\gcd(y,W)=1\}). Compute the distance to the next unit for each residue once, then obtain both (t) and the successor with one lookup at (z+Bmod W) in every phase. This is now a nondecreasing degree-one circle map in the *same* geometric order for every phase (the coordinate transform depends on M). Every orbit on residues eventually becomes periodic; every eventual cycle has the common rotation number ((B+\mu)/W). The restriction to a single cycle preserves its circular order, so it acts by a cyclic shift coprime to the number of vertices. Consequently **every greedy cycle has length exactly the denominator of ((B+\mu)/W) in lowest terms**. This is a stronger invariant than equality of average costs.
