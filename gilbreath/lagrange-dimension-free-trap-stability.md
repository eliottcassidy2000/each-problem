# Dimension-free stability for the optimal trap gaps

Work in the [finite fixed-span limiting model](https://github.com/eliottcassidy2000/each-problem/commit/6e130695739c5e1708db31847849be621c6a13c4), not on the physical prime tape. Let $a_i\ge0$, $\sum a_i=D$, with $m-1$ gaps. Write $F(a)=-\log\mathrm{miss}=\log X_m$ where $X_0=1,\ X_1=3,\ X_{i+1}=(3-e^{-a_i})X_i-e^{-a_i}X_{i-1}$. Then throughout the nonnegative orthant,

$$-\nabla^2 F \succeq \tfrac7{18}\operatorname{diag}(e^{-a_i}).$$

In particular for the maximizer $a^*$ on the simplex,
$$
\log\frac{\mathrm{miss}(a)}{\mathrm{miss}(a^*)}
\ge \sum_i(\lambda-\partial_i F(a^*))a_i+
\frac7{18}\sum_i e^{-a_i^*}\big(e^{-(a_i-a_i^*)}-1+a_i-a_i^*\big)
\ge \frac7{36}e^{-D}\|a-a^*\|_2^2.
$$
Here $\lambda$ is the common positive-gap derivative for $D>0$; the zero-span case is trivial. Thus opening gaps in an inactive collar with strict slack has a first-order cost in addition to a global quadratic loss. In particular a miss factor at most $1+\epsilon$ above optimal guarantees gap error at most $\sqrt{36 e^D\log(1+\epsilon)/7}$ regardless of $m$.

**Proof.** On a line of gap perturbations let $R_i=X_i/X_{i-1}$, $v_i=\dot a_i$. We have $1<R_i\le3$ by induction. Differentiate $R_{i+1}=3-e^{-a_i}(1+1/R_i)$ twice and complete the square:

$$
-\ddot R_{i+1}=e^{-a_i}\left[
\left(1+\frac1{2R_i}\right)v_i^2+
\frac2{R_i^3}\left(\dot R_i+\frac{R_i v_i}{2}\right)^2+
\frac{-\ddot R_i}{R_i^2}\right].
$$

Starting at the constant $R_1$, this is at least $(7/6)e^{-a_i}v_i^2$. Divide by $R_{i+1}\le3$, add the nonnegative square of its logarithmic derivative, and sum. Equivalently $F+(7/18)\sum e^{-a_i}$ is concave. Its supporting plane at the optimum gives the first inequality by the simplex multiplier conditions. Taylor's inequality on $[0,D]$ gives the second. Zero gaps mean the continuous limit of distinct scaled sites, not coalescing physical traps.