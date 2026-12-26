# Minimax backward feasibility is constant within each ternary-precision band

Following the [full inverse-tree period](https://github.com/eliottcassidy2000/each-problem/commit/02df699194184af613a1b2a6aff1e9144e2f9871), use \(E(x)=2x\) and \(O(x)=(x-\epsilon)/3\) when \(x\) is even and \(x\equiv\epsilon\bmod3\), for \(\epsilon=\pm1\). Let \(h=\lceil D/\log_2 6\rceil\). The eventual predicate that a depth-\(D\) backward path stays at or below its initial root does not merely factor modulo \(2\cdot3^h\); it is **the same residue subset for every depth in that band**. Moreover the density of this subset is
\[
O\!\left(\frac{\exp[-h(\log3-G(\rho))]}{\sqrt h}\right),
\qquad
\rho=\log_2 3,\quad G(\rho)=\rho\log\rho-(\rho-1)\log(\rho-1).
\]
Here only backward paths are selected; no convergence statement is implied.

## Band identity and count
For sufficiently large roots, the predicate is equivalent to all visited affine slopes being at most one. For an explicit sufficient root cutoff \(m>2^{D+1}\) on both signs, a length-\(j\) prefix with \(o\) odd inverses has form \((2^{j-o}m-\epsilon C)/3^o\), where \(C\le 2^{j-o}\sum_{i<o}(3/2)^i<2^{j+1}\). Indeed the \(i\)-th odd inverse must be preceded by at least \(i\) even inverses (indexing \(i\) from zero). Comparing the integer numerator slope \(2^{j-o}\) with \(3^o\) now decides the sign of displacement; equality is impossible for a nonempty prefix.

One needs at least \(h\) odd inverses. Conversely any legal nonexpanding prefix that reaches its \(h\)-th \(O\) can finish by \(E\)'s, since the terminal slope \(2^D/6^h\) is below one. The prefix that ends at the \(h\)-th \(O\) has length at most \(1+\lfloor(h-1)\log_2 6\rfloor\): just before that last inverse its slope is at most one and its odd count is \(h-1\). This length is exactly the first depth of the band. Hence the needed predicate and all its counts depend on \(h\), not \(D\) within the band. Before \(h\) odd inverses all gates are decided modulo \(2\cdot3^h\).

Such a prefix starts with \(O\). Its \(h-1\) gaps between successive \(O\)'s have positive lengths and total at most \(\lfloor\rho(h-1)\rfloor\). Each fixed word with \(h\) odd gates and initial even parity admits at most one residue class modulo \(2\cdot3^h\), since the final denominator is \(3^h\) with a dyadic unit coefficient. There are at most \(\binom{\lfloor\rho(h-1)\rfloor}{h-1}\) gap words. Stirling proves the stated density bound. This count ignores some prefix-slope inequalities and need not be sharp.

## Exact minimality checked through eleven precision levels
Exhaust every residue modulo \(2\cdot3^h\) at the first depth of its band. Recursively use only edges satisfying \(2^j\le6^o\), and stop at the \(h\)-th \(O\). The following table records \(h,D_{\min},\#\text{accepted}\), and one residue changed by the shift \(2\cdot3^{h-1}\), on the plus rail:
```text
1 1 1 2
2 3 1 10
3 6 2 16
4 8 3 52
5 11 6 52
6 13 10 214
7 16 22 322
8 19 50 700
9 21 104 790
10 24 254 484
11 26 538 484
```
Every accepted residue is even and the set is nonempty (the residue \(-2\epsilon\) admits the alternating prefix), so the shift by \(3^h\) is not a period either. The two maximal proper divisors test the least period. The minus rail is the reflection \(m\mapsto-m\) on residue classes. Thus \(2\cdot3^h\) is the exact least eventual period for every band \(h\le11\), through \(D=28\). Whether the minimax predicate uses every one of its available ternary digits for all larger \(h\) remains open.
