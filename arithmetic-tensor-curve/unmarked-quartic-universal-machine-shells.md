# A single unmarked quartic point count carries every prefix-free output law

The [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026) has two distinct ways of reading a scalar. Arithmetic tensor curve XX uses a quartic graph for poles and then **marked** windows for further samples. Newtonian IV obtains a universal machine's **unconditional** output weights. Here one can superpose the two, with no marks on the points. The shell statistic also works with no automorphic or dynamical assumption at all.

## Theorem

There is a fixed smooth affine quartic graph over $\mathbb Z$, isomorphic to affine space, with Zariski dense positive integral points. Write $N_m$ for the **total** number of these points of maximum coordinate exactly $m$ (equivalently, difference two consecutive box counts). A fixed integer decoder applied only to $m,N_m$ returns a word or a failure symbol. There is one graph for **all** ordinary prefix-free machines $U_e$, including machines with noncomputable domain. Use the heights

$$m=2^e(2n+1),\qquad 2^j\le n<2^{j+1}.$$

Give each of these $2^j$ heights weight $2^{-j}$. As $j$ increases the empirical mass of **each** word increases weakly to

$$p_e(w)=\sum_{p:U_e(p)=w}2^{-|p|}.$$

The remaining mass tends to $1-\Omega_e$, where $\Omega_e=\sum_w p_e(w)$. The total variation error, with failure included, is **exactly** $\Omega_e$ minus the fraction of successful heights. In particular for a universal machine, computing any convergence modulus requires the halting problem, and that oracle suffices. The graph is not given an oracle.

More generally one can retain a primary sequence as in [XX, signed lattice sums and integral graph](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L395-L604) to any fixed integer accuracy $A\ge2$ available for it. After the new shift $D$, the height zeta function still has the form

$$Z(D+s)=\zeta(s-b)+\sum_{m\ge1} c_m m^{-s}+E(s),\qquad E\text{ holomorphic for }\Re s>1-A.$$

The decoder tolerates additive shell error less than $m^P/4$ for a fixed positive $P$. It never sees a point's coordinates, let alone its marked subset. For a graph independent of any spectral input take $c_m=0$.

## 1. Put the machine in the height, without counting programs twice

Enumerate partial machines by dovetailing and accept newly observed graph entries only if their programs are prefix-incomparable to all previously accepted programs for that index. Every prefix-free machine occurs unchanged. Number words starting at zero by length then lexicographically. For a program $p$ let $q=2^{|p|}$ and $r$ be its binary value **first bit least significant**, retaining length via $q$.

Use the classical Davis–Putnam–Robinson–Matiyasevich theorem in the same form as [XX's witness construction](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L775-L808). The computably enumerable relation

$$(a,q,r,w)=(2^e,2^{|p|},r(p),\operatorname{index}(U_e(p)))$$

for halting programs is the projection of one fixed integral polynomial zero set with nonnegative integer witnesses $z$. **No finite-fold hypothesis.** At height $m$ retain the relation, imposing

$$m=a(2n+1),\quad n=qk+r,\quad k\ge1,\quad a,q>0,\quad 0\le r<q,\quad w,\|z\|_\infty\le n.$$

Require $n\ge1$. All variables fit as individual base-$m$ digits: $a\le m/3$, $q,k\le n<m$. An accepted tuple necessarily has the correct $e=v_2(m)$. Two eligible programs are both prefixes of the low-bit-first address of $n$ below its leading bit, so are identical. Thus there is at most one output $w$ but there can be many witnesses. Let $W$ be the number of accepted tuples. Fix $h$ strictly larger than the number of digit variables in this tuple, so $0\le W<m^h$ for $m\ge2$.

Count the following **unweighted** disjoint union: one copy per tuple, and, with a different bit, one copy per tuple, auxiliary digit $0\le i<w$, and $h$ free digits. Fix inactive digits to zero. Its size is

$$B_m=W(1+m^h w)<m^{2h+1}$$

with zero for an empty set. From $B_m\bmod m^h$ recover $W$; if positive, divide $\lfloor B_m/m^h\rfloor$ by $W$ to get $w$. The empty word is distinguishable from failure. This quotient, not the number of witnesses, carries the output.

## 2. Hide the whole count below the spectral precision

Use the primary tagged strings of XX, whose number for large $m$ is
$F_m=m^{d+b}+m^d c_m+O(m^{d-A})+1$, with $d\ge A$. Choose $R=2h+1$.
On a primary branch add $R$ free digits. On the machine branch use exactly the tuples counted by $B_m$. Use a disjoint tag, force all inactive original digits to zero, and evaluate both sets of tests deterministically before taking the tagged Boolean combination. Then the number of strings is

$$L_m=m^R F_m+B_m.$$

Here $F_m$ can be interpreted as the actual primary string count even at small heights. For clarity, any fixed polynomial test on digits can be compiled with **unique** extra digits by comparing its two nonnegative parts in base $m$: evaluate using fixed-length arrays, products $xy=c+md$, bit carries on sums and borrows on differences, and a final comparison. Array lengths can be chosen for every $m\ge2$ by increasing them for fixed constants. For each digit include a complement summing to $m-1$, then shift both to positive coordinates. These constraints are integral quadratics $Q_\ell(m,y)=0$ and all coordinates are at most $m$. In particular the tested witnesses are part of the input strings, not auxiliary circuit choices.

Now use XX's graph with $P$ supplementary pairs, $x=(m,y,u_1,v_1,\ldots,u_P,v_P)$, $k_0=1+\dim y+2P$:

$$z_0=1-\sum_\ell Q_\ell(m,y)^2-\sum_i(u_i+v_i-m-1)^2
 +(t-1)(t-\sum_j x_j^3).$$

It is a graph, so smooth, and for every fixed positive $x$ all sufficiently large $t$ work, giving Zariski density. At $t=1$ it contributes exactly $m^P L_m$ points of height $m$. At $t\ge2$ positivity forces $\sum x_j^3\le t$, so even **all** such points through height $m$ number at most $m^{1+k_0/3}$. Choose $P$ with $1+k_0/3\le P-3$; possible since the slope on the left is $2/3$. For every $m\ge2$,

$$B_m=\operatorname{round}(N_m/m^P)\bmod m^R.$$

Indeed the unwanted ratio is at most $m^{-3}$, leaving the claimed error margin. With $D=P+R+d$, the machine part after normalization is $<m^{-d}$, and the dense part is at most $m^{-3-R-d}$. Absolute convergence proves the claimed holomorphic remainder. Unlike [XX's windows](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L7212-L7269), this reads a prescribed integer channel from the whole shell; it does not allow arbitrary real parameters chosen afterward.

## 3. Why the empirical law is exact in the limit

In the $j$th block an eligible program has length at most $j$. Its low-bit cylinder has exactly $2^{j-|p|}$ elements, hence contributes at most its Kraft mass. Every successful $n$ has two successful children $n+2^j,n+2^{j+1}$ in the next block, with the same output: the tested low bits persist and the same witness still fits. The child pairs are disjoint and exhaust the next block if all parents are used. Conversely every fixed halting program has a fixed finite witness and output, so eventually its entire cylinder is accepted. Taking finite subfamilies and then their supremum proves coordinatewise monotone convergence. The missing word mass is exactly the excess failure mass, giving the TV identity.

In fact, the empirical law along **all** $1\le n\le X$ in this progression has the same limit. Each fixed halting cylinder has natural density $1/q$ and eventually passes its witness test. The union bound for all halting cylinders of length $>L$ costs at most twice their Kraft tail: each contributing $q\le X$ admits at most $X/q+1\le2X/q$ representatives. This tends to zero with $L$. This extra conclusion uses the low-bit-first convention; a partial block of leading bits need not be unbiased.

A modulus for the dyadic TV error thus computes $\Omega_e$ from rational success fractions. For universal $U_e$, $\Omega_e$ computes the halting problem: knowing it to sufficient precision and enumerating halts until the remaining weight is $<2^{-k}$ settles all programs of length at most $k$. Conversely the halting oracle computes cuts of this left-c.e. mass and one searches until the strict error bound holds.

## 4. Conditional transfers, not proofs of the source conjectures

* Take the primary sequence of [XX](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L798-L870) with $A=2$. Conditional on its stated inputs the same pole lines, multiplicities and natural boundary survive, since the new remainder is holomorphic across that boundary. The shifted exponents are construction parameters. No independent proof of the arithmetic tensor curve is asserted.
* Under [Newtonian IV, Theorem 1.1](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L117-L202), for computable mass ratios, admissible computable launch and positive computable time with at least six bodies, some fixed progression above has precisely the limiting word law of one reading, with failure counting nonsurvival. This is existence, not a uniform algorithm selecting an index from physical data. It identifies no trajectory with a program.
* For the corresponding Gaussian experiment, [Newtonian V, detector errors](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Newtonian-explosions-and-superlinear-escape-in-the-semiclassical-limit-December-29-2026/build/main.tex#L6696-L6722) and this theorem give the same least oracle degree for a detector modulus and a dyadic shell TV modulus. More sharply [IV, common extreme events](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L3243-L3262) applies to the computable increasing sequence of block success fractions: the TV error at block $j$ is asymptotic to the surviving mass with diameter $>j$, whenever the hypotheses of that theorem hold. This compares errors, not just limiting constants.
* For a computable finite tournament decoder on words and fixed named scores, a nonempty event on achievable outputs has universal halting mass if the machine is universal, by [IV's enumerable-event argument](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L2031-L2050). The zero/positive test is only combinatorial support. For example, the [two fixed score shores](https://github.com/eliottcassidy2000/each-problem/commit/8c72ad3125662e84c46a48e1218de06da7fcfee0) can rule out a simultaneous event despite two nonempty marginals. This is not a numerical independence claim.
