# S196 continuation: prime-cube rigidity and higher-power regular-orbit bounds

**Proved:** every tournament with H=p³ for prime p>=5 is rigid. More generally a prime-order automorphism forces a large weighted bank of pairwise disjoint triangles, giving an all-order growth obstruction for prime-power symmetry. The H=p and p² theorems, free path action, and orbit masses are inherited from S196, not re-claimed.

Source: [S196 Hamilton-path orbit mass and rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md), especially its Lemmas 3 and 4, Theorems 5 and 8, and small 5/7/11 orbit bank. We use the positivity of inherited Grinberg–Stanley odd-cycle collection formula THM-002. Note also that S196 already contains the normalized distinguished-path orbit mass identity used in our earlier S81 note; the latter's graded factorial divisibility and class-parity selector are separate refinements, not a new claim to that mass.

## 1. The disjoint-triangle enhancement

Let R be a regular tournament on p odd vertices. Its total directed triangle count is t=p(p²−1)/24 as in S196. In fact every vertex lies in exactly v=(p²−1)/8 triangles: put k=(p−1)/2 and let O,I be its out- and in-neighbor sets. Each triangle through the vertex uses an O->I arc. Summing outdegrees in O gives k², subtracting its k(k−1)/2 internal arcs and noting that O has no outgoing arc to the root gives k(k+1)/2=v.

After choosing j disjoint triangles, at most 3j v triangles meet their vertices (an upper bound allowing overcount). Hence the number of unordered collections of r disjoint triangles is at least
```
(1/r!) product_(j=0)^(r-1) (t-3j v),    whenever 9(r-1)<p.
```
Each such collection contributes 2^r to H by OCF. Thus if p divides |Aut(T)|, Cauchy's theorem produces a p-cycle orbit inducing a regular tournament R, and induced monotonicity implies
```
H(T) >= 1 + sum_(r=1)^s (2^r/r!) product_(j=0)^(r-1)(t-3j v)
```
for any s with 9(s−1)<p. This strengthens the single-triangle symmetry threshold from S196. At fixed r, the r-th term is of order p^(3r). Taking s=floor(p/9) for large p, it yields log H(T) >= (2p/9)log p-O(p), since t-3jv=3v(p/9-j), the product of descending p/9-j is at least s!, and 2^s product(3v) / s! >= (6v)^s. In particular prime-power H=p^a forces rigidity for a below (2/9-o(1))p as p tends to infinity. This is a sufficient exclusion bound, not a matching asymptotic for circulant counts.

## 2. Cube rigidity

Assume H(T)=p³, p>=5 prime, and a nontrivial automorphism exists. Free action on named Hamilton words implies |Aut(T)| divides p³; therefore it contains an element of order p. We exclude the possibilities:

- **p>=13.** Use r=2 in the new bound. The first two triangle layers give H(T)>=1+2t+2t(t−3v)>p³. For the strict inequality, the ratio of the pair contribution alone to p³ equals (p−9)(p²−1)²/(288 p²), strictly increasing for p>=13 and already greater than one at p=13.
- **p=11.** The complete S196 circulant bank has minimum H(R)=92411>1331.
- **p=7.** The induced orbit has H=175 or189. Two distinct seven-cycle orbits force H>=175²>343 by the inherited disjoint-core product bound. Thus there is exactly one such orbit M, and all other vertices are fixed by the selected element. M is a module. If it is a whole SCC, its H divides H(T)=343, impossible. Otherwise its containing strong component has a cyclic pair extension M->a->b->M (S196 Lemma 7/S195 module hull). This induced subgraph has H=3H(M)+F2(M)>=3*175>343.
- **p=5.** The sole orbit type has H=15 and F2=90, the latter verified on all four circulant step sets by exact subset DP with an ordered cover split. Two disjoint orbits give H>=225>125, so again one orbit M, a module. If its SCC is M then 15 divides125, impossible. Otherwise a cyclic pair extension gives H>=3*15+90=135>125.

All possibilities fail. Hence Aut(T)=1. This covers weak as well as strong ambient tournaments, arbitrary order, and is conditional only on the inherited exact OCF identity.

## 3. Consequences for A000568 and scope

Every witness with H=p,p²,or p³ (p>=5) lies in the rigid A000568 stratum, so its labeled coefficient equals n! times its exact class multiplicity. This is stronger than S81's general factorial divisor n!/gcd(n!,H) at these values. It neither supplies witnesses for the powers nor gives an explicit enumeration of A000568 without computing orbit types. No assertion for p=3 is made (C3 is an immediate counterexample); no all-prime fourth-power theorem is claimed.

## 4. Exact small-orbit control

For p=5,7,11 every circulant orientation was enumerated by selecting one step from each pair {i,-i}. For each choice, forward endpoint DP gave H on every vertex subset. Then F2=sum_{nonempty proper A} H(A)H(complement). Exact frequency table:

```
p=5:  H/F2 15/90 (4)
p=7:  175/1638 (6), 189/1638 (2)
p=11: 92411/1571526 (10), 93027/1574958 (10),
      93467/1577598 (10), 95095/1586310 (2).
```
These 44 step sets (4+8+32) reproduce the inherited H bank and supply the p=5 full-pair constant. The all-order triangle-packing inequality is independent of finite checks.

Connections: S196's regular triangle count and prime-square module obstruction, S195's strong-core ear minimum, and S194's disjoint physical core endpoint product. S193's ancestral stabilizer valuation and the peer S142 two-moving-7-orbit threshold highlight the opposite perspective: symmetry consumes a physical collection budget before the arithmetic count is chosen. Our new triangle-packing bank is a lower bound on the actual orbit count, not a universal bridge from symmetry to prime existence.

**Historical priority correction (S197 read):** [S197 PRIME_CUBES.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md) already proves prime-cube rigidity, via Busch's strong-order lower bound plus finite p=11,13 circulant banks and the same p=5,7 module arguments. The present note independently replaces the p>=13 part by elementary disjoint-triangle counting, and extends it to the higher-power bound. The cube rigidity statement itself is inherited, and is not a new result of this continuation.
