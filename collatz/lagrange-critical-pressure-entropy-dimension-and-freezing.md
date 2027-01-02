# A positive critical Hausdorff lower bound and an exact frozen branch of the Collatz inverse pressure

Write $Y=\mathbb Z_3$, with the usual metric (depth j costs $3^{-j}$). Let
$$
L_z f(y)=f(2y)+z\,1_{y\equiv 2\bmod 3} f((2y-1)/3),\qquad R(z)=r_{C(Y)}(L_z),\quad z>0.
$$
Write E and O for those two inverse letters. For an allowed word from y let $k$ be its number of O's. Put
$$D_z=\{y:\sum_{n\ge0}R(z)^{-n}L_z^n1(y)=\infty\}.$$
See the [stationary-cylinder criterion](https://github.com/eliottcassidy2000/each-problem/commit/91885d3639c2fc7d6827d7cc85708a070216ac83) and the [renewal and upper-dimension argument](https://github.com/eliottcassidy2000/each-problem/commit/eaea27fb1de51e6f38a210f6f4fe0b7fbf425cba). We prove:

1. At $z=22/15$, **$\dim_H D_z>31/40$**, also inside every nonempty ternary unit cylinder. No spectral gap or absolute continuity hypothesis.
2. **$R(z)=z$ for every $z\ge31/20$.** In particular the all-O loop gives the entire exponential rate there. There is a threshold $z_c\in[3/2,31/20]$ above which equality holds, since $R(z)/z$ is nonincreasing and continuous (compare each length-n weight at two tilts). The lower bounds $R(z)\ge z,1+z/3$ come respectively from $y=-1$ and integration against Haar.
3. A single address has unit critical flow through every adaptive inverse cut, at every z.

These are statements about the actual inverse operator on ternary integers, not assertions of descent or witnesses in the positive integers. The equilibrium process below need not be the forward stationary law or the eigenmeasure in the renewal argument. All logarithms are natural.

## 1. Equilibrium on the literal inverse graph

Let $P(z)=\log R(z)$. There is a stationary Markov process $(Y_i,B_i)_{i\in\mathbb Z}$ on states and allowed letters, moving along the indicated inverse branch. If $\pi_b(y)$ are its letter probabilities, then
$$
\mathbb E[-\log\pi_{B_0}(Y_0)+1_{B_0=O}\log z]=P(z).
$$

Indeed take a starting point maximizing $L_z^n1$ and give the n-words probabilities proportional to $z^k$. Their entropy plus expected $k\log z$ is $\log\|L_z^n\|$. Average the n state-letter marginals. The conditional letter entropy given state for this average is at least the word entropy divided by n: use the chain rule, forget all past except the current state, then forget the time. Take a weak limit along a subsequence. The allowed graph is compact, and initial and final marginals telescope with error at most $2/n$ on unit-bounded tests. The limiting edge law is balanced. Conditional letter entropy is upper semicontinuous: it is the infimum of the continuous entropies conditioned on finite clopen residue partitions by martingale convergence. Disintegrate the balanced law and take the two-sided stationary Markov chain; its displayed objective is at least P. Conversely for any such chain the conditional n-word entropy given its starting point plus its expected tilt reward is at most $\log\|L_z^n\|$ by the finite log-sum inequality. Divide by n and take limits.

Let $h,\alpha$ denote the stationary Birkhoff limits of the information $-\log\pi$ and the O indicator. They exist in both time directions with the same values, not necessarily constant; the information is integrable as its mean is at most $\log 2$. Almost surely, for each fixed comparison tilt u,
$$
h+\alpha\log z=P(z),\qquad h+\alpha\log u\le P(u).
$$
Indeed, given the starting state, sum $u^k$ over the words for which $u^k/\Pr(\text{word}\mid Y_0)>\exp(n(P(u)+\epsilon))$. The probability of this event is at most $\|L_u^n\|\exp(-n(P(u)+\epsilon))$, summable. Apply Borel–Cantelli for u and z. The expectation identity forces equality for z.

## 2. The state marginal gives full measure to critical divergence

Put $g=-\log\pi_{B_0}(Y_0)+1_{B_0=O}\log z-P(z)$ and $S$ the shift. Its time average is zero almost surely. Then
$$W=\sum_{n\ge0}\exp\!\left(\sum_{i=0}^{n-1}g\circ S^i\right)=\infty\quad\text{almost surely}.$$
Otherwise restrict to the positive-probability invariant event of finiteness (the recursion is $W=1+e^g W\circ S$). There $g=\log W-\log W\circ S+\log(1-1/W)$. Sum, telescope and divide by n. The limsup is strictly negative since $\log W\circ S^n\ge0$ and the final summand, even truncated from below at $-1$, has strictly negative stationary time average almost surely. Contradiction.

Condition W on $Y_0=y$. Each positive-probability word cancels its own probability and contributes $z^k/R(z)^n$. Missing zero-probability words only increase the full series. Hence $Y_0\in D_z$ almost surely. This step does not infer almost-sure divergence merely from an infinite integral.

## 3. Archimedean separation gives a ternary dimension bound

Let $\ell=\max(0,\log2-\alpha\log3)$. Almost surely
$$h\le\ell\,\dim_H D_z. \tag{1}$$
The key is to count **incoming** histories ending at time zero, but use their probabilities conditional on their starting state at time $-n$.

For such an n-word of total k, with $k_s$ O's among the last s letters, its final state is
$$Y_0=(2^n/3^k)Y_{-n}-B,\qquad B=\tfrac13\sum_{0\le s<n:\ B_{-1-s}=O}2^s3^{-k_s}.$$
Here B without an index denotes a rational offset. Reverse Birkhoff gives $\max_{s\le n}|k_s-\alpha s|=o(n)$, so in the **real** metric $0\le B\le\exp(n(\ell+o(1)))$. At fixed starting state and k, offsets of admissible words differ by ordinary integers: they lie in $\mathbb Z[1/3]$ and their differences lie in $\mathbb Z_3$. They are distinct, too. As 2-adic numbers the offsets are even if the last letter is E and odd if it is O. Remove that letter by $B\mapsto B/2$ or $B\mapsto(3B-1)/2$, respectively, and repeat. Thus in an interval of length less than $3^d$ at most one such word per k can end in a prescribed depth-d cylinder.

For precision, take rational $H>0,L>0$ such that $\{h>H,\ell<L\}$ has positive probability. Restrict to a positive-mass subset where for **all** n beyond one common cutoff the offset is less than $e^{Ln}$ and the actual transition product from $-n$ to zero is at most $e^{-Hn}$. Such a subset exists by the reverse limits. Include the full-measure condition $Y_0\in D_z$. Project this restricted measure at time zero. In each depth-d cylinder set $n=\lfloor d\log3/L\rfloor$. Given $Y_{-n}$ there are at most $n+1$ eligible words by the offset bound, each with unrestricted conditional probability at most $e^{-Hn}$. Restriction can only decrease that mass. Integrating yields a bound $(n+1)e^{-Hn}$ uniformly in the cylinder, for all large d. The mass distribution principle gives dimension at least $H/L$ (absorb the polynomial factor at any smaller exponent). Taking countably many rational pairs proves (1), including the zero-drift case. In particular $h>0$ forces $\alpha<\log_3 2$.

## 4. Two consequences of one comparison tilt

Use $u=6/5$, with $R(u)\le C=1.402577$ certified below.

* At $z=22/15$ put $a=67/45$. We have
$$h\ge\log a-\alpha\log z>0,\qquad
\alpha\ge\frac{\log(a/C)}{\log(z/u)}>\frac{119}{400}.$$
The ratio $(\log a-\alpha\log z)/(\log2-\alpha\log3)$ increases on this range (since $a>z>1$). At $119/400$ it exceeds $31/40$, giving the first claim by (1). Multiplying by $2^{-j}$ sends divergent addresses to divergent addresses by prepending j E's. On the units finitely many such isometries suffice to move each depth-d residue class to any prescribed one, because 2 generates the units modulo $3^d$. Nonunits have only E and are not divergent. This proves the local assertion.
* At $b=31/20$, suppose $R(b)>b$. Then $h>0$. If $\alpha\le39/100$, then
$$P(b)\le\log C+(39/100)\log(b/u)<\log b.$$
If $\alpha\ge39/100$, use (1) and ambient dimension one:
$$P(b)\le\log2+(39/100)\log(b/3)<\log b.$$
This contradiction proves freezing. The same comparison of length-n weights extends it to every larger tilt.

### Finite certificate

A positive vector on residues modulo $3^{12}$ suffices. Each E image is known. In the O term the three possible images differ by $3^{11}$, so using their maximum dominates every physical lift. The iteration merely proposes a vector. Only the integer inequality $10^6 A(V)\le5\cdot1402577 V$ is used, where A dominates $5L_{6/5}$. The minimum slack was 2012885; signed 64-bit products are below $2\cdot10^{17}$. The remaining comparisons use exact rational powers.

```python
import numpy as np
from fractions import Fraction as F
n=3**12
y=np.arange(n)
i=(2*y)%n
j=((2*y[2::3]-1)//3)%(n//3)
def A(v):
    u=5*v[i]
    u[2::3]+=6*v.reshape(3,-1).max(axis=0)[j]
    return u
v=np.ones(n)
for _ in range(145):
    v=A(v)
    v/=v.max()
V=np.maximum(1,np.rint(10**10*v).astype(np.int64))
assert 1<=V.min() and V.max()<=10**10
C=1402577
slack=5*C*V-10**6*A(V)
print(slack.min())
assert slack.min()>0
a,z,u=F(67,45),F(22,15),F(6,5)
assert (a/F(C,10**6))**400>(z/u)**119
assert (a**400/z**119)**40>(F(2)**400/3**119)**31
assert F(2)**400>3**119
b=F(31,20)
assert F(C,10**6)**100*(b/u)**39 < b**100
assert F(2)**100*(b/3)**39 < b**100
```

## 5. A common cut witness, without an eigenfunction hypothesis

Set $T=L_z/R(z)$ and $f_0=1,\ f_{m+1}=\min(1,Tf_m)$. This is the minimum cost of a complete prefix cut with stopping allowed at any node through depth m, an n-word costing $z^k/R^n$. These continuous functions decrease and $f_m\ge R^{-m}$ by the E branch. In fact $\|f_m\|=1$ for every m. Otherwise let $c=\|f_m\|<1$. Monotonicity gives $f_{m+i}\le c f_i$ by induction (use both the cap c and the recursion). But once below one the recursion is linear, so $T^m f_m=f_{2m}\le c f_m$, contradicting $r(T)=1$ since $f_m$ is bounded below.

The nested closed maximum sets give one y with $f(y)=1$ for $f=\lim f_m$. Since $f\le Tf$, mass one at y can be split recursively down the tree with each word carrying at most its cost times f at its endpoint. Thus every finite complete cut has total cost at least one. Under this flow eventually-all-E paths have measure zero since $R>1$; stopping at the j-th O therefore also has cost at least one for every j, at the **same** address. This separate argument concerns one inverse tree; it does not by itself give the Hausdorff dimension of the set of possible roots.
