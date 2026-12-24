# Transfer 555 — the strong minimum-triangle Hamilton stratum has an exact integer-break law

[S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) recognizes the partition defect but wrongly attributes it to extra interactions in the individual Fourier amplitudes. Those amplitudes remain exact, as shown by component contraction; the discrepancy is the aggregate count. Here use the physical interval partition rather than an extrapolated product, to resolve the [peer's all-order cut-chain minimum question](https://github.com/eliottcassidy2000/each-problem/commit/eea3f14ca075d640ed93c4db3d7a135b8e5beecc).

**Theorem.** Among strong n-vertex tournaments with exactly n-2 directed triangles, n>=3, the minimum number H of directed Hamilton paths is
```
H_min=3^t 5^s,
2t+3s=n-1, t in {0,1,2}.
```
The representation is unique for n>=3. This gives 3,5,9,15,25,45,75,125,225,375,... and proves the observed three-step multiplication by five for the entire stratum. This is not the unrestricted strong Hamilton minimum.

## Named cycle intervals and the repair transfer

Use the peer's characterization: every such tournament is a descending transitive order with exceptional ascending arcs on a chain i_0=0<i_1<...<i_q=n-1. Let l_j=i_j-i_(j-1)>0, sum l_j=n-1. For any directed cycle, its minimum-to-maximum visited cuts must each be crossed upward, and there is exactly one available upward arc per cut. Thus it contains the consecutive ascending chain portion from i_a to i_b, a<b. These upward arcs are one run (all intermediate chain vertices already occur in this run). It returns downwards through a decreasing subsequence of the non-chain sites inside that interval, which are its only remaining available vertices. Put h=b-a and s_ab=sum_(a<j<=b)(l_j-1). Odd length requires the number of selected descending intermediate vertices to have the same parity as h. A weight-two odd cycle therefore has aggregate weight
```
w(a,b)= 2^s_ab if s_ab>0;
        2 if s_ab=0 and h even;
        0 otherwise.
```
The direct reverse of a single ascending edge cannot occur: when h=1 the selected-return subset is odd and nonempty. Two cycles are disjoint exactly when their closed chain-index intervals are disjoint. The known H=I(2) odd-cycle-pack identity now gives the weighted interval independent-set sum. Writing F_j for the value on the first j chain vertices (including internal sites), F_0=F_1=1,
```
F_(j+1)=F_j+sum_(a=0)^(j-1) w(a,j) F_a.
```
Let b_j=2^(l_j-1). The interval weight is product b_j, with correction (-1)^(interval length) on intervals consisting exclusively of unit gaps. Let D_j be the sum of these signed corrections times F_a over the suffix of unit gaps ending at j, with D_0=0. Then D_j=0 for l_j>=2 and D_j=-F_(j-1)-D_(j-1) for a unit gap. The multiplicative part Q_j satisfies Q_j=b_j(Q_(j-1)+F_(j-1)); use F_j-F_(j-1)=Q_(j-1)+D_(j-1). Thus a three-coordinate transfer with state (x,y,e)=(F_(j+1),F_j,-D_j), initially (1,1,0), is
```
unit:  (2x-y+2e, x, y-e);
l>=2: ((1+b)x+b e, x,0), b=2^(l-1).
```
Throughout x>=y>=e>=0 (either update preserves these inequalities). This is exact for arbitrary positive chain gaps.

## Uncrossing unit gaps without raising H

For any suffix, the eventual value as a function of its incoming state is αx−βy+γe, with
```
α>=0, α>=β, 0<=γ<=2α, γ>=2β.
```
The terminal coefficients are (1,0,0). Prepending a unit changes them to (2α−β, α−γ,2α−γ); prepending a nonunit changes them to ((1+b)α−β,0,bα). Both preserve the four inequalities, as is checked directly. β need not be nonnegative.

Replace two adjacent units by gap two. The original two-update state minus the new one equals (0,d+2e,d+e), d=x-y>=0. The suffix difference is (γ−β)d+(γ−2β)e>=0. Thus the replacement never raises H. Repeat until units are isolated. If an isolated unit precedes a nonunit, its incoming e=0 (previous gap nonunit or initial state); the original two updates minus the merged gap l+1 state equal (d,d,0). The suffix difference is (α−β)d>=0. Thus merge it as well. A terminal remaining unit is handled by reversing the entire composition, which preserves H by simultaneous converse and reversed relabeling. Since sum l>=2, all units can be eliminated without increasing H.

## Integer break for the nonunit core

When every gap l>=2 the correction vanishes, and transfer is exactly multiplicative:
```
H = product_j (1+2^(l_j-1)).
```
Every l>=4 can be split into 2 and l-2 without increasing the product, because 3(1+2^(l-3))<=1+2^(l-1), with equality only l=4. Reduce to twos and threes. Three twos cost 27 while two threes cost 25 for the same total length, so an optimum uses at most two twos. The unique feasible t in {0,1,2} now gives the theorem. The all-nonunit composition with exactly these parts attains the bound in the original strong stratum.

## Exact replay

For n=3..15 enumerate every composition of n-1: 16,382 ordered chain words. Compare direct interval sum with the three-coordinate transfer, and compare each order's minimum with the theorem. For n<=10 additionally compute ordinary Hamilton subset DP on the actual directed board (510 words); all agree. No numerical trend is needed in the proof.

## Crosswalk

* [All-hot integer-break law](https://github.com/eliottcassidy2000/math/commit/c4a1aee749445aa2a833cc7a31e8f567ba72cba8) also reduces by genuine local merging before optimizing part products; its factors are different, and it concerns a synthetic parity fiber.
* [Signed maximal-chain monotone cuts](https://github.com/eliottcassidy2000/math/commit/67af2ba8da26f47e35d5ede5372230905e89c77c) distinguishes actual covered cuts from aggregate moves.
* [Signed interval acquisition packing](https://github.com/eliottcassidy2000/math/commit/d806153a5c1293a0df1ccdf021fc4d270447ef93) is another exact marked interval transfer; it needs a different arithmetic certificate for actual prime rows.
* The [peer's cut-chain reduction and census](https://github.com/eliottcassidy2000/each-problem/commit/eea3f14ca075d640ed93c4db3d7a135b8e5beecc) supplies the tournament stratum; the new suffix inequalities give all-order optimization, not just a count.
* The [corrected forest energy partition](https://github.com/eliottcassidy2000/each-problem/commit/ba3f8d60043709f67e3ae9d9a106285c18ad0de3) is a different part weighting. Here a product law holds only after physically eliminating consecutive unit-gap interactions, answering the archive's broader concern without reviving its false formula.

No general strong tournament minimum or original Gilbreath claim.
