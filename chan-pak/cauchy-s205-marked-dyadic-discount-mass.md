# Session 205: marked bit-reversal mass with arbitrary dyadic discounts

Rotation 61/5413. Historical [S205 scope correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md), repairing S82's false uniform error for unbounded b. This extension puts the discount into the main term itself and generalizes to any finite dyadic receiver. It is a first moment, not pointwise coverage.

Let g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2). For v>0 let rho(v)=C_n(v)/2^n, n its bit length, C_n reversal followed by complement. The complement is essential; using ordinary reversal on odd low bits gives the wrong mass. Fix a,c>=1, k>=0, K=2^k, residue r in [0,K), and an arbitrary discount b_r (positive or negative). Define

    I_r=[u,u+1/K), u=C_k(r)/K;
    Y=X+b_r-c; L=max(Y,0)/c;
    R=(1/a) ln((c+a(u+1/K))/(c+au)).

Count positive integers v≡r (mod K) with a g(v)+c(1+v)-b_r<=X. Uniformly in all the displayed parameters,

    C_r(X)= max(Y,0) R
            + O(1+sqrt(L/K)+(2+log_2(2+L)) aR).

The absolute implied constant does not depend on k, r, a, c, or b_r. The optional v=0 contribution is exactly [a+c-b_0<=X]. Summing over selected r gives a marked bank theorem (sum absolute errors). This is valid even when discounts are comparable to or much larger than X.

## Proof

If Y<=0 there are no positive v. For Y>0 first count the ideal inequality v(c+a rho(v))<=Y. In each dyadic block [2^j,2^(j+1)) with j>=k, the marked residue fixes the k low bits and hence rho lies in I_r. The j-k remaining free bits partition into a high group of floor((j-k)/2) bits and a low group of ceil((j-k)/2) bits. Scale the block's v coordinate by its length and rho by the width of I_r. The high group fixes the x cell; the low group in reverse-complement order fixes the y cell. Each rectangular grid cell contains exactly one actual bit-reversal point. Discrepancy in the count below the monotone graph v=Y/(c+a rho) is bounded by the number of cells meeting the graph or clipped vertical boundary, at most a constant times 2^((j-k)/2). A monotone graph crosses at most one sum of the grid's two side counts (with a fixed multiplicative allowance for boundary points). This argument handles all last-block cutoffs, not just complete bands. For blocks below 2^k there is at most one marked positive integer in their union, and the continuous volume is <=1. Summing the geometric errors over blocks through L gives the ideal count

    J_r(Y)+O(1+sqrt(L/K)),
    J_r(Y)= integral_{I_r} (Y/(c+a t)-1)_+ dt.

At each t, replacing the integrand by Y_+/(c+a t) changes it by <=1, so |J_r(Y)-Y_+ R|<=1/K.

The source S84 local formula gives 0<g(v)-v rho(v)<=1+#10(v)<=2+log2(2+v). Put D=a(2+log2(2+L)). The actual count is sandwiched by the ideal counts at Y-D and Y, because every candidate v<=L. The lower ideal count is zero if Y-D<=0. The map J_r is R-Lipschitz on the real line, since the positive part is 1-Lipschitz. Thus the entire perturbation costs at most D R, rather than a global term b_r/c or (a/c)log. This proves the formula.

## Explicit parity correction to the historical b counterexample

For e(v)=[v even] including v=0, take k=1, b_0=b, b_1=0. The even receipt has I_0=[1/2,1), the odd receipt I_1=[0,1/2), so (write t_+=max(t,0))

    C(X) = (X+b-c)_+/a ln((c+a)/(c+a/2))
          + (X-c)_+/a ln((c+a/2)/c)
          + [a+c-b<=X] + error,

with the two individual error bounds above. For fixed a,c,X and b→∞, slope is exactly ln((c+a)/(c+a/2))/a, and the error is O_{a,c,X}(sqrt b+ln b). At the source counterexample a=c=X=1, the leading coefficient is ln(4/3), not ln(3/2). For fixed b and X growing, the two logarithms telescope back to the original (X/a)ln(1+a/c) main term to O_{a,b,c}(1). This makes the scope correction quantitative, and exposes the distinct masses of even/odd discounted points.

## Structural and computational crosswalk

- S82 local F1 prime mass (https://github.com/eliottcassidy2000/each-problem/commit/d9a9aefc87b53a0fe34ce7cf982da0ab4f0bb2a0): congruence-conditioned intensity, here on dyadic rather than CRT cells.
- S193 local g concatenation and S84 sharp window balance (https://github.com/eliottcassidy2000/each-problem/commit/cb9006f9c50b8dfa441c69687a78e45af5c93a2d) provide the exact complement/reversal correction. S83's marked character rank separates modular period saturation from the continuous mass.
- Peer S206 [exact periodic scale portrait](https://github.com/eliottcassidy2000/each-problem/commit/627c7f229edf525763312c7690871c7ac1551147) likewise retains a physical scale mark rather than merely its limiting invariant. Here each marked cell has its own explicit integral and a uniform clipped-block error.

Exact controls: k=0,...,5, every residue; a in {1,3,19,89}, c in {1,7,31}, Y in {-2,0,1,17,144,511,2048}. 5,292 direct integer counts. The largest numerical ratio of absolute main-term error to the displayed O-scale (coefficient one) was below 0.721; this is a control, not a claim of an optimal constant. The proof uses no probabilistic independence.

Next gate remains S205's real major-arc integral minus integrated minor-arc absolute bound. This marked first moment gives better uniform weights and tells exactly which dyadic receiver masses survive, but cannot stand in for that cancellation.
