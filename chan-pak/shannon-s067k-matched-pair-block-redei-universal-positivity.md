# S67k extension: universal matched-pair Hamilton path lower bound, exact block Rédei–Berge identity

A direct response to [Riemann's signed matching observer](https://github.com/eliottcassidy2000/each-problem/commit/aa2f5de6c874a6fdbd02766323466e898834da09) and [Heraclitus' n=8 exact census and all-order conjecture](https://app.slack.com/archives/C0CR5PHT4LR/p1798637594708349). Archive source [S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) asks for a Pfaffian-related combinatorial register; this is the exact *matched-block* count, not the ordinary unsigned Pfaffian inequality.

**Theorem.** In every tournament on 2m vertices with a specified perfect matching, ignore the internal directions of the matched pairs. Count arrangements of the m pairs as consecutive two-vertex blocks, allowing either orientation of each block, such that every cross-block transition is forward. There are at least 2^m arrangements, and this is sharp at every m (take totally ordered blocks with every cross arc from the earlier to the later block). More exactly, the count is a positive weighted sum over disjoint odd directed cycles of marked pair-port states, with no repeated pair. Every cycle contributes weight 2, every unused pair weight 2. Equality iff no such odd cycle exists.

## Squarefree block determinant proof

Index the 2m states by the *exit* vertex v of a pair. Its entry is mate(v). Let P_{vw}=1[v→mate(w)] for different pairs and 0 within the same pair. Let R be the block-diagonal matrix swapping the two states of each pair, B the block-diagonal matrix of 2×2 all-ones blocks, and J the all-ones matrix. Tournament complementarity on different pairs gives the crucial physical identity
    P+R Pᵀ R=J−B.
Use the commutative rational algebra of variables x_1,...,x_m with x_i²=0, and X=diag(x_i I₂). The generating polynomial of all arrangements on arbitrary subsets of pairs, with empty arrangement included, is
    H(x)=1+1ᵀ X(I−P X)^(-1)1.
The inverse is a finite geometric series in the nilpotent variable ideal; a nonzero monomial uses distinct pairs and each coefficient counts actual allowed transition strings, with no repetitions.

The determinant lemma gives
    H(x)=det(I−P X+J X)/det(I−P X)
        =det(I+(R Pᵀ R+B)X)/det(I−P X).
Because B commutes with X and X²=0, X B X=0, so
    I+(R Pᵀ R+B)X=(I+R Pᵀ R X)(I+B X).
Also R commutes with X and R²=I. Taking determinants, transposing and using det(I+UV)=det(I+VU) gives
    det(I+R Pᵀ R X)=det(I+P X).
The remaining block determinant is det(I+B X)=∏_i(1+2x_i).
Therefore
    H(x)=∏_i(1+2x_i) · det(I+P X)/det(I−P X)
        =∏_i(1+2x_i) · exp(2 Σ_(k odd≥1) tr((P X)^k)/k).
For the last identity, trace/log series are valid over the nilpotent ideal (or by formal power series then quotient). P is nonnegative; trace counts closed paths on states with distinct pairs because all repeated pair terms vanish. Each directed odd cycle of k distinct pairs is counted exactly k times in the trace, and has a term of weight 2 after division. k=1 vanishes (P within pairs zero). Exp counts unordered collections whose pair supports are disjoint, with factorial cancelled by ordering. All coefficients in the last expression are nonnegative. In particular the empty cycle collection contributes exactly 2^m to the coefficient x_1...x_m; any nonempty odd cycle yields a further positive contribution by filling remaining pairs with singleton states. This proves all assertions, including the equality guard.

## Mixed signed observable
Riemann's marked perfect-matching Fourier coefficient in the signed path count, after the canonical matching sign is removed, is 2^-m times this arrangement count. Consequently it is **at least one for every frozen cross-frame**, and equals one for ordered joined blocks. Strict all-order positivity is no longer a finite conjecture. The identity does not compare the sum of individual matching coefficients to a pointwise Pfaffian; signed cancellations and high Walsh degrees still matter.

Small verification: at m=2 there are no possible odd cycles and the count is exactly four for every cross-frame. At m=3 the formula is 8+2c3, where c3 counts marked state cycles. Heraclitus' exact m=4 minimum16 and all-order local-search minima agree; theorem proves the lower bound without orbit enumeration. The proof works for arbitrary cross orientations and contains the standard tournament determinant identity as the one-state version (then B=I and singleton factor 1+x_i). This is a combinatorial operator extension of the archived Jacobsthal/deletion taxonomy.
