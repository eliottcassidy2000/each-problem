# Three fixed tail joins reach every admissible Hamilton residue at polynomial height

**Theorem.** Start with the six-site 23-path board below. Use only the **first** new port, and only tail parameters $r=1,2,3$. For every $q\ge2$ and every class $h\bmod q$ containing an odd integer, there is a strong tournament from this grammar with
$$
H\equiv h\pmod q,\qquad n\le 6+C\log q,\qquad H\le q^{C'}
$$
for absolute constants. The logarithmic worst-case word length is optimal up to constants by counting words. This is **not** exact integer realization. No large inverse word is paid for in the height estimate.

Compare [the two-state odd-modulus orbit](https://github.com/eliottcassidy2000/each-problem/commit/5e878233292affa6aad093cab5655c9d69da1f60) and [the variable-depth 101-adic cube](https://github.com/eliottcassidy2000/abstract-structures/commit/93d7e11a4dcb737c156b36b6729d2cfc8a6a48e7). The new point is to work directly with integral determinant-one matrices and to pass from symmetric expansion to short **positive** words.

## The physical register

$H$ counts directed Hamilton paths, $E$ those ending at a mark $a$, and $K$ ordered partitions into two directed paths, the first possibly empty, the second starting at $a$. Use [mask 24](https://github.com/eliottcassidy2000/each-problem/commit/9124bcb9a3c7bcef77de7d153780199ef9afbd1c) on $0,\ldots,5$: larger beats smaller except $0\to4,0\to5$. Mark 0. The cycle $0,5,4,3,2,1,0$ witnesses strength, and $(H,K,E)=(23,25,1)$. To reproduce these numbers set $s(S,i)=\sum_{j\in S\setminus\{i\},i\to j}s(S\setminus\{i\},j)$ with singleton value one, sum over starting sites for $H(S)$ and set $H(\emptyset)=1$. Use the reversed arcs for the end count; $K=\sum_{a\notin S}H(S)s(V\setminus S,a)$.

Adjoin a transitive tail $u_0,\ldots,u_{r-1},b$ in forward order, with all old-to-new edges forward except $b\to a$. Mark $u_0$. Strength persists since all new sites reach $b$, and the old strong part reaches $u_0$. On column vectors the transfer is
$$
F_r=\begin{pmatrix}1&2^r&0\\2^r&2\cdot3^{r-1}&-1\\0&1&0\end{pmatrix}\in SL_3(\mathbb Z).
$$

* A path without the return concatenates an old path and the tail. A path using the return cuts the old sites into the two paths defining $K$, and each $u_j$ goes before $b$ or after the second old path. To end at $u_0$ only the other $u_j$ go before $b$, giving $E'=K$.
* In the two-path count the second path starts at $u_0$. Without return all old sites are on path one, and the remaining $r$ sites choose their path. Exactly the $E$ cases with only $b$ added to path one after $a$ are invalid. With return, either path contains it. The old segment after $b$ starts at $a$ and the other old segment is free, giving $K$ choices. Each of $u_1,\ldots,u_{r-1}$ chooses the part before $b$, the part after the returned old segment, or the other path. These choices are reversible, giving $2\cdot3^{r-1}K$.

## Finite orbits including the prime 2

Use inverses **only** to identify the group orbit. Let $e_{ij}$ denote matrix units and $T_{ij}(s)=I+se_{ij}$. In $\Gamma=\langle F_1,F_2,F_3\rangle$ one has
$$
U=F_2 F_1^{-1}=I+2(e_{13}+e_{21}),\qquad
F_3 F_1^{-1}U^{-3}=T_{23}(-8),\qquad
F_1^{-1}T_{23}(-8)F_1=T_{32}(8).
$$
In particular $U^j(H,K,E)=(H+2jE,K+2jH+4\binom j2E,E)$.

Write $q=2^a m$ with $m$ odd. First use $U^j$ to fix $H\bmod 2^a$ since the initial $E=1$. For the odd modulus we may now use arbitrary shears on coordinates two and three, identically modulo $2^a$, by powering the two displayed transvections and using CRT. We may also use arbitrary powers of $U$ modulo $m$ while acting identically modulo $2^a$: $U^j$ is trivial modulo any modulus dividing $j$ by the displayed formula.

The triple remains primitive. At primes $p\mid m$ where both $K,E$ vanish, take $j=1\bmod p$; at all other primes dividing $m$ take $j=0\bmod p$. This makes the pair $(K,E)$ primitive at once. Send it to $(0,1)$ by shears: first add a multiple of $E$ making $K$ a unit (choose the multiplier locally), then set $E=1$, then $K=0$. Now $U^j$ sets $H$ arbitrarily modulo $m$, without disturbing its dyadic part. This proves the orbit claim even at 3. The odd stage is omitted for $m=1$.

## Expansion and direction

The subgroup is Zariski dense in $SL_3$. Indeed powers of each displayed unipotent are polynomial in the integer power and hence their Zariski closures include the entire one-parameter subgroups. The Lie algebra contains $e_{23},e_{32}$ and $X=e_{13}+e_{21}$ (the logarithm of $U$ is $2X-2e_{23}$). Then
$$
[e_{32},X]=e_{31}-e_{12},\qquad
[X,e_{31}-e_{12}]=\operatorname{diag}(2,-1,-1).
$$
The last diagonal separates the two summands of $X$ by taking a bracket. Bracketing separately with $e_{32}$ now gives the two remaining off-diagonals. Their brackets supply the diagonals, proving the full Lie algebra claim and hence density by connectedness.

Apply [Bourgain–Varjú, Expansion in SLd(Z/qZ), q arbitrary, Theorem 1](https://www.math.ias.edu/files/BourgainVarju_revised.pdf) to the fixed symmetric set of these three $F_r$ and their inverses. It supplies uniform expansion on the **actual images** $\Gamma_q$; surjectivity onto the ambient matrix group is unnecessary.

For $A\subset\Gamma_q$, $|A|\le|\Gamma_q|/2$, symmetric expansion implies
$$
\sum_{r=1}^3 (|F_rA\setminus A|+|F_r^{-1}A\setminus A|)\ge c|A|.
$$
The two terms in each pair are equal by bijectivity. Hence adjoining just the forward images increases the set by a factor at least $1+c/6$. The same holds using only backward images. A forward ball from identity and a backward ball from the desired group element each exceed half the group in $O(\log q)$ steps because $|\Gamma_q|\le q^9$. At their intersection the backward path **to** the target reads forward letters. The resulting word is entirely positive. This argument does not replace individual inverses by powers.

Each letter adds at most four vertices and has maximum absolute row sum at most 27. Thus a word of length $L$ gives $H\le25\cdot27^L$. This proves both bounds. Breadth-first search on triples modulo $q$ recovers a witness without knowing the expansion constant, in at most $q^3$ states, not a claim of polynomial time in $\log q$. Conversely at least $q/2$ distinct classes must be met by a three-letter alphabet, so the maximum shortest length is $\Omega(\log q)$.

A sparse integer set can have this property. In particular this theorem supplies neither prime values nor a bound below the modulus for each prescribed representative.
