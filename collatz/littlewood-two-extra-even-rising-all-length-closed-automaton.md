# All-length exclusion of two-extra-even rising equal-clock collisions (no 000)

This closes the genuinely new bank following [Hadamard's finite rising test through length84](https://github.com/eliottcassidy2000/each-problem/commit/5b40d119c1d80e96d3e90bd05c23bc70c2c1324f) and [the independently reviewed one-extra theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a17d06fe5fb63e176175da84f66983390a6726ef). The result is for either fixed signed shortcut rail T_s(x)=x/2 when even and (3x+s)/2 when odd, s=±1.

**Theorem.** Two legal distinct odd-start shortcut words with equal length and equal number of odd steps, each having no 111, no 000, at most two occurrences of 00, and satisfying the multiplicative prefix rise condition 3^(odd steps) >= 2^(literal steps) at every prefix, cannot meet at equal clock. There is no length limit and no bound on the starting seeds. This does not rule out actual increasing orbits with other words, different odd counts, or different clocks.

## Reverse state certificate (all lengths)

Group a word as 1 followed by a−1 zeros. Its exponent sequence belongs to {1,2,3}^k, with ≤2 threes. In reverse order, consecutive exponents (1,1) are forbidden except at the first two reverse groups, where the forward word can end in 11. If the endpoint is identical, initially the two reverse states X,Y satisfy Y=X. Write the exact affine relation at any paired inverse-group step as
Y = 2^d X + s C/2^h, h=max(0,−d),
where d is the difference of total exponents spent in reverse, and C is integer. Starting d=C=0, apply I_a(X)=(2^a X−s)/3 and I_b(Y). The new relation has
D=d+b−a, H=max(0,−D),
C'=[2^(H+D)+2^(H+b−h)C−2^H]/3.
Since actual states are integers, an actual pair of inverse steps requires C' integral. The exponents in this numerator are nonnegative by definitions of H,h. The recurrence is independent of s. We retain all transitions satisfying integrality, even those failing other legal parity or positivity conditions: this is a superset certificate.

Keep state (d,C,A,B,u,v,kappa), where A,B are spent extra-zero budgets, u,v last inverse exponents, kappa=min(number of inverse groups so far,2). All possible legal paired steps are contained in the following **closed reachable-state graph**. Starting from (0,0,0,0,0,0,0) the closure under every allowed transition has exactly 82 states and 122 directed transitions, max |d|=4, max |C|=31. The possible nonzero C at d=0 are precisely ±{2,4,8,12,14,16}; none is divisible by9. These are necessary states, not asserted all physically realizable. The short exact saturation code below independently verifies termination, state and transition counts and the complete return set. In contrast to a scan to a fixed word length, the worklist only stops once every outgoing transition of every reachable state has been checked. Induction on the number of inverse groups then covers arbitrary word length.

```python
from collections import deque
def certificate(limit):
    start=(0,0,0,0,0,0,0)
    seen={start}
    todo=deque([start])
    edges=0
    while todo:
        d,c,A,B,u,v,k=todo.popleft()
        for a in range(1,limit+1):
            for b in range(1,limit+1):
                AA=A+max(a-2,0); BB=B+max(b-2,0)
                if AA>2 or BB>2: continue
                if k==2 and ((a==u==1) or (b==v==1)): continue
                D=d+b-a; H=max(0,-D); h=max(0,-d)
                assert H+D>=0 and H+b-h>=0
                num=2**(H+D)+2**(H+b-h)*c-2**H
                if num%3: continue
                C=num//3
                q=(D,C,AA,BB,a,b,min(k+1,2))
                edges+=1
                if q not in seen:
                    seen.add(q); todo.append(q)
                    assert len(seen)<=82
    assert len(seen)==82 and edges==122
    returns={c for d,c,*_ in seen if d==0 and c}
    assert returns=={s*c for s in (-1,1) for c in (2,4,8,12,14,16)}
    assert all(c%9 for c in returns)
    return seen
certificate(3)
```

## Why the common rising prefix forces an impossible return

If there are fewer than three odd groups, the only rising exponent patterns with the same clock are identical: a1 must be 1; for two groups the equal total determines a2. For k>=3, the first exponent must be1 to be multiplicatively rising at its completed first group. The second cannot be1 because that would produce 111 with the next odd group, and cannot be3 or larger because 3^2=9 < 2^(1+3)=16 at the second completed group. Thus **both words begin with exactly (1,2)**.

Delete this common two-group forward prefix. The resulting suffixes still have equal clock and equal odd count; deletion cannot introduce 000 or 111 or increase the two-extra budget. They have the same endpoint. If the original starting seeds differed by z, the two new suffix seeds differ by 9z/8, an integer necessarily divisible by9. The original seeds cannot be identical if their actual parity words are distinct. Thus the stripped reverse endpoint relation must have d=0 and a nonzero C divisible by9, forbidden by the closed graph. Contradiction.

This argument doesn't require the remainder after removing the prefix to be rising. That is exactly why a complete reverse-state closure, rather than a first-return-only bank, suffices. The 82-state graph was independently replayed with the same closure and return values. The comparison is strongest for ordinary words with at most two disjoint double-zero runs. **Triple zero is still open in this proof**: allowing a=4 with cost (a−2)_+≤2 explodes the naive closure, reaching |d|=9186 in a capped 100,001-state exploration, though no divisible-nine return appeared in that finite exploration. No inference beyond that cap.

Three archive lenses: [odd-table signed coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md), [one-cut mechanical cylinders](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-all-order-actual-first-descent-one-cut-mechanical-cylinders.md), [packed zero-lift fence](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/littlewood-collatz-packed-zero-lift-window-fence.md). Ramanujan's first-return automaton motivates keeping the full affine dyadic-ternary state; the decisive extra reduction is the mandatory common rising prefix 1,2, which imposes a factor9 in prior difference. This is a rigorous scoped noncollision theorem, not a convergence proof.
