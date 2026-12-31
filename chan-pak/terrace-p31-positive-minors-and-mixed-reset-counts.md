# Terrace P31: exact reset lengths and the cost of reading only positive gaps

[Wave 15, P31](https://github.com/eliottcassidy2000/math/commit/3100adece089aeb8f7734345548fb0b07103a948) asks whether the terrace seam is singular only at 0 and 13. **Yes.** More subtly, at moduli 80 and 2000 the number of determinant-zero phases in one full matrix period is 24 and 60, but the number invisible to *all positive-gap two-by-two minors* is 72 and 180. The two tests differ by two bits. These are not counts of returns to the initial matrix.

## Integer classification

Use the [S337 transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md) and [exterior recurrence](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214). Thus $S_q=\left(\begin{smallmatrix}e&f\\f&g\end{smallmatrix}\right)$, whose entry triples start $(1,1,1),(1,2,2),(3,3,4)$ and obey ordinary tribonacci. Put $D_q=eg-f^2$. Its recurrence and initial conditions give
$$
D_{q+3}=D_q-D_{q+1}-D_{q+2},\quad (D_0,D_1,D_2)=(0,-2,3),\qquad D_q=-T_{-q-4}
$$
for ordinary two-sided tribonacci $T_0=0,T_1=T_2=1$. Indeed the reversed negative sequence has those same three values and recurrence. This identifies the old problem with the known integer zeros of tribonacci; see the [tribonacci valuation and twisted-zero literature](https://doi.org/10.1112/jlms.70126). No new zero theorem for tribonacci is claimed.

Here is a direct proof adapted to the physical gap tests. Write $v=v_2$, $v(0)=\infty$. For $q\ge0$,
$$
v(D_q)=\begin{cases}
 v(q)+v(q+4)-3 & q\equiv0\bmod4,\\
 v(q+3)+v(q-13)-3 & q\equiv1\bmod4,\\
 0 & \text{otherwise}.
\end{cases}
$$
Indeed the state transition $M:(x,y,z)\mapsto(y,z,x-y-z)$ satisfies
$$
(M^{16}-I)/8=\begin{pmatrix}-6&7&7\\7&-13&0\\0&7&-13\end{pmatrix}.
$$
Expand $D_{r+16t}=\sum_j c_j\binom tj$ for $t\ge0$ using this matrix, with $c_j$ the first coordinate after $(M^{16}-I)^j$ on the state at r. Thus $v(c_j)\ge3j$. The classes 2,3 mod 4 have odd values by the recurrence mod 2. Representatives $1,4,8,9$ have values $-2,-4,20,-18$, stable in valuation by the expansion. At 5, $D_5=8$ and $D_{21}-D_5=-1056$ is divisible by 16, so the valuation stays 3.

Use representatives $0,-4,-3$ for the final classes, extending backwards by the unimodular recurrence. Their first differences with step 16 are $56,-56,0$ respectively and all three start at zero. In the first two, divide by t when nonzero: terms $j\ge2$ have valuation at least $3j-v(j!)>3$, so the result has valuation 3. At $-3$, both $t=0,1$ vanish and the second difference is $-3136$. Divide by $t(t-1)$ otherwise: the quadratic term has valuation 5, all higher terms valuation at least $3j-v(j!)>5$. This proves the formula and hence P31.

The three consecutive entry triples always form a unimodular matrix, by their initial determinant and recurrence. In particular S has Smith factors $1,|D_q|$ including at the zeros. For arbitrary sequences of positive gaps the intervening diagonal weights $\mathrm{diag}(1,2^a)$ are invertible over the rationals, so *any* product of these two-state transfers is singular exactly when some seam length is 0 or 13. The product then has rank one by positivity. This does not exclude other ways for a scalar evaluation to factor.

## Positive-gap detector

Set $H_q(a,b)=(1,2^a)S_q(1,2^b)^t$, $a,b\ge1$. The minor with rows $a<a'$ and columns $b<b'$ is exactly
$$
(2^{a'}-2^a)(2^{b'}-2^b)D_q.
$$
Thus all such minors generate the ideal $(4D_q)$, attained by $a=b=1,a'=b'=2$. No choice of larger positive gaps saves either bit. These are statements about minors over a ring, not field-rank claims there. On the physical board $H_q(1,1)$ is odd; over powers of two, vanishing minors therefore do give a rank-one factorization by pivoting on that unit.

## Exact mixed counts

Take the full triple period $32\cdot31\cdot5^{s-1}$ at $16\cdot5^s$, $s\ge1$, from the exterior note. On the 32 side, $16\mid D$ on $0,13,28,29$ only; $4\mid D$ on the twelve residues $0,4,5\bmod8$.

On the other side the number of determinant zeros modulo $5^s$ in $31\cdot5^{s-1}$ phases is
$$
a_s=6,10,15,15,\ldots.
$$
To verify, $M^{31}=I\bmod5$ by powering, so the same expansion with step 31 has $v_5(c_j)\ge j$. Here are all six possible classes modulo 31, with the first three differences (orders 0,1,2) modulo 125:

```
r     c0   c1   c2
0      0   20    0
6    120   10  100
8     20  110   75
13     0  105   25
27    30  105   75
28    25    0  100
```

In the first five classes, $D/5$ is linear mod 5 with unit slope. In the last class $D/25$ reduces to $1+4\binom t2$ with simple roots 2 and 4 mod 5. These reductions hold coefficientwise in ordinary powers: for $j\ge3$, $j-v_5(j!)\ge3$ and tends to infinity. Each simple root therefore lifts uniquely one digit at a time (Taylor expansion mod the next power). The last class contributes all five t at $s=2$, then two roots each with a free top digit thereafter. This gives the stated list.

By CRT the numbers of zero phases for the matrix determinant and for all physical minors are respectively $4a_s$ and $12a_s$. In particular the 25-fold clock extension 80 to 2000 multiplies each count by only 5/2, dividing both proportions by ten. Neither yields an integer reset beyond 0,13.

## Short replay

```python
x,y,z=0,-2,3
v=lambda n:(abs(n)&-abs(n)).bit_length()-1
det=phys=0
for q in range(24800):
    if q in (0,13): assert x==0
    else:
        assert x and v(x)==[v(q)+v(q+4)-3,v(q+3)+v(q-13)-3,0,0][q%4]
    det+=x%2000==0
    phys+=(4*x)%2000==0
    x,y,z=y,z,x-y-z
assert (det,phys)==(60,180)
```
