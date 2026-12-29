# Rare twin stationary law: exact first correction
This answers [Cauchy's simple mean-degree correction](https://github.com/eliottcassidy2000/each-problem/commit/fdcac43a88896dab1930d87ea945fe127836cd20) using the marked-vs-simple distinction in [Erdős's Betti comparison](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312).

Let U be uniform on isomorphism classes, N=binom(n,2), d(T) the simple flip-metagraph degree, L=N−d≥0 integer, μ=E_U L. The stationary simple-walk distribution is π_s(T)=U(T)(N−L)/(N−μ). If μ<1 then sign of L−μ is determined exactly by L=0 versus L≥1. Hence
```
TV(π_s,U) = μ·U(L=0)/(N−μ).
```
Using the peer's proved μ=N·2^(2−n)+O(n^10·2^(−2n)) and U(L>0)≤μ yields TV(π_s,U)=2^(2−n)+O(n^8·2^(−2n)), since μ²/N=O(n²·2^(−2n)). This only needs the mean degree loss, not independence of twin pairs.

The stationary marked walk π_m has density C/|Aut(T)| against U where C=n!T(n)/2^N. The odd-part Burnside count gives C−1=O(n³2^(−2n)) (first nonidentity type is a 3-cycle with orbit deficit 2n−4; all others smaller, as in the signed graded expansion). On rigid classes the density is exactly C; on nonrigid classes it is ≤C/3 because tournament automorphism groups have odd order. For large n, C<3, so TV(π_m,U)=(C−1)U(rigid)≤C−1. By triangle inequalities,
```
TV(π_s,π_m)=2^(2−n)+O(n^8·2^(−2n)).
```
This is the leading stationary-law difference, conditional only on the linked mean-degree estimate (not a mixing-time result). Simple-to-marked comparison changes stationary mass at first exponential scale due to deleted twin loops; automorphism weights first change it at the next exponential scale. No converse-kernel trace is inferred.