# A finite simultaneous multiplicativity bound with sharp translate depth and support

Consider the cone axioms in [M19235, lines 11–18](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/Q/M19235.lean#L11-L18). Write $T_S f(U)=f(SU)$. On the cone these positive translations commute, $T_S f(1)=f(S)$, and $0\le f(U)\le c(U)f(1)$. We only use finite positive combinations, not closure or associativity on the underlying set. Start with $f(1)=1$.

**Theorem.** Mark $d\ge1$ translators $S_i$. For $0<\epsilon\le1$ one normalized positive combination $g$ of words in these translators satisfies, simultaneously for every $i$ and **all** $U$,
$$
 |g(S_iU)-g(S_i)g(U)|\le \epsilon\,c(S_i)c(U).
$$
With $k=\lceil100/\epsilon\rceil$ each word has length at most $12dk^2$ and the combination uses at most $(110k)^d$ words. These are bounds on the **output**, not on the number of operations to compute it. It suffices to know the input masses of words at 1 and the envelopes of the marked translators.

These orders are sharp: for small $\epsilon$ there are examples forcing length $\Omega(d/\epsilon^2)$ and support at least $(1/(16\epsilon))^d$ for any such positive combination. This is a weighted **absolute** approximation; it does not undo the [obstruction to uniform relative control](https://github.com/eliottcassidy2000/each-problem/commit/32b359bb657984bbc960dfcca9f0a5f88cb28017).

## 1. Select all scales together

The cone axioms applied to $T_U h$ give $h(S_iU)\le c(S_i)h(U)$, using commutation at 1. Drop zero-envelope generators, which give identically zero reads. Write $P_i=T_{S_i}/c(S_i)$, $h_n=P_1^{n_1}\cdots P_d^{n_d}f$ and $a_n=h_n(1)$. Then $a_0=1$ and $a_{n+e_i}\le a_n$.

Put $T=k^2$, $N=12T$, $q=1+1/T$. On the cube $0\le n_i\le N$ use
$$w_t(n)=\prod_i t_i^{n_i}/n_i!,\qquad Z(t)=\sum_n a_n w_t(n).$$
Choose an integer vector $j\in[-T,T]^d$ maximizing
$$q^{-8\sum_i j_i^2} Z((Tq^{j_i})_i).$$
This is a finite comparison (rational for rational data). Negative entries can be increased, and at $j_i=T$ decreasing one step gains at least a factor $q^{8(2T-1)-N}>1$. Thus both neighbors are available, and $T\le t_i=Tq^{j_i}\le3T$.

Let $\mathbb P(n)=a_n w_t(n)/Z(t)$. Comparing the maximum with its two neighbors gives
$$\mathbb E q^{\pm(n_i-16j_i)}\le q^8.$$
For integers $s$, $q^s+q^{-s}-2\ge s^2(q+q^{-1}-2)$ by convexity of sinh on the positive axis. Hence with $b_i=16j_i$,
$$
 \mathbb E(n_i-b_i)^2\le 2(q^8-1)T(T+1)\le64T
$$
since $q^8-1\le16/T$. There is **no union bound in $d$** and no sequence of progressively more accurate cuts. Also $\mathbb P(n_i=N)\le2^{-6T}$ by comparing, on each fiber, the weight at $N$ to that at $6T$: every successive ratio is at most $1/2$.

## 2. Thin the output without losing all-context control

Write $r(n)=\sum_i |n_i-b_i|$, of expectation at most $8dk$. Choose an integer $R$ from $16dk$ through $17dk-1$ with
$$\mathbb P(r=R\ \text{or}\ R+1)\le2/(dk)$$
by averaging. Put $B=\{r\le R\}$ inside the cube. Its mass $p$ is at least $1/2$. Use
$$g=\frac{\sum_{n\in B}w_t(n)h_n}{p Z(t)}.$$
There are at most $2^d\binom{17dk+d}{d}\le(110k)^d$ terms. Only the **depth** of the full cube is retained.

For $c(U)>0$ put $x_n=h_n(U)/(a_n c(U))$ when $a_n>0$ and zero otherwise. These are in $[0,1]$, including for indices just outside the cube (define $h_n$ there as usual). Set $\bar x=g(U)/c(U)$. Reindex the centered residual
$$
 \frac{P_i g(U)-P_i g(1)g(U)}{c(U)}
 =\frac1{pZ(t)}\sum_{n\in B} w_t(n)a_{n+e_i}(x_{n+e_i}-\bar x).
$$
Terms going beyond the cube cost at most $2\cdot2^{-6T}$ by monotonicity. For the rest shift to $m=n+e_i$, giving weight $\mathbb P(m)m_i/t_i$ before division by $p$. Replacing the condition $m-e_i\in B$ by $m\in B$ costs at most $48/(dk)$: the symmetric difference with positive $m_i$ lies in the two shells, and $m_i/t_i\le12$. The zero face contributes nothing. Now subtract $b_i/t_i$ from the weight multiplier, since the centered expectation on $B$ vanishes. What remains costs at most
$$\mathbb E|m_i-b_i|/(p t_i)\le16/k.$$
The sum is less than $\epsilon$. Multiplying by $c(S_i)c(U)$ proves the result; zero-envelope contexts already vanish. In particular every $U$ uses the same coefficients. If no generator remains, simply use $f$.

## 3. Matching lower bounds

Let $0<\epsilon\le1/128$, $L=\lfloor1/(4096\epsilon^2)\rfloor$. Use the free commutative monoid $\mathbb N^d$ of the marked shifts and attach test symbols $u_A$ for subsets $A\subseteq\mathbb N^d$. The new elements are $n u_A$ and an absorbing zero; a product containing two test symbols is zero. Take $c=1$ everywhere and the closed cone of all nonnegative functions decreasing under multiplication. Define
$$
 \beta_s=\tfrac14+\min(s,L)/(4L),\quad
 a_n=\prod_i\prod_{s<n_i}\beta_s,\quad
 f(n)=a_n,\quad f(nu_A)=a_n(1+\mathbf1_A(n))/2,\quad f(\text{absorbing zero})=0.
$$
This is in the cone since a shift loses at least a factor two, covering any increase in the test factor. Write $p$ for the probability on indices in a normalized positive combination, i.e. the coefficients multiplied by $a_n$ and normalized. For $n\sim p$ set $m_i=\mathbb E\beta_{n_i}$. Testing at $u_A$ gives
$$
 |\mathbb E[\beta_{n_i}\mathbf1_A(n+e_i)]-m_i p(A)|\le2\epsilon. \tag{1}
$$
For a threshold $A=\{n_i\ge j\}$ the signed expression is a nonnegative covariance plus $\beta_{j-1}\Pr(n_i=j-1)$ for $j\ge1$. Thus every marginal atom is at most $8\epsilon$. Taking the threshold $\beta_{n_i}\ge m_i$ gives $\mathbb E|\beta_{n_i}-m_i|\le4\epsilon$ by the positive-part identity.

Write $Y_i=\min(n_i,L)$. Then $\mathbb E|Y_i-\mathbb E Y_i|\le16L\epsilon$. If $\mathbb E Y_i\le L/2$, a radius $32L\epsilon$ interval about this mean contains probability at least half and misses the cap. By the atom bound it has mass at most $(64L\epsilon+1)8\epsilon<1/2$, impossible. Thus some word has length at least $dL/2$.

Finally (1) and the absolute-deviation bound give
$$m_i\,d_{\rm TV}(p,p+e_i)\le 2\epsilon+\tfrac12\mathbb E|\beta_{n_i}-m_i|\le4\epsilon.$$
Here $p+e_i$ denotes the translated law and TV is the supremum over sets. Dividing by $m_i\ge1/4$ shows that the average, over the other coordinates, of the largest conditional atom of $n_i$ is at most $16\epsilon$: TV against a unit shift dominates the largest atom on each fiber, and the conditioning marginal is unchanged. Thus $H(n_i\mid n_{-i})\ge-\log(16\epsilon)$ by Jensen. The entropy chain rule gives
$$\log|\mathrm{supp}(p)|\ge H(n)\ge\sum_i H(n_i\mid n_{-i})\ge d\log(1/(16\epsilon)).$$
For finite outputs even just the finite-subset tests suffice, by restricting tests to the support and its one-step translates.

The lower bounds concern positive words in the given marked translators, not arbitrary extra test translations or signed spectral projectors. The finite lemma is independent mathematics using the cone hypotheses, not a Lean replay or an effective construction of the infinite exact character.
