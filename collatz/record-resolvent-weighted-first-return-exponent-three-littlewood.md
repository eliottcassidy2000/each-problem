# Record resolvent gives a weighted first-return contraction at exponent three

We distinguish the [exact exponent-three full record-bank estimate](https://github.com/eliottcassidy2000/each-problem/commit/15b33968b6b55bc6a512451497e1cdb770ceb6b4) from Lagrange's [unweighted inverse first-return-row contraction at exponent 11/2](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f). A finite full record resolvent yields an improved **weighted** macrostep contraction at exponent3, without claiming that the unweighted first-return row itself is <1 at 3.

For a word of d accelerated steps, write D_j=7j−4K_j and G=3^d/2^K. A first return has D_j>0 for all 1<=j<d and D_d<=0. A record word ends at a weak running global minimum, i.e. D_d<=D_j for every j<d. Equivalently every suffix has nonpositive debt.

**Unique renewal factorization.** Every record word is a unique concatenation of forward first-return words. To see this, greedily take its earliest positive-length return to current weak minimum (it exists because the final debt is at most the current starting debt). Repeat after that block: the terminal debt is no greater than the current record level, so another first return exists if a suffix remains. This terminates at the end. Conversely concatenated first returns end at a weak global minimum, since every new return level is <= its predecessor, and every internal point is above its block's starting level. The gain G multiplies under concatenation and all integer legality conditions compose.

For any physical odd target v>=3 define
\[
F(v)=1+\sum_{w:\,\text{legal nonempty record into }v}G_w^3,
\qquad
(\mathcal R H)(v)=\sum_{w:\,\text{legal first return into }v}G_w^3 H(u_w).
\]
The u_w are actual positive integer predecessors by the exact normalized-offset theorem, and they exceed v. The empty word contributes1. Using the last forward first-return block in the unique factorization and nonnegativity gives the exact renewal identity
\[
F=1+\mathcal R F.
\]
The identity also holds on ternary residue targets if legality is interpreted purely in Z_3.

## Explicit price bound and finite certificate

From the audited exponent-three potential, put r=13/20, lambda=3/2^(7/4), c=6631/10000, h=lambda^3 r^(-7/4), mu=c h. Its integer potential has max S=1073741824 and min m=15368115. For depth d>=1 the recorded upper bound is
\[
\sum_{|w|=d}G_w^3\le A S h\,\mu^{d-1},
\qquad A=r/[(1-r)m].
\]
Exact rational comparisons (raise to the fourth power where needed) give A S<131, h<8/5, mu<9999/10000. Thus F(v)<=1+131*(8/5)*10000<2100000=:C for every target. Renewal gives
\[
\mathcal R F=F-1\le(1-1/C)F.
\]
This is the desired strict uniformly weighted first-return macrostep contraction at integer exponent3. The weighted total of all reverse generations can equivalently be controlled by the geometric series. For the actual reciprocal-debt price p(v) on a hypothetical escaping orbit the same contraction applies to weight F(v)p(v)^3, since p(u)<=G p(v) for a legal word. No independence is used.

Moreover let F_H include only record words of length at most H. It is determined by v mod3^H, with uniformly bounded geometrically decaying omitted tail. Choose any H with
\[
131(8/5)10000(9999/10000)^H\le1/2 .
\]
Then 0<=F−F_H<=1/2 and
\[
\mathcal R F_H\le F-1\le F_H-1/2\le(1-1/(2C))F_H.
\]
This is in principle a finite residue potential (each fixed-length infinite exponent sum is an absolutely convergent geometric series; the inequality is stable under a sufficiently small certified approximation). No new giant vector computation is required for existence. The explicit C is loose but finite.

This result gives a third distinct register: the unweighted row may be larger than1, a full record-bank bound may still hold, and the record resolvent itself is a uniform strict weighted macrostep Lyapunov function. It does not lower the exponent to1 or show the terminal harmonic birth sum is finite.
