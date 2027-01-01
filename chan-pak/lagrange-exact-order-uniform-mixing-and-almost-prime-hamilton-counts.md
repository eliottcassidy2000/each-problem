# Exact-order three-tail tournaments: uniform mixing, exponential sieve level and almost-primes

This strengthens the [fixed-modulus renewal theorem](https://github.com/eliottcassidy2000/each-problem/commit/db8eb6cbbc5b065c92de37c253993dac76b257c7) for the [three first-port joins](https://github.com/eliottcassidy2000/each-problem/commit/30fd576fd4107876a794a914df70fd0eaacb6183). The two key inputs are expansion of the **group** (not just the orbit) and aperiodicity of the **physical orbit** (not necessarily the group). No quantitative period witnesses are needed.

Start at $(H,K,E)=(23,25,1)$, and choose uniformly among all words of cost $n\ge2$ in
$$
F_r=\begin{pmatrix}1&2^r&0\\2^r&2\cdot3^{r-1}&-1\\0&1&0\end{pmatrix},\qquad c_r=r+1,\quad r=1,2,3.
$$
Cost counts added vertices. Multiplicity is by words, not distinct counts or isomorphism types. These are strong tournaments of order exactly $6+n$.

**Theorem.** There exist absolute $C<\infty,\rho<1,\epsilon>0$ and an integer $R$ such that:

1. For every $q\ge2$, total variation on the full marked orbit $O_q$ from its uniform law is at most $C\sqrt{|O_q|}\rho^n\le C q^{3/2}\rho^n$. Each individual state has additive error at most $C\rho^n$.
2. Every admissible residue of $H$ occurs at **every** order $6+n$ with $n\ge C\log q$ (enlarging $C$). Admissible means containing an odd integer. The same bound gives every marked orbit state.
3. For all sufficiently large $n$, a proportion $\gg 1/n$ of the words have no prime factor of $H$ at most $\exp(\epsilon n)$. In particular $\Omega(H)\le R$ counting multiplicities. This holds even jointly with a prescribed admissible $H\bmod q_0$ for any **fixed** $q_0$ and unit residue, with the implied lower constant then depending on $q_0$.

No prime-value claim, no explicit small $R$, and no exact integer surjectivity are implied.

## A delay lemma for finite actions

Let finite groups with a fixed number of labeled generators $s_r$ have uniformly expanding symmetric Cayley graphs. Let each group act transitively by permutations on a finite set $O$. Give the generators fixed positive integer costs $c_r$ and fixed positive probabilities $p_r$ summing to one. Assume the gcd of costs of positive paths returning to a base state is one in each action. Put $U_r$ for permutation matrices, and work on the complex orthogonal complement $V$ of the constants. Then
$$
\left(I-\sum_r p_r z^{c_r} U_r\right)^{-1}\Big|_V
$$
is analytic and uniformly bounded on $|z|\le1+\eta$ for some common $\eta>0$.

Here are details preventing two potential gaps: approximate phase characters and nonnormal matrices. Symmetric expansion gives a uniform Poincaré inequality
$$
\operatorname{dist}(v,V_{\rm inv})^2\le C_1\sum_r\|\pi(s_r)v-v\|^2
$$
in **any** unitary representation of each finite group. Indeed apply the scalar expander inequality coordinatewise to $g\mapsto\pi(g)v$ with right multiplication; its average is the invariant projection. For the scalar inequality, subtract a median, treat positive and negative parts separately, apply edge expansion to the level sets of each squared part and integrate. Cauchy on $|f(x)^2-f(y)^2|$ over edges and bounded degree give the required squared norm bound. Duplicate generators only change fixed constants.

If the smallest singular value were not uniformly positive on the unit circle, there would be a sequence of unit vectors $v\in V$, phases $|z|=1$, with $\sum_r p_r z^{c_r} U_r v=v+o(1)$. Taking real inner products with $v$ gives $U_rv=z^{-c_r}v+o(1)$ for every $r$. The rank-one projector $vv^*$ is thus approximately invariant in Hilbert-Schmidt norm under conjugation. By the group inequality it is $o(1)$ from its group average $P$. This positive Hermitian operator commutes with the action, has trace one, and has a simple top eigenvalue tending to one (operator distance is bounded by Hilbert-Schmidt distance). Its top line lies in $V$ and a unit generator $u$ can be phased so $\|u-v\|=o(1)$, since $\langle Pv,v\rangle\to1$. The line gives an exact character $\chi$ with $\chi(s_r)=z^{-c_r}+o(1)$.

Only boundedly many character tuples are possible across the family: every nontrivial character is separated from the identity tuple by a uniform distance by the same inequality. The powers of any one character are therefore uniformly separated in a fixed-dimensional compact torus until they repeat. Their order is uniformly bounded. Pass to a constant tuple and a convergent phase $z\to z_*$. Now $\chi(s_r)=z_*^{-c_r}$ exactly. All coordinates of $u$ have the same nonzero modulus by transitivity, so each closed path of cost $k$ forces $z_*^k=1$. Period one gives $z_*=1$, contradicting $u\perp1$. This proves the uniform singular-value bound. Inside the disk use the geometric series, and in a uniform collar of the circle use the bound just obtained and bounded polynomial derivative. This proves the lemma without inferring a power estimate from eigenvalues alone.

## Application at fixed physical order

The group generated by these matrices is Zariski dense in $SL_3$ by the linked [unipotent and Lie calculation](https://github.com/eliottcassidy2000/each-problem/commit/30fd576fd4107876a794a914df70fd0eaacb6183). Thus [Bourgain–Varjú, Theorem 1](https://www.math.ias.edu/files/BourgainVarju_revised.pdf) gives the group expansion for all reductions. The [duration proof](https://github.com/eliottcassidy2000/each-problem/commit/db8eb6cbbc5b065c92de37c253993dac76b257c7) gives period one on the seed orbit. In brief: $U=F_2F_1^{-1}$ has cost 1 and $T=F_3F_1^{-1}U^{-3}=I-8e_{23}$ has cost $-1$. At a state with $E=0$ on the odd part of $q=2^a m$, $T^{2^a}$ closes, giving a power-of-two bound on the period. The cost-13 word $12221$ closes on the seed mod 16. At precision $2^j$, $j\ge4$, the powers $U^{2^{j-1}}, T^{2^{j-3}},(F_1^{-1}TF_1)^{2^{j-3}}$ toggle the three next bits separately with even costs. The odd part can be restored by even-cost CRT shears and powers of $U$. Thus an odd signed loop exists; signed costs of loops are divisible by the positive period since inverses on a finite orbit can be replaced by positive powers.

Choose $\lambda>1$ with $\sum_r\lambda^{-c_r}=1$ and put $p_r=\lambda^{-c_r}$. The degree-$n$ coefficient of the inverse in the lemma (before restriction) counts words as operators times $\lambda^{-n}$. On constants this coefficient is $a_n=[z^n](1-\sum p_r z^{c_r})^{-1}$, bounded below for $n\ge2$: all such costs occur and the only pole on or inside the unit circle is the simple pole at one, giving $a_n\to1/\sum p_rc_r$. Dividing the operator coefficient by $a_n$ gives exactly uniform words of that cost. Cauchy's coefficient estimate on $V$ gives $O(\rho^n)$ in operator norm. Apply it to a point mass minus uniform in counting norm, then use Cauchy for the TV bound. In particular all orbit points have positive probability when $C\rho^n<q^{-3}$. The [orbit marginal](https://github.com/eliottcassidy2000/each-problem/commit/9137b5697521ed18e966888dec7fef836d28ab5d) is uniform odd on the dyadic component and independent at odd prime powers, with
$$
\Pr_{\rm orb}(H=h\bmod p^k)=p^{-k}(1-\mathbf1_{p\mid h}/p^2)/(1-p^{-3}).
$$

## Elementary lower sieve with independent interval truncations

For squarefree odd $d$, the probability that $d\mid H$ is
$$
g(d)+O(d^{3/2}\rho^n),\qquad g(p)=\frac{p+1}{p^2+p+1}<1/p
$$
with $g$ multiplicative. Thus the sum of absolute remainder bounds up to $D=\exp(c n)$ is exponentially small for sufficiently small fixed $c>0$. We spell out a lower sieve to avoid any independence assumption about actual divisibility.

For $y=\exp(\epsilon n)$, split odd primes up to $y$ into blocks $y^{2^{-j-1}}<p\le y^{2^{-j}}$, $j\ge0$, stopping once all primes are covered. Each block has $\sum 1/p\le B$ for an absolute $B$, and $\prod_{p\le y,\ p>2}(1-g(p))\gg1/\log y$. For elementary justification, primes in $(m,2m]$ divide $\binom{2m}{m}\le4^m$, giving $\sum_{p\le x}\log p=O(x)$ by dyadic summation. Thus $\sum_{p\le x}(\log p)/p=O(\log x)$, giving the block bound. With $s=1+1/\log y$, $\sum_{p\le y}(1/p-1/p^s)=O(1)$ by the same estimate, and $\prod_{p\le y}(1-p^{-s})^{-1}\le\sum_{k\ge1}k^{-s}=O(\log y)$, proving the product bound.

Let $X_j$ count prime divisors present in a block and $I_j=\mathbf1_{X_j=0}$. Put $k_j=2(K+j)$ with $K$ a sufficiently large fixed integer. Set
$$
U_j=\sum_{h=0}^{k_j}(-1)^h\binom{X_j}{h},\qquad E_j=\binom{X_j}{k_j+1}.
$$
Bonferroni gives $0\le U_j-I_j\le E_j$. Telescoping products gives
$$
\prod I_j\ge \prod U_j-\sum_j E_j\prod_{i\ne j}U_i.
$$
Every monomial on the right is a divisibility test at $d\le y^{\sum_j(k_j+1)2^{-j}}\le D$ on choosing $\epsilon$ small. Each expanded coefficient has magnitude at most one: prime subsets specify all block counts, and at most one exceptional block is allowed, uniquely identified by its count $k_j+1$.

Hence its expectation differs exponentially little from the model of independent Bernoulli variables of means $g(p)$. In that model $\mathbb E U_j\ge\prod_{p\in j}(1-g(p))\ge e^{-2B}$ and $\mathbb E E_j\le B^{k_j+1}/(k_j+1)!$. Choose $K$ so $\sum_j e^{2B}B^{k_j+1}/(k_j+1)!\le1/2$. The expectation is at least half the product of local survival probabilities, proving the lower bound. With a fixed unit residue modulo $q_0$, omit primes dividing $q_0$, multiply every test by that residue event, and apply the estimate modulo $q_0d$. The local main terms acquire the same fixed positive factor and the remainder stays exponentially small.

Finally $H\le25\cdot27^{n/2}$ by the row norm. Also $K\ge H\ge E$ in the physical register persists since $K'-H'=(2^r-1)H+(2\cdot3^{r-1}-2^r)K-E\ge0$ and $H'\ge E'$. Thus $H\ge23\cdot3^{n/4}$ and is odd. On the surviving words $\Omega(H)\le\log H/(\epsilon n)=O(1)$. In particular the conclusion cannot be explained by a finite list of small values.
