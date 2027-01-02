# Adaptive runner signs: one query per equal-speed pair is sharp to an additive constant

For a multiset of $n$ positive integer speeds, give the entire unsigned net jump series of the timed root outdegree (including the total at 0). A query supplies the sign at one rational time. This is the [full absolute register](https://github.com/eliottcassidy2000/each-problem/commit/c25fcec6d99d83562aecbe1aae23ad4fcb083267), not just the support of the jumps, and not a point query to the degree itself.

The [sharp cap-only law](https://github.com/eliottcassidy2000/each-problem/commit/feb91fa14a088734260e71ce9955edfeb9b8d5ca) charges $\lfloor W/4\rfloor$ at speed cap $W$ with unbounded multiplicity. There is a different, cap-independent law:

* An adaptive decoder for the entire multiset makes at most $\sum_v\lfloor N_v/2\rfloor$ sign queries on **each input**, where $N_v$ is the actual multiplicity. No knowledge of this sum is needed.
* Over all caps, the worst-case adaptive costs for the multiset and for just the exact optimal clearance are both $n/2+O(1)$. The lower examples are primitive. They do not give a constant approximation gap or a small speed cap.

## Separating odd parts before resolving signs

At odd reduced denominator $d$ the unsigned jump is the number divisible by $d$. Descending subtraction on odd divisibility gives the total at every exact odd part. A cap is available even if not supplied: the largest nonzero jump denominator is twice the largest speed (the fastest speed contributes with no cancellation there).

Process exact odd parts $d$ **in decreasing order**. At this point all strictly larger odd multiples have been reconstructed. In column $d$ let $u_a$ count those with this exact odd part and valuation at least $a$. The initial value is known and the sequence ends at zero. The absolute jump at denominator $2^{a+1}d$ is
$$
 |J_a|=|2u_{a+1}-u_a+b_a|,
$$
where $b_a$ is a known signed contribution from the larger odd multiples. Never subtract this offset from an absolute value.

Use backward dynamic programming on nonincreasing integer sequences from $u_0$ to zero: at each level and current value, keep the successors using either sign that can complete all remaining measurements in this column. Starting at $u_0$, ask for the sign only when **two different** successors remain, and proceed down the true path. The computation may ignore constraints from unprocessed columns. Every suffix-feasible value at a given level has the same parity, since $u_a\equiv b_a-J_a\bmod 2$.

## Why exact look-ahead costs only pairs

Here is the amortization, including the possibility of an unknown sign at a level with no true exits. At level $a$ let $u=u_a$, $u'=u_{a+1}$, $e=u-u'=N_{2^a d}$, $J=J_a$ on the true path. Use as potential $P_a$ the number of distinct **smaller** states reachable in the full column diagram at this level. The diagram is kept for analysis without pruning by the signs already queried: a state must occur on some complete unsigned-compatible path from the same initial value. In particular $P_0=P_{\rm end}=0$.

Every counted state is $u-2i$ for a different integer $i\ge1$. Choose any viable outgoing transition from each. If it uses the same sign, its next deficit relative to $u'$ is $i$; if opposite, it is $i+J$. The new deficit must be even and at least $2i-e$ by monotonicity. In each sign group the resulting deficits are distinct.

**Case $J\ge0$.** All these deficits are positive. Keep all opposite-sign successors and discard same-sign ones only on collision (assign all to the same group at zero). At most $\lfloor e/2\rfloor$ same-sign successors exist: they require $i$ even and $i\le e$. If the true step asks a question, the other viable choice from $u$ adds a positive deficit $J$ distinct from the opposite group. Discard any same-sign collision with that one as part of the same budget.

**Case $J=-z<0$.** Keep all same-sign successors. Opposite-sign transitions require $i-z\ge2i-e$, hence $1\le i\le e-z$ and $i\equiv z\bmod2$. At most $\lfloor e/2\rfloor$ such indices exist, so even discarding every one is affordable. If the true step asks a question, the alternate successor from $u$ has deficit $-z$, so $z$ is even and $2\le z\le e$. At most $\lfloor e/2\rfloor-1$ opposite indices then exist, releasing one unit for the question.

Thus in both cases
$$
 {\bf1}_{\rm query}\le\lfloor e/2\rfloor + P_{a+1}-P_a.
$$
Sum along the column and then over columns. This proves the instance-sensitive upper bound. In particular distinct speeds need no sign queries.

## A single shared pair replaces two private speeds per location

The starting point is the [four-speed unsigned collision](https://github.com/eliottcassidy2000/each-problem/commit/f9727775c86792f3e75636b89d5a024a2a836e26). Use the six-speed anchor and one-exception collar argument, but amortize the two common speeds across *all* tests.

For any $r\ge2$ take distinct primes $q_i\equiv11\bmod28$ in $[Q,6Q/5]$, for sufficiently large $Q\ge500$ (prime number theorem in a fixed progression). Take a common positive odd $S$ with
$$
 S\equiv0\bmod\prod q_i,\qquad
 S\equiv11\bmod 2\operatorname{lcm}_i(2q_i+7).
$$
These moduli are coprime: $2q_i+7$ is strictly between twice and three times any $q_j$, so CRT applies.

For hidden location $i$, include

* the common speeds $S,4S$;
* two copies of each $q_j$ for $j\ne i$ and two copies of $2q_i$ instead of $q_i$;
* for the clearance problem only, the fixed anchor $7,8,9,10,14,21$.

All banks have identical unsigned data. Indeed, the only possibly variable denominators have odd part 1 or some $q_j$. At odd part 1 the entire valuation histogram is unchanged. At odd part $q_j$ the common pair contributes 0 at $2q_j$ and $+1$ at $4q_j$. The two equal local speeds contribute $(-2,0)$ normally or $(+2,-2)$ when hidden, leaving net jumps $(-2,1)$ or $(2,-1)$. No other denominator changes. Each sign query can therefore test at most one location. Finding the exceptional index takes at least $r-1$ queries even adaptively. Without the anchor this gives $n=2r+2$ and already gcd one. An extra copy of speed 7 may be used for odd totals.

## The maxima distinguish every hidden location

Write $\|x\|$ for distance to the nearest integer. The anchor has maximum $1/4$ only at $\pm1/28$: speeds $7,14,21$ force an odd multiple $j/28$, and the minima in units of $1/28$ for $j=1,3,\ldots,13$ are $7,1,6,0,3,2,5$. For $q=q_i$ put
$$
 \delta=\frac1{28(2q+7)},\quad
 t_q=\frac1{28}-\delta=\frac{(q+3)/14}{2q+7},\quad
 M_q=\frac14-7\delta.
$$
At $t_q$ the speeds $7$ and $2q$ both give $M_q$. The other anchor speeds clear it: 21 moves toward the middle, and the others have at least $1/28$ slack at $1/28$. Each undoubled prime has initial clearance $11/28$ and loses at most $(6Q/5)\delta$. By CRT, $S,4S$ have exactly the phases of $11,44$ at $t_q$, which also clear $M_q$.

Conversely let $\epsilon=7\delta$. If the anchor clears $1/4-\epsilon$ strictly, put $x=\|7t\|$. The first two multiples require $1/4-\epsilon<x<3/8+\epsilon/2$. On the portion $x\ge1/3$ the third has clearance at most $1/8+3\epsilon/2$, too small. On the rest it forces $x<1/4+\epsilon/3$. Hence $t$ is within $\delta$ of an odd $j/28$. All but $\pm1/28$ are excluded by the displayed table since $21\delta+\epsilon<1/28$. In those two remaining collars the $2q$ wave reaches at most $6/28+2q\delta=M_q$ by its Lipschitz bound. Thus the optimum is exactly $M_q$, strictly increasing in $q$.

Consequently on $2r+8$ speeds even the **value alone** costs $r-1$ signs, and an extra copy of 7 again handles odd totals. The shared pair can be extremely large. For example $q_i=571,599,683$ admit $S=197048552300360951$ and give $287/1149,301/1205,343/1373$. This estimates query complexity, not a general lower bound on loneliness.
