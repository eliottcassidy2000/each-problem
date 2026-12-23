# S217 extension: exact per-run reversal-defect extremum and critical-window run entropy

Rotation 77/5413. [S217 run-entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/run-entropy/PROOF.md) proves delta(n)=n rev(n)/2^a-f(n) is a sum of one-run increments, upper bound 3r/4, and a zero-density obstruction for run fraction rho<1/4. The source explicitly left the run-defect constant unoptimized. Here the exact finite-r extremum and a vanishing-density threshold approaching 1/4 are established. These statements concern the inherited cut-labeled binary template, not all tournaments.

## 1. Sharp defect at exactly r nonempty one-runs

Use the source notation: before run j the reversed prefix fraction u lies in [0,1/2), a run of ell>=1 contributes

    delta_j = u + (1-u)2^-ell.

If z>=1 zeros separate it from the next one-run, the next prefix fraction is u'=(1-t)/2^z, t=(1-u)2^-ell. With initial u=0 (leading zeros immaterial), the exact maximum among words with r one-runs is

    M_r = 2r/3 - 2/9 + 2/(9*4^r),        r>=1.             (1)

It is attained precisely by the alternating word 101...01 with each one-run and each internal zero-run of length1, up to leading/trailing zeros. (With one run, no internal separator needs specification.)

Proof using a finite-horizon value function: let V_r(u) be maximum remaining defect over r runs, beginning at u, and V_0=0. If V_(r-1)(u)=a+c u with 0<=c<2, then the combined first and rest contribution is u+t+a+c(1-t)/2^z. If a later run exists, c>0, so optimal z=1 uniquely. With z=1, coefficient of t is 1-c/2>0, so ell=1 uniquely. The same choice of ell=1 is forced when V_0 is zero. Thus the value function is affine with slope c_r=1/2+c_(r-1)/4<2 and intercept a_r=a_(r-1)+1/2+c_(r-1)/4. This proves the alternating configuration maximizes. Evaluating its run sum gives (1): u_j=(1-4^(-(j-1)))/3, delta_j=(1+u_j)/2. The slope recurrence also proves uniqueness of every meaningful internal gap. This sharpens the source's 3/4 coefficient to 2/3 with the exact finite correction.

An exact stability ledger can be retained. Append a fictitious single trailing zero after the last one-run, defining u_(r+1). Then

    (2/3)r-delta
      =(2/3)u_(r+1)+sum_j [(1-u_j-2t_j)/3
                                    +(2/3)((1-t_j)/2-u_(j+1))].

Every term is nonnegative. A run of length>=2 costs at least 1/12 in the first term (u_j<1/2), and an internal zero-run of length>=2 costs at least 1/12 in the second (t_j<=1/2). Thus the number of nonalternating long-run/long-separator events is bounded by 12*((2/3)r-delta), with both kinds counted separately. This is a physical run tariff rather than an estimate using run count alone.

## 2. Sharpen zero-density shortcut to the moving critical window

Consider the fixed finite strong-core bank and legality condition of the source. Every recipe for N<=X has total padding length k<=L=floor(log2 X). Let the permitted total one-runs at target N be

    r <= (log2 N)/4 - sqrt((log2 N)*ln(log2 N)/8).          (2)

Then the number of targets <=X having at least one such recipe is

    O(X/sqrt(ln log2 X)) = o(X).

This moves the previously fixed fractional gap rho<1/4 up to the critical fraction with only a sqrt(log N log log N) deficit, and includes its sharp coefficient for this upper-bound argument.

Proof: the right side of (2) increases eventually; bounded small N can be ignored. At X it is L/4-sqrt(L ln L/8)+O(1). The original separator-zero encoding counts for each split at most sum_{j<=R} binom(k+2,2j) with R the integer bound above. There are k+1 splits; let B be the fixed core-cut inventory size. The key is not to replace *every* k by L in the binomial sum. For k<=L-3 log2 L, trivially sum B(k+1)2^(k+2)=O(X/L²). For the remaining k, n=k+2=L+O(log L) and the even-index binomial sum is at most 2^n P(Bin(n,1/2)<=2R), where the endpoint lies below the mean by

    d=n/2-2R=sqrt(L ln L/2)+O(log L).

For such d, the binomial lower-tail bound with prefactor is

    P <= O(sqrt(n)/d) exp(-2d²/n).

To verify it directly, the ratio of consecutive binomial masses going left from t=n/2-d is at most t/(n-t+1); summing a geometric series bounds the tail by O(n/d) times the mass at t. Stirling's factorial inequalities give that mass <=C/sqrt(n) exp(-2d²/n) as t/n→1/2 (the entropy deficit is at least 2(d/n)^2). These estimates are uniform in the O(log L) remaining band. Here exp(-2d²/n)=L^-1 exp(o(1)), sqrt(n)/d=O(1/sqrt(ln L)). Hence each level contributes at most O((k+1)2^k/(L sqrt(ln L))). Summing the levels geometrically, rather than charging L levels at their largest size, gives O(X/sqrt(ln L)). This bounds recipes and therefore distinct targets, without assuming target occupancy.

More generally a deficit c sqrt(log2 N ln log2 N) with c>=1/sqrt8 implies zero density by the same proof (rate O(L^(1-8c²)/sqrt(ln L))). This is a sufficient obstruction from counting, not a sharp actual boundary: it does not say that c<1/sqrt8 yields positive density or that any target has a unique recipe.

## Exact controls and structural crosswalk

65,535 positive binary words below 2^16: computed reversal defect by exact dyadic recurrence, counted runs, and checked (1); each extremal alternating word fits its exact maximum. The entropy theorem is analytic, not extrapolated from those checks.

Three archive roots: S217 reversal-product and legal-length bound; S84 exact local bit-flip/converse collision shell (https://github.com/eliottcassidy2000/each-problem/commit/cb9006f9c50b8dfa441c69687a78e45af5c93a2d); KPS S14 exact Z-run chamber clock (https://github.com/eliottcassidy2000/each-problem/commit/0ba6044e22c1330615e487391af70d765ddcfc4f). Peer S245's separate fixed-letter run-budget threshold (https://github.com/eliottcassidy2000/each-problem/commit/d72c39d621748573ebc3f0931e9e72df2e5b58ad) also needs the polynomial prefactor at criticality, but uses a DIFFERENT physical alphabet/length growth. Hardy's #151 cone odd-run tariff and Neményi S146's boundary-start histogram both similarly retain individual run boundaries rather than only total parity.

Next gate: exploit the sharp near-extremal run-defect ledger to constrain which target offsets can be repaired without assuming arbitrary independent padding factors. Three-core occupancy and Chan–Pak remain open.
