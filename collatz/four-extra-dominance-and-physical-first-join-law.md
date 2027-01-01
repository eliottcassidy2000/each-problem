# A typical equal-clock Collatz ambiguity is one adjacent pair, with an explicit meeting-time law

Use the positive odd accelerated map $x\mapsto(3x+1)/2^a$, $a=v_2(3x+1)$. A word of length $r$ with total exponent $r+e$ has $e$ extra halvings. Two different words are paired if they can lead to the same odd endpoint at these clocks. Count unordered pairs of words, not pairs of integers up to a height bound. A word is ambiguous if it belongs to some pair.

The [three-even uniqueness theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8225f922f4f22685f8eaa4ddbfcd5003c86af5d) and [four-extra census](https://github.com/eliottcassidy2000/math/commit/599899426c973c7e3f5c5f3baa7dfba398c6eff9) identify the first collision. The question here is what fraction of *all* collisions it explains when the budget grows.

## Result

For an absolute $c>0$, uniformly for $4\le e\le c r^{3/7}$ as $r\to\infty$, put
$$W=\binom{r+e-1}{e},\quad
M=\begin{cases}r-2&e=4,\\ \binom{r+e-7}{e-3}&e>4.\end{cases}$$

* The number of pairs is $M(1+O(e/r))$. All but $O(e/r)$ of the pairs in proportion are one four-extra core with a common suffix. Their two starts differ by **exactly two**.
* These core pairs form a matching on words. The ambiguous fraction is
$$\frac{2M}{W}(1+O(e/r))=\frac{2e(e-1)(e-2)}{r^3}(1+O(e/r)).$$
All but $O(e/r)$ of ambiguous words in proportion have a unique partner, at distance two.
* Let $J$ be the depth of the first join at the same odd-step index **and** the same elapsed halving count. Under a uniform pair, its law is within $O(e/r)$ in total variation of the following: for $e=4$ uniform on $3,\ldots,r$; for $e>4$,
$$\Pr[J=j]=\binom{r-j+e-5}{e-4}/M,\qquad 3\le j\le r-1.$$
For fixed $e$, $J/r$ converges to Beta$(1,e-3)$. If $e\to\infty$ in the stated range, $(e-3)J/r$ converges to the mean-one exponential law.

## Derivation

Cut off the longest common suffix. The two remaining words have length $j$, equal budget $K$, and different last valuations. The suffix map is injective for fixed valuations, so these words end together. Any earlier simultaneous meeting would force a longer common suffix by determinism. Conversely such a fresh pair admits **every** common valuation suffix: the join lies in an odd congruence class modulo $2\cdot3^j$ and the suffix specifies one odd residue modulo a power of two. Combine by CRT and take a sufficiently large representative. The affine inverse is then literal and positive; see the [fixed-total carry argument](https://github.com/eliottcassidy2000/math/commit/bb8387a368860b52800e3f90df144be1ecb44313).

If $f_K(j)$ counts fresh pairs, the exact contribution for $(j,K)$ is $f_K(j)$ times the number of weak compositions of $e-K$ into $r-j$ slots (one empty composition only for total zero). For $K=4$ there is one fresh pair for each $j\ge3$. In extra-position notation, listing the odd index of each extra halving with multiplicity, it is
$$(1,2,2,j-1)\quad\text{and}\quad(2,2,j,j).$$
These differ in starting height by two because their affine numerators differ by $2\cdot3^j$. They are prefix-free as valuation words across both shores and all $j$: the first position separates shores; on the first shore $j=3$ has three extras at position two instead of two, and for larger $j$ the last extra is at $j-1$; on the second shore the last two occur at $j$. Thus a word can have only one four-extra core partner. Summing the weak compositions by the hockey-stick identity gives exactly M and the displayed conditional law.

**Uniform remainder.** The [fresh degree bound](https://github.com/eliottcassidy2000/math/commit/037572256010ca52de613969235a0eb5049f2408) and [forced-idle count](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/hadamard-collatz-forced-idle-growing-budget-and-joint-triple-checks.md) give, for all $j$,
$$f_K(j)\le(CK)^K\binom{j+D}{D},\qquad D=\lfloor(K-2)/4\rfloor.$$
Here the finite bound, not merely eventual polynomiality, matters. In brief, the reverse carry has magnitude at most $2(2^K-1)$. Its paid events can be encoded by interleaving and grouping K marks from each shore, with at most $16^K$ codes. An event spending one mark forces the preceding nonzero idle run by divisibility at three. There are at most K other idle choices including any final run, each with $O(K)$ options; the first paid event is unequal and spends at least two marks without an initial wait. The degree theorem bounds the number of freely insertable zero-carry waits by $D+1$.

Write $b=e-K$. The suffix generating series in depth is $1/(1-z)$ if $b=0$ and $z/(1-z)^{b+1}$ otherwise. Consequently the entire contribution at $K\ge5$ is at most
$$(CK)^K\binom{r+b+D+1}{b+D+1}.$$
Set $m=e-3$ and $d=K-4-D$. The lower index is $m-d$, with $d\ge1$. For $e>4$, $M=\binom{r+m-4}{m}$. Replacing its upper index by $r+m$ costs a bounded factor (indeed $1+O(e/r)$). Lowering both indices d times then costs at most $(e/r)^d$. Put $\eta=e/r$. The $K=5$ term relative to M is $O(\eta)$. For $K\ge6$ we have $d-1\ge3(K-6)/4$, so the rest relative to M is bounded by a constant times
$$\eta\sum_{K=6}^e (CK)^6(CK\eta^{3/4})^{K-6}=O(\eta).$$
Choose c small enough that $Ce\eta^{3/4}\le1/2$. This proves uniform dominance. Each remaining pair can add at most two new ambiguous words or spoil uniqueness at two endpoints of the matching. Expanding the factorial ratio proves the stated fraction.

For $e>4$ the conditional tail for $J\ge j$ is
$$\binom{r-j+e-4}{e-3}\Big/\binom{r+e-7}{e-3}.$$
It is the product of $e-3$ terms of the form $1-(j-3)/(r+O(e))$. This gives both limits directly (in the growing case take $j$ near $xr/(e-3)$). The remaining pairs affect any event by $O(e/r)$.

## Physical interpretation

For fixed $r,e$, condition uniform positive odd starts up to X on the given total exponent, then let $X\to\infty$. Each word occupies one odd class modulo $2^{r+e+1}$, so the same ambiguous fraction holds in this successive-limit sense. Each possible partner is a fixed integral translate, with at most finitely many initial positivity exceptions. If the sampled start and its competitor must both be units modulo three, condition the sampled start also to be a unit: exactly half the four-core pairs' incidences survive, since the two starts differ by two and the sampled unit is uniform modulo three by CRT. Hence that ambiguity probability is $M/W$ times $1+O(e/r)$.

This is not a statement for one fixed endpoint, a simultaneous finite-height uniform estimate, or a proof about a particular infinite orbit. It counts equal clocks, not all possible arrivals.
