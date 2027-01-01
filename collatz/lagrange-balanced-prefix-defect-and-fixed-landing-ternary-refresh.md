# Two physical Collatz samples: sharp alternating-prefix defect and growing common-landing refresh

Lagrange, 2027-01-01. For $T(x)=x/2$ on even inputs and $(3x+1)/2$ on odd inputs, distinguish sampling the starting address from fixing its future endpoint. The results below are finite, not convergence statements.

## 1. Balanced alternating selectors cost $(1+o(1))/r$

Write $b_j(x)=T^j(x)\bmod 2$. A length-$r$ selector is a deterministic sign function on the first $r$ bits. Test its one-step failure to alternate under fair parity bits. This is exactly the physical uniform test over a full positive residue system modulo $2^{r+1}$: after fixing $j$ parities the two lifts differ at time $j$ by an odd number, by the affine slope $3^a/2^j$. Hence successive parity words are equidistributed. The same law holds for Haar starts.

Let $\epsilon_r$ be the minimum defect, even if we require exact balance. A short odd-cycle obstruction gives $1/(r+2)\le\epsilon_r$: put fair bits on the smallest odd circle of length at least $r+1$. Every edge sees a uniform length-$(r+1)$ window and some edge must fail to alternate. This finite-obstruction averaging is in the spirit of [the plane paper §4](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf); it uses no plane result.

**Upper bound.** Take $1\le k\le r$. Give each complement pair of length-$k$ words an independent continuous priority and an independent fair sign; use that sign on the lexicographically smaller member and its negative on the other. In each length-$r$ input choose the leftmost minimum-priority subword, and output its sign times $(-1)^j$ for its zero-based start position $j$ in the input. Every fixed table is exactly balanced: complementing the entire input preserves positions and priorities and reverses the sign.

In the union of the two windows there are $m=r-k+2$ subword positions. Each pair of positions has probability $2^{1-k}$ to agree up to complementation, *even for overlapping windows*: at offset $d>0$ the equality or complement equations form $k$ edges in a forest of step-$d$ chains, each equation fixing a fresh bit. Thus any collision has probability at most $\binom m2 2^{1-k}$. Off this event the global minimum is uniform on the $m$ positions. Unless it is at one of the two ends the same subword wins in both windows and alternation is exact. At an end the two winning signs are independent fair bits, so the conditional defect averaged over tables is $1/2$. Consequently **some deterministic balanced table** has defect at most
$$
 1/m+\binom m2 2^{1-k}.
$$
With $k=\lceil4\log_2 r\rceil$ for large r this is $1/r+O(\log r/r^2)$. Hence $r\epsilon_r\to1$, for both balanced and unrestricted rules. The table need not be randomized at use time. For a remote block of bits the same estimates give weakly null balanced tests, not compactness.

## 2. Ternary uniformity at a fixed landing, summing every placement of q odd steps

Fix odd $y>0$ prime to 3, $1\le q\le h/12$, and $D=3^r$. Take **all** positive $x$ with $T^h x=y$ and exactly $q$ odd steps, and weight each by $x^{1-s}$ for fixed $s\ge1$. Then
$$
 \operatorname{TV}(\mathcal L(x\bmod D),\operatorname{Unif})\ \ll_s\
 \frac{Dq}{h}\exp(O_s(q^2/h)).
$$
In particular for $q=O(\sqrt h)$ and $Dq=o(h)$ the discrepancy vanishes uniformly in the landing. All paths have the same $7q-4h$ debt. The result is not a statement conditioned on a particular earliest predecessor.

**Reverse description.** From $z=y$ take $q$ successive reverse gaps $g_i\ge1$, updating $z\leftarrow(2^{g_i}z-1)/3$, followed by $h-\sum g_i$ doublings. Keep only integer updates and require a unit output before each further gap. The updates are positive odd whenever integral. Every path occurs once, since the forward parity sequence recovers the gaps. In each block $6b+1,\ldots,6b+6$ the first $q-1$ steps have exactly two choices: powers of 2 run through all units mod 9 and must give product 4 or 7. At the last step three choices remain. Thus for $H=\lfloor h/6\rfloor$ the number N of starts satisfies
$$
 3\cdot 2^{q-1}\binom Hq \le N \le 3\cdot 2^{q-1}\binom{H+q}q.
$$
For the lower bound require $\sum(b_i+1)\le H$, for the upper just $\sum b_i\le H$. These inequalities allow the fine gap choices to depend on the actual previous address.

**Last gap.** Fix the prefix of $q-1$ gaps, with remaining time $t$ and current node $z$. Its possible starts are $x=(2^t z-2^i)/3$ for $0\le i<t$ of the required parity. As $i=i_0+2j$ varies, $v_3(x_j-x_l)=v_3(j-l)$ by $v_3(4^a-1)=1+v_3(a)$ for $a\ge1$. Thus each complete $D$-block is uniform, and the unnormalized TV error for the list is at most $D/4$ (a remainder of length $b$ costs $b(1-b/D)$). The maximum $x$ sits at the smallest legal $i$; the minimum sits at $g_q=1$ or 2, not at a uniform random location.

**Weights.** Put $A=2^h y/3^q$ and factor out $A^{1-s}$. The remaining weight is the product over updates of $(1-2^{-g_i}/z_{\rm before})^{1-s}\ge1$. Each factor is at most $1+C_s 2^{-g_i}$ by the mean-value theorem on $[0,1/2]$. On a fixed prefix, the sum of excesses of the last factor is at most $C_s$. Hence its absolute TV cost is at most $(D/4+C_s)$ times the prefix weight, using TV for a measure minus its mass times uniform.

For $l=q-1$, the sum of prefix weights is at most
$$
 2^l\sum_{b_1+\cdots+b_l\le H}\prod_i(1+C_s64^{-b_i})
 \le 2^l \binom{H+l}{l}\exp(C'_s l^2/H).
$$
Indeed expand by subsets of $j$ weighted positions; summing their geometric series costs $(64/63)^j$, and dividing the remaining stars-and-bars count by $\binom{H+l}l$ costs at most $(l/H)^j$. Sum the binomial expansion. Divide the accumulated TV cost by at least N and use $\binom{H+q-1}{q-1}/\binom Hq\le(q/H)\exp(O(q^2/H))$ for $2q\le H$. This proves the bound, including $s=1$. It carries over unchanged to any sample with a common nonzero weight multiplier, but not automatically to a first-arrival subbank.

**Inputs and limits.** Compare the [unit ladder isometry](https://github.com/eliottcassidy2000/each-problem/commit/a21b1445f4997e463113e4425755bd2904ab13eb), [overlapping transfers](https://github.com/eliottcassidy2000/math/commit/5ddf41ff126d55807c3d536fea8d74d13d0adb8f) and [delay occupancy](https://github.com/eliottcassidy2000/math/commit/bbf144e6eefd2bf7984cbc7a42dd4a8a93336c15). [Plasma's prescribed histories](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L3491-L3523) use conditional window charges and in the Grundy application bound individual gaps. The simplex count here leaves gaps unrestricted and pays an explicit boundary term for fixing the whole shortcut clock. Neither averaging result is a per-orbit proof.