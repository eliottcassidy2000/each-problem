# Simultaneous signed-power tests can miss rare transition scales

This strengthens the [oscillatory scalar control](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md). The example is **not** an extremal progression-free function. It tests which weakenings of the dossier's signed means cannot suffice using scalar partition/product inequalities alone.

Choose a positive twice continuously differentiable function \(\rho(s)\) on \(s\ge0\) that alternates between \(0.9\) and \(1.1\) on plateaus between successive squares \(j^2\), with transition intervals of a fixed length at the square boundaries. Start well beyond zero, and ensure \(|\rho'|,|\rho''|\le1/20\) by spreading each transition, for example with the quintic smoothstep \(6u^5-15u^4+10u^3\) over length 20. Define
\[
 G(t)=\sqrt{1+t}\,\rho(\log(1+t))-\rho(0),\quad
 R(x)=x e^{-G(\log x)},\quad F(x)=G(\log x)+\rho(0)\quad(x\ge1).
\]
Here \(G(0)=0\), \(0<G'<1\), and \(G''=(\rho''-\rho/4)/(1+t)^{3/2}<0\), evaluating \(\rho,\rho''\) at \(\log(1+t)\). Thus R increases, its density decreases, R is subadditive, and \(R(xy)\ge R(x)R(y)\). The density comparison is uniform on \(|\log u|=o(\sqrt{\log x})\) by the derivative bound. But \(G(t)/\sqrt t\) has two different plateau limits, precluding the fixed-coefficient equivalent.

For a fixed integer \(p\ge2\), put \(E_p(x)=F(x^{p^2})-F(x^p)^2/F(x)\). Let \(t=\log x\) and \(s=\log(1+t)\). If the interval in s of length \(2\log p\) to the right of s stays within a plateau, all three points use the same constant C. Then
\[
 E_p(x)=C\left(\sqrt{1+p^2t}-\frac{1+pt}{\sqrt{1+t}}\right)
       =O_p((1+t)^{-1/2}).
\]
Indeed the numerator after rationalizing is \((p-1)^2t\), and the denominator is \(\sqrt{1+t}\big(\sqrt{(1+t)(1+p^2t)}+1+pt\big)\). For each fixed finite bank of powers, the excluded s-intervals up to S have total length only \(O(\sqrt S)\) (constant depending on the bank). Hence all its tests tend to zero simultaneously on a set of density one **in the double-log coordinate**, not necessarily in natural density.

There are also two simultaneous subsequences of *ordinary signed-mean* convergence to zero, one centered in the \(C=0.9\) plateaus and one in the \(C=1.1\) plateaus. Choose integers N with s(N) deep in these plateaus. For \(\sqrt N\le n\le N\), one has \(s(n)\ge s(N)-\log 2\), and the whole fixed bank stays on the plateau for large N. Their total contribution divided by N is \(O_p((\log N)^{-1/2})\). The smaller n contribute \(O_p(N^{-1/2}\sqrt{\log N})\) since \(F(x)\asymp\sqrt{1+\log x}\). Both ordinary means (and any fixed finite bank) therefore vanish along each of the two subsequences, while \(G(\log N)/\sqrt{\log N}\) has different limits along them.

This does not contradict a criterion requiring a full signed square mean or an anchored sparse ladder after the full square law has already been proved. It rules out inferring the fixed coefficient from simultaneous good subsequences, or from a density-one statement in the much weaker double-log weighting. The transitions must still be controlled for the actual maxima.
