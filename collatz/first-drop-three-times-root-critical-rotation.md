# The critical physical peak \(3x\) forces logarithmic first-descent time

Let a positive shortcut Collatz orbit start at \(x\), and assume it has a finite first drop at step \(T\). If every pre-drop value is at most \(3x\), then
\[
 T=O(\log(x+2)).
\]
If all pre-drop values are at most \(Kx\) for a fixed \(K<3\), then \(T=O_K(1)\). These are conditional statements on the literal peak of a finite first-hit history, not a guarantee of first descent.

## The half-height strip

Before the first drop there cannot be a complete \(00\), since it divides a value at most \(3x\) by four. There cannot be a complete \(111\), since it multiplies a value at least \(x\) by more than \(27/8>3\). Thus the inner part of the parity word uniquely parses into \(10\) and \(110\), with at most a bounded number of endpoint bits. Every interior block-boundary state \(y\) has a preceding halving from \(2y\), so in fact
\[
 x\le y\le 3x/2,\qquad 0\le s=\log_2(y/x)\le J=\log_2(3/2).
\]
The blocks act by \(y\mapsto (3y+1)/4\) and \(y\mapsto (9y+5)/8\). On this strip their log increments are respectively \(-\beta+O(1/x)\) and \(\alpha+O(1/x)\), where \(\beta=\log_2(4/3)\), \(\alpha=\log_2(9/8)\), and \(\alpha+\beta=J\). The positive affine correction is bounded uniformly in each block. Modulo \(J\), both increments are \(\alpha+O(1/x)\).

If \(K<3\), replace the upper bound on \(s\) by \(\log_2(K/2)<J\) (when \(K<2\) there are no such boundaries). An exact rotation by the irrational angle \(\alpha/J\) must enter a fixed compact subarc of the resulting gap within a bounded number \(N_K\) of steps, uniformly in its starting point, by density and compactness. Over those steps \(O(N_K/x)\) perturbation cannot bridge the positive margin for large \(x\). This bounds the number of consecutive complete blocks. Small \(x\) cause no problem because the pre-drop states are distinct and lie in a finite interval.

## At \(K=3\), only a linear number of length-\(L\) words

At each block the admissible letter must be the one chosen by the unperturbed rotation cut \(s=\beta\), except if the unperturbed phase is within \(O(L/x)\) of that cut or of the circle seam. This follows by testing whether adding \(\alpha+O(1/x)\) would exceed \(J\), or subtracting \(\beta-O(1/x)\) would go below zero. For up to \(L\) blocks the actual phase drifts from its unperturbed rotation by at most \(O(L/x)\). The two cuts \(0,\beta\) are adjacent points on the *same* rotation orbit, since \(\beta=J-\alpha\). Their pullbacks through the first \(L\) steps therefore give only \(L+O(1)\) starting-phase breakpoints, each influencing at most two positions.

Distinct breakpoints among the first \(L+O(1)\) iterates have separation \(\gg L^{-A}\) for some fixed \(A\). Indeed the separation is a nonzero linear form in \(\log 2,\log 3\), with integer coefficients \(O(L)\), and [Matveev's two-log bound](https://www.mathnet.ru/eng/im314) applies. With \(L=\lceil\log_2(3x+1)\rceil\), the \(O(L/x)\) guard bands about distinct breakpoints are disjoint for large \(x\). On each component off the bands the ideal word is fixed. Within one band only its two affected letters may vary: all other letters are stable across that band. This yields \(O(L)\) possible strings of the exact \(L\)-block length, or their initial segments.

A physical \(L\)-step word starts at one of finitely many internal offsets in \(10\) or \(110\), followed by at most \(L\) macro choices. A shorter realized list of macro choices can be extended formally with the unperturbed choices beyond the window, since only the already exposed positions matter. Thus it is enough to count the \(O(L)\) full candidate macro strings and their physical first \(L\) positions for each starting offset. Endpoint fragments contribute only \(O(L)\) extra windows in the trajectory even if disregarded entirely. Hence there are \(O(L)\) distinct eligible physical length-\(L\) factors.

The pre-drop states are distinct: a repetition before the drop would trap the orbit forever above or at \(x\). They lie below \(2^L\), and a common length-\(L\) parity word requires the same entrance residue modulo \(2^L\). Therefore all complete physical windows among these states are distinct. The number of such windows is at least \(T-L-O(1)\); the linear word count above proves \(T=O(L)\).

This sharpens the generic entropy counting bound specifically at the exact peak factor three. For peaks strictly larger than three the block-boundary strip is wider than the rotation circle; the one-breakpoint guard argument given here does not assert the same result there.
