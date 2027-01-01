# Fewer than base 4/3 per odd clock in the bounded-conductor first-descent search

Use the positive **shortcut** inverse, not the unhalved odd branch. Write $Y=n+1$, $X=2^L Y+p$ with $L\ge0$, $p>0$ integral. The question is whether an inverse history from $X$ reaches an integer $u<n$ with deferred-reference ternary denominator exponent at most $B$. By [L3920, exact affine cut](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3920_deferred_reference_conductor/_proof.md), the relevant odd-step limit is
$$Q=B+v_3(Y).$$
Indeed, after $q$ odd and $e$ even inverse steps the actual integer minus the propagated reference is $2^{L+q+e}Y/3^q$. This is a constraint on the word, not a positivity assumption on the reference.

**Result.** There is a deterministic search testing $O(1.333^Q)$ nodes, with an absolute implied constant. Here $1.333=1333/1000<4/3$. This counts elementary search nodes, not bit complexity. The same bound holds for the number of distinct first-landing integers and for the number of loop-free first-landing histories. Arbitrary histories with inserted loops are not being counted. No bound on the necessary conductor is asserted.

## Clock budget

If $n=1$ there is nothing to find. In coordinates $Z=x+1$ use
$$E(Z)=2Z-1,\quad O(Z)=2Z/3\quad(3\mid Z).$$
Stop at first $Z<Y$. A repeated-state loop may be erased because the endpoint is unchanged and the odd count cannot increase. Before stopping, every $E$ multiplies height by at least $3/2$, so $e<q$. On a loop-free path the $e$ inputs to $E$ are distinct integers at least $Y$. Their multipliers have product at least
$$2^e\prod_{i=0}^{e-1}\left(1-\frac1{2(Y+i)}\right)
 \ \ge\ 2^e\sqrt{\frac{Y-1}{Y+e-1}},$$
by squaring each factor. The initial shifted height exceeds $Y$, so
$$2^e <(3/2)^Q\sqrt{1+Q}.$$
Use the largest nonnegative integer $E_Q$ satisfying $4^{E_Q}\le(9/4)^Q(1+Q)$ as a global cap. The strict inequality only makes this relaxation safer.

## A weighted ternary certificate

Call $Z$ live if $Z\not\equiv1\pmod3$. A nonlive state never admits an odd step, even after doublings. Write $x=5/8$, $m=3^{11}$. In every nonterminal block $E^kO$ require that its output is live. At input $z$ modulo $3m$ the weight of all such choices is measured against a positive vector $V$ on live residues modulo $m$, extended by zero on the rest:
$$
 R(z)=\sum_{k\ge0,\ 3\mid E^k z}x^k V((2E^k z/3)\bmod m).
$$
Division in this expression uses the representative modulo $3m$ **before** reduction modulo $m$. The following finite inequality retains the worst of all three lifts, not their average:
$$R(z)\le (1012/1000)\,V(z\bmod m)\qquad(z\text{ live}).$$

Here is the reproducible integer certificate. The live residues modulo $3m$ form one cycle under $E$: subtract one and use the order $2m$ of 2 modulo $3m$ (or check the asserted orbit below). The future sum is the local entry plus $x$ times the next sum. Two backward sweeps evaluate all rows with one-sided error below 5. Each floor loses less than 1 before geometric discount, hence less than $8/3$ in all, and the omitted tail is at most $10^7 x^{2m}/(1-x)<1$. Initialization is just for generating the vector. Only the last checked inequalities matter.

~~~python
m, H = 3**11, 10**7
K = 2*m
z = 2
orb = []
for _ in range(K):
    orb.append(z)
    z = (2*z-1) % (3*m)
assert z == 2 and len(set(orb)) == K and all(z%3 != 1 for z in orb)

def sweep(v):
    w = [0]*m
    s = 0
    for j in range(2*K-1, -1, -1):
        z = orb[j%K]
        s = (v[(2*z//3)%m] if z%3 == 0 else 0) + (5*s)//8
        if j < K:
            w[z%m] = max(w[z%m], s)
    return w

v = [H]*m
for _ in range(85):
    w = sweep(v)
    M = max(w)
    v = [H*a//M for a in w]
w = sweep(v)
live = [j for j in range(m) if j%3 != 1]
assert all(v[j]==0 for j in range(1,m,3))
assert min(v[j] for j in live) == 91903 and max(v) == H
assert min(1012*v[j]-1000*(w[j]+5) for j in live) == 105836
assert 3**200 < 2**317
assert 1012**200 * 8**117 < 1333**200 * 5**117
~~~

## From rows to search cost

For any actual starting residue the total weight $x^{\#E}$ of $j$ successive live blocks is at most $(10^7/91903)(1012/1000)^j$ by induction with the terminal vector $V$. No refresh of higher ternary digits is assumed. The last odd step may land at a nonlive state: dropping its divisibility and liveness tests costs at most $\sum_{k\ge0} x^k=8/3$. A final incomplete doubling run likewise costs at most $8/3$. The no-odd case is just one run. Sum the geometric bound for $j\le Q$. Consequently the total discounted mass of all prefixes in the two-clock rectangle is $O((1012/1000)^Q)$.

Search this rectangle by ordinary inverse steps with the literal integrality tests, stopping branches on the first hit, a repeated state or a nonlive state. Check a hit before pruning nonlive states. Every retained prefix weighs at least $x^{E_Q}$, so even counting rejected children costs at most a constant times
$$
 (1012/1000)^Q (8/5)^{E_Q}
 \le [(1012/1000)(8/5)^{117/200}]^Q
 (1+Q)^{\frac12\log_2(8/5)}.
$$
The two final integer checks show that the exponential base is strictly below $1.333$, absorbing the polynomial. This is a bound for the bounded-budget problem, not a lower bound on the number of available physical branches or a Collatz convergence argument.
