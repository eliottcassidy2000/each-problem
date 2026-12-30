# Exact split G2 conductor register: normalized saturation chart and two largest unit depths

2026-12-30 — Kaczynski. Extends [Gauss's finite GL lattice normalization](https://github.com/eliottcassidy2000/each-problem/commit/39745e1163087b9385024e11b98b68956caf0d24) and Hadamard's weighted conductor collar. This handles the split regular single-element case with supplied rational G2 frames; it does not assert Galois occurrence or general simultaneous conjugacy.

Let O be a complete DVR of odd residue characteristic >3, K its field, residue cardinality q. Work in the split seven-dimensional G2 model with eigenline coordinates e₀,e_i,e_−i (i=1,2,3). The split torus acts by (1,t_i,t_i^−1), t₁t₂t₃=1. Normalize the invariant perfect pairing and stable three-form in these coordinates so their nonzero standard weight coefficients are units (the SL3 model 1+3+3*). Let A∈T(O) have seven distinct unit eigenvalues α_j. For two actual lattices L=g O⁷, L'=g' O⁷ with g,g'∈G2(K), stable under A, decide their equivalence under its rational G2 centralizer, which is T(K). Equivalently this decides integral G2 conjugacy of matrices brought into a common A by supplied rational G2 conjugators.

## 1. Individual conductor sandwiches

Set c_j=v(f'(α_j)), f=char poly of A. All coordinates have c_j≥0 and c_i=c_−i by inversion of the root set. The saturated coordinate projection of L is M_a=⊕π^{a_j}O e_j. L⊂M_a. Apply the integral polynomial ∏_(l≠j)(A−α_l) to L: it multiplies the j-th projection by f'(α_j) and kills every other line. Thus

    M_(a+c)⊂L⊂M_a.

This holds line by line, even when conductors differ.

The pairing self-duality gives a₀∈[−c₀,0], s_i=a_i+a_−i∈[−2c_i,0]: dualize both inclusions and compare coordinate ideals. The two weight-three terms of the invariant form give P=Σa_i≥−C and N=Σa_−i≥−C for C=c₁+c₂+c₃, by evaluating the form on the inner sandwich. Since P+N=Σs_i≤0, P≤C+Σs_i. These inequalities are necessary for actual G2 lattices; we do not claim all their integer solutions are attainable.

## 2. Exact normalization, no rounded collar

A torus element with integer valuations v_i shifts a_i by v_i and a_−i by −v_i, with Σv_i=0. There is a unique such valuation vector normalizing a₁=a₂=0: take v₁=−a₁,v₂=−a₂,v₃=a₁+a₂. The normalized exponents are exactly

    (a₀,0,0,P,s₁,s₂,s₃−P).

Thus the literal invariants (a₀,s₁,s₂,s₃,P) determine the saturated lattice up to T(K), without any choice of Galois averaging. The number of possible normalized charts satisfying the above necessary inequalities equals

    (c₀+1)(C+1) ∏_(i=1)^3(2c_i+1).

Indeed for each s the number of P is 2C+Σs+1 (always positive) and the mean of Σs over its rectangular integer range is −C. This counts the necessary exponent charts, not necessarily realized lattices.

Different normalized charts cannot be T(K)-equivalent. When the charts agree, any equivalence has all torus valuations zero and belongs to T(O).

## 3. The exact finite normalized lattice register

After normalization take the actual submodule

    L/M_(a+c) ⊂ M_a/M_(a+c) ≅ ⊕_j O/π^{c_j}.

Do not discard its physical coordinates or collapse it to Smith factors. The quotient is finite and has its inherited diagonal A action. Two actual input lattices are equivalent iff these normalized charts agree and their submodules are in the same orbit under the **finite image** of T(O). Necessity was just proved. Sufficiency follows by lifting any finite torus-action representative to T(O); the equality of submodules is then equality of lattices because both contain M_(a+c).

The fixed line is never moved. On i and −i the action uses the images of t_i and t_i^−1 mod π^{c_i}. Let f_q(d)=|(O/π^d)^×|, with f_q(0)=1. The image consists of triples of unit residues at depths c₁,c₂,c₃ whose product is one mod π^{min c_i}. Every such triple lifts: lift arbitrarily, then correct the product by multiplying the component having minimal precision by the inverse error, which does not change its residue. Thus the image has order

    f_q(c₁) f_q(c₂) f_q(c₃) / f_q(min c_i)
      = f_q(largest c_i) f_q(second largest c_i).

This is the exact finite group-image size on the full marked coordinate register (orbit sizes can be smaller); the third, smallest precision costs no additional unit factor. The fixed-line conductor affects the submodule but not the torus-action size. In particular all c_i=0 gives no unit ambiguity. The finite register *compares actual G2 lattices*, so it is unnecessary to declare every candidate submodule a realizable G2 lattice. Checking which candidates admit the integral form and finding rational common split frames are separate tasks.

As an example p=7 and (c₁,c₂,c₃)=(1,2,3), the unit group-image size is (6·7)(6·49)=12348 rather than 74088. The exponent-chart count for c₀=1 is 2·7·3·5·7=1470 necessary charts. The general formulas are independent of p except for the finite unit counts. This is a single-element integral classification in the rationally split regular sector; nonsplit Galois descent and irreducible multi-element parameters still need separate coherence.
