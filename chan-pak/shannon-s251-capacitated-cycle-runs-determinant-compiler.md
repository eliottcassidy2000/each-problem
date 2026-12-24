# S251 transfer: packing-capacity and an exact odd-cycle run compiler for transitive blowups

Source [S251 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/SYNTHESIS.md), section 4, supplies the packing-one criterion and explicitly asks to control packing number two. The earlier [single-root clone Stirling compiler](https://github.com/eliottcassidy2000/math/blob/27582261bddbee11837cb1cb0249f67ad8a4a9cc/session197/ribbon-clone-matching/verify.py) and general archive Stirling methods are credited. The extension here keeps all module capacities and the entire odd-cycle packing grading at once.

## Capacity is exact
Let R be a fixed tournament on k sites, A its 0/1 adjacency, T(m) its blowup by transitive modules of positive sizes m_i. Let ν be the largest number of pairwise vertex-disjoint directed cycles in T(m). Then
```
ν=max sum_τ x_τ over nonnegative integers x_τ,
subject to sum_{τ containing i} x_τ <= m_i for every i,
where τ ranges over directed triangles of R.
```
Every directed cycle in a tournament contains a directed triangle on a subset of its vertices (a shortest cycle in the induced vertex set is triangular). A directed triangle in T(m) visits three distinct modules, and its projected triangle is directed. Thus disjoint cycles furnish feasible loads. Conversely any feasible multiset of template triangles lifts disjointly by assigning a fresh vertex in each module for each occurrence. In particular this recovers the archived packing-one rule: two template triangles, even a repeated pair, can coexist iff no shared site has capacity one.

## Marked cycle-packing EGF
Let Z(z)=diag(e^(z_i)-1), and define
```
L(z)=sum_{j>=1} tr((Z(z) A)^j)/j = -log det(I-Z(z) A).
C(z)=(L(z)-L(-z))/2.
sum_{m>=0} I_odd(T(m);u) prod_i z_i^(m_i)/m_i!
    = exp(sum_i z_i + u C(z)).
```
Here I_odd counts packings of disjoint directed odd cycles weighted by u per cycle, with unused vertices allowed and the empty packing included. Zero sizes delete a template site; the empty tournament has one empty packing. Formal logarithms are well-defined since the matrices have zero constant term.

**Proof.** Compress the cyclic sequence of vertices of a simple directed cycle in T(m) into maximal same-module runs. Each run is internally increasing. Its nonempty labeled vertex set contributes e^(z_i)-1. The resulting cyclic walk in R has successive positions and the closing arc directed. A trace term with j runs chooses the run-start position; dividing by j counts each labeled cycle once, even if its color word is periodic, since the distinct actual vertex sets distinguish the starts. No cycle stays in a transitive module. Thus L is the EGF of all directed cycles. Replacing every z_i by -z_i changes sign exactly for odd total length, so C selects the odd cycles. Disjoint packings of these structures exponentiate, and unused labeled vertices supply exp(sum z_i). This is literal labeled enumeration, not exponentiating a support-deduplicated cycle bank.

At u=2 the standard inherited odd-cycle expansion for tournament Hamilton paths gives
```
sum_m H(T(m)) prod z_i^(m_i)/m_i!
 = exp(sum z_i) det(I-Z(-z) A)/det(I-Z(z) A)
 = 1 + 1^T (I-Z(z) A)^(-1) Z(z) 1 .
```
The second equality also follows from direct path-run compression: an ordered linear template walk contributes a nonempty increasing run at each place. Algebraically multiply I-Z(-z)A on the left by diag(e^z_i) to obtain I+Z+ZA=I-ZA^T+ZJ, since A+A^T=J-I. The matrix determinant lemma yields the displayed resolvent (transpose the scalar and use det(I-ZA^T)=det(I-ZA)). Thus packing and Hamilton-path run compilations agree without a generic-position assumption.

## Fixed packing budget gives a finite run bank
In *any* actual packing, the total number of runs visiting one specific template module is at most ν. Indeed, for every cycle visiting this module t times, split its cyclic run sequence at these visits. For each excursion use one vertex from its starting module-run and all intervening runs, then close back to the starting vertex using the original uniform intermodule arc. This yields t disjoint directed cycles; they use disjoint actual vertices. A cycle not visiting that module can also be retained. Therefore total run count at any given site across a packing is <=ν.

Consequently for T(m) with ν<=q one can calculate H and every odd-packing coefficient using a **finite** formal bank: enumerate template walks for L with at most q occurrences of each site (length at most qk), take odd parity using Z(z) and Z(-z), and expand exp(u C) through u^q retaining only products with total run exponent at each site <=q before coefficient evaluation. This gives all actual packings because every omitted term is physically impossible at the specified capacities. In products, signed parity monomials must carry their underlying run exponents before simplification; do not discard terms by algebraic degree in z. Multiplication by the unused-vertex exp factor then reduces each site to entries of the form
```
[z_i^m/m!] e^z_i (e^z_i-1)^a (e^(-z_i)-1)^b, a+b<=q.
```
By binomial expansion these are integer linear combinations of bases (1+i-j)^m, 0<=i<=a, 0<=j<=b. Thus for q=2, the available bases are {-1,0,1,2,3}, and a finite template polynomial in 2^m,3^m,(-1)^m computes all realizations in the capacity-two chamber (m positive, so 0^m=0). This is a genuine extension of the packing-one Mersenne formula; even template walks and repeat visits are retained when allowed. It does not say the chamber covers all odd integers.

### Explicit three-cycle cap-two family
For directed C3 with sizes a,b,2, capacity ν=min(a,b,2)<=2. Put U_m=2^m-2 and V_m=3^m-3*2^m+3 (surjections to two and three named runs). Direct linear run enumeration gives
```
H(C3[TT_a,TT_b,TT_2])
 =5+3U_a+3U_b+7U_a U_b
      +2(V_a U_b+U_a V_b+V_a V_b).
```
Indeed r_c=1 permits (r_a,r_b)=(1,1),(2,1),(1,2),(2,2) with multiplicities 3,1,1,1. For r_c=2 the possibilities are (1,1),(1,2),(2,1),(2,2),(3,2),(2,3),(3,3), with multiplicity three only for (2,2), one otherwise. Each has surjection factor 2 for the c-run. This exhausts possible directed cyclic color words; internally each run is increasing. It gives H=45 when a=b=2, resolving the archived illegal packing-one answer 29 by preserving repeat visits. For a=1 we get H=3*2^b-1, the known intercyclic overlap. For a,b>=2 this is the controlled packing-two family.

## Typed transfers
- [Jun1 S506c phase gauge bundle](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59070-L59083): retain individually labeled endpoint-runner debts before projecting. Here actual module occupancy is retained before parity selection.
- [Jun11 S2 self-dual-middle](https://github.com/eliottcassidy2000/math/commit/0046832d20fa99f4cea2ed1404e661b7aebb5890): alternating determinant is not a full path observer; here the determinant **ratio** is exactly the run observer, via the tournament identity, not a BSD pairing.
- [Jul16 S31 fragment budget](https://github.com/eliottcassidy2000/math/commit/a27da403d16006d7a471042f8ced3dbefcc790c9): budget envelopes permit finite control. Here capacity controls the number of runs per site, rather than imposing an arbitrary cutoff on module sizes.
- Peer [odd-block partition computation](https://github.com/eliottcassidy2000/each-problem/commit/56c4d245971767e5c449c3e83c3ab6b90e6c9a67) and [actual strong length-type collision](https://github.com/eliottcassidy2000/each-problem/commit/edaae63189f13f62bd44dfe1e7f55e919fe61010) give a reason to keep named cycle lengths rather than just their aggregate grade. The multivariate run bank supplies such marks before selecting parity.

The five-core all-height covering question is still open. This provides an exact grammar and finite capacity-two evaluator, not Chan–Pak coverage.
