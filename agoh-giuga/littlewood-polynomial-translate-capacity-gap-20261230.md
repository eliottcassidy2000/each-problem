# Constant-translate polynomial Giuga–Carmichael families: exact form, capacity gap, and prime-degree lifts

Source: [muaddiberrant/math M0037](https://github.com/muaddiberrant/math/blob/751ff9bbb098aeb6866fcf6d207427de4ccf09f4/preprints/four-prime-giuga-and-carmichael-congruences-in-characteristic-two-2026-12-29/build/main.tex), pinned 751ff9bbb098aeb6866fcf6d207427de4ccf09f4. M0037 proves that **all** joint four-prime polynomials in characteristic two have an additive trace-zero translate structure; its necessity proof includes a nontrivial rigidity argument forcing constant differences. Here we assume constant differences from the start and classify the resulting construction in every characteristic and every cardinality, with an exact first and second capacity threshold over a fixed finite field. We do not extend the rigidity argument to arbitrary nonconstant differences.

## 1. Exact classification of the translate ansatz

Let $k=\mathbb F_q$, $q=p^m$, and $F\in k[T]$ monic nonconstant. Given a nonempty set $R\subset k$ such that each $P_r=F-r$ is irreducible, put
$$
A(X)=\prod_{r\in R}(X-r),\quad N=A(F).
$$
In the polynomial ring, the joint Giuga and Carmichael row condition is
$$
N/P_r\equiv1\pmod{P_r},\qquad N\equiv1\pmod{P_r-1}.
$$
These are equivalent to $P_r^2(P_r-1)\mid N-P_r$, since $P_r$ and $P_r-1$ are relatively prime. The first polynomial expression modulo $P_r$ evaluates to the constant $A'(r)$; the second modulo $P_r-1$ to $A(r+1)$. Hence the row conditions for all $r$ are equivalent to
$$
A'(r)=1,\qquad A(r+1)=1\quad(r\in R).
$$
Since all roots are distinct and both $A'-1$ and $A(X+1)-A(X)-1$ have degree strictly below $|R|$, the two conditions are exactly
$$
A'(X)=1,\qquad A(X+1)=A(X)+1.
$$
In characteristic $p$ the first is equivalent to $A(X)=X+B(X^p)$. The second says $B(Y+1)=B(Y)$. The invariant polynomials under this translation are precisely $k[Y^p-Y]$: using monic division, write uniquely
$$
B(Y)=\sum_{j=0}^{p-1}Y^j C_j(Y^p-Y).
$$
The largest nonzero $j>0$ would contribute the nonzero term $jC_j$ in coefficient $Y^{j-1}$ of the difference in this basis, a contradiction. Thus the **exact form** is
$$
\boxed{ A(X)=X+C(X^{p^2}-X^p),\quad C\in k[X]. } \tag{1}
$$
Conversely (1) satisfies both identities, regardless of whether it splits; if it splits in $k$ and all translates are irreducible it produces a joint row solution. In particular its root set is simple, because its derivative is 1.

Consequences:

* Aside from a single prime, every translated family has cardinality a positive multiple of $p^2$.
* Every such cardinality occurs over some finite field of characteristic $p$: for any $s\ge1$ take $C(Y)=Y^s$ in $\mathbb F_p[Y]$, pass to a finite splitting field of $A$, and set $F=T$. The derivative makes all $p^2s$ linear primes distinct.
* In general these families need not consist of an additive-subspace coset: e.g. $s$ not a power of $p$ makes cardinality not a power of $p$, impossible for an additive coset. This is a genuine extension beyond subspace-polynomial examples.

The last point explains why a direct attempt to force additive-space rigidity in higher arities cannot hold without an additional hypothesis.

## 2. The minimum nontrivial size and its field of definition

When $|R|=p^2$, monicity forces $C(Y)=Y+c$ in (1). Thus
$$
A(X)=L(X)+c,\qquad L(X)=X^{p^2}-X^p+X.
$$
The roots are an affine coset of the two-dimensional $\mathbb F_p$-space $V=\ker L$ in an algebraic closure. The space is two-dimensional because $L$ is additive, degree $p^2$, derivative 1. Let $\sigma$ be the $p$-Frobenius operator on $V$. It obeys $\sigma^2-\sigma+I=0$. The polynomial identity $(\sigma+I)(\sigma^2-\sigma+I)=\sigma^3+I$ gives $\sigma^3=-I$ and $\sigma^6=I$.

If $p=2$, the order is exactly 3 (it is not 1, by substitution into the quadratic). For odd $p$ the order is exactly 6: order 1 or 3 contradicts $\sigma^3=-I$, and order 2 would imply $\sigma=-I$. But $V$ cannot be contained in the root set of $X^p+X$, which has at most $p$ roots. Therefore
$$
\boxed{V\subseteq\mathbb F_{p^m}\quad\Longleftrightarrow\quad
3\mid m\ (p=2),\quad 6\mid m\ (p\text{ odd}).}
$$
With a root present in $k$, splitting of $A$ is equivalent to $V\subseteq k$. The smallest fields supporting a nontrivial **minimal-size** translated family are consequently $\mathbb F_8$ in characteristic two and $\mathbb F_{p^6}$ in every odd characteristic. Taking $c=0,F=T$ realizes these bounds. This recovers the exact four-factor translation field in M0037, and generalizes that field obstruction without assuming general constant-difference rigidity.

## 3. Fixed-field capacity and a forbidden band

Every root $r\in R$ satisfies $A(r+t)=t$ for $t\in\mathbb F_p$ by the shift identity. The root set contains at most one element from each additive $\mathbb F_p$-coset, and hence $|R|\le q/p$.

If equality holds, $A(x)\in\mathbb F_p$ for all $x\in k$. Thus $A^p-A=X^q-X$ by monicity and degree. Compare with the absolute trace polynomial
$$
L_m(X)=\sum_{i=0}^{m-1}X^{p^i},\qquad L_m^p-L_m=X^q-X.
$$
The difference $A-L_m$ satisfies $Z^p-Z=0$ as a polynomial, so is constant in $\mathbb F_p$. The shift condition then forces $m\equiv1\pmod p$. Conversely these trace hyperplanes give equality whenever $m\equiv1\pmod p$. Thus maximum capacity is classified exactly, not just bounded.

There is a stronger gap between maximal and other cardinalities. Set $Y=X^p-X$. From (1) write
$$
A^p-A=D(Y),\qquad
D(Y)=Y+C(Y^p)^p-C(Y^p).
$$
The polynomial $D$ is monic of degree $|R|$ with derivative 1. Because all $p|R|$ roots of $A^p-A$ are exactly $R+\mathbb F_p\subseteq k$, and $A^p-A$ is separable (derivative -1), it divides $X^q-X=L_m(Y)$. This implies $D(Y)\mid L_m(Y)$ in $k[Y]$ by Euclidean division and substitution: a nonzero remainder of smaller degree would retain its smaller degree after the nonconstant substitution.

Write $L_m=DQ$. Differentiating gives
$$
1=Q+DQ',\qquad Q=1+DH.
$$
Substitution then yields $DH'+2H=0$. If $H=0$, $Q=1$ and the family is maximal. If $p=2$, $H=V_0^2$ for some polynomial $V_0$ since the field is perfect. If $p>2$, each simple root $\alpha$ of $D$ forces $H(\alpha)=0$; more precisely if its multiplicity in $H$ is $e$, comparing the local coefficient of $(Y-\alpha)^e$ in $DH'+2H$ gives $e+2=0$ in $k$, since $D'(\alpha)=1$. Thus $D^{p-2}\mid H$. Substituting $H=D^{p-2}J$ into the differential equation gives $D^{p-1}J'=0$; perfectness implies $J=V_0^p$. In both cases the exact factor tariff is
$$
\boxed{Q=1+D^{p-1}V_0^p,\quad L_m=D+(D V_0)^p.} \tag{2}
$$
A nonzero $V_0$ forces $\deg L_m\ge p\deg D$. Thus there is a whole forbidden band of intermediate capacities:
$$
\boxed{|R|=q/p\quad\text{or}\quad |R|\le q/p^2.} \tag{3}
$$
In particular constant-translate families cannot approach saturation by losing only a few roots. This argument uses an exact derivative identity in the quotient, not a finite sample of roots.

### Equality in the second capacity

Suppose $|R|=q/p^2$, $m\ge2$. From (2) $V_0$ must be constant and monicity forces $V_0=1$. Thus $L_m=D+D^p$. The degree and coefficient recursion uniquely determine $D$ up to a constant $d$ satisfying $d+d^p=0$:
$$
D(Y)=Y+Y^{p^2}+Y^{p^4}+\dots+Y^{p^{m-2}}+d,\qquad m\text{ even}.
$$
To justify that no non-linearized terms occur: if an exponent $e>0$ not a power of $p$ had nonzero coefficient in $D$, the largest such exponent would give a nonzero coefficient of $Y^{pe}$ in $D^p+D$, impossible. The coefficient of $Y$ is 1, and subsequent powers obey $b_j=1-b_{j-1}^p$, hence alternate 1,0; the monic final coefficient requires $m-2$ even.

Now $A^p-A=D(X^p-X)$. By the same largest-exponent argument $A$ is linearized plus a constant. Its coefficient of $X$ is 1 and the recursion from the alternating coefficients $-1,+1$ of $D(X^p-X)$ again leaves precisely
$$
A(X)=\operatorname{Tr}_{k/\mathbb F_{p^2}}(X)+a.
$$
This polynomial splits over $k$ exactly when $a\in\mathbb F_{p^2}$, by surjectivity of the relative trace (a nonzero linear map to $\mathbb F_{p^2}$; its degree is below $q$). The required unit shift gives $m/2\equiv1\pmod p$. Conversely these conditions suffice and achieve the second capacity. Therefore the gap is sharp for many fields, with all equality cases explicitly described. E.g. in $\mathbb F_{64}$ the 16-element relative trace-zero hyperplane over $\mathbb F_4$ realizes second capacity, while first capacity 32 is impossible because $m=6$ is even.

## 4. Actual irreducible polynomial realizations beyond linear factors

The classification initially assumed that the constant translates $F-r$ were irreducible. For any of the allowed split polynomials $A$ over a finite field $k$, pass to the degree-$p$ extension $K/k$. Every $r\in k$ has absolute trace zero in $K$ by trace transitivity (the relative trace is $pr=0$). Choose $c\in K$ with nonzero absolute trace and let
$$
F(T)=T^p-T+c.
$$
Then for each $r\in R$, the Artin–Schreier polynomial $F-r$ is irreducible of degree $p$: if $\alpha$ is a root, its $|K|$-Frobenius translate differs from $\alpha$ by a nonzero element of $\mathbb F_p$ (explicitly the negative absolute trace of $c-r$, telescoping the equation), giving a full orbit of length $p$ among the roots $\alpha+\mathbb F_p$. Thus every permitted cardinality also exists in equal irreducible degree $p$, over an explicitly finite extension.

For the first-capacity trace hyperplane within $k$ itself, simply choose $c$ whose trace differs from the common trace of $R$; no extension is necessary. In characteristic two with odd $m$, this same choice in fact supplies quartic factors via $F=T^4+T+c$. A root in $\mathbb F_{2^{2m}}$ would give zero relative trace to $\mathbb F_4$ on the left of its equation $T^4+T=c-r$; the right side instead has relative trace $\operatorname{Tr}_{k/\mathbb F_2}(c-r)=1$ because multiplication by 2 permutes the exponents modulo odd $m$. Hence there is no root in the degree-2 extension, nor in $k$; a reducible quartic necessarily has a factor of degree 1 or 2, so all translates are irreducible quartics. These statements complement M0037's explicit fixed-$\mathbb F_8$ towers.

## Archive bridges and limitations

- [Giuga block-lattice and signed arithmetic completions](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/giuga_block_lattice_20261014f.md): the integer index is an essential independent coordinate. The polynomial cofactor condition here makes the derivative identically 1 because every local residue is 1 and the degree is smaller than the root count. Such a degree argument has no direct integer analogue.
- [Carmichael predecessor interfaces](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/carmichael_successor_blocks_20261014b.md): the predecessor condition is not redundant. In the translate model it becomes a genuine unit shift \(A(X+1)=A(X)+1\), contributing the second Frobenius layer and the divisibility by \(p^2\).
- [Mersenne order budget](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/mersenne_order_budget_20261014h.md): the actual marked factor multiplicities and order classes matter. Here the Frobenius order of the two-dimensional kernel is precisely 3/6, while a quotient derivative identity creates the sharp factor-$p$ saturation deficit. Neither is a bound on integer prime factors.

The proofs above are algebraic and unconditional in their **constant-translate polynomial** scope. The original integer Agoh–Giuga conjecture is not resolved. In particular the integer cofactor sum, unlike the formal polynomial derivative calculation, can differ from 1 by a positive multiple of the product. The classification also does not show arbitrary joint prime polynomials with more than four factors are constant translates; in higher arity that remains a separate rigidity question.
