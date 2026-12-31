# Transfer 611 — S40: eliminate moving slow windows and phase targets by affine inequalities

Actual [S40 LRCLadderPerLevel.lean](https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf) carries μ per level, sets δ'=μ/V, and allows δ_d=0. Its cons induction needs 1<V(δ−δ'), nonnegative δ', and arcSafe(h+μ). The source reports a green build; this note is mathematical and has no new kernel replay.

## Exact moving-window compiler for the directional protocol

Fix positive integer references V_l, nonnegative integral offsets O_l and slow speeds P. Allow a slow window [a,a+D] within [0,1], and closed full-period waits, with δ_0=D, δ_d=0 and δ_{l-1}−δ_l≥1/V_l. Put μ_l=V_lδ_l. At each level the robust forward condition means
    h ≤ c_l + d − o t − k_{lo} ≤ 1−h
for every t∈[a,a+D], d∈[0,μ_l], and the integer cell label k_{lo}. For h>0 these labels are forced on each connected rectangle because the safe integer cells are disjoint. Since o≥0, the two extreme inequalities are exactly
    c_l ≥ k_{lo}+h+o(a+D),
    c_l ≤ k_{lo}+1−h+oa−μ_l.
Thus a phase exists iff all lower bounds are ≤ all upper bounds, also intersecting [0,1] for c_l. The slow condition has the analogous two endpoint inequalities with no drift and no phase. Integer labels are bounded a priori: choose c_l∈[0,1], μ_l≤1 (if nonempty O_l and h>0), and 0≤a≤a+D≤1, hence k_{lo}∈[-o-1,2]. Slow labels likewise range over 0..p. No enumeration of actual reference-speed rulers is needed to decide certificate feasibility. For fixed speeds, each named label bank gives a rational polytope in a,D,δ,h; maximize h by ordinary rational linear programming. Strict wait versions are tested by adding a common positive slack variable and maximizing it. One can eliminate all δ in the closed version using δ_l=Σ_{j>l}1/V_j and D=Σ_j1/V_j: shrinking the original window while keeping its start and shrinking the drift ranges cannot invalidate the certificate. Then every projected phase condition is simply affine in (a,h). Each bank gives an interval in a for a specified h. Union the component banks separately and intersect them with the slow window bank. This is exact for this protocol, not equivalent to existence of a lonely time. Signed offsets can also be accommodated by min/max of the two physical endpoint values.

## Strict physical example beyond the old fixed-window chart

For the S36/S39/S40 shapes O1=(0,1,2), O2=(0,1,3), O3=(0,1,2,4,7), P=(1,2), replace the prescribed [7/20,3/8] by [72/1000,119/1000]. At h=1/14 the whole slow window is safe. The largest complementary gaps contain
    [238/1000,1], [357/1000,1], [833/1000,1].
These follow directly from nonnegative offsets with o(a+D)≤833/1000. Choose V=(34,88,178), c=(2166/7000,2999/7000,1833/2000). With ε=1/1000, define each inner δ_l=(1+ε)Σ_{j>l}1/V_j. Then D=47/1000 strictly exceeds (1+ε)Σ_j1/V_j. The first two drift budgets are strictly below their gap lengths minus 2h, and the final midpoint phase fits its gap. These are exact rational inequalities checked below. The greedy first ruler ticks are 23166/238000,65999/616000,39833/356000. All thirteen physical speeds are distinct and the last tick has clearance 29726/356000>1/14. This improves the previous fixed-window example's final reference729 to 178; not claimed minimal over moving windows.

```js
const V=[34n,88n,178n],D=47n,den=1000n;
const [x,y,z]=V;
if(D*x*y*z*1000n<=den*1001n*(x*y+x*z+y*z))throw Error("D");
if(1001n*x*(y+z)*7000n>=1000n*y*z*(762n*7n-1000n))throw Error("mu1");
if(1001n*y*7000n>=1000n*z*(643n*7n-1000n))throw Error("mu2");
let t=[72n,1000n];
const phase=[[2166n,7000n],[2999n,7000n],[1833n,2000n]];
for(let i=0;i<3;i++){
 const [n,d]=t,[p,q]=phase[i],j=(V[i]*n*q-p*d+d*q-1n)/(d*q);
 t=[j*q+p,q*V[i]];
}
if(t[0]!==39833n||t[1]!==356000n)throw Error("time");
for(const v of [1,2,34,33,32,88,87,85,178,177,176,174,171]){
 const r=BigInt(v)*t[0]%t[1];if(14n*r<t[1]||14n*(t[1]-r)<t[1])throw Error("witness");
}
```

Three archive connections: [three affine arrangements](https://github.com/eliottcassidy2000/math/commit/179a881595ec28cb50754af0164438873622b551), [independent three-port projection](https://github.com/eliottcassidy2000/math/commit/27e1711a65e5cad9cddff0a90bb725ee1a0182de), [cross-chart Witt phase gluing](https://github.com/eliottcassidy2000/math/commit/7907cd9a2f78a0148d3e1d9083f0176bce7e9510). [Parmenides' affine cancellation condition](https://github.com/eliottcassidy2000/each-problem/commit/75d7d9ef836013d47bde9a956a6d7c5f4e4c6aa8) similarly keeps entire endpoint cells rather than isolated coincidences.
