# Shifted gap patterns: a near-endpoint error and a prime-conditioned law

Fix finitely many pairs of admissible finite nonempty integer supports $A_i,B_i$, for example the partial sums of positive gap words. Write $r_i=|A_i|,s_i=|B_i|$. At each prime $p$ let $a,b$ be the two residue counts for pair $i$ and $I_{i,p}(h)$ the size of the intersection after shifting the second support by $h$. Define
$$F_{i,p}(h)=\frac{p(p-a-b+I_{i,p}(h))}{(p-a)(p-b)},\qquad
G_p(h)=\prod_i F_{i,p}(h)^{k_i}$$
for fixed **positive real** exponents. Set $D=\bigcup_i(A_i-B_i)$, $K=\sum_i k_i r_i s_i$. For $h\notin D$ put $G(h)=\prod_p G_p(h)$, allowing zero. Local phases for all pairs use the **same** shift. Compare the [finite histogram](https://github.com/eliottcassidy2000/each-problem/commit/4ff0ecc9121ac6e03f90f647ca0a180314e23724) and [shifted-prime divisor calculation](https://github.com/eliottcassidy2000/math/commit/f20ce552d8256c601e9bfcb3f294b692d43540f2).

**Integer intervals.** In any interval $J$ of $H$ consecutive integers let $X=3+H+\max_{h\in J,d\in D}|h-d|$. Then
$$
\frac{1}{H}\sum_{h\in J\setminus D}G(h)
=\prod_p\frac{1}{p}\sum_{u\bmod p}G_p(u)
+O\left(\frac{(\log X)^K}{H}\right).
$$
This includes intervals with endpoints of polynomial size in $H$. No small primorial truncation is required.

**One genuine prime restriction.** For fixed integer $c$, any fixed $L>0$, and $\ell$ running over primes,
$$
\frac{1}{\pi(X)}\sum_{\ell\le X,\ \ell-c\notin D}G(\ell-c)
=\prod_p\frac{1}{p-1}\sum_{u\ne-c\bmod p}G_p(u)+O_L((\log X)^{-L}).
$$
The sums on the right run over residues. The missing residue matters: one baseline first moment is 1 for uniform shifts, but for $A=B=\{0\}, c=0$ the prime-conditioned constant is zero already at 2. This counts a prime **shift plus a fixed offset**, not the occurrence of either support as primes or as consecutive primes.

## Proof

Absorb the finitely many primes up to a sufficiently large fixed bound into a nonnegative periodic function $g_0$ of squarefree period $M$. For all other primes factor
$$G_p(h)=b_p(1+u_p(h)),\qquad
1+u_p(h)=\prod_i(1+I_{i,p}(h)/(p-r_i-s_i))^{k_i}.$$
Here $b_p=1+O(p^{-2})$ is the no-collision value, and $u_p\ge0$ is supported on the residues of $D$. Since $\sum_{h\bmod p}I_{i,p}(h)=r_i s_i$, Taylor expansion gives
$$U_p:=\sum_{h\bmod p}u_p(h)=K/p+O(p^{-2}).$$
Let $b_*=\prod_{p\nmid M} b_p$. Outside $D$ a prime contributing $u_p(h)>0$ divides some nonzero $h-d$. Thus every such prime is below $Y=X$ in the integer case or $Y=X+|c|+\max_{d\in D}|d|+1$ in the prime case. All sufficiently large $X$ are understood.

Expand $\prod_{p\le Y,p\nmid M}(1+u_p)$ by subsets, indexed by their squarefree products $q$, with $u_q=\prod_{p\mid q}u_p$. The weights $g_0 u_q$ are periodic modulo $Mq$. By CRT their total over **one** period is $C_0 U_q$, $C_0=\sum_{u\bmod M}g_0(u)$, $U_q=\prod_{p\mid q}U_p$. Mertens' reciprocal prime estimate gives
$$\sum_q U_q=\prod_{p\le Y,p\nmid M}(1+U_p)\ll(\log Y)^K.$$
This is a bound for the *sum of unnormalized period totals*, so even terms with enormous periods are affordable. Multiply by $b_*$ throughout. Each class in an integer interval has discrepancy at most one; omitting $D$ costs at most $|D|$ more per class. This proves the integer error. Restoring the missing local averages of $1+u_p$ above $Y$ changes the constant by $O(1/Y)$ since $U_p/p=O(p^{-2})$. All products of means are convergent.

For primes choose $Q=(\log X)^B$ with $B>2(L+K+3)$. For $q\le Q$, the classical Siegel–Walfisz theorem for modulus $Mq$ replaces each allowed class by $1/\varphi(Mq)$ after normalizing by $\pi(X)$, with error $O((\log X)^{-L-K-2})$ per class. The constant may be ineffective. A nonunit class contains at most one prime, and the finitely many omitted shifts are harmless by the same total-weight bound. For $q>Q$ bound the actual count per class by $X/(Mq)+1$, giving a normalized contribution
$$\ll (\log X)^{K+1}(Q^{-1}+X^{-1}).$$
The corresponding model terms cost $\ll Q^{-1/2}(\log X)^K$ by $\varphi(Mq)\gg\sqrt{Mq}$. This last bound follows prime by prime from $p-1\ge\sqrt p$ for $p\ge3$. CRT on reduced classes yields precisely the displayed restricted product, again with tail $O(1/Y)$. This proves both laws, including cases where a small-prime factor vanishes.

No assumption about independence of actual gaps or any prime-tuple conjecture was used. The constants depend on the fixed supports, exponents and, where applicable, the offset. Growing words require new estimates.
