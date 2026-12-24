# Odd-cycle packing and weighted Hamilton paths: an exact tanh transform

Archive index 82, [Opus S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3), trace/forward-edge symmetry. This connects the previously derived [weighted path resolvent](https://github.com/eliottcassidy2000/each-problem/commit/68812cc1e8c8f225e7253de8a974740a2b234f56) to the ordinary odd-cycle formula (Grinberg–Stanley [primary source](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf)). It is a formal named-support identity, not a real-rootedness theorem.

Let A be a tournament, S=(A−Aᵀ)/2, A_r=r(J−I)+S. Work in the squarefree rational ring of named vertex variables. Define C=sum over named directed odd cycles of length>=3 of their support monomials, L=sum_i x_i+2C. The odd-cycle formula applied to EVERY induced subtournament says the series 1+P_{1/2}(x), with P the weighted nonempty path series, equals exp(L). Indeed choosing disjoint cycles carries weights 2 per cycle and every unused site may be a singleton. The exponential supplies each unordered pack exactly once.
By the skew path resolvent P_r=G/(1−rG), where G counts skew paths only. Therefore
```
G=2(exp(L)−1)/(exp(L)+1)=2 tanh(L/2),
P_r= 2 tanh(L/2)/(1−2r tanh(L/2)).
```
All powers are nilpotent finite series; tanh is formal. This gives the full weighted Hamilton polynomial by the named odd-cycle packing bank, and the inverse L=2 artanh(G/2) recovers each aggregate directed-odd-cycle support count from the entire marked skew path series (subtract the singleton layer and divide by 2). It does not distinguish individual directed cycles on the same support.

Let Q_d be the sum of 2^k over all odd-cycle packs of k cycles on q sites with defect d=q−k; the empty pack has d=0. Because every cycle length is odd, d is even. Then for fixed n
```
H_r = Σ_d Q_d (n−d)! [z^(n−d)] 2 tanh(z/2)/(1−2r tanh(z/2)).
```
The n−d factors are cycle blocks and singleton sites. For any j, the coefficient r^j is read by [z^(n−d)] of (2 tanh(z/2))^(j+1). Each component polynomial indexed by d has distinct leading r-degree n−d−1 and leading coefficient (n−d)!, so the weighted defect histogram Q_d is recovered from H_r by triangular inversion. This is NOT in general the ordinary independence polynomial counting just k: different (q,k) can have same q−k. It is finer than evaluating only H_{1/2}. A single scalar weighted series cannot be assumed to recover the full two-dimensional cycle pack census.

At r=0 the old signed trace is [x_W]G; at r=1/2 ordinary H is Σ_d Q_d. All terms carry r-parity n−1. The diagonal signed position trace is H_r at odd n and zero at even n by summing alternating positions across each path.

## Replay
20 sampled tournaments per n=3..8; enumerate all directed simple paths on named subsets (both skew and ordinary), and enumerate odd directed cycles once with least start. Independently verify exp(L)=1+P and G+G·P/2=P on every subset. 20,160 exact equalities; half-integer weights are exactly represented at these finite sizes.

## Connections
[Finite Fredholm log](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) motivates taking the formal logarithm before forgetting names. [Complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) retains cycle masks. [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) warns against identifying scalar evaluations. [Signed forward/reverse adjacency](https://github.com/eliottcassidy2000/each-problem/commit/22a8da0e99269a54913442adabff776f9711e4d8) is a parallel orientation-sensitive statistic.

Next: use the transform to read the first three coefficient corrections with no regression.
