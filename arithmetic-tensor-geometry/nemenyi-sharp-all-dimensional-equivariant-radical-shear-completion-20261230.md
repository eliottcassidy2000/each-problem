# Exact equivariant completion index for every radical shear subgroup

30 December 2026. Completes the [three-coordinate equivariant shear obstruction](https://github.com/eliottcassidy2000/each-problem/commit/49501b698e7792105e5fbb460e3e52c24bd733a9) for all dimensions, all additive subgroups, and arbitrary finite abelian perfect alternating ambient groups (not just vector spaces).

Let W be nondegenerate alternating over F_p, of dimension 2m, and A=W⊕F_p e with radical F_p e. Original pairings in F_p are interpreted in (1/p)Z/Z. For S≤W, prescribe the additive shear action T_u(w+ae)=w+(a+⟨u,w⟩)e, u∈S. Let r=rank(⟨−,−⟩|_S), equivalently dim S−dim rad(S).

**Theorem.** The minimum possible index [B:A] of a perfect alternating finite abelian extension admitting a simultaneous homomorphic lift of S is **p^(r+1)** for odd p, and **2** for p=2. In particular the full shear action requires p^(2m+1) at odd p. Additional nontrivial action on the extra symplectic lanes, or larger cyclic exponents, cannot decrease the bound.

## Lower bound: retain the whole moving endpoint

It suffices to pass to the p-primary component of B, since it contains A, is perfect and is invariant under every automorphism. Because W is already perfect, split B=W⊕C orthogonally with C perfect. Put R=F_p e⊂C, C₀=R^⊥∩C, and K=C₀/R. Character restriction gives |C:C₀|=p and hence |C|=p²|K|. In particular [B:A]=p|K|.

Choose f∈C with b(e,f)=1/p in Q/Z (f need not have order p). Let L_u be the commuting lifts. They fix e, and satisfy L_u w=w+⟨u,w⟩e on W. Pairing L_u f with L_u w shows that its literal W-component is u. Pairing L_u f with e shows that
    L_u f=f+u+t_u,  t_u∈C₀.
For c∈C₀, pairing L_u c with L_u w gives zero W-component; pairing with e gives L_u c∈C₀. Thus L_u induces an action on K, denoted M_u. Do not assume this action trivial. The named displacement δ(u)=t_u mod R is a crossed homomorphism:
    δ(u+v)=δ(u)+M_u δ(v).
Its zero set H is a subgroup of S; all fibers are cosets of H (apply the crossed-homomorphism law and invert M_u). Consequently |K|≥|S/H|.

If u∈H, then t_u∈R and every lift fixes t_u. Comparing L_uL_v f and L_vL_u f, using the exact action on W, gives
    L_u t_v−t_v = −2⟨u,v⟩e.
On the other hand b(L_u t_v,L_u f)=b(t_v,f). Since L_u t_v∈C₀, its pairing with u+t_u is zero; hence b(L_u t_v−t_v,f)=0. The displayed equation therefore gives 2⟨u,v⟩=0 in F_p for every v∈S. For odd p this says H⊆rad(S). Thus |K|≥p^r, and [B:A]≥p^(r+1). At p=2 the universal radical-order lower bound is 2. This argument uses only the marked orbit of f modulo R, even when C, K have higher prime-power exponents, and even when M is nontrivial.

## Construction attaining the lower bound

For odd p choose a perfect alternating space K of dimension r identified with S/rad(S) equipped with the negative induced form. Let τ:S→K be its quotient map. The graph V={v_u=u⊕τ(u):u∈S} is totally isotropic in W⊕K. Take B=W⊕K⊕⟨e,f⟩ with b(e,f)=1 and the indicated orthogonal splitting (here write all forms in F_p). Define
    L_u(e)=e,
    L_u(w)=w+⟨v_u,w⟩e  (w∈W⊕K),
    L_u(f)=f+v_u.
The maps preserve the form by checking the three displayed blocks. Their product on f has additional coefficient ⟨v_u,v_v⟩=0, so the lift is a homomorphism. On A it restricts to the original shear action. Its index is p^(r+1), as required.

At p=2 take K=0 and choose a quadratic refinement q of the alternating form restricted to S (choose an ordered basis and sum its upper-triangular pair terms). Then set L_u(f)=f+u+q(u)e, with the same action on W,e. The relation q(u+v)=q(u)+q(v)+⟨u,v⟩ exactly cancels the central cocycle, so the lifts form the required additive action with index 2.

## Scope

If only individual marks must be preserved the [mixed-exponent radical-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/0ea878860a82418a5f16c9dbb52401185e47d13b) always allows index p, regardless of r. Here the entire shear action prices exactly the rank of its restriction. This is a finite group/pairing result; no realization of a particular Galois action on Tate–Shafarevich groups, global arithmetic descent or cubic decidability follows.
