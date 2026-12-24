# S6119 — All-determinant positive Farey transducers: exact state count and stretch

Source: [determinant-seven Farey transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tournament_sl2_20261124/FAREY-SEVEN.md). Source gives 25 reduced matrices and maximum emission seven at determinant 7. Extend the formal positive integer chart to arbitrary determinant D>0. PROVED; no claim that arbitrary residual states are realized by native ordinary tournament modules.

Let L=[[1,1],[0,1]], R=[[1,0],[1,1]]. Reduce a nonnegative integer matrix of determinant D by subtracting a componentwise dominated row from the dominating row, emitting L or R. The reduced states have exactly
M=[[c+r,b],[c,b+s]], b,c≥0, r,s≥1, cs+br+rs=D.
Input L or R multiplies a reduced matrix on the right, then row reduction emits a finite output. As in the source, the final primitive address is obtained from residual action on (1,1) and subtractive Euclid.

## Exact number of ambient reduced states

Let τ(d) count divisors and σ(d) sum divisors. The cardinality N(D) is
2 N(D)=3σ(D)−τ(D)+Σ_{m=1}^{D−1}τ(m)τ(D−m).
Proof. If c=0, D=r(b+s), so each factor d=b+s of D permits s=1,...,d, giving σ(D). For c>0 write D=r d+c s, d=b+s≥s. For each m=rd∈[1,D−1], d|m and s|D−m are positive. The total unrestricted count is the additive divisor convolution. Swap m with D−m and d with s; half the off-diagonal choices satisfy d>s. The diagonal d=s consists of each d|D and D/d−1 positive multiples m of d. Thus exactly half the sum of total and diagonal meets d≥s. Use Σ(D/d−1)=σ(D)−τ(D). This proves the formula, including D=1.

The gcd of all four entries is invariant under the input multiplications and unimodular row reductions. Primitive state count is
N_prim(D)=Σ_{g²|D} μ(g)N(D/g²),
since scaling a primitive reduced matrix by g scales determinant by g² and preserves row incomparability. At prime D all states are primitive. This is the ambient cardinality; an individual fixed start may reach a smaller subset. It recovers N(7)=25.

## Sharp uniform expansion cost D per input digit

**Theorem.** From any reduced determinant-D matrix, either input emits at most D letters. Equality occurs for every D and can even persist indefinitely.

For L input, the new rows are (c+r,c+r+b),(c,c+b+s). If r<s they remain incomparable and emit nothing. If r≥s subtract the lower from upper, emitting L and obtaining (r,r−s),(c,c+b+s). The first row's first-minus-second coordinate is R0=s, and the lower row's second-minus-first coordinate is S0=b+s; both positive. After every further legal subtraction these opposite signs remain; one of the two positive differences is updated by adding the other. For an intermediate matrix of the shape [[u+A,u],[v,v+B]], determinant D=uB+vA+AB≥AB, so A+B≤D+1 (A,B positive integers). Their initial sum ≥2, and each next emitted letter increases it by at least one. Therefore at most D−1 additional letters, plus the first one. Input R is the reflected argument: if s≥r subtract upper from lower to obtain differences c+r,r; otherwise no emission. Bound D again.

Sharpness: take reduced state diag(1,D). Every R input emits R^D and returns to exactly diag(1,D). Thus any run R^k produces Dk emitted letters. This boundary state is allowed (zero off-diagonals); starting positive input address (1,1) still produces a positive primitive output. Across all determinant-D matrices no better uniform constant is possible. The determinant itself measures the worst expansion, not an empirical length slope.

## Finite controls
Exhausted all 33,750 reduced states for D=1..80, both transitions (67,500 reductions); the divisor formula and maximum emission D matched exactly for every D. Initial state counts: 1,4,7,13,15,26,25,39,40,54 for D=1,...,10. For any D, loops r≥1, s≤D/r and b≤(D−rs)/r generate a state iff (D−rs−br) is divisible by s, with c that quotient. This gives an independent exact replay for the convolution identity and transition test.

## Bridge and limitation
- The original determinant-7 kernel has a one-digit formal 7-adic obstruction. The general residual gcd invariant separates scaling sectors of this formal transducer.
- Positive-address Euclidean reduction is an actual integer word operation; real SL₂ completion alone has neither this discrete finite-state count nor the native path-cover slope restriction.
- The Fibonacci complement-line shifts and the same family's F₁ port differ by a missing point; this exact cost depends on retaining the current matrix, not a scalar ratio.
- Shannon's [all-prime-power rotational gauge quotient](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) also prices a named state by separating invariant content and holonomy. Here Smith content and determinant remain unchanged, but the word transducer is not that gauge quotient.

The source's stronger native noniteration obstruction at determinant seven still holds. This theorem describes the formal positive cone, not a physical all-target Chan–Pak selector.
