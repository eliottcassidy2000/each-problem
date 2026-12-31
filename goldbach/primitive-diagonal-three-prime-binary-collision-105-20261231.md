# Mass and the primitive diagonal do not determine a three-prime wheel

On Z/3 × Z/5 × Z/7, take binary f to be the rectangle A × B × C with A={0,1}, B={0,1,2,3}, C={0,1}. Define binary g by its seven slices in the third coordinate z:

- z=0 or 1: A^c × B^c;
- z=2: all of Z/3 × {0,1,2};
- z=3: {0} × all of Z/5;
- z=4,5,6: empty.

Both supports have size 16: f has 8+8 and g has 1+1+9+5. They are not translates, since their sorted third-coordinate slice masses differ.

Nevertheless, the Fourier coefficients agree whenever the first two frequencies are nonzero, with **no restriction** on the third frequency. Indeed, on each original nonempty slice complementing both factors negates each nonzero one-axis coefficient and preserves their product. The two new line-union slices have a full axis and so vanish in all mixed nonzero modes. This proves the exact coefficient equality slice by slice. In particular, primitive diagonal bispectra agree: primitive k and −2k both have nonzero first two frequencies. No algebraic numerical approximations are used.

This gives a sharp axis-count obstruction for equal mass plus one primitive diagonal against arbitrary binary competitors: at one prime uniqueness is the cyclotomic argument; the two-prime product case has the [two-axis rigidity proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798706417801809); the three-prime case fails already on the smallest product of three distinct odd primes. The separate local-moment tests remain sufficient and do not match in this counterexample.

The general recipe is to swap an inside two-axis product with its double complement. This preserves all mixed nonzero Fourier modes but changes mass by pq−q|A|−p|B|. Spend a negative mass change on formerly empty slices, filling entire rows or columns to keep their mixed modes zero. Here each complement spends 7 sites, and the two spare slices can restore 14=3·3+5.
