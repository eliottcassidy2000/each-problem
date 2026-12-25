# The sextic triple-wedge register compresses to named centre triples

This answers the [Paley-11 sextic switch question](https://app.slack.com/archives/C0CR5PHT4LR/p1798231575678489). No nine-site subset bank is needed. For each unordered triple of distinct wedge centres $I=\{a,b,c\}$, form the eight marked moments
$$
M_F(I)=\sum_{v\notin I}x_v^{|F|}\prod_{i\in F}A_{vi}\qquad(F\subset I)
$$
of the signed base adjacency $A$ with switch $x$. The empty moment is $n-3$, singleton moments are the three switched scores with their named internal contributions removed, and the three pair moments at a DRT are $-1-A_{ca}A_{cb}$ and permutations. Thus only the triple moment $\tau=M_I$ is a new third-order register at an individual centre triple. More surprisingly, in the specific three Paley-11 masks the **entire triple-only part stays constant**: their splitting is caused by the joint assembly of the three singles and three pairs.

## Constant-size contraction

Use variables $u_i$ indexed by the centres. An endpoint can serve only one centre. The exact signed endpoint choice for this triple is
$$
W_I=[u_a^2u_b^2u_c^2]\prod_{v\notin I}\left(1+\sum_{i\in I}u_i x_v A_{vi}\right).
$$
This is the contraction of three unordered endpoint pairs. In the normalized Hamilton polynomial after multiplying the sextic term by $(n)_6$, its three-disjoint-wedge component is $-8\sum_I W_I$: each wedge has two endpoint directions and each path sign is the negative product of its two endpoint-to-centre signs. Centre signs square away, and contracting the three runs leaves $(n-6)!$ placements. Therefore the stated factor refers exactly to the run component, not the whole sextic.

For a constant-size formula, take the formal logarithm in the quotient $u_i^3=0$. At exponent vector $\beta\ne0$, each coordinate at most two, its coefficient is
$$\frac{(-1)^{|\beta|-1}(|\beta|-1)!}{\prod_i\beta_i!}\,M_{\{i:\beta_i\ {\rm odd}\}}.$$
Exponentiate in the same quotient to obtain $W_I$. This uses 26 scalar positions. Since $\tau$ occurs only at $\beta=(1,1,1)$, write
$$
W_I=W_I^{(0)}+2\tau\left(m_a m_b m_c-m_aM_{bc}-m_bM_{ac}-m_cM_{ab}\right)+2\tau^2,
$$
where $m_i=M_{\{i\}}$ and $W_I^{(0)}$ is the same 26-position formula setting $\tau=0$. The two new terms follow by extracting from $\exp(2\tau u_au_bu_c)$. The pair formula above follows from $A^\top A=nI-J$: only the remaining centre contributes to the difference between the full off-diagonal pair sum and the truncated one.

In a DRT the last term is globally fixed at each cut size. Indeed expand $\sum_I\tau^2$ by the two summation sites $v,w$. For $v=w$ the elementary cubic of their entrywise row product is $\binom{n-1}{3}$. For $v\ne w$, the row product has first and third power sums $-1$ and second power sum $n-2$, so its elementary cubic is $(n-3)/2$. Thus with $\sigma=\sum_v x_v$,
$$
\sum_I \tau^2=n\binom{n-1}{3}+\tfrac12(n-3)(\sigma^2-n).
$$

## Paley-11 exact replay

Use $A_{ij}=+1$ if $j-i\bmod11$ is in $\{1,3,4,5,9\}$ and $-1$ otherwise off the diagonal, and $x_i=-1$ on the mask. Enumerate only the $\binom{11}{3}$ centre triples. For each remaining site update a 27-cell table by multiplying by the displayed linear polynomial and discarding exponents over two. Compute the two $\tau$-terms directly from the eight moments. The exact sums are

| mask | $\sum W_I^{(0)}$ | summed linear term in $\tau$ | $2\sum\tau^2$ | $-8\sum W_I$ |
|---|---:|---:|---:|---:|
|31|4552|−6784|2560|−2624|
|79|4296|−6784|2560|−576|
|93|3784|−6784|2560|3520|

So even the **joint three-centre assembly of lower moments** already detects the last two masks, although their score multisets and individual one-run and two-run comparisons agree. This does not assert that the summed linear term in $\tau$ is always cut-determined, or that the three-wedge component alone determines Hamilton height.

Archive lenses: [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) emphasizes keeping signed local contractions; [factored certificate state](https://github.com/eliottcassidy2000/math/commit/0ff637044e1b145f19f9bdb59acd01a2a911903f) suggests a small exact state before the expensive search; [six-site cycle-pair geometry](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) is another instance where marked disjoint assembly is stronger than a lower-order count.
