# S109 — Ramified affine cycle types and exact stride-dependent trace loss
Gauss rotation pass 21. Pinned [S109 affine carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/affine/README.md) and [trace clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session109_pisano_symmetry_20261030/clocks/PROOFS.md) provide order/return-carry laws and the g=μ⁴ ramified valuation formula. Here we classify affine orbit lengths, conjugacy classes under natural unit-affine gauges, and full temporal trace losses at arbitrary strides of g, including actual nonremovable carries.

Let O=Z_p[δ], δ²=D=a²+4, v_p(D)=1 (thus p≡1 mod4 and p≥5), μ=(a+δ)/2, g=μ⁴, A=g^s for s≥1. Let M=O/p^kO, n=2k (uniformizer depth), h=1+2v_p(s). Source theorem gives v_δ(A^m−1)=h+2v_p(m) for every m≥1. Fix f_b(x)=Ax+b and w=(A−1)x+b.

## 1. Exact point periods and full cycle index
Since f_b^m(x)−x=S_m w, S_m=(A^m−1)/(A−1) has v_δ(S_m)=2v_p(m). Therefore the least physical period at x is
    P(x) = p^max(0,ceil((n−v_δ(w))/2)).
Truncate valuations at n for zero elements in M.

Put H=min(h,n), t=min(v_δ(b),H). Translation-conjugacy obstruction is O/δ^H, since (I−A)M=δ^H M. Allow also x→ux+c, u∈O^×; conjugation replaces b by a unit multiple modulo δ^H. Thus this natural unit-affine gauge class is determined exactly by t∈{0,…,H}, and each occurs. Indeed if nonzero residues have equal valuation their unit parts differ by a unit, while adding translation removes every δ^H difference. This is not a classification under arbitrary nonlinear conjugations.

If t<H, then for every x v_δ(w)=t. So ALL p^n points lie on cycles of the same length p^ceil((n−t)/2), giving p^(n−ceil((n−t)/2)) cycles. Number of labelled b of this valuation is (p−1)p^(n−t−1). If t=H all carries removable, giving p^(n−H) such b; the cycle counts are those of A on valuation shells: one zero, and for each remaining depth l=1,…,n exactly (p−1)p^(l−1) points of period p^max(0,ceil((l−h)/2)). Divide each point count by its period. This gives the entire cycle index for each b, not just the permutation order.

Since n even, two nonremovable t's give the same cycle index iff floor(t/2) agrees. The one parity bit of t restores the full natural affine gauge class from the cycle index (and removable class is recognized by fixed points). If h<n, the exactly p^(n−h+1) carries with the SAME global period as A include the p^(n−h) removable ones and the (p−1)p^(n−h) nonremovable t=h−1 ones. For h≥n A is identity and only b=0 has its period. This generalizes the n=2, p=5 hostile from S109: equal full clocks do not imply equal fixed-point registers.

## 2. Whole trace history at arbitrary stride
Write w=w0+w1δ, coefficients in Z_p. Use the observable sequence Tr f_b^i(x). A time shift m preserves its entire history iff Tr(A^j S_m w)=0 mod p^k for every j≥0. By quadratic Cayley–Hamilton, j=0,1 suffice. Write A=A0+A1δ. Since h odd, the uniformizer valuations of the scalar and δ parts of A−1 have opposite parity, so v_p(A1)=(h−1)/2. The two trace pair equations give the exact history radical
    L = {z=z0+z1δ : z0=0 mod p^k, z1=0 mod p^max(0,k−(h+1)/2)}.
This has p^min(k,(h+1)/2) elements, instead of the one-p loss for g itself. Proof: Tr z=2z0 and Tr(Az)=2(A0 z0+D A1 z1), with D valuation one.

Every history period divides the physical period, a p-power; it suffices to test m=p^j. The binomial expansion
    S_(p^j)/p^j = Σ_(i≥1) [binom(p^j,i)/p^j](A−1)^(i−1)
lies in 1+δ^h O. The i=1 coefficient is one, and for i≥2 the valuation bound h(i−1)−2v_p(i)≥h follows from p≥5 and 2v_p(i)≤i−2 (use binom(m,i)/m=binom(m−1,i−1)/i). Also δ^h L=0 modulo p^k: its minimum valuation is h+1+2max(0,k−(h+1)/2)≥2k. Consequently the unit S_(p^j)/p^j preserves L and acts there as identity. Membership S_(p^j)w∈L is equivalent to p^j w∈L, not merely to a numerical period bound.

The exact whole-history trace clock at x is therefore
    P_Tr(x) = p^max(0, k−v_p(w0), k−(h+1)/2−v_p(w1)).
The full physical clock in coefficient form is p^max(0,k−v_p(w0),k−v_p(w1)). This holds even when A≡1 modp^k (pure translation), with the second trace constraint vacuous. A purely δ-directed increment w=δ illustrates sharp loss: full clock p^k, trace clock p^max(0,k−(h+1)/2). The largest possible loss is p^min(k,(h+1)/2); it is attained by nonremovable b=δ when h>1 (or by removable b at h=1 and appropriate x). For w of even δ-valuation the trace clock is full, whereas odd valuation loses at least a factor p unless already terminal. This is the stride-sensitive exact missing phase, not a hypothetical universal factor-five statement.

## Controls and connections
87,400 direct positive-orbit period checks on p5, k1..2, nine μ strides including 4,20,100 and nonremovable carries, up to 25 named starts for each. Another 4,200 sampled exact orbit-word trace computations at k1..3, s=1,2,5,10,25,50,125 passed the displayed trace formula. All-order proofs above use valuations; finite tests corroborate them.

Three recovered archive roots:
* [Pisano quaternion versus Moore shore exchange](https://github.com/eliottcassidy2000/math/commit/05c684ba42f53102337ca6a224b16557d622beef): a half-turn can have the same abstract clock but a different actual lift, as here equal permutation cycle index does not identify two carry valuation layers.
* [Five-rectangle golden pinwheel rigidity](https://github.com/eliottcassidy2000/math/commit/3e44b3e0a896f26a0e1ffc91894a7a3c408a3f39): a golden equation appears only after the actual no-cut gluing constraint is retained; here universal period requires the exact delta ideal, not just a trace.
* [1111 square carried observer](https://github.com/eliottcassidy2000/math/commit/3d70cb4dd652ccfd3f155ccc7c8275e17be322e8): actual carry phase distinguishes recurrent addresses; our affine S_m multiplier yields an explicit surviving temporal kernel rather than a formal scalar equality.
Peer Hadamard's 5880 minimal coherent state and Hardy's S16 high-degree hidden bit both distinguish an observable's kernel from the underlying physical state. The local trace radical here is a tangible Z_p-submodule (not necessarily an O-ideal), including stride growth, but no absolute-shtuka existence or Collatz convergence is asserted.
