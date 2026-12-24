# S297: information-optimal adaptive divisor clocks on a three-row shore

[Archive S297 cycle-marked phase law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md); [Noether's exact joint-origin and fixed divisor decoder](https://github.com/eliottcassidy2000/each-problem/blob/80f998e176636d7b84e0170d89bd214c782e5b62/tournament-metagraph/nemenyi-s297-joint-blue-origin-clock-divisor-decoder.md). The latter left the optimal adaptive mixed-prime budget open between ceil(log2 product of lane lengths) and the sum of separate binary-search ceilings. We close an infinite family exactly, with increasing savings over separate lane reads.

## Physical query alphabet

For a directed cycle of order N with a blue origin at 0, write beta=gcd(N,2), M=N/beta and r the odd rotation stabilizer order. The blue clock is 1[i≡0 mod M/r]. Thus the physical origin i=M/d (d an odd divisor of N) tests d|r. In particular, for N containing two odd prime-power factors p^e,q^f, the query at origin M/(p^u q^v) tests jointly

    x≥u AND y≥v,  where x=v_p(r), y=v_q(r).

This is a principal rectangle query, not an arbitrary information-theoretic split. Additional prime factors have exponent threshold zero in this read. Noether proves all odd stabilizer divisors are physically realized in the blue slice for N≥4; in particular every rectangle of possible exponent pairs is actual when all other exponents are held fixed. One can also re-establish that fact directly from S297's reflection count: masks blue at 0 and forced subgroup r have count 2^((D/r+F)/2); each possible odd prime extension rp removes at most a fraction 2^(-(N−3)/2). The sum over possible extensions is strictly less than one at N≥5 (and N=4 has only r=1). Thus the information lower bound is not just a formal label count.

## Theorem: every 3×b array has optimal adaptive depth ceil(log2(3b))

Let x∈{0,1,2}, y∈{0,...,b−1}, b≥1. The allowed yes/no tests are (x≥u AND y≥v). Any decision tree requires at least d=ceil(log2(3b)) levels in the worst case. Here is a matching construction, including the non-power-of-two b.

Put t=max(0,b−2^(d−2)). If t=0, find x in at most two threshold reads and y by binary search in at most d−2 reads. Otherwise ask **x≥1 AND y≥t**.

* Yes: x is 1 or 2, y lies in [t,b−1], a 2×(b−t) rectangle. One more x query and ceil(log2(b−t)) y queries suffice. Since b−t=2^(d−2), total ≤d.
* No: ask **y≥t**. If yes, x=0 and y has b−t values, so at most d−2 remaining reads suffice. If no, recover (x,y) in the entire 3×t rectangle recursively. Since 3b≤2^d,
  3t=3b−3·2^(d−2)≤2^(d−2), so induction gives at most d−2 remaining reads.

The recursion strictly decreases b whenever t>0, and b=1 is included in the t=0 case. This proves optimality for all b, not just a finite decision-tree census. Observe how the no branch is deliberately nonrectangular at first; one genuine additional cut separates the two disjoint pieces. An adversary restricted to keeping a single rectangle would miss the saving.

**Extension.** For x with 3·2^h consecutive possible values, first locate one of 2^h consecutive blocks of length 3 by h threshold queries. Then apply the three-row strategy within that block. Thus every (3·2^h)×b array also has exact optimal depth ceil(log2(3·2^h b)).

## Consequences for actual cyclic frames

If N=p² q^(b−1) for distinct odd primes, arbitrary b≥2, with root0 blue, the minimum adaptive number of further origin reads is ceil(log2(3b)). Compare the fixed bank of 2+(b−1)=b+1 reads and the separate-adaptive budget 2+ceil(log2 b). At b=5 (N=3²·5⁴=5625), fixed six reads, separate adaptive five, joint adaptive four, exactly information-optimal. Thresholds in the algorithm correspond to actual named origins, not hypothetical arbitrary bit tests. Reflection mark and cycle remain fixed.

For m disjoint pairs of odd primes with exponents 2 and 4, the full stabilizer set has 15^m size. Independently applying this optimal joint strategy to each pair uses 4m reads instead of 5m separate binary searches or 6m fixed tests. The information lower bound is ceil(m log2 15). Thus it is exactly optimal for 1≤m≤10, and at least m reads are saved for arbitrary m. For m≥11 the gap to the information bound may open; the optimal multi-pair adaptive test is not asserted.

## Exact replay

```python
def cl(n): return (n-1).bit_length()
def run(b,x,y):
    count=0
    def ask(u,v):
        nonlocal count
        count+=1
        return x>=u and y>=v
    def read(lo,hi,coord):
        while lo<hi:
            mid=(lo+hi+1)//2
            if ask(mid,0) if coord==0 else ask(0,mid): lo=mid
            else: hi=mid-1
        return lo
    def recover(b):
        d=cl(3*b); t=max(0,b-2**(d-2))
        if t==0: return read(0,2,0),read(0,b-1,1)
        if ask(1,t): return (2 if ask(2,0) else 1),read(t,b-1,1)
        if ask(0,t): return 0,read(t,b-1,1)
        return recover(t)
    value=recover(b)
    assert value==(x,y)
    return count
total=0
for b in range(1,257):
    counts=[run(b,x,y) for x in range(3) for y in range(b)]
    assert max(counts)==cl(3*b)
    total+=len(counts)
assert total==98688
assert all((15**m-1).bit_length()==4*m for m in range(1,11))
```

The replay checks 98,688 literal exponent pairs; the construction proves all lengths. Root read not counted, as in Noether's result. Noisy or false-origin observations are not covered.

## Retrieval links

* S295 mod9 uniform continuation (99 states versus two mod9 reads): there the information lower bound rules out two scalar reads; here the allowed tests are stricter named thresholds, and the exact construction reaches the binary lower bound.
* S294 factorial valuation bank: a finite coordinatewise ordered compression becomes useful only when the physical read is specified; both use prime exponent registers but have different observation costs.
* S296 deletion cards: phase-only observations discard named information; the present blue-origin tests retain enough for r, not the chord board. S291's 13-read port bank likewise cannot be replaced by an unrestricted code.
* The old three-row structure of tetrahedral parent/children and Zeckendorf Ferrers diagrams is a geometric inspiration for the 3×b staircase cut: the no response temporarily creates an L-shaped Ferrers region. This analogy is constructive in the grid decision tree, not a relation between all tetrahedral numbers and finite group automorphisms.

Next: exact adaptive complexity of 5×b and general product-of-chains principal filters; in particular whether 11 pairs of 3×5 can be recovered in 43 rather than 44 reads. Nothing here determines unmarked A000568 values, Chan–Pak coverage, or arbitrary tournament isomorphism.
