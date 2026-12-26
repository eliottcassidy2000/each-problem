# Sedenion zero rectangles: 6-plane cone, 4-by-2 mutual annihilators, seven hexagons

Transfer 861/5413, index597, [Opus March 16 S90ee](https://github.com/eliottcassidy2000/math/commit/35abc80955cfd7ae41f5b200c352114bdc92afe7). The metadata title relates 15 imaginary basis directions, loss of division, and Bott 8. The real Cayley-Dickson tower continues after dimension 16, and the one-variable scalar formal group does not die there. We investigate the literal zero-product relation as a marked bilinear geometry.

Use S=O⊕O with standard multiplication (a,b)(c,d)=(ac−bar(d)b, da+b bar(c)). The [previous complete cone and annihilator formula](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md) proves: a nonzero zero divisor has both halves pure imaginary, equal length and orthogonal, and its annihilator has real dimension four. See also [Reggiani's geometry](https://arxiv.org/abs/2411.18881) for the Stiefel/G2 descriptions and [Biss–Dugger–Isaksen](https://arxiv.org/abs/math/0511691) for annihilator dimensions. The following is a scoped linear-subspace and simultaneous-annihilator calculation, not a literature-priority claim.

## 1. Maximal linear subspace of the cone

A real linear space W all of whose nonzero elements are zero divisors has dimension at most six. Equality holds exactly for
```
W = { (a,Ja) : a in U },
```
where U is a six-dimensional hyperplane in Im O=R^7 and J is an orthogonal complex structure on U.

Proof. First projection is injective by the equal-length condition, so write W as a graph of an isometry A:U→R^7 with <a,Aa>=0 for all a. If U has dimension seven, A is skew by polarization and orthogonal by equal lengths. A real skew matrix of odd dimension cannot be invertible. Thus dim U<=6. At dimension six use a unit normal n and split A=J+n b^T. Polarization makes J:U→U skew. The isometry equation is J^T J=I−bb^T. If b≠0 its eigenvalue 1 has odd multiplicity five, impossible for a nonzero eigenvalue of the squared norm of a real skew matrix (skew blocks occur in pairs). Thus b=0 and J^2=−I. Conversely any such J gives equal lengths and orthogonality, hence is a six-plane in the zero cone.

With six coordinate axes in U and signed-coordinate J, this yields exactly 7*(5*3*1)*2^3=840 different six-planes: omit one of seven axes, pair the six remaining axes, select the sign on each of three pairs. None of these planes has a common nonzero annihilator. Indeed a single annihilator y would be a zero divisor whose opposite annihilator would contain all six dimensions, contradicting the exact dimension-four law. This is a first distinction between 'every element singular' and 'one shared null witness'.

## 2. Complete simultaneous annihilator law inside one annihilator

Fix a zero divisor x=(a,b), normalize a,b to unit orthogonal imaginary octonions, and let H=span{1,a,b,k=ab}. Choose a unit ell perpendicular to H. The known annihilator formula in this convention is
```
Y=Ann_R(x)={ y(u)=(u ell, -(u k) ell) : u in H }.
```
For any nonzero real subspace U of H, ask for all z killing y(u) for every u in U. The answer is
```
dim Ann_L(y(U)) = 4, if dim U=1;
                    4, if dim U=2 and U is a right-C_k complex line;
                    2, otherwise (dim U=2,3,4).
```
Here right-C_k means U=u0 span_R{1,k} for a nonzero quaternion u0. The fixed common two-plane, present in all cases, is
```
P_x={ (a0,k a0) : a0 in span_R{a,b} } = span_R{(a,b),(b,-a)}.
```

**Derivation.** Write a candidate z=(a0+a1 ell, b0+b1 ell), all a_i,b_i in H. Quaternion splitting of the two octonion coordinates in z*y(u)=0 gives the high-part equations
```
a0=k bar(b0),    b0=-k bar(a0)
```
for every nonzero u. Their solution is exactly the two-plane P_x in the base block: a0=k a0 k, so a0 lies in span{a,b}. The low-part equations are
```
bar(u) a1 = bar(b1) u k,
bar(a1) u k = -bar(u)b1.
```
Conjugating the first and comparing with the second gives k bar(u)b1 k=bar(u)b1, i.e. bar(u)b1 lies in the two-plane span{a,b}. If b1!=0 the map u↦bar(u)b1 is an invertible real linear map of H, so dim U<=2. Thus for dim U>=3 the high block contributes zero.

Choose a unit u0 in U and simultaneously replace u by u0 v, a1 by u0 a1', b1 by u0 b1'. The reduced space contains 1. At v=1 the equations force b1' in span{a,b} and a1'=bar(b1') k; any such b1' works for a one-dimensional input. If dim U=2, take an independent v=s+t with t pure. The first equation then requires bar(v)b1'=b1'v, forcing t perpendicular to b1'. The second requires bar(v)b1' in span{a,b}; hence the cross product t*b1' has no k-component. For nonzero b1' both conditions force t parallel to k. Therefore the reduced two-space is exactly span{1,k}. In that case every b1' in span{a,b} works, giving the additional two dimensions. Otherwise b1'=0. This proves the complete small-dimensional classification, with no generic-position assumption.

## 3. All maximal zero rectangles

Call (L,R) a zero rectangle if L,R are nonzero real linear subspaces and every product L*R is zero. Choosing x in L identifies R with a subspace y(U) above. Each factor has dimension at most four. If dim R>=3, dim L<=2. If dim R=2, the preceding classification applies. Every inclusion-maximal rectangle (allowing enlargement of either side) has dimensions **(2,4) or (4,2)**, and both exist. In particular max(dim L * dim R)=8 and max(dim L+dim R)=6. There is no 3-by-3 zero rectangle.

To see maximality, take L to be the complete annihilator of R and R the complete annihilator of L. Products of two zero-divisor elements are symmetric at zero because both are pure and conjugation reverses products. In the fixed-x chart, if R has dimension 3 or 4, then L=P_x, which annihilates all of Y; maximality gives R=Y (dimension4). If dim R=2 and its parameter plane is not a complex line, L=P_x again admits enlargement to Y. If its parameter plane is a complex line, L has dimension4 and therefore R is exactly its common two-plane. If dim R=1, the opposite full annihilator has dimension4 and its common annihilator has dimension2, so R was not maximal. This also proves that the double-annihilator of a nonzero singular element is exactly the two-plane P_x, and the next closure returns Y. The ambient six-plane result of section1 is a different notion from this bilinear zero-rectangle rank.

## 4. A literal finite 42-object graph with seven hexagons

Now restrict x to a line generated by (e_a,s e_b) with distinct a,b in {1,...,7}, s=+/-1, in the standard basis of O. There are 84 such unoriented real lines (fix first coefficient +1). Pair each with its double-annihilator companion (e_b,-s e_a); this produces exactly 42 distinct two-planes. Join two planes iff they multiply identically to zero, i.e. one lies in the four-dimensional annihilator of the other. This graph is **seven disjoint C6 cycles**, not a tournament.

Proof. The label c=a xor b is fixed under the companion pairing. For fixed nonzero c there are three unordered pairs {a,a xor c} among the six nonzero indices other than c, each with two sign-plane choices: six vertices. For x supported on one such pair, its quaternion subalgebra has basis indices {0,a,b,c}. Its annihilator Y is spanned by four signed sparse vectors with first index d outside these four and second index d xor c (the sign fixed by the zero equation). These come in two companion pairs, hence give exactly two neighboring double-annihilator two-planes, both with label c, one on each of the other unordered pairs. No other neighbor can exist because all of Y was determined. The graph is simple and two-regular.

It has no triangle. The two distinct coordinate complex lines inside Y have representatives y(u),y(v) with u,v quaternion coordinate units and w=bar(u)v in span{a,b} (they are in distinct right-C_k coordinate lines). The first component of y(u)y(v) is -bar(w)+k w k=2w!=0. Thus the two neighbors of any vertex are not joined. A simple two-regular graph on six vertices without triangles is a six-cycle. Each label hence contributes one C6. This is a graph of *closed annihilator planes*, not the classical assessor graph with a different vertex definition; the equality of their numerical object count is not an identification.

Exact replay: the 84 sparse lines and their four sparse annihilator generators give 1,260 nonempty coordinate subspace tests. Common-left dimensions (input dimension:output dimension) have counts 1:4 ->336, 2:2 ->336, 2:4 ->168, 3:2 ->336, 4:2 ->84, by exact sign multiplication and modular unit-prime rank; the real upper/lower bounds come from the proof above. Separately compute every two-plane pair product (each four bilinear basis products) and the exact graph: all 42 vertices have degree2 and their component sizes are [6,6,6,6,6,6,6].

## Archive bridges and scope

- [PG(3,2) sign tournament and two-term zero-divisor criterion](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/kps_s23_flip_spin_kernels_20261111/scripts/cd_signs.py) supplies the named XOR address; the new graph retains double-annihilator planes instead of just individual pairs.
- [Integral two-support spectrum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/cayley_dickson_integral_20261030/README.md) separates primitive two-support cancellations from arbitrary supports; here several cancellations need simultaneous shared-annihilator tests.
- [Octonionic orientation compression](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/shannon-su2-wilson-orientation-octonionic-compression-nine-slots.md) distinguishes a cross-product norm from an abstract geometry. Our six-plane cone classification permits arbitrary orthogonal complex structures while a shared annihilator imposes the smaller four-by-two structure.
- The [Steiner coset-emission tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798318971957389) similarly keeps the actual seven orbit labels and incidence instead of only a marginal count. Here the seven six-cycles arise from the same seven nonzero Fano addresses, not from a Steiner triple packing theorem.

Neither the formal group nor scalar powers terminate at dimension 16; the precise loss is cancellation of a bilinear product. Nothing here proves a forbidden Hamilton value, Pollock's conjectures, or a sixth-Fermat-prime exclusion.
