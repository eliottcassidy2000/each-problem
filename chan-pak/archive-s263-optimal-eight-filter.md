# S263 follow-on: eight vertices are necessary for exact mod-eight filtering

[Source and eight-vertex witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md).

**Proved with an exhaustive finite certificate.** The source gives a literal eight-vertex filter and rules out n<7 by degree. At n=7 the entire length polynomial would have to equal H(T)(1+z+…+z^7). No seven-vertex tournament even passes the first coefficient test: in all 32,768 Hamilton-path-fixed tilings, sum_v H(T−v)>H(T).

The defect is the number of directed paths on exactly six vertices whose last vertex loses to the omitted vertex's outgoing arc (the omitted vertex beats the endpoint, so cannot be appended). Indeed every seven-vertex Hamilton path is obtained exactly once by appending the missing vertex to a length-six path. This suggests a much cheaper witness than full length response. For the finite exclusion, fix path 0→1→⋯→6; by Rédei and relabeling this represents every isomorphism class, with no need to divide by Hamilton-path multiplicity. The 15 free arcs are precisely the size-seven tiling register. This is not a claim about orders beyond seven.

Exact replay (the two counters are zero at conclusion):
```python
n = 7
N = 1 << n
free = [(i,j) for i in range(n) for j in range(i+2,n)]
eq = neg = 0
for code in range(1 << len(free)):
    ins = [0] + [1 << (j-1) for j in range(1,n)]
    for k,(i,j) in enumerate(free):
        if (code >> k) & 1: ins[j] |= 1 << i
        else: ins[i] |= 1 << j
    D = [[0]*n for _ in range(N)]
    for s in range(1,N):
        for j in range(n):
            if not (s >> j) & 1: continue
            t = s ^ (1 << j)
            if not t: D[s][j] = 1
            else:
                mask = t & ins[j]
                while mask:
                    b = mask & -mask
                    D[s][j] += D[t][b.bit_length()-1]
                    mask ^= b
    gap = sum(sum(D[N-1 ^ (1<<j)]) for j in range(n)) - sum(D[N-1])
    eq += gap == 0
    neg += gap < 0
assert (eq, neg) == (0, 0)
```

The singleton length response is the distinguishing coordinate, much as the S262 bare-head correction survives an otherwise valid tail model. The result decides optimal order at modulus eight, not the existence at modulus sixteen or the cost in the multiplied Hamilton offset.


## All-order follow-on: no enumeration needed

Let $a_j=[z^j]K_T(z)$, where $K_T$ is the archived two-slot length polynomial. The strict inequality $a_1>a_0$ holds for every tournament of order $n\ge4$. The injection is the same as in the finite replay: delete the last vertex of a Hamilton path, retaining its name as the omitted vertex. A near-spanning path fails to extend exactly when the omitted vertex beats its endpoint.

* If (T) is not strong, omit a vertex outside its terminal strongly connected component. Every Hamilton path of the resulting tournament ends in that component, so none of them can append the omitted vertex.
* If (T) is strong, take an ((n-1))-cycle, available by tournament pancyclicity ([Moon, *On Subtournaments of a Tournament*, reporting Moser's theorem](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/on-subtournaments-of-a-tournament/5D7CCBE66AB07BB3F90F771D1CD3CD08)). The omitted vertex has an outneighbor (w) on the cycle by strong connectivity. Cut the outgoing cycle edge at (w); the resulting near-spanning path ends at (w) and cannot append the omitted vertex.

Hence a universal dyadic filter modulo $m\ge8$ has at least (m) vertices. At order (m-1), divisibility by $S_m=1+z+\cdots+z^{m-1}$ would force (K_T=H(T)S_m), making $a_1=a_0$; smaller orders fail by degree. The finite census above is now a control, not a proof dependency.

## The primitive channel localizes the next search

Let $m=2q$ be dyadic. The primitive-mode polynomial is $1+z^q$. If (n<m-1), the positive coefficient at (q-1) cannot be canceled by its absent mate at (m-1) (and if (n<q), the polynomial is too short anyway). Because the length polynomial multiplies over the ordered strong components, some single component must have order at least (m-1) to kill this mode. At total order (m) or (m+1), any remaining components contain at most two vertices in total, and their only root of unity zero is (-1). The large component already kills (-1), as every nonempty block does. Thus deleting the exterior components leaves a universal filter. In particular every universal order-(m) filter is strong; a reducible order-((m+1)) one must be an order-(m) strong universal filter with a singleton ordered before or after it.

At order (m), the palindromic length polynomial is a universal filter exactly when it equals (H(T)(1+z)S_m). A cheap first screen for the order-16 search is therefore `sum_v H(T-v) = 2H(T)`, in addition to strong connectivity. To separate the primitive-mode test from the full test, write the reduction modulo $1+z^q$ explicitly. At order (m) the primitive mode vanishes precisely when (a_q=2H(T)) and $a_j=a_{q+j}$ for $1\le j<q$. Palindromicity then reduces the latter equalities to $a_j=a_{q-j}$ for $1\le j<q$. These paired reads still do not require all interior coefficients to equal (2H(T)), which is the full certificate. Existence modulo sixteen remains open in this construction.
