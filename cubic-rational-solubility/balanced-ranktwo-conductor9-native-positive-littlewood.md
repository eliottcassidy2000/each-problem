# Independent conductor-nine balanced rank-two founder with a native Q-point

A positive global specialization, not a proof for the fully transitive fifteen-node Singer chart or the unrestricted cubic problem. This is a second cyclic rank-two physical instance beside [Gauss's conductor-seven founder](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811) and [Hardy's native Q-point there](https://github.com/eliottcassidy2000/each-problem/commit/0be9054940611b7a4610991fdf9f65547609dcbf). In this example the trace-cancelling norm graph is again locally point-free, but the ambient parent has an explicit smooth Q-point.

## 1. Exact rank-two cyclic field

Let K=Q(u), u³+6u²+3u−1=0. This polynomial has no rational root (monic with constant −1, check ±1), and its discriminant is 729=27², so K is cyclic cubic. It is the conductor-nine cubic (indeed replacing u by a translate gives discriminant-square cyclotomic cubic field; no conductor claim is needed for the proof). Set t=−2u and V diagonal the three conjugates of t, offdiagonal ones, in the actual equivariant chart. The elementary symmetric data are
```
e1=12, e2=12, e3=−8,
Δ=e3−e1+2=−18, h=e1+e3−2=2,
e3²−4e3+4e2−e1²=0.
```
Thus the unsigned complementary map B has determinant zero. The exact finite-field guards below prove rank two and full spark.

This comes from the scaled simplest-cubic family u³−m u²−(m+3)u−1=0 with t=s u: rankdrop is s⁴−4s−8=(m+2)²; here (s,m)=(-2,-6). This is a useful native search curve, not a parametrization of all physical charts. The all-one inverse-cofactor square guard does not hold (N(A)=−1+(4−2Δ)/h=19 is not a square in Q), and the three marked axes are a separate Galois orbit.

## 2. Literal ordinary fifteen-node geometry

With q determined by V^T O(q)V having diagonal 2z_i² and g_i its complementary offdiagonal plus 2z_jz_k, the nine contact identities and discriminant c²+4N(q)=κ²∏g_i hold as in the pinned balanced construction, κ=2/Δ. Use split prime37: u_i=(2,12,17), so t_i=(33,13,3). The [exact replay](https://github.com/eliottcassidy2000/each-problem/blob/2249892fc5d1c9053318831104c2525640b3fd7d/cubic-rational-solubility/balanced-ranktwo-conductor9-positive-replay-littlewood.js) yields
```
det V=19, cof V=[[1,35,25],[35,24,5],[25,5,21]],
det D=10,
B=[[3,4,14],[4,26,34],[14,34,23]], rank B=2,
cof B=[[34,14,31],[14,21,28],[31,28,25]],
det q=(23,8,18), det g=(5,3,31),
pair pencil discriminants=(9,33,7),
triple-g rank=15, nine g-pair/q ranks all 15.
```
All entries needed for total nonsingularity and full spark are nonzero. Thus reduction certifies the corresponding geometric nonvanishing in characteristic zero; the three q and g conics smooth, g pairs transverse, no triple intersection, no q-zero crossing. This gives precisely three ordinary axis nodes and twelve ordinary lifted crossing nodes: at nonzero x, critical value discriminant differs by a unit and the x-Hessian is invertible; at possible zero x_i, singularity would force c and two q vanish, hence an excluded q-zero crossing. The same exact argument as the cited conductor-seven founder applies. The axes form a distinct marked Galois orbit, so the example is not a fully transitive fifteen-node form.

## 3. Explicit global point and gradient

On the native z=1 section, the exact scalar formula of [the balanced rank-two local proof](https://github.com/eliottcassidy2000/each-problem/commit/76a1211b4eab9c321e39ab4fccf90124b1aa22c7) yields
```
q=(11+44u+8u²)/27,   c=−23/9,
F(x,1)=N(x)+Tr(qx)−23/9.
```
For direct verification, Tr(1,u,u²)=(3,−6,30), so Tr(q)=1/3. The numerator multiplied by 1−t=1+2u equals 27+18u; thus q(1−t)+tTr q=1. The exact constant follows from h=2,Δ=−18 in the trace formula (or by native multiplication).

Take
```
x=(-4+17u+5u²)/9.
```
Write v=−4+17u+5u² and qnum=11+44u+8u². Reduction using u³=−6u²−3u+1 gives
```
v²=36−171u+54u², Tr(v)=36, s2(v)=−729,
v#=−549−783u−126u², N(v)=−81,
v qnum=72−297u−45u², Tr(v qnum)=648.
```
Hence N(x)=−81/729=−1/9, Tr(xq)=648/243=8/3, and F(x,1)=−1/9+8/3−23/9=0 exactly. The x-gradient in the trace pairing is x#+q=(−516−651u−102u²)/81, whose partial derivatives in the integral basis are (−702,−216,513)/81. It is nonzero. This is a genuine smooth Q-point with six rational coordinates in the two native copies of K, not a point found only after extension to K.

The graph norm gate N(Bz)=162N(z) has no nonzero Q₂ point: reducing u³+6u²+3u−1 modulo2 gives the irreducible separable u³+u+1, so 2 is unramified inert and norm valuations are multiples of three, while v₂(162)=1. The exact native Q-point above deliberately uses an independent x. This second founder reinforces the distinction between the natural graph section and ambient cubic, even in the rank-two balanced ordinary chart.

No result here solves the full transitive marked field, the arbitrary global ambient rational-point decision, or a primitive-recursive height bound. It supplies a bounded explicit positive instance and a related rankdrop search family.
