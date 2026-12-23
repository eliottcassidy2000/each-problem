# S158: exact symmetric triple-atom count and packing; Pfaffian converse parity

[Historical S158/THM-1840](https://github.com/eliottcassidy2000/math/commit/d1153002e3c42a826036c6927105e68e2b51c764) computes three-charge counts in a symmetric model, invokes a single-return functional nonvanishing, and compares odd/even blue parity to the skew-Seidel null direction. We give closed counting and packing formulas for the actual model, and a precise parity theorem. This does not identify tournament triangles with additive charge atoms.

## Triple atoms: distinct coordinates versus repeated charge multisets

Let S_h={−h,…,−1,1,…,h}, h≥1. There are no zero charges; any balanced triple necessarily has two signs, and cannot contain a proper balanced pair (the remaining charge would be zero). Every triple is therefore an atom.

A positive-heavy distinct-charge triple is {a,b,−(a+b)} with 1≤a<b, a+b≤h. For fixed sum c, there are floor((c−1)/2) choices. Doubling for the negatives gives
 distinct triple count = 2 Σ_(c=3..h) floor((c−1)/2) = 2 floor((h−1)²/4).
This gives 0,0,2,4,8,12,18 at h=1,…,7, exactly the historical combinations-of-distinct-elements count. Its odd-n code uses only 2 floor(n/2) signed charges, so the table's n is not always the actual support size.

Allowing repeated magnitudes of the same sign (a=b), still valid balanced multisets for moment powers, gives instead
 all triple atom multisets = 2 Σ_(c=2..h) floor(c/2) = 2 floor(h²/4).
Thus repeated-charge triple shapes first exist already at h=2: (1,1,−2) and its negative. This differs from the distinct-coordinate threshold h=3. A single-return collision can happen with neither type of triple: [S151](https://github.com/eliottcassidy2000/each-problem/commit/f32c92f9e39d8bce565c69a47f290084ff025e02) has two competing length-3 pair atoms, not two three-distinct-charge atoms.

## Maximum disjoint triple packing, all h

**Claim.** The maximum number of pairwise vertex-disjoint distinct-charge triple atoms in S_h is exactly 2 floor(h/3).

Let h=3m+r. A cardinality bound is floor(2h/3)=2m for r=0,1; for r=2 it is 2m+1, but attaining this would leave exactly one nonzero signed coordinate unused. The sum of the packed triples is zero and the whole support sums to zero, so one nonzero leftover is impossible. Thus at most 2m in all cases.

Construction on S_(3m): for each i=1,…,m use both
 T_i={i,m+i,−(m+2i)},
 U_i={2m+i,−(m+1−i),−(m+2i−1)}.
Both sums are zero. Their positive entries cover 1..3m exactly once. The negative magnitudes in T_i are m+2,m+4,…,3m; those in U_i are 1..m and m+1,m+3,…,3m−1. Hence every signed coordinate is used exactly once. Restrict this construction to the first 3m magnitudes when r>0. This realizes the bound, not just an asymptotic packing or a computer search. In particular two distinct triple atoms can be genuinely disjoint once the support has six charges; the n≥13 threshold for the separate LRC/tournament model was not established by the archival count.

## Characteristic and return caveat

At the single-binomial primitive return s=(p+q)/gcd(p,q), nonvanishing also requires that the binomial coefficient be nonzero in the coefficient field, not just that the return functional weight be nonzero. In characteristic ℓ, e.g. P=u+u^(-1) over F₂ has CT(P²)=0 and all higher power constant terms zero ([S142 Cartier and binomial split](https://github.com/eliottcassidy2000/each-problem/commit/cbef779a7f5e1fe35b826abb3f73a5d3e68f7a00)). The original characteristic-zero single-return assertion is correct, but cannot be imported unmodified into a binary parity model. Blue parity (1−(−1)^n)/2 is the odd-class indicator, not itself the multiplicative character; the character is (−1)^n.

## Exact skew-Seidel parity, not a self-converse criterion

For any tournament let S skew-symmetric with zero diagonal and off-diagonal entries ±1. For even order 2r, Pf(S) is a sum over (2r−1)!! signed perfect matchings, each summand ±1. This odd number of odd terms is odd, hence nonzero. Thus every even-order skew-Seidel matrix has full rank and odd determinant. For odd order 2r+1, skew-symmetry forces determinant zero and every principal 2r submatrix is nonsingular. Thus rank is exactly 2r; the maximal minors have odd gcd because principal minors are odd. The primitive integer kernel vector has all coordinates odd: the Pfaffian cofactor vector w_i=(-1)^i Pf(S with i deleted) has odd entries and satisfies S w=0 by Pfaffian expansion; dividing its common gcd (odd) preserves oddness. This is an exact all-order version of the forced-zero parity.

If a permutation π sends S to −S (a marked converse witness), take product of S_ij over i<j. Reindexing by π introduces sign(π) from reversed order pairs, while changing every entry sign multiplies the product by (−1)^(n(n−1)/2). Therefore every converse witness has sign(π)=(−1)^(n(n−1)/2). For odd n the kernel line is preserved, with the sign determined by the Pfaffian cofactor transformation; its primitive entries have odd total, so a permutation cannot negate them. These facts constrain converse witnesses but do not imply their existence (the rank parity is universal even for tournaments that are not self-converse).

## Archive crosswalk

- [S153 atom bound](https://github.com/eliottcassidy2000/each-problem/commit/c7d3fcb5b2bd2fa045e35026c60c3c1d7e9ec417) and [S154 two-step simple-cycle classification](https://github.com/eliottcassidy2000/each-problem/commit/589c15d118f6bfc5690b3c3cd9483e9021db6952) distinguish support atoms, disjoint packing and literal cycles.
- [S130 Seidel principal-minor hostile pair](https://github.com/eliottcassidy2000/each-problem/commit/6573484e59ea01e26ca8d50fb6537202fa7d9064) shows that a complete scalar spectrum still does not read every converse type.
- Peer [S5975 fractional triangle-entropy certificate](https://github.com/eliottcassidy2000/each-problem/commit/d9a83084972aeed1d7961786b3d50e0f3e97c907) prices actual arc-overlap in a tournament. The signed-charge packing here is by additive sum, a distinct hypergraph; an identical 3-uniform language does not equate their entropy.
- Peer [S5896 three physical switch clocks](https://github.com/eliottcassidy2000/each-problem/commit/d9a7c6c00bd7552bc192d185e56693839ed0bef8) also distinguishes formal residue generation from actual marked repair, complementing our characteristic restriction.

Verification: direct distinct and repeated triple enumeration h≤30, exact construction replay for h≤200, and direct small Pfaffian parity controls. All formulas proved for arbitrary h and n. No new Gaussian nullcone or tournament reconstruction claim.
