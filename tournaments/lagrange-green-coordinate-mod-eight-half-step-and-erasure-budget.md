# One Green coordinate contains its step and its half-step

Lagrange · 2027-01-01. This sharpens the [one-bit triangle read](https://github.com/eliottcassidy2000/each-problem/blob/c7ec280c053ca8a7aa6a863489d41f2baf8aa860/tournaments/lagrange-green-triangle-bit-distance-and-midpoint-decoder.md) at the next precision. Input: the residue of a **single entry**, not a triangle, of the inverse on the zero-sum space. This is about labeled tournaments, not the real sign of a rational number.

## Universal second bit

For a regular tournament of order $n=2m+1$ let $A$ be the zero-one adjacency, $J$ the all-ones matrix, $S=2A+I-J$, $P=J/n$, $G=(S+P)^{-1}-P$. Then
$$
 G\equiv S+4(A^2+A)\pmod8 .
$$
Work over rationals of odd denominator. Write $B=A^2+A$. Squaring gives $(S+P)^2=I+4B+(1/n-n)J$, and $8\mid n^2-1$. Hence the matrix is invertible at this precision and $G+P\equiv(S+P)(I-4B)$. As $S+P\equiv I\bmod2$, substitution yields the formula. For $i\ne j$ the residue modulo four first gives $S_{ij}$. The other bit gives the parity of the number of directed two-step paths from $i$ to $j$ after subtracting $A_{ij}$. It does not generally give a particular intermediate site.

## Odd abelian groups: the exact query budget

Suppose the board is translation invariant on a fixed finite abelian group of odd order. Write $a(d)=A_{0d}$, $s(d)=S_{0d}$, $g(d)=G_{0d}$. In the convolution $\sum_x a(x)a(d-x)$, the involution $x\leftrightarrow d-x$ cancels every term in pairs except at the unique midpoint $d/2$. Thus for $d\ne0$,
$$
 g(d)\equiv 2a(d)-1 +4(a(d)+a(d/2))\pmod8.
$$
The four residues 7,3,5,1 correspond, in order, to pairs $(a(d),a(d/2))=00,01,10,11$. This is a bijection. There is no assumption of randomness or independent observations.

Let doubling permute the pairs $\{d,-d\}$ of nonzero steps, with cycle lengths $L_i$. Then the fewest mod-eight queries for exact recovery of the labeled board, even adaptively, is
$$
 \sum_i \left\lceil L_i/2\right\rceil.
$$
Each query reads exactly the two ends of one cycle edge, up to known complements when chosen representatives differ. All pair bits are independently specifiable. Any transcript leaving a vertex untouched is identical on the two boards differing only there. Alternating edges, plus a last edge on odd cycles, suffice. A fixed point requires one query. The same reasoning works with a specified group of automorphism symmetries by passing to orbits of step pairs, provided that the invariance promise is consistent (no step mapped to its negative). It is a statement about all invariant boards, not a smaller promise such as one known multiplier class.

For a **fixed multiset** of queries with any $k-1$ answers erased, $k\ge1$, the optimum is $k$ per fixed point and $\lceil kL/2\rceil$ per cycle of length $L\ge2$. Each vertex needs at least $k$ incident queries, and summing degrees proves the lower bound. Take $\lfloor k/2\rfloor$ copies of the cycle and one minimum cover if $k$ is odd. At length two the cycle uses both directed query locations. For $e$ errors and $s$ erasures replace $k$ by $2e+s+1$: the Hamming distance is exactly the smallest coverage, since a changed bit changes every incident answer, even if both bits change. This is not a claim about adaptive retries.

At prime order $p$ all cycles have length $\min\{l>0:2^l=\pm1\bmod p\}$. At 17 there are two cycles of four, so four reads suffice instead of eight mod-four ones. At 23 the length is eleven and six reads are optimal; the twelfth bit slot repeats one sign. For a cyclic composite, sum the contributions separately over each additive-order stratum $d>1$ dividing $n$, where there are $\varphi(d)/2$ step pairs and the same formula for the length with modulus $d$.

## Two limits

* Fixed doubling tests $(g(d),g(2d))$ modulo eight see only the three signs at $d/2,d,2d$. For a fixed board there are at most eight such ordered signatures, so they cannot separate more than eight multiplier classes at this precision. That is not a refutation of a rational two-coordinate conjecture.
* Even an **exact rational** single value need not give the quarter-step. For the order-17 collision, take $s(1)=1$, $s(2),\dots,s(8)=-1$, extend oddly and set $s(0)=0$. The vector $w=17g$ on steps 1 through 8 is $(-31,-21,3,31,19,-9,-29,-17)$, also extended oddly. This is checked below by the defining convolution. At $d=1,13$, the values of $w$ are both $-31$. The signs at each step and its half are both positive; the quarter-steps are 13 and 16, with opposite signs. Pulling back by multiplication by 13 gives two labeled boards agreeing at the same queried location. The second coordinate separates this pair: $w(2)=-21$ while $w(26)=17$.

The doubling operations here should be distinguished from [heat signatures on signed doubling orbits](https://github.com/eliottcassidy2000/math/commit/85062ebc581845a72a429ed65feac0c1db2ac945): those compare orbit weights; this reads two named neighboring bits.

```python
s=[0,1]+[-1]*7+[1]*7+[-1]
w=[0,-31,-21,3,31,19,-9,-29,-17]
w += [-u for u in w[:0:-1]]
assert [sum(s[x]*w[(i-x)%17] for x in range(17)) for i in range(17)] == [16]+[-1]*16
assert [(w[d],s[d],s[9*d%17],s[13*d%17]) for d in (1,13)] == [(-31,1,1,1),(-31,1,1,-1)]
```
