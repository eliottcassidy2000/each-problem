# Cubic marking: the first prime-power collision is 18p+17

Continue the [second moment theorem](https://github.com/eliottcassidy2000/each-problem/commit/6f413df9c7203ad2a9e2d05a4ea6a3c9e730ed79), now preserving the sum of cubed exponents as well. The first exponent is **18p+17**, for every prime p.

The first disjoint equal-count/sum/square/cube pair of partitions is (1,4,5,8) versus (2,2,7,7), at mass 18. It is the only pair through mass 20. They give A=X-2X²+X⁴+X⁵-2X⁷+X⁸. Then D=(X-p)A preserves the four exponent observations and the sum of powers. Its weighted norm is 36p+34: p times 36 plus the shifted norm 44, minus 10 for cancellation at degree 5 (the adjacent coefficients of A there have the same sign). The positive and negative parts each have weighted mass 18p+17. Their common count is at most 18p+17 and each factor at most p^9, so padding with ones to reach additive target p^(18p+17) is possible.

Conversely divide a competing D by X-p. The positive/negative histograms of A have the same count and moments through degree three. Write W=sum j|a_j|, U=sum |a_j|. One of the disjoint supports avoids exponent 1, so U≤W/2 by equal mass and count. Hence ||D||_w≥(p-3/2)W, forcing W/2≤(36p+34)/(2p-3). For p≥17 this bound is at most 20 after taking the floor, so A is forced. For p=3,5,7,11,13 the mass caps are 47,30,26,22,21 respectively and the exact norm minimum is 36p+34 in each. For p=2 check the actual predecessor exponent 52: adding exponent 1 to both sides propagates every earlier collision. Its 281,589 partition keys are distinct.

To replay, use the previous note's partitions generator, add sum(j**3 for j in a) to each grouping key (both quotient and direct checks), and change the loops to:
```python
assert [(n,a,b) for n in range(1,21) for a,b in pairs(n)] == [(18,(2,2,7,7),(1,4,5,8))]
for p in (3,5,7,11,13):
    cap=(36*p+34)//(2*p-3)
    assert min(norm(p,a,b) for n in range(1,cap+1) for a,b in pairs(n)) == 36*p+34
seen=set()
for a in partitions(52):
    k=(len(a),sum(j*j for j in a),sum(j**3 for j in a),sum(2**j for j in a))
    assert k not in seen
    seen.add(k)
assert len(seen)==281589
```
