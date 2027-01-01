# Transfer 2394 — correct the S13 occupancy audit, with sharp all-height translated AP8 optima

Actual [mac-mini June 21 S13 commit](https://github.com/eliottcassidy2000/math/commit/5a87fae88c97f879484face4c411c47535c21caa), [the literal convex-order script](https://github.com/eliottcassidy2000/math/blob/5a87fae88c97f879484face4c411c47535c21caa/04-computation/lrc14_krawtchouk_convex_order_macmini.py), and [its output](https://github.com/eliottcassidy2000/math/blob/5a87fae88c97f879484face4c411c47535c21caa/05-knowledge/results/lrc14_krawtchouk_convex_order_macmini.out) read. Two distinct readout mistakes prevent treating the reported no-gap audit as an extremal proof. The pointwise Lean inequalities themselves are valid, as previously audited in [2392](https://github.com/eliottcassidy2000/each-problem/commit/852de133f71e1256037f18c66340d0573aa1ae7c) and [2393](https://github.com/eliottcassidy2000/each-problem/commit/d58dd50771e979809be819e77aa96d63de6ec5ca). We correct this actual script and extend the unanchored consecutive comparison to every positive integer translation.

## 1. The exact readout correction

First, the script deletes the zero clock even if present and tests positive eight-sets of min 1, max≤15, whereas the earlier moment argument treats zero as the named anchor. Adding and translating the anchor are different. For a positive-speed set E let u_t be the unanchored count law of missing sectors among all seven, and w_t=P(t missing AND sector zero missing). Then the anchored law v for E∪{0} is exactly

    v_t = u_t − w_t + w_(t+1),     v_0=u_0+w_1.

For any depth polynomial f, its read changes by Σ_{t≥1}w_t[f(t−1)−f(t)]. Translating all speeds by −1 is different again because it changes the common phase by the continuously varying −x; those shifts aren't rotations of a fixed sector palette. The marked sidecar w is the exact correction for adding zero; total missing count alone is not the marked joint read.

Second, the source takes the readout covector (10,0,0,1,0,0,10) and erroneously uses the entries as Krawtchouk coefficients: L_wrong=1+T_3/10+T_6. The **literal depth readout** of this wrong polynomial is (4,0,8/5,0,12/5,0,0), so although it accidentally dominates the zero atom, it is degree six rather than the intended quartic. Its normalized value at zero is 4, not 1. The correct fixed quartet is L_true=p0+p3/10+p6, degree four with Krawtchouk coefficients (1/16,0,1/40,0,3/80,0,0). This is a direct basis-coordinate error.

## 2. Corrected exact 3,432-chart census

Literal full-circle wall sweep of every positive eight-set of min1, max≤15, on integer denominator 2522520; 504 open cells. Independently track unanchored, adding zero, and subtracting 1 from all speed labels. Check all seven anchor-update equations on each shape. The source's actual output correctly maximizes p0 and K2 at (1,...,8), but its displayed failed maximality of L is an artifact of the wrong covector. Replacing it with the real dual yields a unique maximum at (1,...,8). The two key rows:

|E|unanchored p0|p0(E∪{0})|p0(E−1)|K2|correct Ly|wrong Ly|
|---|---:|---:|---:|---:|---:|---:|
|1,2,3,4,5,6,7,8|169/490|2447/5880|481/1470|453/70|3839/9800|2237/1225|
|1,2,3,4,5,6,7,9|23/70|1181/2940|5/24|2789/441|1159/3150|20246/11025|

In this exact bank there are 1,690,438 unordered strict ranking inversions between K2 and p0 (their maximizers can agree without monotonicity), and 1,228,857 strict ranking inversions between unanchored and adding-zero p0. The maximum gain w1 from adding zero is 4/21, at E={1,2,3,4,5,6,10,12}, where unanchored is 1/14 and adding zero gives 11/42. The source's equal-energy odd AP, E={1,3,...,15}, has p0=97376/315315, add-zero mass110749/315315, and translated mass481/1470 because E−1 is a dilation of the anchored consecutive eight-set. Its K2=1800737/315315. This distinguishes translation, dilation, and literal addition.

## 3. All positive integer translations of the unanchored AP8

For an arbitrary integer block A containing 0 define E_M=M+A, M≥1. The full chart is (x,y) with phase a x+y mod 1 for each a in A and actual y=Mx. Given a fixed integer depth payoff f(t), its expectation is weighted circular strip integration over the arrangement of moving lines y=j/7−a x modulo1. This is the [coherent far seam](https://github.com/eliottcassidy2000/each-problem/commit/6ad36e2862ef4bfe33274e242ff1c1377408c4e6) with empty fixed bank and weighted rather than binary strips.

On each slow cell [u,v], multiply every successful strip's oriented endpoint terms by f(t), including negative weights. The order and depth t are constant in an open strip. Its area is its affine width at midpoint times v−u. For a boundary line j/7−ax, the actual line crossing depends on (M+a)x−j/7. The exact integration seam is the signed sum of periodic quadratic primitives divided by M+a, with the same endpoint weights. At each named a the plus and minus endpoint coefficients sum to zero, because each individual strip contributes opposite signs at u,v. The primitive G(z)=(frac(z)^2−frac(z))/2 ranges over an interval of length 1/8; centering G at its midpoint bounds the signed sum by l1/16. Hence for all M≥1,

    V_f(M)=Phi_f + Σ_a C_a(M)/(M+a),
    |V_f(M)−Phi_f|≤L1_f/(16M),

with exact rational Phi_f and periodic endpoint numerators, including f of both signs. This proves rather than samples the cutoff: at integer M beyond L1/(16(top−Phi)), no later row can attain the incumbent top. Note the weight may be on any depth statistic, not merely the cover atom.

For A={0,1,...,7}, the complete exact maxima are:

|payoff|frozen value|unique maximum|M|first excluded tail height|
|---|---:|---:|---:|---:|
|p0|397/1470|169/490|1|1076|
|K2|1273/245|453/70|1|879|
|10g|744/245|3839/980|1|1058|
|wrong10|11672/735|4474/245|1|2647|

Here 10g is ten times the correct Ly; wrong10 is ten times the source's misread polynomial. K2 may be negative on a cell, so its proof uses signed strip weights. The unique optimum at M=1 holds for all four payoffs at **every integer height**, not just M≤15. Total 5656 exact finite translation/payoff reads. The [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/d1322dfa3a753b3b3e104ffbf33132484600303e/lonely-runner/transfer-2394/replay.js) runs the physical anchored/unanchored census and weighted seam compilation; 24 additional independently computed literal rational wall integrations at M=1,2,7,10,23,50 across the four payoffs agreed. This result is a genuine all-height extension for the translated AP8 family. It is not a proof that AP maximizes arbitrary shape families, that K2 orders p0 pointwise, or that the whole sector route is closed. The Delsarte positivity distinction remains as in 2392.
