# S307: sharp order-scale for a single tournament automorphism at fixed H

[Archive S307 symmetry budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/SYMMETRY_BUDGET.md) charges prime-power orbits by their constant-step Cayley Hamilton paths, giving an O(sqrt H) bound on one occupied orbit size. A simple partial-path extension count strengthens this to an elementary superexponential orbit tariff and yields a new sharp-order bound on the order of **any individual automorphism element**, including composite orders. The lower construction can be strong. No claim about the order of the full automorphism group at this scale.

## 1. Regular orbit path budget

Any vertex orbit of a single automorphism g is a cyclic transitive subtournament of odd size q=2d+1 (there is no nontrivial involution in a tournament automorphism group). In particular each vertex has outdegree d within its orbit. In a regular tournament on q vertices, greedily building a simple directed path of d+1 vertices has at least

    q·d·(d−1)···1 = q d!

possibilities: after i vertices there are at most i−1 used out-neighbors of the last vertex. For every fixed subset of d+1 vertices, the standard path insertion lemma extends each directed Hamilton ordering of that subset to a Hamilton path of the full orbit, injectively by restriction to that named subset. There are binom(q,d+1)=binom(q,d) subsets. Hence

    h_q = H(T[O]) ≥ q d! / binom(q,d).

This argument needs only regularity for the inequality. The cyclic action is free on the orbit's Hamilton paths, h_q divisible by q, and H is odd; additionally S307's constant-increment construction gives h_q/q≥φ(q)/2. Therefore define R(q) as the least positive odd integer ≥ max(φ(q)/2, d!/binom(q,d)). Then h_q≥q R(q). For example:

| actual orbit size q | old qφ(q)/2 | new qR(q) floor |
|--:|--:|--:|
|23|253|713|
|27|243|8397|
|31|465|134943|
|57|1026|1155983743526073|
|81|2187|311165427949490995326068211|
|125|6250|1303658457078891212395087155015349280302523615674375|

These are lower bounds, not exact minimum Hamilton counts. q=57 is an actual occupied cyclic orbit, not merely an element of order57 (which could also have separate 3- and 19-orbits). The regular orbit bound gives log R(q) ≥ (q/2)log q−O(q), by Stirling and binom(q,d)≤2^q. It is not asserted to be the best known general lower bound for regular tournaments.

## 2. General composite-order additive symmetry budget

Take the majority tournament on all cyclic orbits of g (fixed singleton orbits included); majority is well defined since both sizes are odd. Each majority relation gives at least (q+1)/2 allowed start choices into a target orbit of size q from any chosen previous-orbit endpoint, because the cyclic action is transitive on the preceding orbit and preserves the relation. Uniform starts within an orbit give at least R(q) internal Hamilton paths per start. A Hamilton path of the majority quotient thus lifts to at least

    H(T) ≥ ∏_(nontrivial orbits O) ((|O|+1)/2) R(|O|)

distinct full Hamilton paths. This works for arbitrary mixed odd sizes, not just one prime-power action. For every occupied q≥3, log(((q+1)/2)R(q)) is positive and asymptotically at least (q/2)log q−O(q). Hence there is an absolute c>0 with

    ∑_(nontrivial O) |O| log |O| ≤ c^(-1) log H(T).

In particular the largest orbit size is O(log H/loglog H) as H→∞, improving the archive's square-root-of-H scale. Likewise the maximal prime-power factor of the order of g has that bound, because it divides at least one orbit size. No uniform bound on total tournament size is implied; fixed singleton padding is still free.

## 3. The order of one automorphism is at most exp(O(sqrt log H)); sharp order

Write M=ord(g)=lcm_i q_i for the orbit sizes. For every prime p|M let Q_p=p^a be the exact prime-power part of M. Assign Q_p to one orbit whose length is divisible by it. For each fixed orbit of size q, assigned Q_p are distinct-prime factors, so

    Σ_(assigned Q_p) Q_p log Q_p ≤ q Σ log Q_p ≤ q log q.

Summing over orbits bounds Σ_p Q_p log Q_p ≤ c^(-1)log H.

Split log M=Σ_p log Q_p at Y≥2. For Q_p≤Y their sum is at most ψ(Y)=Σ_(p^j≤Y) log p=O(Y), by classical elementary Chebyshev bounds. For Q_p>Y the sum is ≤Y^(-1) Σ_p Q_p log Q_p=O(log H/Y). Taking Y=sqrt(log H) for large H gives

    log ord(g) = O(sqrt(log H(T))).

The **scale is sharp even for strong tournaments**, as follows. For each odd prime p≤X take one cyclic tournament on p vertices (for example permitted increments 1,...,(p−1)/2 mod p). Place those blocks in an ordinal spine together with two singleton ends. Add an apex which beats the first block and loses to the last; choose its remaining block incidences uniformly. The tournament is strong: every vertex can reach the last block and then apex, and the apex can reach the first block and then every vertex. The independent rotations preserve all incidences and their simultaneous product g has order ∏_(3≤p≤X) p. By Chebyshev, log ord(g)=Θ(X). The vertex count is at most 3+Xπ(X)=O(X²/log X), and H≤n!, so log H=O(X²). The upper theorem forces log H=Ω(X²) on this very family as well. Thus log ord(g)=Θ(sqrt(log H)) along an explicit family of strong tournaments. No delicate estimate of its actual H beyond the two proven bounds is required.

This establishes the sharp order of the *largest possible single automorphism order* in terms of the scalar count, in contrast to the much weaker trivial divisor bound ord(g)|H. It does not bound |Aut(T)| at this scale: independent actions of many same-prime modules can generate a large group while every element has small order. Nor does it imply a new count spectrum or the existence of arbitrary prime H.

## 4. Literal arithmetic floor control

```python
from math import factorial,comb,gcd
def R(q):
    d=(q-1)//2
    c=comb(q,d); r=(factorial(d)+c-1)//c
    phi=sum(gcd(i,q)==1 for i in range(1,q+1))
    r=max(r,phi//2)
    return r if r%2 else r+1
for q,h in [(23,713),(27,8397),(31,134943),(57,1155983743526073),
            (81,311165427949490995326068211),
            (125,1303658457078891212395087155015349280302523615674375)]:
    assert q*R(q)==h
```

## Retrieval connections

* S307 orbit fold distinguishes length tiers mod p; the new regular-orbit path budget prices their actual integer count, even across unrelated prime sizes.
* S303 exact normal-form fibres give Aut(core)×C3^j and constant H/Aut. This is the counterexample to conflating group size and maximal element order: many independent length-three rotations do not generate a single element of large order.
* S293 positive cyclotomic state cover and S289 ordinal pressure: the lcm can be large even when each factor comes from a separate local component; here the prime-power allocation and positive seed cost yield a Landau-type sqrt-log law.
* User's 27 versus 125 and degree57 Moore themes appear as concrete cyclic orbit sizes in the table; the proof makes no assertion about Moore graph existence. Hadamard's Mathieu-duad carry group likewise requires distinguishing kernel order from one actual phase element.
* S305 exact cap-three first descent and S306 memory law show a related resource-vs-scalar discipline, but no Collatz statement follows from this symmetry budget.

Open: stronger regular cyclic Hamilton lower bounds and sharp constants, full automorphism-group order versus H, and actual asymmetric prime targets. Chan–Pak and ordinary Collatz remain open.
