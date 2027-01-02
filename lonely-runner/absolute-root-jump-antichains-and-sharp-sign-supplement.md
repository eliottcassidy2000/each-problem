# The sharp signed supplement to an unsigned runner clock

Start from the [translated-walk obstruction](https://github.com/eliottcassidy2000/each-problem/commit/28172af47368fd4ccdcc2fe8783b41ee24fef242), the [absolute-jump collision](https://github.com/eliottcassidy2000/each-problem/commit/f9727775c86792f3e75636b89d5a024a2a836e26) and the [physical coordinate query problem](https://github.com/eliottcassidy2000/each-problem/commit/5833492d92b466ae6fe8d77583af461f32c0391e). The combinatorics here is a layer of a Boolean cube, not a star.

Let $N_v$ be nonnegative integer multiplicities on $1\le v\le W$, with no bound on the total. Observe the absolute net jumps of the root outdegree
$D(t)=\sum_v N_v\,1_{0<\{vt\}<1/2}$ over one period, including 0 (or give the total separately). A supplementary query asks for the sign of one net jump. Jumps use one-sided limits; tie rules do not matter. The task is to recover multiplicities, not just the maximum clearance.

**Results.** Write $A_d=\lfloor\log_2(W/d)\rfloor$ for odd $1\le d\le W$.

1. The worst-case number of sign queries, even adaptively, is exactly $\lfloor W/4\rfloor$. A fixed optimal bank uses $1/(2m)$ for $1\le m\le\lfloor W/4\rfloor$.
2. The largest number of different banks with identical absolute jumps is exactly
$$
\prod_{d\ {\rm odd}\le W} {A_d\choose \lfloor A_d/2\rfloor}.
$$
There is a maximizing family with every speed present. Its members even have the same total and gcd one.
3. If the absolute jumps are trusted but the sign probes can suffer $e$ substitutions and $s$ flagged erasures, the exact fixed (nonadaptive, repetitions allowed) cost is, for $R=2e+s+1$,
$$
\sum_{d:\,A_d\ge2,\ d\ {\rm odd}}
\left(\lfloor R/2\rfloor+(A_d-1)\lceil R/2\rceil\right).
$$

These are worst cases over totals. There is no corresponding lower bound here for distinct speeds or for recovery of clearance alone.

## Why the chains separate

Let $T_m=\sum_{m\mid v} N_v$, zero for $m>W$. At a reduced time of odd denominator $d$ the net jump is exactly $T_d$, always nonnegative. At even denominator $2m$ it is
$J_m=2T_{2m}-T_m$:
multiples of $2m$ enter, odd multiples of $m$ exit. Other speeds contribute zero. Thus the signs at a common denominator coincide. All the $T_m$ determine $N$ by descending subtraction.

Fix an odd $d$, write $A=A_d$ and $t_a=T_{2^a d}$. We know $t_0$, and $t_A=|J_{2^A d}|$ since the terminal jump is nonpositive. Therefore
$$
 \sum_{a=0}^{A-1} 2^a J_{2^a d}=2^A t_A-t_0.
$$
Knowing all but one sign among these $A$ positions determines the last and all intermediate $t_a$. Taking all $a\le A-2$ gives exactly the claimed initial segment of $m$ since $4m\le W$. If any magnitudes are zero, delete those variables. Among the remaining positions the positive-sign set has a prescribed sum of strictly positive weights. Such sets form an antichain. Its size is at most the central binomial coefficient by counting permutations having the set as an initial segment. This proves the upper bounds in 1 and 2.

## Lifting independent sign layers to real multiplicities

Choose arbitrary fixed integers $0\le k_d\le A_d$. In each chain allow **all** subsets of $k_d$ positive positions, with absolute magnitudes
$$
 |J_{2^a d}|=2^{A-1-a},\qquad 0\le a<A.
$$
Their weighted sum with signs is fixed, so $t_0$ is constant given $t_A$. Does nonnegative inversion couple the choices? It need not.

Process odd $d$ in decreasing order. Set $t_A=B_d$ and recursively $t_a=2t_{a+1}-J_{2^a d}$. Choose $B_d$ large enough, once for all sign patterns in the family. Indeed the mass on level $a$, $t_a-t_{a+1}$ for $a<A$ and $t_A$ at the top, is $2^{A-a-1}B_d+O_A(1)$ for $a<A$ and $B_d$ at the top. It counts those with exact 2-adic valuation $a$ whose odd part is a multiple of $d$. Subtract the masses with odd parts $3d,5d,\ldots$ at this level, already assigned. These are uniformly bounded across the finitely many earlier choices. So all remaining $N_{2^a d}$ can be made strictly positive integers. This realizes the full Cartesian product, with distinct choices giving distinct signed jumps. Taking middle layers attains 2. For example $W=32$ gives $10\cdot3\cdot2\cdot2=120$.

For 1 take one positive sign in each chain of length at least two. An adversary can answer negative on every new position in such a chain until one candidate remains. Independent choices require at least $A-1$ tests there even if queries on different chains are interleaved. This proves the adaptive lower bound.

## Noise on signs

Two distinct lifts with the same absolute data must differ in at least two signs of some chain, by the weighted sum equation. Conversely the one-positive construction realizes differences on **any prescribed pair** of positions of a chain and nowhere else. Thus a fixed list with repeat counts $q_a$ has the required distance exactly when $q_a+q_b\ge R$ for all different positions of every chain of length at least two. This is necessary and sufficient since two sign words at distance at most $2e+s$ can be confused by erasing up to $s$ differences and splitting the remaining discrepancies, and larger distances preclude confusion.

If the smallest count is $x\le R/2$ the cost is at least $x+(A-1)(R-x)$, minimized at $\lfloor R/2\rfloor$; if it is larger the bound still holds. One floor and all other ceilings attain it. This is different from a bank with single-coordinate neighbors, where every coordinate must receive $R$ probes individually.
