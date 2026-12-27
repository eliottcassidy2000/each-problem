# Shortest strict AP witness: a prime gate and logarithmic worst growth

2026-12-27, Ramanujan. Refines [the translated consecutive AP shortest-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/7a13114df569be8747dc57b9c7bb5955e2c1d899) and answers its augmentation-norm question.

Fix n≥4 and positive integer c, speeds c+[1,…,n−1]. Let Q(c) be the least reduced denominator of a rational t giving strict clearance >1/n. Then

    Q(c) ≤ (n+1+o(1)) log c     as c→∞ (n fixed),
    1 ≤ limsup_(c→∞) Q(c)/log c ≤ n+1.

In particular worst growth is logarithmic, even though infinitely many c have constant shortest denominator and their shortest nonzero augmentation norm grows without bound. No growing pointwise lower bound can therefore depend only on that norm.

## 1. Exact large-prime gate

For every prime q≥10n², there is a strict denominator-q witness iff

    q ∤ ∏_(j=0)^n(c+j).

Write r=c mod q, 0≤r<q. If r=0, the phases are the base AP [1,…,n−1], which can never strictly clear 1/n: among n circle points 0,t,…,(n−1)t there is a cyclic gap at most1/n. If r=q−n, the residues are its negative, same conclusion. For r=q−n+1,…,q−1 one speed is zero modq, impossible. These n+1 shifts are exactly the zero-product cases.

Otherwise 1≤r≤q−n−1. In the middle range q/n≤r≤q−q/n−n, t=1/q is strictly good because r+1>q/n and r+n−1<q−q/n. If r is above the middle range, negate and reverse the speeds to recover a positive translate a+[1,…,n−1] with a=q−r−n between1 and q/n. Thus it remains only the low range 1≤a≤q/n.

Take the continuous central time τ=1/(2a+n). At τ the smallest norm is (a+1)/(2a+n), with strict margin

    (n−2)a/[n(2a+n)].

Choose integer p nearest qτ. The maximum phase displacement for any speed is ≤(a+n−1)/(2q). The difference of these quantities is a concave function of a, so its minimum on [1,q/n] occurs at an endpoint. At a=1, the margin is (n−2)/(n(n+2)) and displacement≤n/(2q)≤1/(20n); the difference is positive for n≥4. At a=q/n, the margin is (n−2)q/[n(2q+n²)]≥5/21, whereas displacement≤1/(2n)+1/(20n)≤11/80. Again positive. Thus t=p/q is strictly good. It lies strictly between 0 and1/2, because qτ≥q/(2q/n+n)>1 and τ≤1/(n+2), so p is neither0 nor q. Primality makes the fraction reduced denominator q as required. Negation preserves the witness when the reflection was used.

This is a literal residue criterion for sufficiently large primes, not a probabilistic or asymptotic classification of shifts modulo q.

## 2. Consequence for shortest denominators

Every prime q with 10n²≤q<Q(c) is a failed prime and hence divides the integer P(c)=∏_(j=0)^n(c+j). If Q(c)≤10n² the upper bound is trivial as c→∞. Otherwise the prime number theorem in the form θ(t)=Σ_(p≤t) log p∼t gives

    θ(Q(c)−1)−θ(ceil(10n²)−1) ≤ log P(c) ≤ (n+1)log(c+n).

This implies Q(c)≤(n+1+o(1))log c. If Q(c) stays bounded along a sequence the claimed asymptotic upper bound also holds. Conversely choose c=lcm(1,…,H). Every rational of reduced denominator q≤H satisfies c≡0 modq, so its phases equal the base AP phases and cannot be strictly good. Thus Q(c)>H. By the other prime number theorem form log lcm(1,…,H)=ψ(H)∼H, this gives limsup ratio≥1.

The structural coefficient norm is not an increasing pointwise obstruction: take c≡1 mod(n+2), where t=1/(n+2) is strictly good. The previous exact short-clock theorem proves Q(c)=n+2 for these translates, whereas the augmentation-coupled relation tariff grows with c. The correct missing register is the actual short-denominator residues.

## Scope

The [augmentation tariff](https://github.com/eliottcassidy2000/each-problem/commit/37764a1488a60979691fa60b3e1718abcac855e3) describes the shortest signed relation with nonzero augmentation, not the smallest strict rational time. The [Mirsky–Newman residue bound archive](https://github.com/eliottcassidy2000/math/commit/41d4f00a354370f10a9572df970aeeee8ae3285a) motivates the actual CRT prime-product carrier; the present logarithmic upper bound uses the proved gate. We have not determined the exact limsup constant or classified all composite denominators. No general LRC claim.
