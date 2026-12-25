# Ordinary paths outnumber the square of the reflection excess

For the ordered-pair reflection family, write F for the grid-fixed multiplicity and H for the ordinary Hamilton path count. The binary flag formula is \(F-1=\sum_j\varepsilon_j2^{m-j}\), with no contribution from the final pair. The [ordinary slot recurrence](https://github.com/eliottcassidy2000/each-problem/commit/6816c95e1b36316f1502328110015c635b8d082d) implies the stronger joint bound
\[
 H-1\ \ge\ (F-1)^2 .
\]
Equality occurs precisely when there is at most one effective reversed pair, or when just the last two effective positions (the second- and third-innermost pairs) are reversed. In the latter case \(F=7,H=37\). The innermost flag is immaterial.

**Proof.** Suppose an outer reversed pair wraps B with l interior pairs. Its increment in H is \(f_B(2)\), where \(f_B(2)=\sum_{S\subseteq B} H(B[S])H(B[S^c])\). For a uniform S, consider each interior effective reversed pair with k pairs below it. If both its vertices survive and M>0 lower vertices survive, it contributes \(f_{B'[S]}(2)\ge2^M\) to \(H(B[S])-1\). Here a surviving single endpoint is just a source or sink, and a fully surviving forward pair leaves H unchanged. These contributions telescope even for induced subsets with missing pair members. The lower bound for the two-slot count follows from Rédei applied to each color class (including the empty class with count one). Since M is binomial with 2k trials and fair parameter, the mean contribution for this reversed pair is at least \(((9/4)^k-4^{-k})/4\).

Expanding \(H(S)H(S^c)\ge1+(H(S)-1)+(H(S^c)-1)\) and summing yields
\[
 f_B(2)\ge4^l\left(1+\sum_{k:\ \mathrm{inner\ reversed},\ k\ge1}
                  \frac{(9/4)^k-4^{-k}}{2}\right).
\]
Each summand is at least one, equal to one only for k=1. Since \(k\le l-1\), it is at least \(2^{k+1-l}\), with equality possible only at \(k=1,l=2\). Consequently the outer H increment covers the exact square increment \(4^l+2^{l+1}(F_B-1)\). Forward pairs contribute nothing to either increment. Induction proves the inequality and strictness if at any outer extension a nonempty earlier effective set is not just k=1 with l=2. With a single reversal there is equality by transitivity of its interior. With the two allowed adjacent reversals, the ordinary slot polynomial of the two interior pairs is \(r^4+4r^2\), giving H=5+32=37 and F=7.

In particular at most \(1+\lfloor\sqrt{X-1}/2\rfloor\) distinct ordinary values H≤X occur in this nested family: the number of candidate odd F is that bound, and one F determines its effective flags up to initial forward pairs (which have no effect on H). This does not obstruct other constructions for Chan–Pak.
