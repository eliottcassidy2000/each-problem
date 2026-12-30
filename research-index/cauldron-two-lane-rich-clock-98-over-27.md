# The restricted two-lane richer clocks: slope 98/27 and an exact infinite progression

Following the [S620 prefix-matching theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf)
and the 3:2 ingredient price observation, let the stream consist of

    A_i = 4i+1+2c,   B_i = 4i+2,     i >= 0,   c = 0 or 1,

in increasing order. Time is measured in **own stream entries**.
Write $T_c(k)$ for the first prefix with $k$ disjoint additive witnesses:
distinct summands and their sum, with arities either {2,3} or all finite
arities at least two. Equivalently, the fastest $k$ deaths in the
attack-only game: reserve one pot per witness, route filler anywhere
live, and earlier deaths only help. This is not the shared-pool game.

For both arity rules and every positive integer $m$,
$$
 T_c(27m)=98m+c,\qquad T_c(k)=\frac{98}{27}k+O(1).
$$
The second conclusion follows from the first by monotonicity between
successive multiples of 27. No limit theorem for hypergraph matchings
is needed.

## A finite dual certificate

For a stream value $n$ put $x=n/4$. Assign nonnegative weights
$$
 w_A(x)=\max(0,39m-x,x-42m),\quad
 w_B(x)=\max(0,26m-x,x-29m).
$$
Every witness costs at least $49m$. Indeed the only binary type is
$AA\to B$, and the ternary types are $ABB\to A$ and $BBB\to B$,
by residues. Taking the decreasing term on each input and the increasing
one on the target cancels the actual $x$ values and leaves respectively
$78-29$, $39+52-42$, and $78-29$ times $m$. Four or more inputs leave
at least $(4\cdot26-42)m>49m$.

Through $98m$ entries each lane has $49m$ entries. Summing the two
arithmetic tails gives
$$
 W=\tfrac12(39^2+7^2+26^2+20^2)m^2
 +(39-7)m(1/2-(1+2c)/4)=1323m^2+8(1-2c)m .
$$
For $c=1$ this is below $27m\cdot49m$. For $c=0$ remove the last
entry $B_{49m-1}$, which costs $20m-1/2>8m$. These are the two
claimed strict lower cutoffs.

## Matching that fits the cutoffs

All intervals of indices below are half open.

1. For $0\le i<16m$ pair $A_i$ with $A_{23m+j}$, where
   $j=i+8m+1$ in the first half and $j=i-8m$ in the second.
   This is the even shifted pairing from the binary construction,
   with a gap inserted between blocks. It uses $j$ in $[0,16m+1)$
   except $8m$. The sums $i+j$ interlace to fill $[8m,24m)$.
   Thus the $16m$ targets are exactly the $B$ indices $[31m+c,47m+c)$.
2. For $0\le i<7m$ take
   $A_{16m+i}+B_{6m+i}+B_{20m-1-i}=A_{42m+i}$.
   This uses exactly $B$ indices $[6m,20m)$ as inputs.
3. For each of the four rows
~~~
   a   b   d    target block start
   0   5  23       29m
   3   4  22       30m
   1  21  24       47m+c
   2  20  25       48m+c
~~~
   and $0\le i<m$, take three $B$ inputs with indices
   $am+i,\ bm+m-1-i,\ dm+i+c\,\mathbf1_{d\ge24}$.
   Their target is $B$ at the indicated start plus $i$, since the
   ternary index carry is one. The two top input blocks move together
   by $c$; the entire input range stays below $29m$.

The odd inputs and targets are disjoint, as are the even inputs and
targets. The two lower and two upper target blocks precisely flank
the binary output, with a harmless one-site gap for $c=1$. There are
$16m+7m+4m=27m$ edges. All their indices fit, since through $98m+c$
entries there are $49m$ odd slots and $49m+c$ even slots.

## Direct replay

The following checks the actual integers, not just lane totals,
and tests the dual bound one entry before the proposed time.

```python
def packing(m,c):
    assert m>=1 and c in [0,1]
    def A(i):return 4*i+1+2*c
    def B(i):return 4*i+2
    edges=[]
    for i in range(16*m):
        j=i+8*m+1 if i<8*m else i-8*m
        edges.append((A(i), A(23*m+j)))
    for i in range(7*m):
        edges.append((A(16*m+i),B(6*m+i),B(20*m-1-i)))
    for a,b,d in [(0,5,23),(3,4,22),(1,21,24),(2,20,25)]:
        for i in range(m):
            edges.append((B(a*m+i),B(b*m+m-1-i),B(d*m+i+c*(d>=24))))
    return [e+(sum(e),) for e in edges]
for c in [0,1]:
    for m in range(1,101):
        N=98*m+c
        P=sorted(4*i+r for i in range(49*m+1) for r in (1+2*c,2))[:N]
        E=packing(m,c)
        marks=[x for e in E for x in e]
        assert len(E)==27*m and len(marks)==len(set(marks)) and set(marks)<=set(P)
        def cost(x):
            a,b=(39,42) if x%2 else (26,29)
            return max(0,4*a*m-x,x-4*b*m)
        assert sum(map(cost,P[:-1]))<4*49*m*27*m<=sum(map(cost,P))
print("200 exact packings and dual checks")
```
