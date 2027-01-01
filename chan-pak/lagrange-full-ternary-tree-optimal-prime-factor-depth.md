# Unpruned three-tail trees: the optimal worst prime-factor count grows linearly in depth

Let the starting board be any word of physical cost $n$ from the [three first-port joins](https://github.com/eliottcassidy2000/each-problem/commit/30fd576fd4107876a794a914df70fd0eaacb6183) on the marked 23 seed. For a continuation $w$ on the three letters let $H_w$ be the resulting Hamilton path count. Write $\Omega$ for prime factors counted **with** multiplicity. Word depth counts letters, not added vertices. All counts are odd.

**Theorem.** There are absolute $c,C,\alpha>0$ such that for every sufficiently large $n$ and **every** $d\ge0$:

* At every starting board, some continuation of length at most $d$ has $\Omega(H_w)\ge c(d+1)$.
* At least $\exp(\alpha n)$ distinct root counts have a marked realization for which **all** continuations of length at most $d$ satisfy $\Omega(H_w)\le C(d+1)$.

In particular the minimum possible maximum is $\Theta(d+1)$ uniformly in the order. This is different from [pruning until every surviving node is rough](https://github.com/eliottcassidy2000/each-problem/commit/224851b82164049353d3df02b7e894c732995b2f): no branch is discarded and small prime factors are allowed. The starting realization may depend on $d$.

## Forced multiplicity

The [uniform exact-cost mixer](https://github.com/eliottcassidy2000/each-problem/commit/0698117259fdd6d3ec13265efb6b31082052fe16) works from **any** starting point in the modular orbit: its norm proof uses only that a point mass minus uniform has counting norm at most one. In particular every orbit state modulo $q$ occurs after every cost $N\ge C_0\log q$ (increase $C_0$ to allow $N\ge2$). For $q=3^j$ one such state has $H=0$ modulo $q$, since the odd orbit consists of all primitive triples. Take $N=2d$ and $j=\lfloor 2d/(C_0\log3)\rfloor$ when positive. Every letter costs at least two, so that continuation uses at most $d$ letters. For the remaining bounded depths use $H\ge23$. Thus the lower bound comes from a **single repeated prime**, without counting distinct small prime divisors.

## Common distribution estimates

Write $s=(3^{d+1}-1)/2$. Every node is the first row of an integral unimodular product applied to the marked root. Thus its linear form is primitive. For an odd prime power $p^a$ the uniform primitive triple has probability
$$
p^{-a}(1-p^{-2})/(1-p^{-3})\le p^{-a}
$$
of annihilating that form. This follows by applying the same invertible product, then counting primitive triples with zero first coordinate. The orbit law factors over distinct odd primes. Consequently, for any odd $b$, a given node has model divisibility probability at most $1/b$. For each prime, the model probability $g(p)$ of **any** node vanishing is at most $s/p$, regardless of coincidences.

Sample the root by uniform words of cost $n$. For every event modulo $q$, replacing its probability by the orbit law costs $O(q^{3/2}\rho^n)$ for an absolute $\rho<1$. Fix $\tau>0$ sufficiently small that summing this error over $q\le\exp(2\tau n)$ still gives $O(e^{-\gamma n})$ for some $\gamma>0$. Also every individual root integer has probability $O(e^{-\beta n})$ for an absolute $\beta>0$ by the [dyadic fiber argument](https://github.com/eliottcassidy2000/each-problem/commit/988c2c0c80ac9dc4d58a6d2adbf69e837a8347bf). It suffices to construct a successful event of probability $\exp(-o(n))$ or larger.

For $d\ge c_*n$ with any fixed $c_*>0$, the upper bound is immediate for every word by $H_w\le25\cdot27^{n/2+d}$ and $\Omega(h)\le\log_2 h$. Below take $d<c_* n$; $c_*$ can be chosen small after the constants below. Then $\log H_w=O(n)$.

## A simultaneous divisor tail

Set $k=\lceil A\log(2s)\rceil$ for an absolute large $A$, $z=\exp(\tau n/k)$. If some node has at least $k$ prime factors in any specified set $\mathcal P$ of odd primes at most $z$, it has a divisor $b\le\exp(\tau n)$ supported on that set with $\Omega(b)=k$. The reciprocal sum over such divisors is at most
$$
2^{-k}\prod_{p\in\mathcal P}(1-2/p)^{-1}
\le C_1 2^{-k}\exp\left(2\sum_{p\in\mathcal P}1/p\right).
$$
The last bound uses $\sum p^{-2}<\infty$ and the omission of 2. Prime powers are included. We will ensure $\sum_{p\in\mathcal P}1/p\le C_2\log(2s)$ with $C_2$ independent of $A$. Then $A$ can make the reciprocal sum at most $1/(16s)$. Primes above $z$ contribute $O(k)$ factors per node by height; take $c_*$ small enough that $z>2$ throughout the nontrivial range.

If $s>\sqrt n$, take all odd primes up to $z$. The required sum bound follows even from $O(1+\log\log(3z))$ since $\log n<2\log s$. Summing over $b$ and the $s$ possible nodes now fails with probability at most $1/16+O(s e^{-\gamma n})<1/2$ by choosing $c_*$ small. No growing-dimension sieve is needed in this range.

## Small and intermediate trees: first remove a middle interval

Suppose $s\le\sqrt n$. Sieve away every prime in $(2s,y]$ simultaneously at every node, where $y=\exp(\epsilon n/s)$ for a small absolute $\epsilon>0$ chosen independently of $A$. Put
$$
V=\prod_{2s<p\le y}(1-g(p)).
$$
Since $g(p)\le1/2$, $V\ge\exp(-O(s\log\log(3y)))=\exp(-o(n))$ uniformly. We need both a lower bound on this avoidance event $E$ and an upper bound with an extra divisibility condition. Details follow to track the dependence on $s$.

Partition this interval by intersecting with $(y^{2^{-j-1}},y^{2^{-j}}]$, $j\ge0$. As in the elementary sieve in the exact-cost mixer proof, each block has $\sum 1/p\le B$ for an absolute constant. Let $X_j$ count forbidden primes hit in block $j$, $I_j=[X_j=0]$, and set
$$
m_j=2\lceil D(s+j)\rceil,\quad U_j=\sum_{a=0}^{m_j}(-1)^a\binom{X_j}{a},\quad R_j=\binom{X_j}{m_j+1}.
$$
Use just the nonempty blocks. Bonferroni and telescoping put $\prod I_j$ between $\prod U_j-\sum_j R_j\prod_{i\ne j}U_i$ and $\prod U_j$. In the independent prime model the block error relative to its survival is at most
$$
e^{2Bs}\,(Bs)^{m_j+1}/(m_j+1)! .
$$
The sum of these bounds is at most $1/8$ for one fixed large $D$, by $a!\ge(a/e)^a$ and a geometric series. Thus the model upper product is at most $e^{1/8}V<2V$ and the lower expression at least $(1-1/8)V$. Every test has squarefree modulus $l\le y^{\sum_j(m_j+1)2^{-j}}\le\exp(\tau n)$ by decreasing $\epsilon$ after fixing $D$. Each modulus has coefficient of absolute value at most one in either expression, since its prime subset determines every selected block size.

Hence $\Pr(E)\ge(7/8)V-O(e^{-\gamma n})$. For a specified node and any extra divisor $b$ from primes **outside** the sieved interval use the upper polynomial times $[b\mid H_w]$. Its model expectation is $\le2V/b$ by the product law. In summing the errors over the allowed $b$ for a given node there is no divisor-function loss: $bl$ uniquely determines $b,l$ because their prime ranges are disjoint, and $bl\le\exp(2\tau n)$.

Take $\mathcal P$ to be the odd primes up to $z$ outside $(2s,y]$. Those up to $2s$ have reciprocal sum $O(\log(2s))$. Above $y$ there are only $O(1+\log^+(\log z/\log y))=O(\log(2s))$ successive squaring blocks up to $z$, since $\log z/\log y=\tau s/(\epsilon k)$. Their reciprocal sum meets the same bound independently of $A\ge1$. Applying the divisor tail and summing over nodes loses at most $V/8+O(s e^{-\gamma n})$. A proportion at least $V/2$ survives for large $n$; each surviving word has $\Omega(H_w)=O(k)=O(d+1)$ at every node. The root point-mass estimate finishes the proof.

These are word-probability estimates transferred to a count of distinct root integers. They make no assertion about independent choices along branches, about prime values, or about a single realization working for every depth.
