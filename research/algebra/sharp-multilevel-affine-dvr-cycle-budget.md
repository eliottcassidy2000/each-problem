# Sharp obstruction support at any number of affine DVR depths

Let $O$ be a DVR with uniformizer $\pi$, $R_H=O/\pi^H$, and let the
vertex labels be $r$-vectors. An edge of depth $H$ requires
$x_v=G_ex_u+c_e$ in $R_H^r$, with $G_e$ invertible. The board is
finite. Fix a maximum-depth spanning forest (Kruskal, deepest first)
and retain it for free. Count the original non-tree edges retained,
not the scalar rows, tree lengths or derived relations.

For **any** $s$ distinct positive depths, in **any** residue
characteristic, every inconsistent board has an inconsistent certificate
of cost at most
$$
 P_s(r)=\max_{b_1+\dots+b_s=r,\ b_i\ge0}\prod_i(b_i+1)
 =(a+1)^{s-u}(a+2)^u,\qquad r=as+u,\quad 0\le u<s.
$$
Here the parts are integers. The bound is attained for each such depth
list and rank $r\ge1$, except for rank one with the sole depth 1 and
residue field of size two, where the answer is one. Thus the two-depth
answer is $\lfloor(r+2)^2/4\rfloor$ even with a non-field shallow ring;
the cost stabilizes at $2^r$ as soon as $s\ge r$. For rank three it
goes 4, 6, 8, 8, ...

This proves the balanced-product prediction suggested by Hadamard's
nested carry construction. Context:
[general coarse bound](https://github.com/eliottcassidy2000/each-problem/commit/8c4d85c4bee1c217eaaaf2eb0d0777062d1ec2e1),
[shallow field](https://github.com/eliottcassidy2000/each-problem/commit/d7fac5b1f5eaace13ddf1bd1f29aef123b774f91),
[rank two](https://github.com/eliottcassidy2000/each-problem/commit/ee35b70cedef117211e7192a5215a1dd62a2b890),
[characteristic-two shear](https://github.com/eliottcassidy2000/each-problem/commit/7c0a9c3063f404046e46bcc1ad71590944ccaca1).
This is a finite congruence theorem, not a claim of global descent.

## A two-price induction

Balancing two parts differing by at least two increases their product
of successors. This gives the closed form above. We will use
$$
 P_d(n)\ge (n-j+1)P_{d-1}(j),\qquad 0\le j\le n.
 \tag{1}
$$
Take $P_0(0)=1$, using only $j=0$ on the right when $d=1$.

Gauge the forest by invertible affine maps over $O$ so that all its
relations become equalities to the specified depths. Such lifts exist,
and each vertex has only one forest path to its root. At each depth the
threshold components therefore share a root vector to that precision.
Every non-tree edge at this depth is internal to such a component and
gives scalar affine rows on that vector. Passing to the next shallower
depth, reduce each child's feasible root set and **then** intersect the
reduced sets with one another and the new rows. This is exact: the
children have independent higher digits once their common shallow
root is fixed. Include intermediate levels even if a component has not
changed. At the last level project to the one-element space $R_0^r$.

We pass constraints in *packets*. A packet of index $j$ consists of a
prefix of $j$ affine equations with coefficient rows independent modulo
$\pi$, followed optionally by **one** further scalar equation, arbitrary.
A packet may be dropped, or weakened to its prefix. After processing
$d$ levels the prices are:

* the whole packet is implied by at most $P_d(j)$ original chords;
* its prefix alone is implied by at most $P_d(j-1)$ chords when $j>0$
  (empty prefix costs zero).

These are separate certificates, with no nesting requirement. The
intersection of all packets must be exactly the projected feasible
root set. Fresh scalar rows are index-zero packets of cost one.
Certificates of several packets are united, never charged more than
their sum. There is no bound needed on the number of packets passed.

### Local pivot fact

At a projection $R_H^r\to R_h^r$, $0\le h<H$, put $g=H-h$.
For any collection of input packets, let $M$ be the module generated
by its scalar coefficient rows reduced modulo $\pi^g$, and
$K=\dim_{O/\pi} M/\pi M\le r$. Select $K$ individual rows generating
$M$. In doing so we may insist on starting with **all** the prefix
rows of any one packet: they are independent even modulo $\pi$ in
the ambient space, hence independent in $M/\pi M$, and we can extend
to a basis there and use Nakayama.

The pivot equations alone are either inconsistent or project, for
$h>0$, to $K$ full independent pins. Indeed in Smith coordinates
all $K$ pivot exponents are strictly below $g$, since there are $K$
generators even after reduction to $R_g$. Dividing each equation
when soluble pins that coordinate to precision $>h$. Any nonpivot
row can be reduced by the pivots until its coefficient is divisible
by $\pi^g$. Its adjusted target must also be divisible, else there is
a contradiction. After division it imposes just one equation on the
shallow root. Thus, **for each prescribed shallow mark that fails to
lift**, the pivots and at most one other row already exclude it.
This also works for $h=0$, when the only mark asks about feasibility.

### Two counts at one projection

Assume input packets have prices at level $d-1$. A selection means
a choice of full packets, prefixes only, or omissions, with empty
packets ignored. First fix any excluded shallow mark and choose a
minimal selection still excluding it, ordered by these weakenings.
Let $K$ be as above for that selection and $J$ its largest prefix size.
Choose a packet of size $J$, preferring one still carrying an extra
row. Start the pivots with its entire prefix.

The $K$ pivots plus at most one further row must touch **every**
selected packet, and must use **every** retained extra row. Otherwise
omitting an untouched packet or dropping an unused extra row would
still exclude the mark. In particular:

1. If a largest prefix still has an extra row, it consumes at least
   $J+1$ of those $K+1$ rows. At most $K-J+1$ packets are present,
   each costing at most $P_{d-1}(J)$. Their total is at most $P_d(K)$.
2. Otherwise $J\ge1$. At most $K-J+2$ packets are present, and **each**
   costs at most $P_{d-1}(J-1)$: all largest ones are prefix-only,
   and the others have smaller index. Again the total is at most
   $P_d(K)$ by (1).

Second, within this selection choose a minimal weakening retaining
the **same hidden coefficient module** $M$. If $K=0$ use the empty
selection. Otherwise redo the same count, with $J$ now the largest
prefix of this smaller selection. Only $K$ rows are needed: generating
$M$ does not require a contradiction row. Hence the prices are at most
$(K-J)P_{d-1}(J)$ in case 1, or $(K-J+1)P_{d-1}(J-1)$ in case 2,
both at most $P_d(K-1)$. Case 1 here necessarily has $J<K$.
Choose the $K$ pivots from this cheaper selection.

### Closing the induction

If a component is inconsistent, apply the first count directly with
$h=0$ to its sole excluded mark. This costs at most $P_d(K)\le P_s(r)$,
and the proof stops. Otherwise for each excluded mark take the first
minimal selection and then the cheaper pivots just constructed.
Pass as a packet the $K$ projected pins from these pivots, with the
one residual shallow equation excluding the mark if necessary.
Solubility of the full component guarantees that selected subsystems
are feasible; any contradiction is specific to the excluded mark.
The prefix price follows from the second count and the whole price
from the first. All true projected points satisfy every packet and
every false point fails one. Even over infinite residue fields only
finitely many selections and pivot choices occur; fix the Smith
reductions and row eliminations once per choice. This gives exactly
the induction, beginning with individual original rows.

The prefix price matters: paying the whole-packet tariff even for an
unused last row loses the one rank unit needed in case 2.

## Matching family for any depth gaps

Write $h_1<\cdots<h_s$ for the depths. Use a balanced split of $r$
with first block of size $\ell\ge1$ and subsequent fresh blocks of
sizes $k_2,\ldots,k_s$, possibly zero. At the first level ask for
$\ell$ signal pins $z_i=0$ and $\sum z_i=\pi^{h_1-1}$.
These are minimally inconsistent even in the following sense:
relaxing any one equation by one digit suffices.

To implement one requested equation $v x=t$ at depth $h$, give it
its own child at depth $H$ next in the list, joined by an identity
bridge at depth $h$. For the fresh block $a$ of size $k$ request in
that child the $k+1$ equations
$$
 a_i=0,\qquad
 \sum_i a_i+\pi^{H-h}v x=\pi^{H-h}t \pmod{\pi^H}.
$$
Implement each of these requests recursively, stopping with literal
rows at the deepest level. Distinct sibling subtrees use the same
fresh coordinate names but have independent higher digits.

With every leaf present, elimination forces the old equation and
zeroes the fresh block in the shallow projection. Conversely any
point satisfying the old equation with future blocks zero lifts by
keeping those blocks zero. If **any one** leaf is removed, the old
equation relaxed by one digit suffices on points with future blocks
zero. Inductively one child row may be relaxed by one digit. If it
is the sum row, leave the pins zero. If it is a pin, put the entire
discrepancy $\pi^{H-h}(t-vx)$ into that coordinate. It is divisible
by $\pi^{H-1}$, invisible at depth $h$, and pays the sum exactly.
This proves the relaxation assertion at all levels. Thus all
$(\ell+1)\prod_{i=2}^s(k_i+1)$ leaves are indispensable.

For $r\ge2$ realize each literal scalar row $v x=t$ by one chord
with $G=I-u v$, $c=u t$, choosing a primitive column $u$ in the
kernel of $v$ modulo $\pi$; then $\det G=1-vu$ is a unit. Attach
a fresh triangle with identity tree sides for each chord. The
designated tree is a valid deepest-first choice. In rank one when
$s\ge2$ the final coefficient is divisible by $\pi$ so take $u=1$.
For a single depth $H>1$ in rank one use
$\pi^{H-1}x=0,\pi^{H-1}x=\pi^{H-1}$. At $H=1$ use two contrary
pins and a nonidentity scalar unit if available. Over the two-element
field at rank one the only gain is one, so after gauging a single
nonzero translation already witnesses any failure.

## Finite check

The following small exhaustive tests intersect the constraints in a
child **before** reducing to the parent. They test the scalar lower
family over integer prime-power quotients, not the universal upper bound.

```python
from itertools import product
from math import prod
def test(p,D,split):
    r=sum(split);s=len(D);l=split[0]
    V=[list(product(range(p**d),repeat=r)) for d in D]
    def pin(i):return tuple(int(t==i) for t in range(r))
    idx=[0]
    def build(i,v,t):
        if i==s-1:
            idx[0]+=1
            return (i,v,t,idx[0])
        h,H=D[i],D[i+1];B=range(sum(split[:i+1]),sum(split[:i+2]))
        u=tuple((j in B)+p**(H-h)*v[j] for j in range(r))
        return [build(i+1,pin(j),0) for j in B]+[build(i+1,u,t*p**(H-h))]
    roots=[build(0,pin(j),0) for j in range(l)]+[build(0,tuple(int(j<l) for j in range(r)),p**(D[0]-1))]
    assert idx[0]==prod(1+b for b in split)
    def possible(node,skip):
        if type(node)==tuple:
            i,v,t,z=node;mod=p**D[i]
            return {x for x in V[i] if skip==z or (sum(a*b for a,b in zip(x,v))-t)%mod==0}
        mod=p**D[depth(node)]
        joint=set.intersection(*(possible(child,skip) for child in node))
        return {tuple(a%mod for a in x) for x in joint}
    def depth(node):return node[0] if type(node)==tuple else depth(node[0])-1
    for skip in range(idx[0]+1):
        assert bool(set.intersection(*(possible(x,skip) for x in roots)))==bool(skip)
    print(p,D,split,idx[0])
for a in [(2,[2,4],[1,1]),(2,[1,2,3],[1,1,1]),(2,[2,3,5],[1,1,1]),(3,[1,2,3],[1,1,1]),(2,[1,2,3,4],[1,1,0,0]),(2,[1,2,3],[2,1,1])]:test(*a)
```
