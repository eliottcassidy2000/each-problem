# Alternating multicut path covers: all-size weighted sigma identities

Archive index 79, [Opus S24](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99): column recurrence and sigma total transfer. Continue the [even-r squarefree transfer](https://github.com/eliottcassidy2000/each-problem/commit/048d8e61339e65d66ed5fa3d7cc5884a4d5b40aa).

For the full vertex board A=r(J−I)+S, use G=1ᵀX(I−SX)^−1 1, the skew path series. Its support cardinalities are all odd since reversal pairs cancel on even paths. The ordinary weighted nonempty path series P_r=1ᵀX(I−AX)^−1 1=G/(1−rG). A signed path of size j weighted by (-1)^(j−1) has generating series −P_r(−x)=G/(1+rG).

Let Q_{p,q}(W) count ordered covers by p+q nonempty paths of the full named set W, p with ordinary weights and q carrying (-1)^(size−1). The order of the sign labels is fixed; the signs may interleave. Squarefree multiplication enforces disjointness and gives
```
Q_{p,q}=[x_W] G^(p+q)/(1−rG)^p(1+rG)^q.
```
This is literal ordered covers, not cycles nor unordered packings. In particular the alternating cut bank with 2j paths has series G^(2j)/(1−r²G²)^j, and the coefficient at r^(2v) is binom(j+v−1,v)G^(2j+2v), all odd powers zero. Its full-board total vanishes for odd |W|. For |W| even, Q_{1,1}=Σ_{a≠b} M_ab and r Q_{1,1} equals the ordinary weighted Hamilton count, because the even-support part of P_r is rG²/(1−r²G²). This recovers the S24 sigma identity for every weighted ring, without dividing by r or induction on size. For odd |W| it gives Q_{1,1}=0 including char2, as a universal polynomial identity.

Unbalanced sign banks have the entire coefficient filter explicitly: [r^ell]Q_{p,q}=[x_W]G^(p+q+ell) times sum_{i=0..ell} (-1)^i binom(q+i−1,i)binom(p+ell−i−1,ell−i), with absent denominator factors interpreted as constant 1. For q=0 the inner coefficient is ordinary weak compositions. Thus balancing signs causes an exact combinatorial parity projection, not a probabilistic heuristic.

## Replay
For ten sampled weighted skew boards per order 2..7, compute P by explicit weighted path enumeration and its sign-adjusted array. Independently compute G from skew paths alone. Convolve P and the signed path array p and q times, and compare the G-based factorization for every p,q with 1<=p+q<=n. 1100 exact full-support comparisons.

## Connections
[Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps the actual cut site. [Three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) motivates marked cut descriptors. [Signed even-block correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) involves a different Walsh grammar. [Cauchy's signed spine overlap](https://github.com/eliottcassidy2000/each-problem/commit/22a8da0e99269a54913442adabff776f9711e4d8) separates consistent and inconsistent contacts; here the actual alternating cut signs produce exact cancellation.

Next: keep the two marked outer positions when promoting the cut bank; the present unmarked cut sum does not resolve position uniformity or mixed three-spine moment corrections.
