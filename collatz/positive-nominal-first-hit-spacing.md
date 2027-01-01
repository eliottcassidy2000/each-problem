# Spacing, not only a cutoff, for first-hit clocks on the positive nominal side

Use the [shifted first-hit setup](https://github.com/eliottcassidy2000/each-problem/commit/b4b2871fe009901086eb74e61a214e4de1c59828) with $X=2^L Y+p$, $p\ge0$, $Y=B+1\ge3$, $X>Y$. Write $q,e$ for the numbers of odd and even inverse steps, $a=e+q+L$ and $\Lambda=a\log2-q\log3$. Consider hits with **positive** $\Lambda$. Restrict to simple first-hit histories when using the uniform surcharge. Allow all launches with this same $Y$.

1. In the shifted coordinate, every even step multiplies by $2(1-1/(2Z))$ at $Z\ge Y$ and every odd step multiplies by $2/3$. Hence
$$
0<\Lambda<e[-\log(1-1/(2Y))]\le e/(2Y-1)<q/(2B+1).
$$
Indeed $e<q$ since each even multiplier is at least $3/2$ and the net factor is below one. This clock-sensitive inequality does not need simplicity.

2. Independently [local-depth summability](https://github.com/eliottcassidy2000/each-problem/commit/75569b7b58551d6f4a26edbf521e6105a278add3) and the original-coordinate identity give $\Lambda\le C B^{-\gamma}$, $\gamma=0.035774\ldots$: the prefactor $2^L(Z_f-1)/(X-1)$ is less than one. Thus at $q\le Q$ the phase interval has width at most
$$
 \eta=\min(Q/(2B+1),C B^{-\gamma}).
$$

3. Suppose $|a'\log 2-q'\log3|>c(q')^{-\nu}$ for integers $q'\ge1$ and $a'$ in the relevant strip. The printed [Lagarias Lemma 2.2 proof](https://arxiv.org/pdf/math/0512006#page=10) gives $c=1/484,\nu=13.3$ by Simons–de Weger. Thus each positive clock has $q^{14.3}>(2B+1)/484$ already from step 1. **Any two different positive clock counts** in the bank up to $Q$ satisfy
$$
 |q_1-q_2|>(c/\eta)^{1/\nu}.
$$
Subtract the two positive phases: the difference has magnitude less than $\eta$, not twice that. One may include the origin as a zero-phase reference. For $\eta<\log 2$ there is also at most one $a$ per $q$. Hence at most $Q(\eta/c)^{1/\nu}$ distinct exceptional odd counts occur, regardless of how many different physical launches are pooled. This is an upper bound on clock support, not path multiplicities.

4. **Transfer with the archive's stronger logarithm estimate as an explicit input.** Insert [the effective Padé bound](https://github.com/eliottcassidy2000/math/commit/d020f4eb39009ba606adbc266712f9d7d6e52c28) with $u_0=0$. The single-clock estimate has $a<2q$ since $\Lambda/q<1/5<\log(4/3)$. For the pair estimate take $\eta<\log(4/3)$, which gives $q'<a'<2q'$ when subtracting with positive $q'$ (if $q'=1$ this is impossible). Both tests can therefore use $c=e^{-45}2^{-4.27},\nu=4.27$. In particular the first cutoff exponent becomes $1/5.27$ and the arbitrarily long bank has spacing $\gg B^{\gamma/4.27}$. The distinction between pricing a short clock directly and controlling all long clocks at once is essential. No claim that large exceptional clocks occur or that the conductor can be bounded.
