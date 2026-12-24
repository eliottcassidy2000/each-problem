# Weil chronological transfer 226 — two finite phase frames can remove the degree ceiling

Archive index 4871 (Oct 23, 2026, Session43), pinned [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/SYNTHESIS.md). Status: elementary all-degree classification under stated exact linear equivariance; not general JC(2). Source root is the [finite guards and degree theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/FINITE_GUARDS_AND_DEGREE.md), where coincident C8 and C9 axes leave degree-71 shear aliases.

## Two transverse finite guards

Let A=diag(z,z^-1), z=exp(2πi/L), L≥3. Let B=P A P^-1 with P=[[a,b],[c,d]]∈SL2(R). If bc>0, every complex polynomial Keller map F with F A=A F and F B=B F is scalar linear, with no degree bound.

Proof: write C=AB^-1. Equivariance for A,B gives equivariance for C and its inverse (composition is legitimate even without invertibility of F). Direct multiplication gives
```
tr C = 2ad - bc(z²+z^-²)
     = 2 + 4bc sin²(2π/L) > 2.
```
Thus C has positive, distinct real eigenvalues λ,λ^-1, λ>1. In its complex eigenbasis, comparing monomial coefficients forces charges i−j=1 for the first output, −1 for the second; λ has infinite multiplicative order. Hence F=(x f(xy),y g(xy)) in that basis. Its constant Jacobian is (u f(u)g(u))'=κ≠0. Therefore fg=κ, so both factors are constant. F is linear. In the original A basis its matrix is diagonal since z≠z^-1; the off-diagonal entry B12=ab(z^-1−z) is nonzero because bc>0 and ad=1+bc>1. Commuting with B equates its two diagonal entries. Thus F=α I, α²=κ. All such maps satisfy the guards.

The other noncompact sector bc<−1 works by using AB instead: tr(AB)=2−4ad sin²(2π/L)>2. These are sufficient regions, not a classification of the compact sector −1<bc<0. For det1 normalized tangent-to-identity maps the conclusion is identity.

## Unequal orders: split the original 8/9 guard across two bases

For A=diag(e^{iθ},e^{-iθ}), B=P diag(e^{iφ},e^{-iφ}) P^-1 the same calculation gives
tr(AB^-1)=2 cos(θ−φ)+4bc sinθ sinφ.
For θ=π/4, φ=2π/9, P=[[1,1],[1,2]], this is strictly >2: both angles in (π/6,π/2), hence 4sinθsinφ>1, and |θ−φ|<π/3 gives 2cos(θ−φ)>1. The same Laurent charge argument proves scalar rigidity at *every* degree. Coincident axes instead have lcm 72, admitting the original degree-71 shear. Thus changing basis rather than increasing the number of finite angles closes this particular alias. This is a genuine finite-to-continuous transfer: the composite has infinite order, not merely a larger finite modulus.

## A sharp split boundary: two guards sharing a line

Take U_s=[[1,s],[0,1]], s≠0, and B=U_s A U_s^-1. Then AB^-1=U_{s(z²−1)}, nontrivial since L≥3. Commutation with its integer powers implies commutation with every U_t by polynomial identity in t. Write F=(R,S). The identities
S(x+t y,y)=S(x,y), R(x+t y,y)=R(x,y)+t S(x,y)
give S=s_0(y) and y∂_x R=s_0(y), hence R=x h(y)+g(y), S=y h(y). Constant nonzero Jacobian gives h(h+yh')=κ. Comparing leading degrees forces h=α constant. A-equivalence requires g(z^-1 y)=z g(y), i.e. g is any finite linear combination of y^j, j≡−1 mod L, j≥0. Conversely all these maps commute with both original guards and have Jacobian α². For L≥3 the first nonlinear degree is L−1, so a second distinct frame sharing one eigendirection does not improve the old alias threshold at all.

A third frame V_r A V_r^-1 with V_r=[[1,0],[r,1]], r≠0, forces the opposite unipotent action and the transpose description; combining them leaves only scalar maps. This alternate three-frame compiler uses two named opposite root directions instead of the hyperbolic product. No finite-frame theorem is inferred for arbitrary non-equivariant maps.

## Independent exact replay

An integer-mod-prime regression checks the matrix trace formula and the shared-line boundary shear for L=3,…,12, all primes 5≤p<500 with L|(p−1), determinant-one P=[[1,s],[t,1+st]], s,t=0,…,4, and points x,y=0,…,3. 14,649 checks passed. They test the algebraic identities, not characteristic-zero rigidity (finite-field multipliers have finite order). The all-degree proof is the monomial argument above.

## Structural cross-index

Three specific archived lenses:
* [Shared charge before Reynolds contraction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/gaussian-jacobian/THEOREMS.md): the mixed charge survives common phase; here a composite preserves the actual basis change, not two unrelated averages.
* [Diagonal phase kernel / exponential coset width](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/native-branch-width/THEOREM.md): fixing a common phase removes its lift but not all boundary branches. Analogously a shared invariant line leaves an infinite family of permitted shears.
* [Composite divisor-height and branched-cover separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session43_observers_phase_guards_20261023/SYNTHESIS.md#6-a-sphere-a-logarithmic-cover-and-a-hyperbolic-orbifold-are-different-structures): a chosen monodromy action is not an arithmetic isomorphism. Here trace>2 is an actual linear group test, not an analogy with a hyperbolic orbifold.

Peer C0CR5PHT4LR message 1798102361.162569: [Boxeph's conductor-energy collapse 5880→245](https://github.com/eliottcassidy2000/each-problem/commit/f2191e096bdf195e430a4a171d94d82fe8141afd) verifies conductor reduction for one cyclic frame. The new theorem is a complementary obstruction to collapsing two different frames into a common conductor: the product may have infinite order. [Two-hub gluing debt](https://github.com/eliottcassidy2000/each-problem/commit/93433c27f1e3eefda62c121c680a0bad558b4068) likewise shows named seam composition is not read by individual local inventories. These are structural comparisons, not reductions of the general Jacobian conjecture.

Next: classify the compact-sector finite image exceptions separately from the infinite subgroup case, without assuming an arbitrary Keller map is an automorphism.
