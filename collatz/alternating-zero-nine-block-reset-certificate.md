# The alternating zero mask: a nine-block reset certificate

Use the ordinary first-visit tree of 1 and its [Grundy labels](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492). This strengthens the explicit lower bound in the [three binary observers note](https://github.com/eliottcassidy2000/each-problem/commit/46d456c5dfac7663d05d5be5c99cf333804001dd) for the single alternating mask, not for every mask. That note's analytic upper bound for the limsup, sqrt(4/3), is already smaller than the elementary upper bounds below.

At an even zero-labelled endpoint the allowed two-letter blocks are D(y)=4y (EE) and R(y)=2(y−1)/3 (OE), the latter only when integral and not passing through 1. Every sequence of such blocks has the same alternating zero indicator. An endpoint is active if y=1 mod 3; outside this class doubling cannot return to it. A fertile endpoint y=7 mod 9 is the only active residue for which R preserves activity. Doubling permutes active phases 1→4→7→1.

**Stopping bank.** At a fertile endpoint retain the path D^9 and, for j=0,1,2, the path D^(3j) R D^k with the least k≥0 restoring phase 7 (k≤2). These four paths are prefix-free, have length at most 9 in block units, and return to fertile endpoints. The R input in phase 7 is even and at least 16, so no prohibited return through 1 occurs. The pure path preserves y mod 27. Encode y=7+9t+27u mod 81, 0≤t,u≤2. The other three exits (length, destination t) are:

```
(t,u)  exits
(0,0)  (2,1) (6,1) (7,2)
(0,1)  (2,0) (6,0) (7,1)
(0,2)  (2,2) (6,2) (7,0)
(1,0)  (3,2) (4,0) (8,1)
(1,1)  (3,1) (4,2) (8,0)
(1,2)  (3,0) (4,1) (8,2)
(2,0)  (1,1) (5,2) (9,2)
(2,1)  (1,0) (5,1) (9,1)
(2,2)  (1,2) (5,0) (9,0)
```

Let z=7603/10000 and w=(100,98,117). In every row, z^9 w_t + Σ z^d w_v ≥ w_t. Induct on n to show the number of length-n active continuations from any fertile physical y is ≥ c w_t z^(−n). For n<9 pure doubling supplies one continuation, so c=z^8/117 suffices. For n≥9, attach continuations to the four disjoint prefixes. Forward determinism separates the resulting integer starts at equal depth. The first four ordinary backward steps from 1 can all double, reaching 16 in phase 7 with the required zero label. An odd remaining ordinary step can also double. Thus for every sufficiently large p the actual alternating fiber has cardinality Ω((10000/7603)^(p/2)), ordinary-step base 1.14685 rounded.

Without destination weights, the smallest row polynomial is z³+z⁴+z⁸+z⁹ and the largest is z+z⁵+2z⁹ on 0<z<1. For the largest, induction gives the complementary elementary upper bound O(z^(−p/2)) at the unique positive root z of z+z⁵+2z⁹=1 (base 1.18252). Before the first return or in a final partial nine-block prefix the number of possibilities is uniformly bounded. Sterile exits cost at most a constant times the sum of the active counts at earlier depths, since after the exit they can only double. This does not replace the sharper analytic upper bound and does not determine the exact exponent.

## Integer verification

```python
a,b=7603,10000
w=(100,98,117)
for t in range(3):
    for u in range(3):
        y=7+9*t+27*u
        assert (pow(4,9,27)*y-y)%27==0
        s=a**9*w[t]
        for j in range(3):
            x=(y*4**(3*j))%81
            v=2*(x-1)//3
            d=3*j+1
            while v%9!=7:
                v*=4
                d+=1
            s+=a**d*b**(9-d)*w[(v%27-7)//9]
        assert s>b**9*w[t]
```
