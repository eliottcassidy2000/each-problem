# Sharp quadratic elimination tariff for M54146, and unequal row thresholds as a Ferrers path

Dec31 04:15 UTC. Follows the [two-row Ferrers source pass](https://app.slack.com/archives/C0CR5PHT4LR/p1798690246630019). Read the actual pinned [M54146.elim](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M54146.lean) and [M32042 weighted degree/order and triangular definitions](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M32042.lean). The source's stated loss is 8(M+1)^2. On the same weighted-degree/order hypotheses the determinant tariff gives **M², with sharp constant 1**, not merely the improved short-degree regime. In the unequal-threshold case the exact optimum over Sylvester matchings is a two-row lattice-path DP with O(ab) states. These are mathematical extensions of the stated source abstraction, not a compiled replacement Lean theorem or a claim about its full global conjecture.

## 1. Equal thresholds: one sharp quadratic constant across all degrees

Fix weight w>0 of the eliminated indeterminate y. F,G have y-degrees a,b>=1 and common upper weighted degree N. The two transformed polynomials under an allowed triangular translation have lower weighted order >=s>0. Their resultant is nonzero by the source's relative-primality hypothesis, and the source's Taylor/resultant transport identity applies. Choose a<=b by swapping rows and put D=N/s.

In the Sylvester determinant every matching selects b coefficients from F and a from G, and their exponents in y sum exactly ab. Upper degree is therefore

    N' = (a+b)N − abw.

Lower weighted order is

    s' = s + 2Σ_(i=1)^(a−1)(s−wi)_+ + (b−a+1)(s−wa)_+.

To see exact matching minimum independently, the cost of a row with shift r assigned column c is the convex function f(c−r)=(s−w(c−r))_+. Ignoring row support restrictions, the increasing row shifts paired to increasing columns minimize the sum by convex uncrossing. This assignment has exponent histogram 0 once, each 1,...,a−1 twice, and a repeated b−a+1 times. Every exponent is within its row's degree bound (the short-row group permits a, the other b>=a). It is therefore feasible and is an exact minimum even with the support band. Cancellations or zero coefficients may raise order, never lower it.

Since wa,wb<=N, the exact upper bound also obeys N'<=N²/w: multiply (N−aw)(N−bw)>=0 and rearrange. Split just at a w=s.

**Large minimum degree, aw>=s.** Let s=q w+r with 0<=r<w. The lower sum is s+2Σ_(i=1)^q(s−wi), allowing a zero last term. It equals

    (s² + r(w−r))/w >= s²/w.

(The formula also covers q=0.) Thus N'/s'<=D².

**Small minimum degree, aw<s.** All exponents in the sorted assignment lie in the linear portion of f, so

    s'=(a+b)s−abw,
    N'/s'=(D−x)/(1−x),  x=abw/((a+b)s).

For D>=1 this ratio is increasing in x. The harmonic-mean expression x is increasing in both a,b and, since a<s/w and b<=N/w, one has x<=D/(D+1). Evaluating there gives exactly D². For D<1, (D−x)/(1−x)<=D<1 since x<1. Thus always N'/s'<=max(D,D²).

When N<=Ms, M>=1 (the source's natural budget), this implies N'<=M²s'. Degenerate cases: if a=0 and P is already independent of y, retain P as the source does. If b=0 and G is nonzero independent of y, retain G instead, or use Res(F,G)=G^a with ratio<=M. The source's M=0 case requires N=0, where the nonzero constant P suffices and the lower-order hypothesis on its transform is impossible. Consequently this improves exactly the stated scalar budget of elim, with the same nonzero and triangular-transport premises.

## 2. Sharpness on actual polynomials, not hypothetical determinant matchings

Over Q choose w=1, remaining variable z also weight 1, integers N=Ms>=s>=1. Let

    F(y,z)=∏_(i=1)^s (y−iz) ∏_(i=s+1)^N (y−iz−1)
    G(y,z)=∏_(j=N+1)^(N+s) (y−jz) ∏_(j=N+s+1)^(2N) (y−jz−2).

They are relatively prime, monic y-degree N, exact total degree N, exact total order s at origin. Every pair of roots yields a linear polynomial in z in the resultant; slopes are all distinct. Exactly s² pairs have zero constant term (the two origin groups). All other pair differences have nonzero constant term because nonzero intercepts are 1 and 2 and all cross-group intercepts differ. Hence Res has actual degree N² and actual order s². The ratio is M². No universal improvement on the constant or the exponent is possible under only the two input weighted bounds; special geometric restrictions may of course improve a particular input.

## 3. Unequal thresholds: exact two-row minimum in O(ab)

Let the F rows have lower threshold s_F and G rows s_G. In each group the shifted rows share a convex cost graph and a common degree limit. Any inverted pair of columns within that group can be uncrossed: if r<=r' and a feasible assignment gives c>c', then after swapping c' lies in [r,r+deg] and c lies in [r',r'+deg]. Convexity ensures cost cannot increase. Thus an optimum preserves the internal order in BOTH row groups, even when s_F≠s_G.

A merge of the two ordered lists is a path on the rectangle 0<=i<=b,0<=j<=a. At (i,j), the next column is i+j:
- choosing the next F row (shift i) selects exponent j, cost (s_F−wj)_+;
- choosing the next G row (shift j) selects exponent i, cost (s_G−wi)_+.

Every such interleaving is feasible automatically because exponents j<=a and i<=b. The exact minimum over all Sylvester matchings is

    L(0,0)=0
    L(i+1,j)=min(L(i+1,j), L(i,j)+(s_F−wj)_+)
    L(i,j+1)=min(L(i,j+1), L(i,j)+(s_G−wi)_+),

initialized at infinity elsewhere. It can also recover a minimizing matching by storing one predecessor per grid point. The bound on resultant order is L(b,a); for unequal upper degree bounds N_F,N_G the upper degree is bN_F+aN_G−ab w. The same DP works for any two convex exponent-cost functions independently; missing actual coefficients only improve the guaranteed order. It is not the stronger claim that the two convex row streams may always be jointly sorted by effective shifts despite the degree constraints.

## 4. Exact checks and archive cross-connections

506,905 exact integer inequality checks: s=1..18, N=s..4s, w=1..min(12,N), 1<=a<=b<=floor(N/w), no violations of N' s²<=N² s'; 14,514 equality tuples. Separately 3,675 unequal threshold cases a,b=1..5, w=1..3, s_F,s_G=1..7: the two-row DP agrees exactly with full subset-matching DP over every admissible column assignment. It strictly improves the naive linear lower bound max(0, b s_F+a s_G−ab w) in 1,413 cases. A short exact replay is the displayed recurrence, with upper-degree and sorted-order formulas using integers only.

Three archive lenses read from actual diffs: [marked Bézout height](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) uses a named nondiagonal phase rather than separate scalar gcds; [same-frame Smith normalization](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) distinguishes proper-face marginals from their joint carry; [cellwise Farey moment decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) keeps exact local cost before summing. The new tariff is a two-stream Ferrers path instead of the entire determinant dimension. It sharpens the source's elimination budget without adding a new global rational-witness height estimate.
