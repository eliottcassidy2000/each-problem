# Smallest contradictory component families at fixed threshold: three and logarithmic growth

In the [physical prime-owner construction](https://github.com/eliottcassidy2000/each-problem/commit/07eecd92f28153fa7597979c627a1efd2a4ff94f) distinguish an irredundant subfamily from the *smallest* contradictory subfamily of the complete safe set. For a positive integer core let M be its maximum speed. Use all open components of {t mod 1: ‖s t‖>1/14 for every core speed s}. A candidate is **any** positive integer w; it accepts a component if speed 14w covers it by ‖14w t‖≤1/14. In this note there is no lower bound on w. In particular, this is NOT the postfilter 14w>M, under which [both numerical examples have singleton certificates](https://github.com/eliottcassidy2000/each-problem/commit/eecc19931045f1ff43657f634e907388f7f26987).

Two conclusions:
1. The smallest contradiction for the complete set in each of the two twelve-speed examples below has size **exactly three**.
2. At this same threshold there are primitive, twelve-speed cores covering every divisor through 14 whose smallest contradiction has size **Θ(log M)**. This is not just a construction of a large irredundant subfamily.

## Simultaneous approximation from the physical widths

Write h=1/14. A component of midpoint c and length L is covered iff |14wc−z|+7wL≤h for some integer z: its image must stay in a single closed danger band. Each L≤(1−2h)/M because of the fastest core speed.

For any r components, in ℝ^(r+1) use coordinates w,z₁,…,z_r and the open symmetric convex region

    |14 c_i w−z_i|+(6/M)|w| < h   for all i.

Its volume is 2^(r+1) M h^(r+1)/(6(r+1)), integrating the r-dimensional cube cross sections. If

    M > 6(r+1)14^(r+1),

there is a nonzero integer point: half the region has volume greater than one, so two of its points agree modulo the integer lattice; subtract. A point with w=0 would have every z_i zero. Choose the sign so w>0. Hence **every** such r-tuple admits a common speed even with strict margins. More generally replace 6/M by 7 times the largest of the selected lengths. The volume condition does not keep w above M/14.

## Three-component proof by short integer replay

The two owner lists begin with (30,45,75,105,319,741). Each M exceeds 6·3·14³=49392, covering all pairs. Here are exact triples and their whole individual candidate counts. Each displayed endpoint is tight for some old owner and there is no internal bad point. Enumerate only through floor(1/(98L)) using that component's width.

```python
from fractions import Fraction as F
base=[30,45,75,105,319,741]
banks=[
 ([100013,100040,100024,100050,100396,100814],
 [(271391,1400182,273573,1411396),
  (110223,1400336,110641,1405544),
  (264167,1400700,265089,1405544)], [122,136,123]),
 ([197621,197690,197604,197854,197724,197638],
 [(319551,2769956,319157,2766456),
  (322309,2766932,322671,2769956),
  (322729,2766932,323091,2769956)], [206,204,217])]
for extra, rows, counts in banks:
    sets=[]
    for a,b,c,d in rows:
        l,r=F(a,b),F(c,d)
        assert 0<l<r<F(1,2)
        marks=[(s,(s*(l+r)/2)//1) for s in base+extra]
        assert l==max(F(14*j+1,14*s) for s,j in marks)
        assert r==min(F(14*j+13,14*s) for s,j in marks)
        sets.append({w for w in range(1,1+int(1/(98*(r-l))))
                     if (14*w*l+F(1,14))//1 >= 14*w*r-F(1,14)})
    assert list(map(len,sets))==counts
    assert not set.intersection(*sets)
    print(counts,[min(sets[i]&sets[j]) for i,j in [(0,1),(0,2),(1,2)]])
```

Pair witnesses respectively (49,14,39) and (57,109,8). Since both triples are incompatible even with closed danger, changing to open danger on closed components would not change the minimum in these examples.

## Fixed number of owners, unbounded minimum

Take the eleven speeds 14^j for j=0,…,10 and let M→∞ through multiples of lcm(1,…,14)·14^11. The core is primitive and covers all the stated divisors. The first eleven safety tests restrict eleven successive base-14 digits independently to {1,…,12}, up to null endpoints. The last speed gives a fraction 6/7 on each of those full digit cylinders. Hence the common strict safe measure is

    μ=(6/7)^12 > 1/7.

Every candidate's total danger measure is 1/7. Thus the entire finite component family is contradictory. But any r satisfying the volume inequality works simultaneously, giving minimum size ≥ log₁₄ M − O(log log M).

Conversely choose one full digit cylinder with allowed digits. Inside it is an entire M-safe interval of length 6/(7M), a component since the endpoints fail strict safety. Requiring its coverage leaves only w≤M/84. Now sample further components independently with probability proportional to length. For a fixed remaining w the probability one sample is covered is at most 1/(7μ)<1. After k samples the expected number left is ≤(M/84)(7μ)^(−k), less than one for k sufficiently large of order log M. Thus there exists a contradictory family of that size; remove duplicates. Reflection to the half circle has no effect on candidate languages.

The width argument deliberately uses small approximating multipliers. In fact the full-width component here already defeats every 14w>M. A growth result with that extra restriction would require a different family.
