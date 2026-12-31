# Natural density of odd integers with a smaller Syracuse ancestor: restart at descending records

**Research proof for independent review.** This addresses the missing passage from a finite ternary shadow to the **unbounded** physical backward event in the [S6 audit](https://github.com/eliottcassidy2000/math/blob/bfece2fb8a6965155822a596cfacdb556beae122/05-knowledge/results/collatz_refinement_floor_shadows_20261005.md) and [the exact Haar enclosure](https://github.com/eliottcassidy2000/each-problem/commit/f745e8842a3512fcf24d46c5ef9d0e752e33c15e). The density identity below needs no quantitative irrationality estimate. A power-saving version uses one. Nothing here says every individual orbit descends.

Let U(y)=(3y+1)/2^v₂(3y+1) on positive odd integers. Let D be the set of odd n with U^ℓ(m)=n for some odd 0<m<n and some ℓ≥1. Let α=log₂3. For every word of positive exponents b₁,…,b_j in inverse order put S_i=b₁+…+b_i. Form the union D* in ℤ₃ of the cylinders

    n ≡ Σ_{i=1}^j 3^(i−1)2^(−S_i) mod 3^j,      S_j<jα.

**Theorem.** D has natural density relative to positive odds equal to normalized Haar(D*), hence strictly between 0.467422 and 0.469571. For every fixed arithmetic progression containing odd integers, the relative density among its odd members is the same Haar law conditioned on the prescribed 3-primary residue. This includes the possibility of a different conditional value.

The key is not to extrapolate uniform distribution past the available trits. Long actual histories can be charged to a sparse set of *forward* survivors with only a short record chain after the last exceptional site.

## 1. Short histories

Reversing the word gives endpoint (2^S_j/3^j)(n−x), with x the rational sum in the display. The congruence makes every prefix integral by reduction and each integral inverse takes a positive odd input to a positive odd output. A negative multiplier log therefore gives a smaller ancestor. Denote the union through j≤k by D*_k.

On the shell X≤n<2X let

    δ_k = min_{1≤d≤k} ‖dα‖,    R = α^α/(α−1)^(α−1),    r=R/3<1.

Assume Xδ_k≥10k. Then a shortest physical path of length ≤k implies membership in D*_k. Indeed write it in forward order y₀=m,…,y_ℓ=n. Every intermediate y_i for 0<i<ℓ exceeds n: a smaller one shortens the path from that site; equality shortens it by ending there. Consequently U(m)≥n, m≥(2n−1)/3≥X/2 for X≥2, and y₁≤3X. Along any subsegment of d≤k transitions here,

    log₂(y_end/y_start)=dα−A+E,   0<E≤d/X,

where A is the sum of its valuations. The error bound follows by summing log₂(1+1/(3y))≤1/(3y ln 2). Thus the sign is the sign of dα−A. Apply to the whole short path. This is the [physical guard](https://github.com/eliottcassidy2000/each-problem/commit/6aec156410181997cdd4dcb98169fcbe2121d052) in a form also usable between record times.

There are O(R^j/√j) candidate words at j by counting positive compositions with total ≤⌊αj⌋, namely binom(⌊αj⌋,j), and Stirling. So the Haar tail beyond k is O(r^k/√k). Keeping only disjoint minimal cylinders through k (ternary cylinders nest or are disjoint), the difference between their proportion among shell odds and their Haar mass is O(R^k/(X√k)), by one rounding error per class.

## 2. Forward exceptions

Call y∈[X/2,3X] exceptional if y is odd and U^i(y)≥y for all 1≤i≤k. Let E_k(X) be their count. We have

    E_k(X) ≪ (X r^k + R^k)/√k.

Indeed the valuation total A of the first k odd steps is ≤⌊kα⌋ by the same log formula at the final point (all entering heights are ≥X/2). Each positive composition of A into k parts fixes one odd input residue modulo 2^(A+1): varying a prefix input by 2^(s+1) at accumulated valuation s varies its current odd endpoint by twice an odd unit. So sum

    Σ_{A=k}^{⌊αk⌋} binom(A−1,k−1) (O(X/2^A)+O(1)).

Both sums are bounded by a constant times their last term: for the weighted one the previous-to-current ratio is 2(A−k)/(A−1), bounded away from one for large k since α<2. Stirling gives the claim.

## 3. Why arbitrarily late first drops cost only one restart

Take n∈D with shortest length ℓ>k. Its source m is exceptional. Starting at y₁, list successive strict lower records until n, which is a strict final record. Every listed point lies in [X,3X]. The successor of a record z is **the first forward iterate strictly below z**, hence determined by z alone whenever it exists.

* If the successor takes more than k odd steps, z itself is exceptional.
* If it takes d≤k steps, the log-height decrease is ≥δ_k−k/X ≥δ_k/2. Until that drop the intervening values are at least z, so the correction estimate is valid even if the orbit goes very high.

If the record list contains a long edge, use the last one. Its starting vertex is exceptional and determines the other endpoint uniquely. From there to n all record drops are short. If there is no long edge, the exceptional m determines y₁ instead. In either case there are at most 1+2 log₂(3)/δ_k possible terminal records along the remaining deterministic short chain. We need not locate the end of a long edge computationally, or assume it exists from an arbitrary start. There are at most two choices of restart type per exceptional integer. Thus

    #{n in the shell with finite shortest length >k} ≪ E_k(X)/δ_k.

This counts target integers, not paths. Neither an arbitrary initial delay nor merges of many histories create new choices of the successor of the final long-edge source. No global bound on ℓ has been imposed.

## 4. Passing to all lengths

Combining the bounds gives shell discrepancy from Haar(D*) at most

    O((r^k+R^k/X)/(δ_k √k)).

There are arbitrarily large k with δ_k≥1/(2(k+1)): take k one below a denominator q of a rational approximation a/q in lowest terms with |α−a/q|<1/q², and use consecutive continued-fraction best approximations. Here is also a direct variant avoiding that theorem: take instead k=⌊q/2⌋; for 1≤d≤k one has ‖dα‖≥1/q−d/q²≥1/(2q), enough for δ_k ≫ 1/k. Such unbounded reduced q follow by pigeonholing fractional parts of multiples of the irrational α. First fix these k and send X to infinity; then √k r^k→0. Dyadic summation gives the natural density.

On any fixed progression containing odds, short cylinder intersections are counted by CRT, conditioning just on the common 3-part; all other factors including parity are independent of each ternary class. The absolute long-target bound still applies and dividing by progression population costs a fixed factor. This proves the refinement.

**Optional rate.** If ‖dα‖≫d^(−κ), choose k=⌊log₃ X⌋. The relative error is O(X^(σ−1)(log X)^(κ−1/2)), σ=log₃ R=0.9499555… . For example κ=4.12 uses the [same two-log input as Plasma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3330-L3346): if q is nearest dα then |q log₃2−d|=‖dα‖/α and q≍d. The density proof does not depend on that particular bound.

## 5. Numerical enclosure check

The bounds here come from the [marked-shadow calculation](https://github.com/eliottcassidy2000/each-problem/commit/f745e8842a3512fcf24d46c5ef9d0e752e33c15e). I independently reproduced its disjoint depth-18 mass 0.467422488334116…, additional upper tail through 600 of 0.00214734870451969…, and remaining geometric bound <0.000000374. In the replay, a new minimal cone at j>1 must have S_j=⌊jα⌋: all earlier prefixes lie above the line, the final increment is positive and the floor increments by at most two. Count candidates through 600 after discarding already covered prefixes at the first seven levels. After 600, the unrestricted composition bound divided by 3^j is ≤(97/100)^j by evaluating the positive-parts generating series at 3/8 and using α<8/5.

```python
from fractions import Fraction as F
def h(k):return (3**k).bit_length()-1
B=[set() for _ in range(19)]
def descend(d,s,res,stop):
    q=3**(d+1)
    for r in range(s+1,h(stop)-(stop-d-1)+1):
        y=(res+3**d*pow(2,-r,3**stop))%(3**stop)
        if y%q in B[d+1]: continue
        if r<h(d+1)+1:
            if d+1==stop:B[d+1].add(y)
        elif d+1<stop:descend(d+1,r,y,stop)
for i in range(1,19):descend(0,0,0,i)
print(list(map(len,B)))
P=sum(F(len(b),3**i) for i,b in enumerate(B))
# retention test: low 7-trit resolvable registers for arbitrary tail; translation-invariant prefix DP
L=600;cap=h(L)
from collections import Counter
states={0:Counter({0:1})}
for j in range(1,8):
    u=Counter();new={};q=3**(8-j)
    for s in range(1,cap+1):
        if s-1 in states:u.update(states[s-1])
        if s<=h(j):continue
        step=pow(2,-s,q)*3**(j-1)
        new[s]=Counter({(x+step)%2187:c for x,c in u.items() if (x+step)%3**j not in B[j]})
    states=new
a=[sum(states.get(s,{}).values()) for s in range(cap+1)]
tail=F()
for j in range(8,L+1):
    acc=0
    for s in range(cap+1):
        orig=a[s];a[s]=acc if s>h(j) else 0
        if s==h(j) and j>18:tail+=F(acc,3**j)
        acc+=orig
print(float(P),float(tail),float(P+tail+F(97,100)**601/F(3,100)))
assert P>F(467422,10**6) and P+tail+F(97,100)**601/F(3,100)<F(469571,10**6)
```
