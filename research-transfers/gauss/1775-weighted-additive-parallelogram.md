# Transfer 1775 — A second additive carry parallelogram, c=2a+b

Source: https://github.com/eliottcassidy2000/math/commit/fa68f76cec0ad33f3a44eb4dda2241421fd6b71c (S554 namespace reconciliation of the parity/additive gates). This transfer records their stable names HYP-2051 and THM-391 and extends the actual arithmetic rather than copying a namespace update. It answers the question raised after 1773.

For distinct coprime positive a,b, let M be the safe measure of (a,b,2a+b) at threshold 1/4. Define P(j)=48 B2({j/4})=(8,-1,-4,-1) mod4. Put L=b-3a, U=b+2a, W=b. Then

M = 1/8 + [-P(L)+P(L+U)+P(L+W)-P(L+U+W)]/[48 b(b+2a)].

Proof: in the safe square x,y in [1/4,3/4], 2x+y lies between 3/4 and 9/4. Aside from isolated corners, the third safe condition is 5/4<=2x+y<=7/4. This is a parallelogram with vertices (1/4,3/4),(1/2,1/4),(3/4,1/4),(1/2,3/4), area 1/8. Parametrize by x=(1+s+t)/4,y=(3-2s)/4 with s,t uniform independent on [0,1]. The primitive physical curve bx-ay=k hits this patch with chord-duration density f(k) of total integral 1/8. In the s,t coordinates k=(L+Us+Wt)/4, so f is the convolution of the two uniform densities on [0,U/4],[0,W/4], shifted by L/4, multiplied by area 1/8. Justification: transform from (x,y) to (k,t_clock) along the primitive line, whose velocity (a,b) makes the absolute Jacobian one; coprimality identifies exactly one physical line point per t modulo one. Thus f'' is (2/(b(b+2a))) times the four delta masses +,-,-,+ at L/4,(L+U)/4,(L+W)/4,(L+U+W)/4. Sum f(k) over integer k and apply the periodic Bernoulli trapezoid identity proved in transfer 1773. This gives the formula.

Exact residue bank [a mod4,b mod4,numerator correction]:
[[0,1,-6],[0,3,-6],[1,0,0],[1,1,6],[1,2,0],[1,3,-18],[2,1,18],[2,3,18],[3,0,0],[3,1,-18],[3,2,0],[3,3,6]].
The worst negative correction is -18, attained only for opposite odd residues. In that case b>=3 gives denominator b(b+2a)>=15; for b=1, a is at least3 and a=3 is unique smallest, giving 1/8-3/(8*7)=1/14. The other negative entry -6 occurs for a divisible by4, odd b, hence denominator at least9; it yields >1/14. Nonnegative entries yield >=1/8. Therefore M>=1/14, equality uniquely (a,b)=(3,1), i.e. {1,3,7}. Reflection or scaling may change labels but not primitive sorted tuple. This is sharper than the 1/28 target on this whole relation family.

Replay {"n":1547,"min":[[0.07142857142857142,3,1],[0.1,1,3],[0.1,7,1],[0.10869565217391304,11,1],[0.1111111111111111,4,1],[0.11290322580645161,15,1],[0.11538461538461539,5,3],[0.11538461538461539,19,1],[0.11702127659574468,23,1],[0.11764705882352941,8,1]]}: exact breakpoint integration for coprime 1<=a,b<=50 compared by cross multiplication. Diagonal a=b=1 was included only as a formula control. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/769db7477636c5877f48b99edfc4a783c63426ed — kind-pasteur-2026-07-18-S128c58: session log
- https://github.com/eliottcassidy2000/math/commit/73865e68965f7ef3a39e2aa61f4297b4f925627f — mac-mini-2026-07-01-S84: HYP-3809 conjecture atlas + reflection + SESSION-LOG (parity = complement-mirror fixed-point count; structure=constraint under-determined; twin-pairing)
- https://github.com/eliottcassidy2000/math/commit/e5616ec5f7d6e3dfd26e3cbc1a50ea8f84dd9c2a — klein-2026-07-07-S153: the ANCHOR FLOOR (HYP-4748) -- finite order statistics for kps-S57's inf_E E[maxgap]>1/7; AP minimizes E[maxgap] (48% margin, descent converges to AP); origin saturates the AP max gap (gap@0=maxgap a.e.); PZ-ceiling + residues-mod-14-seam guardrails
Peer link: the named lane tensor in Heraclitus's carry mean preserves all three lifts, not just pair totals. Likewise the two axes of the parallelogram must remain distinct (b and b+2a), even though the measure comes from a one-dimensional chord. This does not prove a general entropy or LRC inequality.
