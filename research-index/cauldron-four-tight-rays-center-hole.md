# All four tight cauldron rays by one center-hole permutation

Notation and scope: [two-lane attack clocks](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9).
In the increasing union $A_i=4i+1+2c,\ B_i=4i+2$, $i\ge0$, measure
time in own entries. Arity is either two or three, or any finite arity
at least two; summands are distinct. By [prefix matching](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf)
we need disjoint additive witnesses, not a shared-pool strategy.

**For every integer $m\ge0$**, the time of $k=27m+r$ deaths is exactly
$N=98m+b$ in each of the following rows. These are all the
[zero-slack families](https://github.com/eliottcassidy2000/each-problem/commit/879cefc542317261b5e53d33127d66c19867b00c).
The same rows give the parameters $p=8m+p_0$, $y=7m+y_0$, $q=2m+q_0$.

| c | r | b | p₀ | y₀ | q₀ |
|---|---|---|---|---|---|
| 1 | 3 | 11 | 1 | 0 | 0 |
| 1 | 7 | 26 | 2 | 2 | 0 |
| 0 | 20 | 72 | 6 | 5 | 1 |
| 0 | 24 | 87 | 7 | 7 | 1 |

## Why one fewer is impossible

For clarity, the [completed-square dual](https://github.com/eliottcassidy2000/each-problem/commit/c7aee65e7229509d1bc02df652bd6f2f77777513)
already suffices. Write $\sigma=2c-1$ and $e=M\bmod2$ for a proposed
prefix $M$. Let $v$ count odd and even ingredients, then odd and even
targets. Summing the smallest allowed ingredient values against the
largest possible target values in each lane gives
$kM\ge\|v\|^2+\sigma L_e\cdot v$, where $L_e=(1/2,0,e-1/2,-e)$.
For $w=(39,26,7,20)/27$, the three possible binary/ternary types
$AA\to B, ABB\to A, BBB\to B$ each have price $98/27=\|w\|^2$;
all higher arities cost more. Thus $w\cdot v\ge k\|w\|^2$.
Completing the square around $kw$ gives
$$
 M\ge [98k+\sigma(16-13e)]/27-(1+2e)/(8k).
$$
In each displayed row $N$ equals the leading fraction at its own
parity. At $M=N-1$ the change of parity loses at most $13/27$;
even $13/27+3/8<1$. So this prefix fails.

## The packing

Set $U=y+3q+1$ and $C=3U+1$. Substitution in the table gives
$$
 k=2p+y+2q+1,\quad C=4p+y-1+c,\quad q\le p,\quad U-p\ge2q.
$$
The available lengths of the odd and even lanes are respectively
$2p+2y+2U+1$ and $C+p+q+1$. All indices below start at zero.

1. **Put the hole in the target band, not the ingredients.**
   For $t=1,\ldots,2p$ take $s$ to be the nonzero representative of
   $-2t\bmod(2p+1)$. Use $A_{t-1}+A_{2p+y+s-1}$.
   The $s$ run through $1,\ldots,2p$. For $t\le p$ we have
   $t+s=2p+1-t$; otherwise $t+s=4p+2-t$. So the $B$ targets
   have indices $[C-p,C+p]\setminus\{C\}$. Every ingredient in
   the two outer odd blocks is used, with no shifted endpoint.
2. **Fill both outer wings in reflected pairs.** Pair each $B_j$
   below $U$ with $B_{2U-j}$. For $0\le i<q$ use the three indices
   $(i,U-p+i,2U-q-i)$, then their reflections in $U$. The three
   pair labels run through disjoint blocks $[0,q),[U-p,U-p+q),[q,2q)$
   below $U$. The first triple's $B$ target has index
   $C-p-q+i$, using the ternary carry $+1$; the reflected target
   has index $C+p+q-i$. This accounts for both wings exactly.
3. **Fill the hole.** There are $U-3q=y+1$ unused pairs. Use any one
   with the central $B_U$ to obtain $B_C$.
4. **Use the remaining pairs without further matching.** Assign one
   unused pair to each $A_{2p+i}$, $0\le i<y$. Every pair adds the
   same index shift $2U+1$, filling the final $y$ odd targets.

Thus all even ingredients have indices $0,\ldots,2U$ and all even
targets $C-p-q,\ldots,C+p+q$, with no overlap since $U\ge p+q$.
The odd ingredients fill the first $4p+y$ slots, disjoint from the
final targets since $2U+1\ge2p$. Empty wings or a zero mixed count
cause no exception. The construction answers all four rigid rays
without deciding minimax in a shared pool.

## Independent arithmetic check of the formulas

The following literal checks of the sums and of membership in the
correct prefix passed for $0\le m\le100$ on all four rays.

```python
def match(p,y,q,c,N):
    U=y+3*q+1
    assert q<=p and U-p>=2*q and 4*p+y-1+c==3*U+1
    def A(i): return 4*i+1+2*c
    def B(i): return 4*i+2
    triples=[]
    for t in range(1,2*p+1):
        s=(-2*t)%(2*p+1)
        triples.append([A(t-1),A(2*p+y+s-1)])
    free=set(range(U))
    for i in range(q):
        u,v,w=i,U-p+i,q+i
        free.difference_update([u,v,w])
        triples.append([B(u),B(v),B(2*U-w)])
        triples.append([B(2*U-u),B(2*U-v),B(w)])
    a,*rest=sorted(free)
    triples.append([B(a),B(U),B(2*U-a)])
    for i,t in enumerate(rest):
        triples.append([A(2*p+i),B(t),B(2*U-t)])
    assert len(rest)==y and len(triples)==2*p+y+2*q+1
    marks=[v for edge in triples for v in edge+[sum(edge)]]
    pool=sorted([f(i) for i in range(N) for f in (A,B)])[:N]
    assert len(marks)==len(set(marks)) and set(marks)<=set(pool)
    return len(triples)
rows=[(1,3,11,1,0,0),(1,7,26,2,2,0),(0,20,72,6,5,1),(0,24,87,7,7,1)]
for c,r,b,p,y,q in rows:
    for m in range(101):
        assert match(8*m+p,7*m+y,2*m+q,c,98*m+b)==27*m+r
print("404 packings")
```
