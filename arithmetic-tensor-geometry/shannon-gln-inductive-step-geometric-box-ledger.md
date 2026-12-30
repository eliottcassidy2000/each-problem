# Exact ceiling-controlled volume ledger for successive BatchInductiveStep applications

Complete pinned source [Boxes/InductiveStep.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Boxes/InductiveStep.lean). It defines stepP=(3, C K v lg w, C K v lg w, 0, x v), BatchInductiveStep with explicitly named admissibility conditions, and shrink(e), which constructs parameters c>=2, c^e<=x, c2>=2, c2²<=2^C, x<=C. Its actual proof uses surviving bins, Step.exists_x, transfer, inst_of, four-word crossing sizes, batch, and Step.books; I read the complete source but have not replayed its kernel or verified every imported dependency.

The following is an elementary consequence for a series of *admissible* applications with the same parameters, not an assertion those applications can always be continued.

Write the current input width as w_old=x w, row count W, and named length N. Set next W'=ceil(c W/c2), N'=c2 N, w'=w. The required inequality cW<=c2 W' is exact. Put V=W N w_old and V'=W' N' w'. Then
    V'=(c W+epsilon) N w, 0<=epsilon<c2,
    V'/V=(c+epsilon/W)/x <= (c+1)/x,
where W>=c2 follows from the source lower bound W>=2^(T/2+C) and c2^2<=2^C. Thus for e>=2 one has rho=(c+1)/x<=3/4 uniformly (for e>=3, rho<=3/8). The ceiling causes no growing damage to the volume while admissibility persists.

The source stepP uses v=W N w=V/x. Its last S coordinate is exactly V, while its cm and s increments are C K (V/x) lg(w'). If there are d admissible steps, total added S<=V_0/(1-rho), total added cm,s<=C K V_0 lg(w_0)/(x(1-rho)), added ep=3d, added alpha=0. Here w_0 is the initial full width; use monotonicity of lg. The next volume after d steps is <=rho^d V_0. These estimates are finite even if the number of levels is not specified in advance, unlike summing a fixed per-level upper budget dV_0.

For an exact telescoping variant use V'<=rho V, giving V <=(V-V')/(1-rho). Therefore the sum budget for each stage is charged to actual discarded volume, not repeated projected scale. This is analogous to [the equality-forest quotient ledger](https://github.com/eliottcassidy2000/each-problem/commit/66d014092ac9f9666203f65266a19855a9aeac08), where overlapping equality constraints cost rank increments rather than the sum of nominal ranks. The two invariants are different (volume versus rank).

Crucial limit: BatchInductiveStep requires W lower bound and other inequalities (including divisibility n|w, N<=2^k, 2k<=tau, C(tau+1)<=w, C WN<=2^T, T<=Nw and v0<=WNw). All must be checked at each level. The geometric estimate alone does not verify those guards or prove a global statement of abc, diagonal argument, or a new Lean theorem. It is a literal budget for composable valid steps.
