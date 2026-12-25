# 17% prescribed-duration prefix mode via two residual digits

For independent positive geometric gaps with mass $2^{-g}$ conditioned on total duration $2n$, the residue of the first $k$ gaps modulo $3^k$ has unique mode $-1$ for every $n\ge10^9$ and $1\le k\le17n/100$. This extends the [14.7% one-digit certificate](https://github.com/eliottcassidy2000/math/commit/3c562c0c60b307799bf5b31221293dc2955a9d39) using the same 5,551,146 retained vertices. It says nothing about full depth or ordinary Collatz convergence.

## Second residual digit without an assumed normalization

Let $D_h(v;w)$ and $C_h(w)=D_h(-1;w)$ denote the source's tilted excess masses. Use the simultaneous induction $D_h(v;w)\le C_h(w)\le U=1.8$ for $1/2\le w\le a=.547$. The single-digit envelope relative to $C_h$ is $g=(0,w,1)$. For $h\ge2$ there is the stronger envelope
$$
G_w(v\bmod9)=\min\left(g(v\bmod3),\
\frac{\sum_{1\le j\le6,\ 2^jv=1\ (3)}w^{j-1}g(((2^j v-1)/3)\bmod3)}{1-w^6}\right).
$$
Indeed apply the exact first-gap recurrence with the one-digit envelope to the remaining $h-1$ gaps, use $C_{h-1}\le C_h$, and group gap lengths by the six-step period modulo nine. No finite table normalized by its own leader is substituted at a larger depth. This envelope is nonnegative and increasing in $w$.

For $v=-1+3^r b/2^r$ with first departure at $r\ge1$, write $h=k-r$. In the retained inverse tree with excess $\le40$ the six residue banks $b=1,2,4,5,7,8\bmod9$ have weights
$$K_b(w)=\sum_{y\ {\rm retained}}w^{e(y)}G_w(2^{e(y)}b-y\bmod9).$$
At $a=.547$ their maximum is below $.953238$ (at $b=5$). With the omitted weight bounded by $.028$, the normalized competitor bound for $h\ge2$ is below $.982$. Restrictions on the depth of the retained vertices can be dropped because the weights are nonnegative.

When $h=1$ use the one-digit bank with $g$ in place of $G$. Its retained maximum is below $.960456$ at $w=.537$, hence with the same omitted charge the ratio is below $.993$ for $w\le.537$. For $.537\le w\le a$ the retained maximum is below $1.009568$, so the **absolute** competitor mass is less than $(1.009568+.028)/(1-a^2)<1.482$. The leader at every relevant $k\ge2$ is at least the retained $C_2(.537)>1.504$. This comparison closes the one-digit end case even above the apparent one-digit ratio cutoff. Classes initially $0$ or $1\bmod3$ vanish or cost at most $w$ times the leader, as in the original induction.

## Omitted weight certificate, with a six-digit first-edge charge

Use retained excess $E=40$ and split depth at $K=900$. Every retained vertex already has depth at most 47. For each retained parent prime to three, put $q=41-e(y)$; let $H$ count the residues $-2^q y\bmod3^6$ with multiplicity. The first omitted edge and the next $j$ steps have total weight
$$F_j=a^{41}\sum_v H(v)D_{j+1}(v\bmod3^{j+1};a),\qquad 0\le j\le5,$$
by the [source's shifted first-edge identity](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex). Beyond five steps insert the induction bound $U$ only for the remaining steps. Therefore the depth-$\le K$ omission is at most $\sum_{j<5}F_j+(K-5)UF_5$. It is important that $F_5$ already reads six actual residue digits.

For depth $d>K$ split excess at $171d/40$. Summing the short-excess geometric weight as in the one-digit certificate uses $R=(2/3)(2a)^{171/40}<.97884$; the remaining unrestricted geometric tail uses $z=3/2$ and $B=z^{-171/40}/(1-az)<.98435$. The resulting sum is less than $.001159$ (bound with the rational endpoints). Total omission is below $.027081<.028$, and total leader mass is at most $1.722026+.028<U$.

**Exact replay details.** Start $(y,e,d)=(1,0,0)$; loop integral child gaps of the required parity, starting at 3 at the root and at $y\bmod3$ otherwise, keeping $e+g-1\le40$. Record the total and the depth-zero-to-two excess counts, the $H$ histogram, and the six histograms $(e,(2^eb-y)\bmod9)$. The total is 5,551,146. To evaluate $F_j$ from $H$, use $D_0=1$ and the halving recurrence $D_l(x/2)=aD_l(x)+1_{x\equiv1(3)}D_{l-1}((x-1)/3)$ on each unit cycle modulo $3^l$. Set multiples of three to zero. Start at $x=1$ with upper bound $1000$, run $2\cdot3^l+400$ updates, and keep the last visit at each unit. Round up at $10^{-35}$ after every operation; this starts above the trivial unrestricted bound $(1-a)^{-6}$, preserves upper bounds, and visits every unit. The six resulting upper charges are, rounded up, $.000073889,.000054397,.000040026,.000029459,.000021679,.000015955$. For other upper polynomials use the same fixed-point upward arithmetic; compute lower $C_2$ by exact rational powers of $537/1000$. The two deep-tail endpoint inequalities can be checked by raising to the 40th power. The certificate statements above used integer outward bounds rather than a floating-point comparison.

## Restore the prescribed duration

The actual tilt is $t=n/(2n-k-1)$; on the stated range $t/a\le.999$. The [one-sided falling-product comparison](https://github.com/eliottcassidy2000/math/commit/2fa3941f7935ab90085c29e3f1710a05d1159a0f) bounds each competitor by its tilted value, while the leader loses at most $(U/2n)\sup_{e\ge0}e^2(.999)^e\le .0009$. All tilted gaps above are greater than $.007$ in absolute normalized mass (the all-one term makes $C_k\ge1$). Hence the leader remains strict.

Archive lenses: [translated AP phase doubling](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50) keeps the literal modulo-nine cycle; [observer-folding gradient](https://github.com/eliottcassidy2000/math/commit/4aa39e94ac8df017dee573854e04a1f9c9cfcdae) warns that one fixed worst chart need not retain the extremizer; [Paley free-orbit divisibility](https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c) motivates separating complete residue turns from the named low-depth exceptions.
