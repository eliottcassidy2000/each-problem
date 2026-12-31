# Tournament automorphism orbit tariff and marked Hamilton-path actions

## Theorem
Let T be a finite tournament, H(T) its number of directed Hamilton paths, and g an automorphism with nontrivial vertex-orbit lengths l_1,...,l_r. Then all l_i are odd, and
```
H(T) >= product_i [l_i phi(l_i)/2].
```
In particular if a prime p divides |Aut(T)|, and an order-p automorphism has r nontrivial orbits, H(T)>=[p(p−1)/2]^r. If H(T)=p is prime at least 5, T is rigid. If H(T)=7p with p>=17 prime, no automorphism of T has order p. This applies to every tournament realizing the classical Fermat primes 5,17,257,65537 and every realization of the last three 7F_i atoms, not just to a selected founder.

## Proof
1. A tournament cannot have an involutory nonidentity automorphism: an exchanged pair would have its arc reversed. By Cauchy's theorem its automorphism group has odd order; therefore all orbits of any g have odd length.
2. On an orbit of length l, label vertices by Z/l so g is translation. The induced tournament is a circulant with skew connection set S, exactly one of d,-d for each nonzero residue. In particular S contains phi(l)/2 units. For every such d and initial vertex a, the progression a,a+d,...,a+(l−1)d is a directed Hamilton path of the orbit. All are distinct.
3. **Stable two-path merge lemma.** Given two directed paths on disjoint vertex sets, compare their current heads; emit the one beating the other, and repeat, appending the remaining suffix when only one path remains. The emitted vertex beats both possible next heads (its own successor by the path property, the other head by choice), so the result is a directed path. This deterministic procedure preserves the internal order on each side. Iteration merges any bank of disjoint prescribed paths and singleton vertices to a Hamilton path of the whole tournament. It is injective as a map from the tuple of prescribed paths since the original tuple is recovered by taking subsequences on the named orbit sets. This yields the product lower bound.
4. Aut(T) acts freely on the Hamilton paths: an automorphism fixing an ordered spanning list fixes every vertex. Thus |Aut(T)| divides H(T). If H(T)=p>=5 and Aut(T) is nontrivial, Cauchy gives an order-p element; its orbit tariff is p(p−1)/2>p, contradiction. For H(T)=7p and p>=17 the same lower bound exceeds 7p.

For p=3 the tariff is 3, attained by the directed triangle, while p=5 has tariff 10 (the cyclic pentagon has 15 paths). We are not claiming sharpness for arbitrary p. More generally if H(T)<p(p−1)/2, any abstract free p-action on its Hamilton witness set **cannot** be induced by vertex automorphisms. This is independent of whether the abstract action comes from projective coordinates, mixed-radix ranks, or a marked prefix tree.

## Exact structural consequence for the Fermat/Chan–Pak bridge
The extreme reversed transitive tournament H=1+2^m has a path bank consisting of one exceptional path and the Boolean before-set register. At m=2^j and 1+2^m=p prime, its p-element witness bank can carry a regular projective torus action, but no such order-p action is an actual vertex symmetry for p>=5 (including any alternate founder with H=p). On the classical H=7F_i witnesses with F_i>=17, a projective F_i-cycle again cannot lift to vertex automorphisms. It can only be an operation on witnesses, path coordinates, or a richer marked structure. In contrast, nontrivial tournament automorphism cycles themselves force many independent orbit paths, with the stable merge serving as the higher-order compositional principle.

The comparison does not prove any new Fermat prime or Chan–Pak existence. The already constructed witnesses and the affine Collatz residue clock are recorded at https://github.com/eliottcassidy2000/each-problem/commit/1f3ef21d2ed2e12a6bee132c8f58252fd8eb28aa.

## Archive cross-index
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): preserve the endpoint mark when merging.
- [Cyclic orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): distinguish vertex orbits and witness orbits.
- [Rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): path rank data on rigid founders need an intrinsic marked chart, not cardinality alone.

The stable merge is a deterministic path-shuffle on named chains, not an assertion that all linear extensions of their union are legal. Directed word prefix posets, Boolean subset posets, and orbit-path banks have a common retained-mark principle, but their geometric and arithmetic dynamics differ.
