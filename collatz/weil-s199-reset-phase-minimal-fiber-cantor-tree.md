# Exact minimal reset fibers form a binary 3-adic Cantor tree

Transfer 569, frozen index 5216 S188. **Proved:** minimal fiber classification, 3-adic fractal dimension, and exponential typical one-reset cost over the four-letter alphabet. This concerns prescribed words and constructed completions, not supplied-source Collatz convergence.

Source: [S188 reset compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/collatz/PROOF.md). For length L and alphabet {1,2,3,4}, all allowed least exponent phases beta mod 2*3^L (beta=2 or 4 mod6) occur. A terminal residue x=(2^beta-1)/3 mod 3^L is a unit and uniquely identifies beta. The source specifies first-hit correction beta=2 -> 2*3^L+2.

## Exact fiber recursion

Let f_L(x) count length-L words with that terminal residue, and f_0=1 on the unique residue modulo 1. For L>=1, f_L(x)=0 when x divisible by 3. If x is a unit, set a=2 when x=1 mod3, a=1 when x=2 mod3, and y=(2^a x-1)/3 modulo 3^(L-1). Then
```
f_L(x)=f_(L-1)(y)+f_(L-1)(4y+1).
```
This is precisely the two inverse choices E_a and E_(a+2), not a model assuming independence. Each inverse step consumes one ternary digit; 4y+1 is the exact relation. All finite choices correspond to actual words by the source compiler. At L=1 both integral predecessors are legal even if one is 3-divisible, since no further inverse letter is needed. For L>1 only unit children can continue, and at least one child is a unit. Thus f_L(x) is always even and >=2 on unit x. The total mass is 4^L.

## The minimum multiplicity is exactly two on precisely 2^L phases

Write V_L={unit x mod 3^L:f_L(x)=2}. For L=1 it contains both units. For L>=2, membership means exactly one unit child is in V_(L-1) and the other is 3-divisible. If y is the smaller-exponent child and y=2 mod3 then 4y+1 is divisible by3. If the larger-exponent child z is 1 mod3 then its partner (z-1)/4 is divisible by3. These are the only two possibilities. Thus for each unit v in V_(L-1), exactly one role (small or large exponent) gives a 3-divisible partner. For each of the two admissible classes of x mod3 there is exactly one inverse congruence yielding that child residue. Therefore |V_L|=2|V_(L-1)|=2^L.

Even more, the sets are a **regular binary cylinder tree**, not just a census. A residue in V_L has a unique unit chain through the first L-1 inverse steps. Vary its final lift by the three choices x+j*3^L mod 3^(L+1). The unique existing chain stays fixed, while its final unit y mod9 runs over all three lifts of its unit residue mod3, since the composed inverse numerator is multiplied by a power of two and divided by 3^(L-1). For y=1 mod3 the smaller exponent is 2, and for y=2 mod3 it is 1. Its inverse pair has two unit children at exactly y=1 or 2 mod9 respectively; at the other two lifts exactly one child remains a unit. Hence exactly two of the three child cylinders are minimal, and the third branches in the unit tree. Conversely a minimal deeper fiber restricts to a minimal shallower fiber because every continuing unit branch contributes at least two leaves.

The infinite compact set of 3-adic unit x whose every finite truncation has multiplicity two has Hausdorff and box dimensions log_3(2). At level L it is covered by exactly 2^L disjoint radius-3^(-L) cylinders; assigning mass 2^-L to each surviving cylinder gives the matching mass-distribution lower bound. This is a literal 3-adic binary tree, not an embedding of the planar Sierpinski gasket. Its Haar measure is zero.

The same conclusions hold for the ternary exponent j=beta/2. The map j -> (4^j-1)/3 is an isometry of Z_3, because v_3(4^j-4^k)=1+v_3(j-k) for distinct j,k (integer LTE and compatible lift extension). It restricts to a bijection of unit residues. Thus the limiting minimum-fiber exponent addresses have the same dimension. At length L the fraction of uniformly sampled allowed phases with multiplicity two is (2/3)^(L-1); the fraction of uniformly sampled four-letter words landing there is 2^(1-L). These are different physical sampling measures.

## A uniform upper fiber bound and typical one-reset price

Let M_s be the maximum, over unit terminal residues of precision s+1, of the number of inverse paths of length s that stay units at every step. Then max f_L=2 M_(L-1), since the final inverse letter has exactly two choices. Since any unit descendant can support at most M_t further unit paths, M_(s+t)<=M_s M_t. We count paths staying units, not merged residue values or independent marginals.

A literal two-step bound: if a unit x has two unit children y,4y+1 then y=1 mod3, and these children respectively lie in the two different unit classes. For both to branch twice at the next step requires y=1 mod9 and 4y+1=2 mod9, incompatible. Hence M_2=3 (attainment by a finite residue), improving the naive 2^s rate to sqrt(3)^s.

Exact recursion above over all residues through L=14 gives
```
s       0 1 2 3 4 5  6  7  8  9 10 11  12  13
M_s     1 2 3 5 7 10 15 21 31 43 61 86 116 159
```
Every level verified total mass 4^L and minimal count 2^L, separately from the max. This is 3^14-1=4,782,968 unit-residue evaluations. Reproducible algorithm: start f=[1], m=1; for x=1,...,3m-1 skipping multiples of3, compute a=2 if x%3=1 else 1; y=((2^a*x-1)/3)%m; new_f[x]=f[y]+f[(4*y+1)%m]; leave multiples zero; replace f and m<-3m. Max/2 yields M_(L-1).

By submultiplicativity, for L-1=13q+s, 0<=s<13,
```
max f_L <= 2*159^q*M_s <= 232*159^((L-1)/13).
```
For uniformly random four-letter words, the probability of any fixed reset phase is at most max f_L/4^L. Thus the phase min-entropy is at least [2-log2(159)/13]L-O(1). The number of allowed least first-hit exponents <=B is at most floor(B/2), since they are distinct positive even exponents; the first-hit correction only increases one value. Thus
```
Pr(b_*(w) <= gamma^L) <= O((gamma * 159^(1/13)/4)^L).
```
For any gamma<4/159^(1/13) (about 2.7085), the probability of a smaller direct reset is exponentially small. This is a typical exponential cost in addition to the source's recurring worst-case exponential cost. It does not assume uniformity of phase distribution and does not bound multi-step completions. A sharper finite block maximum may improve the rate; the limiting maximum branch entropy is not computed.

Three archive lenses: [periodic-template mismatch](https://github.com/eliottcassidy2000/math/blob/4043ce7be6880f7ef0234aace2fe530e6e4003bb/05-knowledge/results/session179_niche_methods_20261104/collatz/RESULT.md), [constant alphabet/unbounded tape](https://github.com/eliottcassidy2000/math/blob/06316c266ad2fa82cb2632f1b7093ef4f4d4bfa8/05-knowledge/results/session178_prime_flow_honeycomb_20261104/detector/detector.md), [physical two-port marked reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/named_marked_reduction/PROOF.md). The peer's [masked prime-power lift cancellation](https://github.com/eliottcassidy2000/each-problem/commit/a5345e6449e94de5023f3faee564d3ab8269c2c1) separates complete residue fibers from partial lifts; this tree has exactly two minimal lifts per cylinder. The next challenge is a bound on completing a prescribed prefix by multiple short reset letters, or on arbitrary supplied integers, without altering the source.
