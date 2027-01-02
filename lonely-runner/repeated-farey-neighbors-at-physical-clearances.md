# Repeated Farey neighbors at physical runner clearances

Write $f_V(t)=\min_{v\in V}\|vt\|$ and $M(V)=\max f_V$, for distinct positive integer speeds. The one-speed perturbation giving a new value just below a maximum can be **iterated while preserving the same lower Farey neighbor**. This obstructs denominator corrections much smaller than a constant shift of an affine weight.

## Exact tower

Let the base $V$ contain 1 and have a unique peak $P/B$ on $[0,1/2]$, at **time** $P/B$ in lowest terms. On a left neighborhood assume $f_V(t)=t$. On the right assume $f_V(t)=P/B-b(t-P/B)$ with $b>1$, or no right side when $P/B=1/2$.

Fix a sufficiently large integer $m$, let $Q=Bm+1$, $x=Pm/Q$, $r=m+1$ and start with $p_0=P,q_0=B$. Recursively append speed
$$w_j=rq_{j-1},\qquad q_j=w_j+1,\qquad p_j=rp_{j-1},\qquad y_j=p_j/q_j.$$
Then **at every depth** $j\ge1$ the new maximum is attained at time $y_j$ and
$$y_j-x=\frac{P}{Q q_j},\qquad q_j=B r^j+(r^j-1)/m.$$
The lower value $x$ itself is realized by adding just $Bm$ to $V$. It can be padded to any larger runner count by adding distinct speeds congruent to 1 modulo $Q$.

Proof. The gap identity follows by induction from $p_j Q-Pm q_j=P$. By compactness and uniqueness, all times in the half interval with base clearance at least $x$ lie in the stated peak neighborhood. They are in $[x,y_0]$, possibly extended to the right by $(y_0-x)/b$. The first new speed annihilates $y_0$; throughout that right extension its distance is at most $rP/(Qb)<x$ for $m$ large. Replacing $r$ by $m$ gives the lower-value construction: $Bm$ has clearance $x$ at $x$ and less on $(x,y_0]$.

After $j$ appends, times with clearance at least $x$ lie in
$$[x,\ y_j+(y_j-x)/w_j].$$
Indeed $w_j y_{j-1}$ is integral. To the left, distance at least $x$ requires $w_j(y_{j-1}-t)\ge x$, giving the upper endpoint since $w_j(y_{j-1}-y_j)=y_j$. To the right, the previous extension has phase width at most $rP/(Qw_{j-1})<x$ for $j\ge2$. The first step was handled above. The same argument at the last step rules out clearance greater than $y_j$: below $y_j$ speed 1 blocks, above it the final speed blocks on the retained interval.

For attainment, $y_j$ is on the left flank. For every $i\le j$,
$$w_i(y_{i-1}-y_j)=rP/Q-w_iP/(Qq_j)\in[y_j,1-y_j].$$
The lower end follows from $y_j\le y_i$; for the upper end use $1-rP/Q\ge x$ since $B\ge2P$. This verifies every speed, not just the last one.

## Gap and observer consequences

* With $V=\{1\}$, $(P,B)=(1,2)$, both fractions are reduced, with determinant one. For $k\ge2$ take $j=k-1$. Both sides are physical $k$-runner values and their separation is $\sim 2^{k-2} Q^{-k}$ as $m\to\infty$. Thus any uniform right-gap lower bound of the form $c_k Q^{-D}$ needs $D\ge k$. This is a necessary exponent, not an optimality claim.
* To get infinitely many distinct base peaks take $V=\{1,\ldots,B_0-1,B_0 h\}$ for fixed $B_0\ge2$ and large $h$. The peak is $h/(B_0 h+1)$ at that same time. Indeed equally spaced points $0,t,\ldots,(B_0-1)t$ are necessary at the AP maximum $1/B_0$ by the gap sum. At any such reduced phase $a/B_0$, the left and right losses have slopes $u,B_0-u$, where $ua\equiv1\bmod B_0$ and $1\le u<B_0$. This follows by inspecting the residues $\pm1$; for $B_0=2$ use the two sides of the single tent. Outside these finitely many neighborhoods there is a fixed gap. Inside, any displacement $d$ on a flank of slope $s$ gives at most $\min(1/B_0-sd,B_0 h d)$, maximized at height $h/(B_0h+s)$. Only the unit slope at the first peak or its reflection wins, and the first crossing realizes equality. The new right slope is $B_0h$. Compare the [one-outlier ladder](https://github.com/eliottcassidy2000/each-problem/commit/6365cbd39c1d83813153b6f766d89c22c6698e69).
* Suppose a rational score at primitive $p/q$ strictly preserves increasing order on all physical $k$-runner values in an open interval containing these base peaks for infinitely many $h$. Assume at generic directions $t$ it has expansion
$$R(qt,q)=F(t)+q^{-d}G(t)+O(q^{-d-1}),\quad d\ge1,\quad G\not\equiv0.$$
Coefficients are rational functions and expansion is uniform locally off finitely many exceptions. For $j=k-B_0\ge2$ one must have **$d\ge j+1$**. Choose a regular base with $G(P/B)\ne0$. For each large $m$, $x$ is also a limit of $k$-runner values from below (append a high multiple of its peak-time denominator to kill the unique peak, perturb slightly, then pad). Hence its score is at least $F(x)$, forcing $G(P/B)>0$. But $x$ has reduced denominator between $Q/P$ and $Q$, and $y_j$ has reduced denominator between $q_j/P$ and $q_j$, by the determinant identity. If $d<j+1$, the positive correction at $x$ dominates both $O(m^{-j-1})$ from $F(y_j)-F(x)$ and $O(m^{-jd})$ from the correction at $y_j$. This reverses the order.
* For $k=13$ the interval $(1/14,1/7)$ allows $B_0=7$, forcing $d\ge7$. On the entire positive-risk interval $(1/14,1/2)$ one can take $B_0=2$, forcing $d\ge12$. For the specific score $(14t-1)(1+c/q^d)$, $c>0$, the single-speed base even forces $d\ge13$ on the full positive-risk range, since its correction does not vanish at $1/2$.

For the original [affine denominator question](https://github.com/eliottcassidy2000/each-problem/commit/4e8c72398ed043cbba2883aca781ac3b30dfa7fa) there is a short independent witness: the [physical penultimate family](https://github.com/eliottcassidy2000/each-problem/commit/befacbf92044f6656dced5c2c7629d3f94b986c5) has values $s/(12s+5)$. At $s=5l-1,5l,5l+1$ the reduced denominators are $60l-7,12l+1,60l+17$. An offset $c\ne0$ in $ap+bq+c$ with $a/12+b>0$ changes the middle risk at five times the neighboring first-order shift, against second-order clearance differences. If $a/12+b=0$ and the denominator is positive, the denominator is bounded along this family and the score diverges, contradicting comparison with any fixed larger physical value in the interval (e.g. a padded $1/11$). A negative leading value violates positivity.

Finite check: for the single-speed base, $1\le m\le9$, $1\le j\le6$, all 54 stated times attain the height. In the 37 cases with largest speed below 4000, scanning all tent peak candidates with denominators $v+w$ including $v=w$ also confirms optimality. The proof concerns how close two realized heights can get, not the conjectural lower bound for one height.
