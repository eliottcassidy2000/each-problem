# The sharp density of free arcs in a Hamming-isometric tournament chart

Let m=binom(n,2). Freeze a tournament orientation on any subset of the m unordered slots and let every other slot vary independently. Require that **for every two completions**, the distance of their images in the arc-flip quotient be the number of differing free bits. Allow quotient by all relabelings, or also by simultaneous reversal of every arc. Write d_n for the largest possible number of free slots.

**Theorem.** In either convention,

    d_n / m → α = 0.317511835753381… ,
    5α³ − 3α² − 9α + 3 = 0,  0<α<1.

The lower construction can have every completion strongly connected. Its distances remain correct in the induced strong subgraph. The upper bound uses distances in the full graph. This is about coordinate charts, not arbitrary abstract embeddings or an efficient deterministic construction.

This replaces the sufficient [fixed-fixed mismatch test](https://github.com/eliottcassidy2000/each-problem/commit/0bd203868f37ed308cbc3d70326f82e18003b1ac) (density below 2−√3) by the actual minimum. It sharpens the quadratic constructions by [bounded incidence](https://github.com/eliottcassidy2000/each-problem/commit/5261879637eaced6e1fb9bef4c998ea0f26c8d6e) and [frozen strong wiring](https://github.com/eliottcassidy2000/each-problem/commit/92fa30082a7657f03faae472d2d264fadce0a46d). Compare the archived [rainbow dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32555) and [diameter-orbit sign rule](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69113). Here one needs all distances, not just distinct orbits.

## 1. The signed slot-cycle minimum

Every quotient path lifts step by step by aligning each next edge with the chosen representative. Conversely a labeled path projects to a walk after dropping loops. Thus the quotient distance is min_g d(X,gY) for Hamming distance d. For each group element g minimize

    Δ_g = min_{X,Y in chart} (d(X,gY) − d(X,Y)).

The chart works iff all these minima are nonnegative. Each g is a signed permutation of slots. Its cycles have independent variables in this minimization, so their minima add exactly.

On a cycle write the comparisons X_i against Y_{i+1} with a prescribed XOR bit e_i; let σ be the XOR of all e_i. Each free slot wants X_i≠Y_i, each comparison wants X_i=Y_{i+1} XOR e_i. The baseline cost is minus the number of free slots, and each unsatisfied preference costs one. A frozen slot has both bits prescribed equal. Between successive frozen slots, the free preferences and comparisons form a path with prescribed endpoints. Its minimum extra cost is the inconsistency bit, since one violation repairs inconsistent parity. With no frozen slots the same statement holds for the closed cycle, with inconsistency σ XOR (length mod 2). This formula includes adjacent pins and the case of one pin closing to itself. Changes of local sign convention preserve the minimum.

## 2. A matching lower bound from random free locations

Independently at each slot declare it free with probability p, else freeze it by an independent fair sign. Consider a signed slot cycle of length l≥2. Conditional on at least two pins each connecting path is inconsistent with probability 1/2, by the distinct fair endpoints. For one pin the inconsistency is I=σ XOR ((l−1) mod 2); with zero pins it is 1−I. Thus the expected minimum **per slot** is

    B + (1−p)p^{l−1}(I−1/2) + p^l(1−I)/l,   B=(1−3p)/2.

For l=3, σ=0 this is

    F(p) = B − (1−p)p²/2 + p³/3 = (3−9p−3p²+5p³)/6.

This function decreases strictly on [0,1) and vanishes at α<1/3. Fix 0<p<α. For any l≥3 the expectation is at least F(p): the I=1 case is ≥B, and for l≥4 even B−(1−p)p³/2 is ≥F(p), since (1−p)²/2≥p/3. For l=2 and σ=0 it is ≥B. A negative two-cycle requires the square of the vertex permutation to exchange the two endpoints, so the pair consists of opposite sites of a vertex 4-cycle. Global converse cancels on squaring. Thus for a permutation moving r vertices there are at most r such exceptional slots. Among stationary slots, transposed endpoint pairs cost at worst −r/2 in total; pairs of individually fixed vertices have cost zero without converse and mean 1−2p with converse.

At least r(n−r/2−1) slots move, since the only stationary pairs are fixed-fixed or transposed. Hence without converse and r>0 the mean Δ_g is Ω_p(rn); with converse it is Ω_p(n²), including r=0. Changing one independent slot prescription changes Δ_g by at most three: reoptimize after resetting the two bits at that slot, which affects two transported comparisons and one identity comparison, then argue in reverse. Without converse only ≤rn slots matter. Bounded differences therefore give failure probabilities exp(−Ω_p(rn)) or exp(−Ω_p(n²)), respectively. Summing over at most n^r permutations at each support size beats the union bound. The free count is (p+o(1))m with high probability.

Also with high probability every nonempty proper vertex cut has a fixed arc each way: the failure probability is at most

    2 Σ_{1≤a≤n/2} binom(n,a) ((1+p)/2)^{a(n−a)} = o(1).

So every completion is strong, and a shortest path obtained by changing the differing free arcs one at a time stays strong. Let p increase to α after taking the size limit.

## 3. Universal upper bound from a random relabeling of order three

Now the chart is **arbitrary and deterministic** with p equal to its free fraction. Randomly order the vertices, split into triples, cycle each triple in order, and fix the at most two leftovers. For each two triples there are three orbits of three cross slots. In one such orbit orient all comparisons from the first triple towards the second; no sign reversal then occurs around the orbit. Its three ordered pairs have six uniformly random distinct endpoints.

Compare these pairs with three independently sampled uniform ordered pairs of unequal vertices. The chance of a repeated endpoint across pairs is O(1/n); conditioning on no repeat gives precisely the previous distribution. In the independent experiment each slot is free with probability p and otherwise frozen to a fair sign, **even for a completely biased chart**, since reversing the ordered pair reverses its sign. Thus the true expected minimum per cross slot is F(p)+O(1/n), uniformly over charts. Equivalently the whole 3-cycle costs on average 3/2, 0, −2, −2 conditional on 0,1,2,3 free slots in the independent model. Other slots number O(n) with cost bounded by one in absolute value per slot on average over a cycle.

It follows that E Δ_g = m F(p)+O(n). If the chart is isometric this cannot be negative. Hence p≤α+O(1/n), as F has nonzero derivative at α. Importantly the minimizing completions may depend on g: a chart has to work for **all** of them. This is why independent slot assignments yield both the lower and the universal upper constant.

## Local replay

For each length 1 through 8, each of two cycle signs (concentrated on the wrap edge) and each word over {free,0,1}, brute-force minimization over the two completions agreed with the parity formula: 19,680 cases. Here is a self-contained check.

```python
from itertools import product
checks = 0
for k in range(1,9):
    for s in (0,1):
        for w in product((-1,0,1), repeat=k):
            masks = [sum(v<<i for i,v in enumerate(a))
                     for a in product(*[(0,1) if j<0 else (j,) for j in w])]
            shifted = [((y>>1) | ((s^(y&1))<<(k-1))) for y in masks]
            actual = min((x^z).bit_count()-(x^y).bit_count()
                         for x in masks for y,z in zip(masks,shifted))
            pins = [i for i,j in enumerate(w) if j>=0]
            cost = (s^k)&1 if not pins else 0
            if pins:
                for a,b in zip(pins,pins[1:]+[pins[0]+k]):
                    cost += w[a]^w[b%k]^((b-a-1)%2)^(s if b>=k else 0)
            assert actual == cost-w.count(-1)
            checks += 1
assert checks == 19680
```
