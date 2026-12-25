# A marked four-triangle norm carrier, and a prime-power family

The [nine-clock Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/a015a8c6116dfcdbc1fb835e13def61a2f63521e) gets its first pair (1,8) from jet ranks. Here the pair is visible on a literal chain, without any jet-rank table. Work in distinct-path homology. Let e_j be the edge from 0 of step j, and [a,b] the path (0,a,a+b) for which both step arcs and the middle face are allowed. In the cyclic transport ring R use convention
```
d e_j=t^j−1,       d[a,b]=e_a+t^a e_b−e_(a+b mod n).
```
All chains used below are allowed individual triangles, so forbidden rows cancel individually.

## Nine sites: four normalized triangle types

For steps {1,5,6,7}, set
```
W=(1+t^5)[7,7]+(1+t^5)(1+t^7)(t[1,5]+[1,6])−t²[5,5],
ν=1+t+⋯+t^8.
```
The faces telescope to dW=ν e₁. Indeed the [1,5] and [1,6] combination deletes the e₆ terms and replaces e₇ with t² e₅+(1+t)e₁. The remaining e₅ coefficient from [7,7] is t²(1+t⁵), canceled by the last term. The residual e₁ coefficient is (1+t⁵)(1+t⁷)(1+t)+t²; its nine monomials reduce to all nine residues exactly once. (Equivalently, in the intermediate expression before substituting d[5,5], the cancellation uses minus t² d[5,5].) Over characteristic three the norm ν=(t−1)^8, while d e₁=t−1. The three unwrapped triangles used to remove the other directions are [5,5], [1,5], [1,6]; the coefficient 1+t⁵ in the first is a unit, and the other pivots have coefficient −1. Thus after canceling units the first two nonzero scalar maps are ε and ε^8, not just divisible by those powers: d² forces the second image into Ann(ε)=(ν), and W attains its generator. The following ε/ε⁸ pairs at higher degrees remain the peer's result, not a consequence of this low-degree carrier alone.

## Every odd prime power n≥9

For n=p^a≥9, p odd, use the cyclic tournament with steps S={1}∪{s,s+1,…,n−2}, s=(n+1)/2. Its opposite step pairs are split once. Set ν=Σ_{j=0}^{n−1}t^j in F_p[t]/(t^n−1), so ν=(t−1)^(n−1). For each j∈S let [j]_t=1+⋯+t^(j−1). Cancel the s-edge via [s,s] (2s≡1 mod n, and 1+t^s is a unit), then successively cancel e_{j+1} via [1,j] for s≤j<n−2. The projected edge map to the surviving coordinate is
```
φ(e₁)=1,
φ(e_j)=[j]_t−ν/2    (s≤j≤n−2).
```
For j=s this follows from (1+t^s)[s]_t=[n+1]_t=1+ν and (1+t^s)ν=2ν. For higher j the recurrence is φ(e_{j+1})=1+tφ(e_j). The quotient differential is still ε, since ε annihilates ν.

Put b=n−2 and c=n−4, both allowed. Then 2b=n+c, so φ(d[b,b])=ν/2: the full lap contributes ν, while the three edge corrections give −ν/2. This uses actual positive steps, not two unrelated traces. One can keep an explicit chain rather than just the projected scalar. Define
```
L_j = t^(j−s)(1+t^s)^−1[s,s] − Σ_(i=s)^(j−1) t^(j−1−i)[1,i].
```
Then dL_j=e_j−φ(e_j)e₁ and d(2([b,b]−(1+t^b)L_b+L_c))=ν e₁. Thus this gives the complementary (1,n−1) pair for the first two maps in an infinite family, with H₀=F_p and H₁=0. It does not claim the whole minimal complex repeats these exponents or determine higher homology.
