# A staircase transfer without enumerating return orders: one cycle and the full odd-cycle gas

Use the [marked staircase theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a84901b8e42b866bf3b5042dc4c1eb8398a751a9) on k labels. Both shores $d_i,r_i$ increase; $d_i\to r_j$ for $i\ne j$ and $r_i\to d_i$. Weight each occupied site by z and each return edge by u. Count cycles up to cyclic rotation. All matrices below have fixed local transition rules. Their size is bounded independently of k **modulo any fixed integer M** but not for a single constant matrix over characteristic zero.

## 1. One cycle

For $P\ge1$ use states $0\le a\le P$ and the following transitions (ignore moves out of range):
$$
 a\to a+1:uz^2,\quad
 a\to a:(1+az)(1+(P-a)z),\quad
 a\to a-1:-z^2a(P-a+1).
$$
Write $W_k(P)$ for the k-step sum from 0 to P. The full length/return cycle polynomial is
$$
 C_k(u,z)=\sum_{P=1}^k (P-1)!\,W_k(P)-kuz^2 .
$$
In particular the power of z includes the two mandatory sites of each return; the extra-site convention follows by replacing $u$ by $u/z^2$.

**Proof.** Use one label at a time in increasing order. An up step is a return label i. It consumes both sites. A down step is a bad event selected in inclusion–exclusion: the illegal contact $d_h\to r_h$ inside an island between two returns $i\to j$ with $i<h<j$. Flat means neither. The endpoint P equals the number of returns minus the number of selected bad events.

Assign the starts i of marked islands in **increasing** order of h. Each earlier event already used one eligible start, giving a choices at h. Assign the ends j **decreasing** in h: each later event has used one eligible end, giving $P-a+1$ choices. The two assignments are independent: a return can be both an end and a start. These forced arcs between returns form directed paths, never cycles, since their indices strictly increase. Contracting them leaves P named pieces, including isolates; every directed cyclic ordering of the pieces is legal at this stage, giving $(P-1)!$.

At an unforced flat h the number of available D islands is the number of earlier returns minus the number of earlier forced contacts, namely a: those contacts forbid any later D in their island. Dually $P-a$ islands can contain $r_h$. Each site can be absent. The two choices are independent before inclusion–exclusion; the within-shore order is forced. All required heights are nonnegative and at most P on feasible terms, by the two injections. A forced contact uses both physical sites of h, hence the minus sign and $z^2$. If a permutation has a singleton return without any extras, this would be an illegal two-cycle not among the interior events; for a single cycle subtract precisely $kuz^2$. This proves the formula without retaining the order of returns in the state.

## 2. Disjoint packings, retaining physical sites

Let $Z_k(u,z;w)$ sum over vertex-disjoint packs of odd directed cycles of length at least three, including the empty pack, with factor $2w$ per cycle in addition to u and z. Thus $Z_k(1,1;1)$ counts Hamilton paths by the [Grinberg–Stanley tournament identity](https://arxiv.org/abs/2307.05569). Generalize to two colors, with endpoints P and N, coordinates $0\le a\le P$, $0\le b\le N$. Start at $(0,0)$, end at $(P,N)$. Write $W_k(P,N)$ for the k-step sum. Use a single step per physical label:

* Up in either coordinate: $uz^2$.
* Down in a: $-z^2a(P-a+1)$; down in b: $-z^2b(N-b+1)$.
* Flat: $(1+z(a-b))(1+z(P-a-N+b))$.

Then, with rising factorials,
$$
 Z_k(u,z;w)=\sum_{P,N\ge0,\ P+N\le k}
 w^{\overline P}(-w)^{\overline N} W_k(P,N).
$$

Color each entire cycle plus or minus. Use per-cycle factors w and $-w$, and give each occupied minus site an extra sign. A cycle of length l now sums to $w(1-(-1)^l)$, so even cycles, including the formal two-cycles, cancel. This filter can be applied after the finite inclusion–exclusion. Each contracted path is monochromatic. A permutation on the P plus pieces with factor w per cycle sums to the rising factorial: a new piece either starts a cycle or goes after one of the existing pieces. The minus calculation is the same with $-w$. A flat label has **one** D site, absent or in one of a plus or b minus islands, giving $1+z(a-b)$, not $(1+za)(1-zb)$. The R site uses the dual expression. This is where independently multiplying two one-color models would reuse a site. Signs on paired sites square to one. The preceding contraction proof now gives the formula.

Both formulas work unchanged with individual commuting marks on each physical site: use its own z in its flat factor and the product of the two local z's for an up or down move; adjust the two-cycle subtraction accordingly. Return marks may likewise depend on the label. Matrix powering assumes homogeneous marks; the weighted nonhomogeneous version uses ordered matrix products.

## 3. Compression and its limits

At $w=1$, only $N=0,1$ survive: the weights reduce to $P!(-1)^N$. For fixed scalar evaluation this costs $O(k^3)$ ring operations and $O(k)$ working storage by processing one endpoint pair at a time. At fixed modulus $M\ge2$, put $h=\min\{j:M\mid j!\}$. For C only $P\le h$ survive. For Z at $w=1$ only $P<h$ survive. Include $P+N>k$ if necessary: the walk cannot get there. Direct sum thus gives a fixed transfer on $O(h^2)$ states over the residue ring, even coefficientwise in u and z. The linear subtraction for C uses an extra two-state Jordan block. Repeated squaring now works in $O(\log k)$ matrix multiplications at a fixed numeric specialization. There is no division by a nonunit.

Conversely no fixed finite constant matrix with fixed initial and final vectors, used once per label, can represent C at $u=z=1$ over the reals: its output grows at most exponentially, whereas returning at every label yields $(k-1)!$ directed cycles for $k\ge2$. Even the odd bank grows superexponentially: take $q=k-1$ returns and exactly one extra site, giving $k(k-1)(k-2)!$ odd cycles for $k\ge3$. This obstruction concerns time-homogeneous scalar matrix powers, not differential operators or varying weights.

## Replay

The independent search roots each directed cycle at its least physical site, then packs by the least available site. Four evaluation pairs agree for each k through 7. There the 161,124 cycles give an odd packing value 562,685 at $(u,z,w)=(1,1,1)$, also checked by a separate Hamilton subset recurrence. At k=20 the transfers give 53,831,661,152,295,367,744,942,129 cycles and 560,847,766,848,642,433,777,922,697 Hamilton paths.

```python
from math import factorial
from functools import lru_cache
def walk(k,P,N,u,z):
    W={(0,0):1}
    for step in range(k):
        A={}
        def inc(a,b,f):
            A[a,b]=A.get((a,b),0)+f
        for (a,b),v in W.items():
            inc(a,b,v*(1+z*(a-b))*(1+z*(P-a-N+b)))
            if a<P: inc(a+1,b,v*u*z*z)
            if b<N: inc(a,b+1,v*u*z*z)
            if a: inc(a-1,b,-v*z*z*a*(P-a+1))
            if b: inc(a,b-1,-v*z*z*b*(N-b+1))
        W=A
    return W.get((P,N),0)
def one(k,u,z):
    return sum(factorial(P-1)*walk(k,P,0,u,z) for P in range(1,k+1))-k*u*z*z
def odd(k,u,z):
    return sum(factorial(P)*(-1)**N*walk(k,P,N,u,z)
        for N in range(2) for P in range(k+1-N))
def direct(k):
    def arc(i,j):
        if (i<k)==(j<k):return i<j
        return i-j==k if i>=k else j-i!=k
    v=range(2*k)
    row=[[j for j in v if arc(i,j)] for i in v]
    cycles=[[] for _ in v]
    def add(i,r,mask,q):
        for j in row[i]:
            if j<r:continue
            qq=q+(i>=k and j<k)
            if j==r:cycles[r].append((mask,qq))
            elif not mask>>j&1:add(j,r,mask|1<<j,qq)
    for i in v:add(i,i,1<<i,0)
    def test(u,z):
        @lru_cache(None)
        def pack(s):
            if not s:return 1
            j=(s&-s).bit_length()-1
            return pack(s^(1<<j))+sum(2*u**q*z**m.bit_count()*pack(s^m)
              for m,q in cycles[j] if m.bit_count()%2 and s&m==m)
        assert one(k,u,z)==sum(u**q*z**m.bit_count() for R in cycles for m,q in R)
        assert odd(k,u,z)==pack((1<<(2*k))-1)
    for u,z in [(1,1),(2,-1),(-3,2),(3,4)]:test(u,z)
    print(k,sum(map(len,cycles)),one(k,1,1),odd(k,1,1))
for k in range(1,8):direct(k)
print('20:',one(20,1,1),odd(20,1,1))
```