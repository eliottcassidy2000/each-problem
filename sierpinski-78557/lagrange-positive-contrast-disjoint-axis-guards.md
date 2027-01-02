# Simultaneous digit witnesses for finite Sierpiński covers

The [private-star argument](https://github.com/eliottcassidy2000/each-problem/commit/7595776ee941245dbc13250e10e3b69d596b1b58) assigns distinct guards to the sibling cells of one guard. Here **the selected prime axes need not occur together in any guard**. A different proof by contrasts allows the root axis to be chosen freely and preserves individual digit labels. The scalar lower bound alone is not new; compare [Sun, Cor. 1.1](https://arxiv.org/abs/math/0501451).

## Joint statement

Suppose an irredundant finite collection of odd primes covers the exponents of $k2^n+1$ by divisibility. Each guard p occurs on a single residue class modulo $d_p=\operatorname{ord}_p(2)$; write $M=\operatorname{lcm}_p d_p$. Periodicity lets us work on all residues modulo $2M$. For **any** nonempty selection J of odd primes dividing M and **any** preferred $q_0\in J$, write $q^{e_q}\Vert M$.

There are pairwise disjoint sets of actual guards $G_q$ with

* $|G_{q_0}|=q_0$, and $|G_q|=q-1$ for the other axes;
* every member p of $G_q$ has $q^{e_q}\mid d_p$, hence $p\equiv1\bmod 2q^{e_q}$;
* the hit residues in $G_q$ have a common prefix modulo $q^{e_q-1}$ and **distinct** next digits;
* each $G_q$ admits one common exponent parity $\epsilon_q$: each assigned guard hits at some exponent of that parity. In particular $\left(\frac{-2^{\epsilon_q} k}{p}\right)=1$ throughout this set. Parities need not be identical between sets.

Thus in place of deleting up to $\binom{|J|}2$ pair overlaps one can lose **only $|J|-1$ slots** from the full populations. The witnesses need not lie on predetermined one-dimensional lines. They preserve a common lower prefix on their own axis, not the other coordinates. For example with six axes one can use disjoint sizes $q_1,q_2-1,\ldots,q_6-1$, recovering ten slots compared with subtracting fifteen. Any nondecreasing lower bound for a population's total price under its congruence and either common parity can now be summed at those sizes, maximizing over the preferred axis. This does not require rediscovering the period.

## Product-box lemma

On a finite product of alphabets of sizes $b_i\ge2$, suppose we have an irredundant cover by boxes fixing some letters and leaving all other positions free. Ignore coordinates never fixed. For each box B form the row
$$
R_B=\bigoplus_i r_i(B),\quad
r_i(B)=e_a-\mathbf1/b_i\text{ if }B\text{ fixes }i=a,\quad
r_i(B)=0\text{ otherwise}.
$$
These rows **positively span** the sum of the zero-sum spaces, of dimension $D=\sum_i(b_i-1)$.

Indeed test against any nonzero list of zero-mean functions $f_i$ on the alphabets. Call i active when $f_i$ is nonzero. Choose a box fixing an active coordinate and a point private to it. Freeze all inactive letters there. No box fixing only inactive letters can meet this slice: it would contain the private point. Now on every active coordinate choose a maximizing letter. Every box covering that point fixes at least one active coordinate and has strictly positive pairing. Choosing minima gives a strictly negative pairing. This proves the assertion by separation. In particular:

1. Deleting any single row still leaves rank D: at least one of the two strict signs survives for every nonzero test.
2. There are strictly positive weights on **all** boxes balancing the total weight fixing each letter within any one coordinate. Indeed zero is interior to the convex hull in the contrast space. For each row one can balance a small positive multiple of it by a convex combination of the others or of the entire family; sum these relations.
3. Take as columns the contrasts $1_{i=a}-1_{i=0}$ for $a>0$, where $1_{i=a}$ means the box **fixes** that letter. Adjoin the indicator of fixing a preferred coordinate j. This nonzero nonnegative column cannot be a combination of contrasts by the strict-sign property. Changing basis within j gives all $b_j$ raw indicator columns there and the contrasts elsewhere. Choose a nonsingular $(D+1)$-row minor. Expand its other contrasts by multilinearity: some determinant of raw letter columns is nonzero. It uses **different letters within each coordinate** since duplicate columns kill a determinant. A nonzero permutation term matches all letters of j and all but one letter of every other coordinate to distinct boxes actually fixing them. The omitted letters are not prescribed.

## Peel the unfixed axes

Express the residues modulo $2M$ as independent low-to-high digits of its prime powers. Congruences are product boxes. Initially allow only the highest digit of each selected odd prime to vary. While some such digits are unassigned:

* Choose an original guard fixing a remaining digit (the preferred digit first). Take a private point for this guard in the original cover. Freeze **all** coordinates other than the remaining digits at that point.
* No guard free on every remaining digit meets the slice, by privacy. Take a minimal subcover of the slice. The chosen guard survives. Apply the box lemma to the coordinates actually fixed in this subcover, giving the full alphabet to the chosen digit. Assign the matched guards and retire every coordinate used by the subcover.
* All selected guards are free on every still-remaining digit. Thus no selected guard can take part in a later slice. At least one digit retires each round.

The lower digits and parity are frozen on each slice. If a guard fixes the highest q-digit then its period has full q-depth and its lower q-digits are fixed as well. The character test follows by multiplying $k2^n\equiv-1$ by $2^{\epsilon_q}$ and taking square classes. Discard any excess beyond the stated sizes.

**Variant.** If one allows any nonempty set of odd-prime digit positions, including several depths on one axis, the same proof gives one distinct guard per matched letter, $q-1$ at each chosen q-position and one extra at the preferred position. At position t (units are position one) the period is divisible by $q^t$. Common parity persists per position. The common-prefix guarantee only applies when the earlier digits are frozen.

**Limits.** The boxes $(0,*),(*,0),(1,1)$ cover the binary square irredundantly. Demanding both letters in both coordinates is impossible; even demanding both first letters plus the second-coordinate letter 1 fails. Thus the one-loss and the choice of omitted letter already matter in the box model. This is a necessary condition on a hypothetical finite cover, **not** a proof of a prime term, nor of minimality of 78557.

## Small independent rank check

The following checks every irredundant cover using all coordinates of the indicated labelled products. Counts: 9, 21, 49, 839. A partial family that has already lost a private point for some member cannot extend to an irredundant cover.

```python
from itertools import product
from fractions import Fraction as F

def rank(a):
    b={}
    for v in a:
        for j in sorted(b):
            v=[x-v[j]*y for x,y in zip(v,b[j])]
        if any(v):
            j=next(j for j,x in enumerate(v) if x)
            b[j]=[F(x,v[j]) for x in v]
    return len(b)

def check(d):
    I=range(len(d))
    points=list(product(*(range(k) for k in d)))
    boxes=[x for x in product(*(range(-1,k) for k in d)) if max(x)>=0]
    masks=[sum(1<<j for j,x in enumerate(points)
               if all(v<0 or v==w for v,w in zip(b,x)))
           for b in boxes]
    full=(1<<len(points))-1
    seen=set()
    def go(A,u):
        if A in seen:return 0
        seen.add(A)
        if any(not (masks[j] & ~union(A-{j})) for j in A):return 0
        if u!=full:
            bit=(full^u)&-(full^u)
            return sum(go(A|{j},u|m) for j,m in enumerate(masks) if m&bit)
        B=[boxes[j] for j in A]
        if not all(any(b[i]>=0 for b in B) for i in I):return 0
        D=sum(d)-len(d)
        def contrasts(b,i):
            return [int(b[i]==j)-int(b[i]==0) for j in range(1,d[i])]
        C=[sum((contrasts(b,i) for i in I),[]) for b in B]
        assert all(rank(C[:j]+C[j+1:])==D for j in range(len(B)))
        for i in I:
            assert rank([c+[int(b[i]>=0)] for c,b in zip(C,B)])==D+1
        return 1
    def union(A):
        u=0
        for j in A:u|=masks[j]
        return u
    print(d,go(frozenset(),0))

for d in [(2,2),(2,3),(3,3),(2,2,2)]:check(d)
```
