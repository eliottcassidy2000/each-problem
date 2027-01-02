# Self-converse complete alternating orientations: existence, counts and typical symmetry

For $2\le k\le n-2$ choose one of the two ordering parities on each k-subset of $[n]$. A negative symmetry is a relabeling that reverses **all** these choices; a positive symmetry preserves them. Let $C(n,k)$ count ordinary isomorphism classes having a negative symmetry.

This is the signed version of the [ordinary 2-adic veto](https://github.com/eliottcassidy2000/each-problem/commit/286dffe384e3048fc314427a5e42d203d9c53933), extending the [tournament anti-Burnside calculation](https://github.com/eliottcassidy2000/each-problem/commit/41e4d10552aac342758a7837d7273612539b3137). It is not a result on all directed hypergraphs.

Write $b(a)=2^{v_2(a)}$ for $a>0$. Then **$C(n,k)>0$ exactly in the following cases:**

* even k: $n\bmod b(k)$ equals 0 or 1;
* odd k: n is even, or $n\bmod b(k-1)=1$.

In particular k=4 permits precisely orders 0 and 1 modulo 4. The full signed group of a typical self-converse object in that arity is cyclic of order four: a negative generator has positive square, not identity.

## Exact test on the vertex cycles

For a permutation $\sigma$, let L be the largest b-value of any cycle length. Call cycles with smaller b-value lower. If $L=1$, reject. Otherwise the entire list of possibilities for the lower cycles is:

| lower cycles | necessary and sufficient extra test |
|---|---|
| none | k odd or $b(k)=L$ |
| one singleton | $b(k-(k\bmod 2))=L$ |
| two singletons | k odd and $b(k-1)=L$ |
| one transposition | k odd and $b(k-1)\ge L$ |

All other lower lists fail. A lower transposition automatically implies $L\ge4$.

**Proof.** On a k-set orbit of length d the return permutation of that set must have sign $(-1)^d$. Equivalently every power $\sigma^t$ fixing a k-set must have restriction sign $(-1)^t$. The latter condition need only be tested in the cyclic 2-part: if $o$ is the odd part of the order, a bad power remains bad on raising it to o. Write $\pi=\sigma^o$; it consists of cycles whose lengths are the b-values of the original cycles, repeated accordingly. It suffices to check powers $\pi^h$ for $h=1,2,4,\ldots,L/2$, since odd powers preserve the orbits and the sign. If $L=1$, the odd order itself contradicts reversal.

At $h=L/2$ the lower vertices, say F of them, are fixed, and the other vertices are paired. For $F\ge3$ one can select a union of an even number of pairs plus fixed vertices of every size from 2 to $n-2$, and likewise an odd number. Indeed the starting sizes in each parity progress by four, and at most one pair is lost at the upper end. Thus one choice gives the wrong sign.

For $F\le2$, at each $h\ge2$ in the list, lower vertices are fixed and the others are grouped in cycles of length $L/h$. Selecting x fixed vertices is possible whenever $k-x$ is a multiple of $L/h$, since $0\le x\le F$, $2\le k\le n-2$. The even power vetoes an odd number of these cycles, so it vetoes precisely when some positive $k-x$ has $b(k-x)$ among $2,4,\ldots,L/2$. At $h=1$ with lower vertices fixed the rule is reversed: every multiple of L among $k-x$ must be an odd multiple (zero fails). Thus for zero or one lower vertex the table follows. With two fixed vertices and k even the two numbers k and $k-2$ cannot both pass: one has b-value 2 if both positive, the other is divisible by four; for k=2 use zero. With k odd only $k-1$ is even. Finally a lower transposition forbids even k by the $h\ge2$ test; odd k has no invariant set at $h=1$. This proves the table. The existence criterion follows by summing cycle lengths; witnesses are built entirely of L-cycles and the required singletons, using transpositions for odd k and even n.

## Exact and asymptotic class counts

Let $o_k(\sigma)$ count ordinary k-set orbits. Each admitted permutation contributes $2^{o_k(\sigma)}$ labeled orientations, one free bit per orbit. Hence
$$
 C(n,k)=\frac1{n!}\sum_{\sigma\ \mathrm{admitted}}2^{o_k(\sigma)}.
$$
In fact, each self-converse class with automorphism group of order c supplies $n!/c$ labeled copies and c negative symmetries per copy. The count also shows that uniform labeled pairs (orientation, negative symmetry) induce the **uniform class law**.

Fix $k\ge3$ and let $n\to\infty$ on the allowed orders. Choose the leading cycle type $L^m1^f$ as follows, with $m=(n-f)/L$:

* For k even take $L=b(k)$, $f=n\bmod L$.
* For n,k odd take $L=b(k-1)$, $f=1$.
* For n even, k odd take $L=2$, $f=2$ when $k\equiv3\pmod4$ and $f=0$ otherwise.

Put
$$
 B(L,f)=\frac{2^a}{L^m m! f!},\quad
 a=\frac1L\sum_{d\mid L}\varphi(d)[z^k](1+z)^f(1+z^d)^{(n-f)/d}.
$$
The exponent is just the orbit count by averaging powers of a permutation of the displayed type. Then
$$
 C(n,k)=B(L,f)\big(1+\epsilon_{n,k}+O_k(2^{-c_k n^{k-1}})\big)
$$
for some $c_k>0$, where $\epsilon_{n,k}=0$ except when n is even and $k\equiv3\bmod4$. In that case put $p=n/2$ and
$$
 \epsilon_{n,k}=p^{-1}2^{-\binom{p-1}{(k-1)/2}}.
$$
This term is exactly the fixed-point-free involution contribution relative to the two-singleton involutions: the latter have $2\binom{p-1}{(k-1)/2}$ fixed k-sets and the former have none.

**Error bound.** First suppose the top length in the 2-part is bounded (in the first two cases it is forced; in the last case first treat $L=2$). If $\sigma$ has a nontrivial odd part, $\sigma^L$ moves some vertex u to v. At least $\binom{n-2}{k-1}$ sets contain u and omit v and hence are moved. Their $\sigma$-orbits are unions of at least three equal-sized $\pi$-orbits each: the ratio of orbit lengths is the odd part of the orbit length and is not one. This loses at least $2\binom{n-2}{k-1}/(3L)$ free bits versus the pure 2-part. All $n!$ possible terms together are negligible at this loss for fixed $k\ge3$. For n even and k odd, any other admissible type with top 2-part length at least four has at most
$$
 \tfrac14\binom nk+O_k(n^{\lfloor k/2\rfloor})
$$
orbits. Average the powers of its pure 2-part: every nonidentity power fixes at most two vertices, so a fixed set uses at most $\lfloor k/2\rfloor$ nonsingleton cycles. Compare with at least $\binom nk/2$ orbits at the leading involutions. This covers all omitted types.

## Typical full symmetry

For a uniform self-converse class at fixed $k\ge3$, with probability $1-O_k(2^{-c'_k n^{k-1}})$ the group of all positive and negative symmetries is **cyclic of order L**, and the positive group cyclic of order $L/2$. Both dominant involution sectors give the same group, so the larger explicit correction above is not an error term here.

Condition on one of the retained pure transporters $\pi$. A further permutation $\rho$ not in $\langle\pi\rangle$ moves $\Omega_k(n^{k-1})$ k-sets outside their $\pi$-orbits:

* If a vertex moves to a different vertex orbit, take sets containing the vertex and avoiding its image orbit.
* Otherwise every vertex on a length-L cycle has a local shift mod L. Unless these are identical, choose one vertex with a nonmodal shift and linearly many partners on other cycles with the modal shift. For each pair, fill the other $k-2$ places outside those two cycles. There is no common shift; a set is counted at most k times. The singleton orbits, if present, are fixed individually in this case.

A further signed symmetry therefore links $\Omega_k(n^{k-1})$ existing free bits in components of size at least two, since each old orbit has bounded size L. Each connected component retains at most one free bit, or is inconsistent. A union bound over both signs and all permutations has exponentially small cost at this scale. Powers of $\pi$ have their prescribed signs. The uniform-pair observation transfers the result to classes.

## Literal finite test

Every cycle partition through order 15 at each intermediate k was checked by walking the subsets and tracking the parity of the sorting permutation and the reversal bit. Of 6,444 type/arity tests, 230 passed. For $n=8$, $k=2,\ldots,6$ the self-converse counts are 176, 23,069,456, 32,768, 699,664, 176. This is a finite check of the exact test, not the source of the asymptotic estimate.

```python
from itertools import combinations
from collections import Counter
from math import factorial,prod
def partitions(n,b=1):
 if n==0: yield ()
 for j in range(b,n+1):
  for z in partitions(n-j,j):yield (j,)+z
def dyad(j):return j&-j
def anti(P,k):
 L=max(map(dyad,P))
 F=tuple(i for i in P if dyad(i)<L)
 if L==1 or sum(F)>2:return False
 if F==():return k%2 or dyad(k)==L
 if F==(1,):return dyad(k-(k%2))==L
 if F==(1,1):return k%2 and dyad(k-1)==L
 assert F==(2,)
 return k%2 and dyad(k-1)>=L
def literal(P):
 n=sum(P);p=[]
 for j in P:
  a=len(p)
  p+=list(range(a+1,a+j))+[a]
 nxt=[0]*(1<<n);sign=[0]*(1<<n)
 for m in range(1,1<<n):
  x=m&-m;y=m^x;i=p[x.bit_length()-1]
  nxt[m]=nxt[y]|1<<i
  sign[m]=(sign[y]+(nxt[y]&((1<<i)-1)).bit_count())%2
 seen=set()
 bad=set()
 orbits=Counter()
 for m in range(1<<n):
  if m in seen: continue
  k=m.bit_count()
  x=m;s=0
  while x not in seen:
   seen.add(x);s^=1^sign[x];x=nxt[x]
  if s:bad.add(k)
  orbits[k]+=1
 return bad,orbits
C=E=0
for n in range(4,16):
 vals=Counter()
 for P in partitions(n):
  bad,o=literal(P)
  for k in range(2,n-1):
   assert bool(anti(P,k))==(k not in bad),(n,k,P)
   C+=1
   if k not in bad:
    E+=1
    vals[k]+=2**o[k]*(factorial(n)//prod(l**m * factorial(m) for l,m in Counter(P).items()))
 for k in range(2,n-1):
  poss=(n%dyad(k)<=1 if k%2==0 else n%2==0 or n%dyad(k-1)==1)
  assert bool(vals[k])==poss and vals[k]%factorial(n)==0,(n,k,vals[k])
 if n<=9:print(n,[vals[k]//factorial(n) for k in range(2,n-1)],flush=True)
print(C,E)
```
