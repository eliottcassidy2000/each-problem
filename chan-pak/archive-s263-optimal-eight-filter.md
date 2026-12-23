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


## Mod-four cycle screen, and a mirror size obstruction

From the [two-slot packing expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md#6-the-order-of-parity-erasure-records-odd-cycle-geometry), every packing with at least two nonsingleton cycles vanishes mod 4. Thus on reduction to F₂,

    (K_T−(1+z)^n)/2 = Σ_(odd ℓ≥3) (C_ℓ mod 2)(1+z)^(n−ℓ)(1+z^ℓ),

where C_ℓ counts simple directed cycles up to rotation. In y=1+z these basis elements start at distinct powers n−ℓ+1, with coefficient one. They therefore recover the entire parity list by triangular elimination, and the first differing Taylor bit gives the longest differing cycle length.

At n=m=2q dyadic ≥8, the only possible full-filter polynomial is H(1+z)S_m. Its modulo-four difference from (1+z)^m, divided by two, has ones at every interior position except q. The basis term at ℓ=q+1 has exactly those bits and both endpoint bits, since (1+z)^(q−1) has all coefficients odd. The rival with opposite endpoints differs by 1+z^m=y^m; this cannot belong to the basis span, since the nonzero vector with smallest active first power has valuation at most m−2. Hence the exact full mod-four screen is: H≡3 mod 4 and precisely the odd cycles of length q+1 have odd multiplicity. The primitive-mode mod-four screen alone kills only parities at lengths >q+1: (1+z)^m has zero remainder modulo 1+z^q over Z/4, and the divided correction must be divisible by y^q over F₂.

**Even-order self-converse universal filters require n≥3q.** An arrow-reversing permutation has square of odd order (an involutory automorphism cannot swap its pair). Raising the reversing permutation to that odd order gives a reversing involution. It fixes at most one vertex and therefore none at even order. It pairs each odd cycle with a distinct reverse cycle, because an odd vertex set is not invariant under it. Thus K_T≡(1+z)^n mod 4. For n=m+s≥m, cyclic reduction modulo z^m−1 gives 2(1+z^q)(1+z)^s mod 4. For 0≤s<q−1 the mod-four vector has both a zero and a nonzero entry, which excludes filtering. At s=q−1 the vector is uniform but n is odd and not in the claimed even family. The valid conclusion is the size bound n≥3q (24 at modulus 16, 12 at modulus 8); the larger-size zero vector supplies no exclusion.

**Literal separation.** For n=8, outgoing row masks (56,89,91,48,160,70,153,47) give odd cycle counts (16,53,56) and K=(379,758,746,722,710,722,746,758,379), passing the first coefficient and full parity checks but not exact filtering. Masks (214,168,122,49,34,65,26,124) give (15,51,55), H=359 and a₁=718, so the first coefficient can pass while the parity test fails. These two controls were independently recomputed by subset path DP and cycle DFS.


A strong 16-vertex control with outgoing masks `32766,65276,65408,64516,64652,64540,64572,64616,65274,64760,63488,61440,57344,49152,32768,1` passes the full mod-four screen but has H=307119 and a₁=1481754, so fails the integral first-coefficient equality. To see its construction, put a source and sink around a 14-vertex core and reverse their mutual edge. Every new cycle uses both endpoints, plus a Hamilton path on a subset of the core; Rédei gives parity binom(14,ℓ−2), zero for odd ℓ. Direct subset DP verifies the full mod-four residue vector (3,2,…,2,3) and the two exact coefficients.

The mirror argument extends to any tournament with a reversing involution having **at most one fixed vertex**, provided that vertex lies on no odd directed cycle invariant under the involution. If there is one fixed vertex w, an invariant odd cycle has w at the unique fixed rotation site of the reflection. Thus all nonzero cycle parities can be measured using only the fixed vertex's symmetric cycles. This is the cycle-length version of the [mirror-pair cancellation](https://app.slack.com/archives/C0CR5PHT4LR/p1797695405499009), not a restriction on nonmirrored candidates.
