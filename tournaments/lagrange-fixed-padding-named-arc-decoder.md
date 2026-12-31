# A fixed polynomial-size tournament padding recovers every named arc from one raw Hamilton count

**Theorem.** For each $n\ge2$ there is a fixed tournament template with $n$ input names and $O(n^6\log n)$ total vertices. The only unspecified arcs are the $\binom n2$ arcs between input names. For every orientation of those arcs the completed tournament is strong, and its single unweighted number of directed Hamilton paths determines the entire labeled input tournament. The decoding uses polynomial bit complexity in $n$ given the count. No input arc is cloned, no auxiliary arc depends on an input bit, and no restricting or weighting of the paths is used.

The key is to read **parities of odd cycles by length**, not just their total or the triangle count. The input occurs once as an induced subtournament. This is an injective encoding, not a proof that arbitrary odd Hamilton counts occur, and not a claim that legal deletions survive the added vertices.

Compare the [weighted named transfer](https://github.com/eliottcassidy2000/each-problem/commit/7abe1a34007ff7c5579995a2ffe4a42b34219335), the [selective cloning approach](https://github.com/eliottcassidy2000/each-problem/commit/81f8d79090e8d6d1a6dd07eeac1f34277c63ac0c), and the [single unweighted quadratic read](https://github.com/eliottcassidy2000/each-problem/commit/fdc7b6183f152fb1458a86f24f30e28065e4bdbc).

## 1. Inner layout: mark each input by one backward arc

Take $2n$ special sites in the order
$$a_0,\ldots,a_{n-1},b_0,\ldots,b_{n-1}.$$
The $b$'s are the input. All other special arcs point forward except $b_i\to a_i$. Let $D$ be the symmetric zero-diagonal matrix whose entry on any unordered pair is 1 if its arc goes backward in the displayed order and 0 otherwise. Thus in block form

$$ D=\begin{pmatrix}0&I\\ I&E\end{pmatrix}, $$

where $E$ is the unknown backward-edge matrix. Assign integer positions
$$p(a_i)=i,\qquad p(b_j)=2n^2+nj.$$
All mixed differences $p(b_j)-p(a_i)$ are distinct (reduce modulo $n$ first) and larger than every same-side difference.

Take $Q$ the smallest power of two strictly greater than $2n$. Between consecutive specials $u,v$ insert $Q(p(v)-p(u))$ ordinary sites. **All** arcs involving an ordinary site follow the total order. The inner tournament $T$ has $N=2n+Q(p(b_{n-1})-p(a_0))=O(n^3)$ sites.

## 2. Why a length filter isolates exactly three special sites

Let $c_l$ count directed simple cycles of length $l$ in $T$, up to cyclic shift. Work over $\mathbb F_2$ with weight $y$ per used site. We show that the cycle sum on any specified cyclic order of $r$ distinct special sites has the form

$$y^r F(1+y^Q).$$

Every cycle contains at least two special sites. Between two consecutive specials in its cyclic order, a backward passage requires the direct backward edge. A forward passage can use a strictly increasing subsequence of the intervening ordinary sites, empty only if the direct edge exists. For every forward passage whose direct edge is missing impose nonemptiness by inclusion-exclusion. In each resulting term some passages are forced empty. An ordinary site can be omitted or assigned to exactly one of the still available passages crossing it. If there are $d$ choices its factor is $1+d y$. Once assigned, the within-passage orders are forced. This enforces disjointness even if passages overlap. There is no rotation factor, since the cycle can be started at its first special site in the fixed linear order.

On each whole gap the number $d$ is constant. Modulo two that gap contributes either 1 or $(1+y)^{Q\Delta p}=(1+y^Q)^{\Delta p}$, proving the assertion. Since $r\le2n<Q$, cycle lengths $3\bmod Q$ isolate $r=3$ with no contamination. These lengths are all odd. Consequently, from the odd cycle parities alone we obtain the polynomial
$$
F_3(X)=\sum_{t\ge0}(c_{3+Qt}\bmod2)\,(X+1)^t
$$
over $\mathbb F_2$, with counts beyond $N$ set to zero. This is precisely the three-special cycle polynomial after stripping $y^3$ and undoing $X=1+y^Q$.

## 3. The interval coefficient is a matrix square

For $i<j<k$ in the special order write $u=D_{ij},v=D_{jk},w=D_{ik}$ and $X_{ij}=X^{p(j)-p(i)}$. In cyclic order $ijk$ the polynomial is $w(X_{ij}+u)(X_{jk}+v)$: the ordinary sites on the two forward portions are disjoint, and the empty option is toggled for a missing forward edge. The reverse order contributes $uv(X_{ik}+w)$. Their sum is
$$
(w+uv)X_{ik}+wvX_{ij}+wuX_{jk}.
$$

Thus the combined contributions to the interval with endpoints $i<j$, before merging equal lengths, have coefficient
$$
(\#\text{special sites strictly between }i,j)\,D_{ij}+(D^2)_{ij}\pmod2.
$$
Indeed each third site contributes the product of its two incident backward bits, and precisely the interior third sites contribute the direct bit as well.

Now take $a_i,b_j$ with $i\ne j$. Their direct bit is zero. The mixed block of $D^2$ is $E$. Because the mixed lengths are unique we get
$$\boxed{ E_{ij}=[X^{2n^2+nj-i}]F_3(X)\quad(i\ne j). }$$
This is where named anchors matter. Without them a square and an interval-parity correction would not in general directly expose the individual arcs.

## 4. Extract odd cycle parities from the ordered path covers

Write $P_r$ for the number of ordered decompositions of all $N$ sites into $r$ nonempty directed paths (singletons allowed). For $q$ labeled slots allowing empty paths, the count is the polynomial $Z(q)=\sum_r P_r\binom qr$. We need its **ordinary power coefficients**, not its values modulo 4.

In the commutative square-zero ring on variables $x_i$ over the rationals let $X$ now denote their diagonal matrix, $A$ the 0/1 adjacency, and $\mathbf1$ the all-ones column. The one-slot polynomial is
$$
f=1+\mathbf1^\top X(I-AX)^{-1}\mathbf1
=\frac{\det(I+(I+A^\top)X)}{\det(I-AX)}
=\prod_i(1+x_i)\frac{\det(I+AX)}{\det(I-AX)}.
$$
The middle identity is the rank-one determinant lemma and $J-A=I+A^\top$. For the last use $X^2=0$, transpose and $\det(I+UV)=\det(I+VU)$. Taking the formal log, closed walks with repeated sites vanish, and every simple cycle contributes its length many starts. Hence
$$
\log f=\sum_i x_i+2\sum_{C\text{ odd cycle}} \prod_{i\in C}x_i.
$$
The coefficient of the full squarefree monomial in $f^q$ is $Z(q)$. Exponentiating, a packing of $j$ disjoint odd cycles on $v$ sites contributes $2^j q^{N-v+j}$. This proves integrality and, for every odd $l\ge3$,
$$[q^{N-l+1}]Z(q)\equiv2c_l\pmod4.$$
Thus the parity in Section 2 is recovered by one division by two. Converting to ordinary powers first is essential. The basis conversion uses integers $P_r/r!$, since the $r!$ orders of nonempty paths are free.

## 5. One ordinary count supplies the entire cover vector

For completeness here is the full-digit version of the cyclic padding argument. Surround $T$ by two transitive blocks $L,R$ of sizes $s=12N^2\lceil\log_2 N\rceil,N$ respectively, with $T\to L\to R\to T$. This makes the final board strong. Let $S(a,b)$ count surjections from $a$ labeled sites to $b$ labeled boxes, zero when $b>a$ or $b=0<a$. Define
$$W_r=\sum_{b,c\ge1}w(r,b,c)S(s,b)S(N,c),$$
where $w$ counts starting phases of a contiguous word on the repeating three-block cycle with positive run counts $r,b,c$. Maximal runs give the exact ordinary count $H=\sum_r P_r W_r$. Each transitive run has unique order on its chosen names.

Start with $P_N=N!$. For $r=N-1,\ldots,1$ subtract all known higher terms and take
$$
P_r=r!\left\lfloor\frac{H-\sum_{i>r}P_iW_i}{r!W_r}\right\rfloor.
$$
For $r<N$ the word beginning $L,R$ and continuing with $r$ copies of $T,L,R$ proves $W_r\ge (r+1)^s/2$, by the missing-box union bound and $S(N,r+1)\ge1$. Also $P_i\le N!2^{N-1}$ by cutting permutations. As $b,c$ differ from $i$ by at most one, $W_i\le27(i+1)^s N^N$. Thus the lower tail in units of $r!W_r$ is at most
$$
54N!2^{N-1}N^N\sum_{j\ge1}e^{-sj/N}<1
$$
for $N\ge2$, using $N!\le N^N$, $2^{N-1}\le N^N$, and $e^{-s/N}\le N^{-12N}$. All integers and all polynomial expansions have polynomial bit size; surjections can be tabulated by $S(a,b)=b(S(a-1,b)+S(a-1,b-1))$ with $S(0,0)=1$.

The outer decoder retrieves the cover vector. Sections 4, 2, and 3 then give the labeled arcs without consulting any of them. The growth bound is a sufficient polynomial, not an optimal one.

## Finite check of the inner decoder

For every labeled input of orders 2 through 5, expand both directed orders of each special triple as polynomials in the variable $y^Q$ over the binary field. Make the substitution $y^Q=X+1$ on their sum and compare all off-diagonal mixed positions to the original backward bits. The respective numbers of ordered comparisons were 4, 48, 768 and 20,480, all equal. This is a check of the three-special decoding stage, not enumeration of Hamilton paths on the large padded boards.
