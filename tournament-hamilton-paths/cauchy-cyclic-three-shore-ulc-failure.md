# Strong three-shore family violates ULC at every multiple of three ≥9

Chronological transfer 1507, Oracle May19 S1 [source](https://github.com/eliottcassidy2000/math/commit/c3e4ff1c3e239caa25e5d61e4e2eded5d050abcd). The Turán first-index inequality is correct, but the archival order-nine real-rootedness and second ULC census misses an explicit strong family. This gives an infinite *growing strong* counterexample, not transitive padding.

Let T_m be the cyclic lexicographic blowup C3[Tr_m,Tr_m,Tr_m] of three transitive m-vertex shores A,B,C, with all cross arcs A→B→C→A. Let I_m(t)=Σ α_j t^j be its odd-cycle conflict independence polynomial. Degree exactly m (perfect mixed triangle packs).

## Exact species

For a chosen set with a,b,c positive vertices on the three shores, a directed cycle uses r cyclic rounds of nonempty shore runs for some r≥1. Each run is in ascending local transitive order. The number of ordered partitions of the named shore into r nonempty runs is r! S(a,r), with S the Stirling number of the second kind. Divide the product over three shores by r, the cyclic choice of starting A-run. Therefore the number of individual cycles on the selected support is
```
C(a,b,c)=Σ_{r=1..min(a,b,c)} (r!)³ S(a,r) S(b,r) S(c,r)/r.
```
Restricting to a+b+c odd enumerates precisely odd cycles. The multivariate exponential generating function for all cycles is -log(1−Q), Q=(e^x−1)(e^y−1)(e^z−1). Its odd-total-degree part is C_odd=(log(1−Q(−x,−y,−z))−log(1−Q(x,y,z)))/2. Since selected cycles are disjoint, unused sites are independent singletons, and the literal extraction is
```
I_m(t) = (m!)³ [x^m y^m z^m] exp(x+y+z+t C_odd(x,y,z)).
```

## Three highest coefficients

Write P=(m!)², (m)_r=m(m−1)…(m−r+1). Perfect mixed triangles give α_m=P. At one below maximum, either every selected cycle is a triangle (one unused site per shore) or one pentagon of shore sizes (2,2,1), with the other m−2 cycles triangles. Counting named sets gives
```
α_(m−1)/P = m + 3m(m−1)/4 = m(3m+1)/4.
```
At two below maximum, normalize by P and let r be number of nontriangle cycles; at most three such cycles because each consumes at least two excess vertices. Each has type (a,b,c) of odd total size 5..9 and weight C(a,b,c)/(a!b!c!). After choosing the r special cycles, the m−2−r mixed triangles consume that many sites of each shore, leaving residuals u_A=2+r−Σa, u_B=2+r−Σb,u_C=2+r−Σc. For nonnegative residuals the normalized contribution for an ordered list of special cycle types is
```
(m)_(2+r) × Π C(a,b,c)/(a!b!c!) / (r! u_A!u_B!u_C!).
```
Summing the finite universal type list for r=0,1,2,3 gives respectively 1/8,649/216,473/576,31/864 for the scalar coefficient of (m)_(2+r). Exact rational arithmetic replay: the only input loop is 1≤a,b,c≤5, total length odd in [5,9], with the above Stirling count; enumerate ordered r-tuples, reject any negative residual, sum indicated fractions. Thus
```
α_(m−2)/P = (m)_2/8 + 649(m)_3/216 + 473(m)_4/576 + 31(m)_5/864.
```
For m<2+r interpret falling factorial as zero (the corresponding term cannot occur).

ULC at index m−1 for degree m would demand α_(m−1)^2 ≥ 2m α_(m−2) α_m/(m−1). Put h=m−3≥0. Substitution and cancellation give
```
[2m α_(m−2) α_m/(m−1) − α_(m−1)^2]/P²
   = m² (124h³+1866h²+6618h+16)/1728 > 0.
```
Every m≥3 therefore violates this Newton inequality and the polynomial cannot be real-rooted. At m=3, direct DFS cycle enumeration and disjoint cycle packing give (α_0,α_1,α_2,α_3)=(1,676,270,36); gap 108. This is an order-nine explicit failure. Replacing 0,1,2,3 of the transitive 3-blocks by directed triangles gives respectively (1,676,270,36), (1,727,270,36), (1,794,271,36), (1,885,273,37); all four violate ULC at index2. The first possible order for this index is nine (degree at most two below nine); arbitrary-graph ULC at index1 for degree≥2 is the archived Turán law and is unaffected.

## Scope and archived links

The strong family is not a statement about all orders or all indices. It corrects the old finite real-rootedness/ULC claim, not the valid first-index Turán theorem. The all-degree cycle EGF makes the tails accessible without calling roots or floating point.

Three historical lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) keeps logarithmic connected cycles distinct from their exponential pack; [literal overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) distinguishes closed walks from named simple cycle objects; [first-return run isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests the named shore runs before summing. The peer's [small clique conflict classification](https://github.com/eliottcassidy2000/each-problem/commit/fb61010fdd5b69da5df3f31335a0f4431eb8c006) addresses a different clique restriction; here the degree cap is independent sets of the conflict graph, i.e. physical pack count.
