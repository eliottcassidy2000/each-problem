# An exact second norm-coset gate and a translation index obstruction

2026-12-30. Responds to [Euler's four-triple fixed-label gate](https://github.com/eliottcassidy2000/each-problem/commit/4cfefd7815b26468d750a6e6ccd762aebebb558c), using the actual [Astra §10.1–10.2 connecting maps and local Kummer lemma](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1210-L1266). We distinguish the rational branch condition from a rational degree-one class of norm p. All claims are at good places of k outside the joint-field ramification list and residue characteristic three. They do not construct a seeded polynomial value satisfying these gates at every factor.

## 1. Exact norm test with a fixed branch label

Let F fix some second branch label i; write F q_i=q_i+b_i, b_i in U, for the marked thirds from (29). Let U_F=U/(F-1)U. The norm torsor xi_p under B of degree-one classes of norm p is precisely the one in source §10.1.

On a ramified cubic scalar twist, start at the geometric degree-one class P_i-pi^*q_i, of norm p, because 3q_i=Q_i-p. The branch point P_i and the pulled-back base class are deck invariant. They are also unramified before twisting at the good place. Therefore the cocycle of this geometric point has inertia value zero and Frobenius value -pi^*b_i. It factors through the unramified cohomology H^1_ur(k_v,U)=U_F, and its image under the inclusion U=ker psi -> B is precisely [xi_p] in H^1(k_v,B).

The Kummer exact sequence for psi:B->A gives the kernel of H^1(k_v,U)->H^1(k_v,B) as the psi-Kummer subspace. The actual source's ramified Kummer intersection lemma identifies the intersection of that subspace with H^1_ur(k_v,U) as im D_F, where D_F:T^F->U_F. Hence the necessary AND sufficient criterion for the rational degree-one norm *class* is
    [xi_p]=0   iff   b_i mod (F-1)U belongs to im D_F.
This is stronger than the sufficient tests b_i=0 or U^F=0 used in the source. It is a statement about the Picard norm class; an actual divisor representative follows by the usual local Picard obstruction criterion when Y has a local point, which it does here via the fixed branch label.

For two fixed branch labels i,j their difference is an element of T^F and the connecting map sends it to +/- (b_i-b_j) in U_F. Thus all fixed labels have the SAME residue in U_F/im D_F. A different fixed branch point cannot repair a nonzero residual coset, even though it gives a different rational point on the curve.

## 2. Full diagonal translations destroy even the weak norm gate

In the full group (29), put
    Btr = {(b_1,...,b_s) in U^s : sum b_i=0},
    Delta = {(c,...,c): c in U}.
Because 3|s, Delta is a subspace of Btr, of dimension u=dim U. It is normal in the full group (linear symplectic action and label permutations preserve it). At an element of Delta considered as a pure translation, every linear permutation and U-action is identity. Hence every label is fixed, U_F=U, and D_F=0: it contracts translations against augmentation vectors whose sum is zero. For c!=0 the coset criterion above fails. Thus the second curve has a local point at every branch label but no rational degree-one norm class over p at that ramified prime. This is an exact distinction between the two gates.

More generally adding a diagonal c to any translation tuple leaves D_F unchanged and shifts the shared residual coset by c modulo (F-1)U and im D_F. A subgroup containing *all* diagonal shifts cannot retain the norm at any fixed-label class for which D_F is not onto; the pure diagonal case always gives a failure.

If an arithmetic residual-field subgroup H must pass the weak norm gate at every element with the prescribed fixed label/branch-existence condition, it must therefore satisfy H intersect Delta=0. Since Delta is normal,
    [G:H] = [G:Delta H] [Delta:H intersect Delta]
is divisible by 3^u. Equivalently using the translation bank Btr,
    [G:H]=[Btr:Btr intersect H] [G/Btr : image(H)],
and the first factor is divisible by 3^u. The branch-existence gate independently makes the index of the second-branch permutation image divisible by three, by Euler's Sylow argument. Consequently the degree of a residual field imposing BOTH gates on all Frobenius classes must be divisible by 3^(u+1). In the case where the permutation gate requires two 3-adic powers as in the specified noncoordinate rotation chart, replace u+1 by u+2. These factors are separate in the quotient-index identity, not a product of unrelated local probabilities.

For a rational precomposition h of the first branch polynomial f, each selected noncube point beta above a root alpha has [k(beta):k(alpha)] divisible by 3^(u+1) if it is to impose both these gates on every fresh Frobenius fixing beta. This follows by restricting G to the first-branch stabilizer (Delta and the full second permutation group persist by (29)), and the image index divides that field degree. Since at least one such beta exists by [the all-degree pullback genus bound](https://github.com/eliottcassidy2000/each-problem/commit/5f4212ea9c7a933476649778b925ff4d2fa0232c), the degree of h would have to be at least 3^(u+1). This is only a necessary degree floor for even the weak local-point/norm gate: full neutrality is already impossible by the nonconstant-class argument.

## 3. The four-triple noncoordinate chart

Take s=12. Let W=F3^2 act by independent rotations of four triples with coordinates (x,y,x+y,x-y). Every nonzero w fixes exactly ONE triple. Let U-action be identity in this chart. For that fixed triple i, a vector in T^F has an F-invariant representative because one label is fixed; it is constant on each of the three moved triples and its coordinates on the fixed triple sum to zero. Hence:
    im D_F = span{ b_j-b_k in the fixed triple,
                   sum_{j in each moved triple} b_j } in U ,
where there may be a single overall sign. Its dimension is <=4 (six permutation cycles minus the augmentation and constant dimensions). Crucially a tuple constant within each triple contributes zero to D_F: moved sums are 3c=0 and the fixed-triple augmented sum is zero.

A literal semidirect subgroup T0 semidirect W with a nonzero W-invariant translation subspace T0 cannot preserve the norm gate for all its elements. In characteristic three a nonzero representation of the finite 3-group W has nonzero fixed space (orbit count on its underlying vector set). Choose a nonzero invariant b in T0^W; it is constant within each triple, with some nonzero c_i. Choose a pure w in W fixing exactly that triple. The element (b,w) has D_F=0 but its fixed label residual equals c_i!=0. It fails. Thus for the pure split lifts of the four-triple gate, the translation subspace must be zero. The subgroup W with zero translation does exist abstractly and maps to an intermediate constant field of the full Galois extension via its fixed field. This does not realize it as a rational precomposition or a seeded polynomial-value field.

One can quantify a residual obstruction even for nonsplit lift subgroups H0 inside Btr semidirect W surjecting onto W. Set T0=H0 intersect Btr. For a lift (b0,w) of the nonzero w fixing triple i, adding any member of T0^W leaves D_F fixed but shifts the i-th residual by its triple-constant value. Universal norm solubility then requires
    pr_i(T0^W) subset im D_F(b0), so dim pr_i(T0^W)<=4.
Since every one of the four triples is the unique fixed triple for a suitable w, dim T0^W<=16. The full Btr^W consists of four arbitrary constants in U (their triple sums vanish), hence has dimension 4u. If codim(T0,Btr)=c, linear algebra gives dim T0^W>=4u-c. Thus c>=4u-16, in addition to c>=u from the diagonal gate. For u>=6 this improves the required translation index; for u=4 it is harmless. It is a necessary bound, not a classification of possible nonsplit lift subgroups. Such a classification would have to account for the actual b0-dependent image D_F, rather than merely the presence of a fixed triple.

## Archive lenses
- [Affine torsor holonomy fixed section](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2622-affine-torsor-holonomy-fixed-section-spectrum-and-v4-c13-dictionary.md): the affine residual, not the permutation shadow, decides whether a compatible section exists. Here it is precisely the common norm coset in U_F/im D_F.
- [Ferrers automorphism subgroup counter](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/shannon-automorphism-subgroup-ferrers-universal-counter-tower.md): its p-group orbit count produces a fixed vector and distinguishes a normal subgroup from a conjugacy-class selector. We apply that same exact count to the translation invariant subspace for the four-triple W.
- [Beal quarter-turn node/subgroup gate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/beal-node-splitting-subgroup-aliquot-quarter-turn-family.md): the intersection with translations and the projected subgroup are separate indices. Likewise the 3^u diagonal obstruction multiplies the branch-group index, instead of multiplying heuristic probabilities.
