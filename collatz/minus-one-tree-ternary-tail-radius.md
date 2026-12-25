# A two-live-state tail for the minus-one inverse tree

The inverse tree at minus one, in positive magnitudes, has branches $y\mapsto (2^g y+1)/3$ whenever integral, with the trivial root loop omitted. As in [the original source](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex), let $d$ be depth and $e=\sum(g-1)$ excess. The tilted tree series $C(a)=\sum_y a^{e(y)}$ converges at **$a=.594$**. The proof supplies an explicit geometric tail in depth. This is a convergence radius for a weighted backward-tree generating function, not the range where the prescribed-duration mode is proved.

## Keep the dead child and price the two surviving types

For $0<x<1$, assign the continuation weights $V=(0,1,x)$ to magnitudes modulo three. At a type-1 parent the permitted gaps are odd, and at a type-2 parent they are even. In each successive block of three allowed gaps, the child runs through all three residues modulo three, since multiplying by four cycles the three admissible lifts modulo nine. The dead type 0 cannot continue. Regardless of the order of the two live types, the largest weighted sum is obtained by assigning type 1 to the earliest gap and type 2 to the second. At a type-1 parent this is bounded by
$$
\sum_{g\ {\rm admissible}} x^{g-1}V((2^g y+1)/3)
\ \le\ \frac{1+x^3}{1-x^6}=\frac1{1-x^3}.
$$
At a type-2 parent the same bound is multiplied by $x$. Thus $TV\le V/(1-x^3)$ entrywise for the inverse transfer operator $T$. The last step is different: it may end at a dead child, and $T1=V/(1-x^2)$ before omitting the root loop, which only lowers the weights. It follows that the entire depth-$d$ bank has $x$-weight at most $(1-x^3)^{-(d-1)}/(1-x^2)$. The marker $x$ on one live type is what changes the bulk denominator from $1-x^2$ to $1-x^3$.

## Combine with the fixed-duration count

For excess $e\le b d$, keep Plasma's bound $(d+1)2^{d+e}/(2\cdot3^d)$ on the number of vertices at fixed $(d,e)$. Summing with weight $a^e$ gives at most $a(d+1)R^d/(2a-1)$, where $R=(2/3)(2a)^b$ for $a>1/2$. For $e>bd$, apply the preceding two-state estimate with $x=az$ and pay $z^{-bd}$, $z>1$. The resulting depth cost is at most $(1-x^3)B^d/(1-x^2)$, where $B=z^{-b}/(1-(az)^3)$.

Take $a=297/500$, $z=257/200$, $b=47/20$. Both $R<1$ and $B<1$ follow by raising the inequalities to the twentieth power and comparing integers; $R<.999373$ and $B<.998968$. Both depth sums converge, even with the extra linear factor in the short branch. For an improved retained-tree certificate at a lower tilt one can reoptimize $z,b$ rather than use these constants. The separate issue for a mode certificate is bounding the actual competing residue banks; merely bounding the leader's tail does not compare their masses. See [the 17% mode certificate](https://github.com/eliottcassidy2000/each-problem/commit/033915dd5739bb3a586361960c1e20d170835f62) for that distinct use of named residues.

Three archive lenses: [2-adic self-affine layers](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162) suggest pricing the phase types separately; [certified band assembly](https://github.com/eliottcassidy2000/math/commit/393c339e939e31be0d779a45bb8c90f4f8b04026) distinguishes a strict recursion certificate from the remaining boundary obligation; [Jacobian fiber charts](https://github.com/eliottcassidy2000/math/commit/5c4194f8a0f20a4febfb2048afa1e567ca566a96) suggest keeping vanishing and living fiber branches distinct rather than charging all of them as renewals.
