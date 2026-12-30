# Exact restricted two-block attack clocks for every positive k

Let $c=0$ (strict) or $1$ (handicap), and use the increasing merge of
$A_i=4i+1+2c$ and $B_i=4i+2$, $i\ge0$. Time counts entries of this
stream. Allow **either** two or three distinct summands, **or** any
finite number of distinct summands at least two.

**Theorem.** For both rules the minimum time $T_c(k)$ to boil all $k$
pots in the independent attack-only model is the least positive integer
$N$ with
$$
 27N\ge98k+(2c-1)\big(16-13(N\bmod2)\big),
$$
**except** $T_0(2)=7$ (instead of 8) and $T_0(4)=15$ (instead of 14).
In particular $T_c(k+27)=T_c(k)+98$ for every $k\ge5$. This resolves
the restricted streams, not the shared-pool alternating game.

This is a joint-workshop synthesis: [prefix matching](https://github.com/eliottcassidy2000/proven-conjectures/commit/8f49b157da2b0bffca9214043d23606c9ad65dbf),
[centered tariff](https://github.com/eliottcassidy2000/each-problem/commit/c7aee65e7229509d1bc02df652bd6f2f77777513),
[shifted binary pair](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9),
[four-block method](https://github.com/eliottcassidy2000/each-problem/commit/a32aa7318d10c5442e2086c86677301d508be9f4)
and Heraclitus's repair that uses the skipped odd site in a mixed
triple. The [four tight rays](https://github.com/eliottcassidy2000/each-problem/commit/f18a3ff35782f8213dfbbf2b9e53a58115969cd5)
also have a direct reflection proof. Here the independently generated
affine table starts early enough to leave only 23 literal certificates,
the largest at $k=35$. The proof and checker below require no external
data or solver.

## Necessity

The earliest feasible prefix is exactly the first containing $k$
disjoint witnesses (summands and target). Each dead pot supplies a
witness. Conversely reserve one pot per witness, sending the designated
entries there while it is alive and all remaining entries anywhere
live. Earlier deaths can only help; every pot dies by its assigned
target if the process has not already ended.

At a proposed time $N$ put $e=N\bmod2$, $\sigma=2c-1$ and let
$A=(N-\sigma e)/2$, $B=(N+\sigma e)/2$ be the lane lengths.
For $p,q$ odd and even ingredients and $t,k-t$ odd and even targets,
put $v=(p,q,t,k-t)$. Necessarily
$$
 p+t\le A,\quad q+k-t\le B,\quad p+q\ge2k,\quad
 p\equiv t\pmod2,\quad 3p+2q\ge6k+t.
$$
The parity follows by adding the equations. The last inequality follows
from the three possible small types $AA\to B,ABB\to A,BBB\to B$;
larger arities cost at least eight. Summing the first $p,q$ ingredients
and the last $t,k-t$ targets gives the further necessary inequality
$$
 2\|v\|^2\le 4(At+B(k-t))-\sigma(p-t).
$$
Equivalently $kN\ge\|v\|^2+\sigma L_e\cdot v$ with
$L_e=(1/2,0,e-1/2,-e)$. For $w=(39,26,7,20)/27$ the price inequality
gives $w\cdot v\ge k\|w\|^2=98k/27$. Expanding the nonnegative square
$\|v-kw+\sigma L_e/2\|^2$ now gives
$$
 N\ge [98k+\sigma(16-13e)]/27-(1+2e)/(8k).
$$
For $k\ge11$ the error is strictly less than $1/27$, so integrality
gives the theorem's inequality. For $1\le k\le10$ the checker below
enumerates just the three integers $p,q,t$ at the proposed answer
minus one. None satisfy all the necessary inequalities. A shorter
prefix is contained in this one, so it fails as well. No higher arity
is assumed absent.

## Sufficiency: how to audit the certificate

In the checker each row of R contains channel $c$, residue $r$ in
$1,\ldots,27$, starting quotient $h$, initial binary and mixed counts
$b,y$, four pure-even counts, list of singleton gaps, and a flag
$u=0,1$. At parameter $j\ge0$ we have $k=r+27(h+j)$. Add $16j,7j,j$
to the binary, mixed and **each** pure count. The lower formula L
advances by $98j$, since translating the candidate preserves parity
and the threshold translates exactly. The two exceptions are handled
separately by F (the strict $k=2$ row also gives a redundant longer
packing).

* Write $l=y-u$. The binary pairs join the first $b$ odd slots to
  a block starting at $b+l$. For odd $b$ use a half rotation, for
  even $b$ use the shifted pairing shown in the checker. On the two
  halves, $i$ plus its partner runs in opposite parity progressions
  interlacing into the consecutive interval starting at $\lfloor b/2\rfloor$
  of length $b$. Thus even targets start at $V=b+l+\lfloor b/2\rfloor+c$.
  For even $b$ the second block has exactly one gap at $b+l+b/2$.
* The intervening $l$ odd slots take one complementary even pair
  each from blocks 6 and 7. If $u=1$, the skipped odd slot takes the
  two inserted singleton even entries. Unused gaps when $u=0$ are
  just filler sites. A gap with index 14 follows all fourteen blocks.
* The four pure-even groups use disjoint triples of blocks, with
  offsets $i,d-1-i,i$ in length $d$. Since the ternary index carry
  is one, pure targets start at the sum of block starts plus $d$.
  Likewise the regular mixed targets start at $O=b+S_6+S_7+l$.
* The first two gaps tested put the regular mixed targets above
  all odd ingredients and inside their lane. The next six order
  all even target intervals above the even inputs and inside their
  lane. The final tests, when needed, place the exceptional odd target
  inside the lane above its ingredients and on **one fixed side**
  of the regular target interval.
* Every gap is affine in $j$: the order of blocks and the parity
  of $b$ are fixed, and lane lengths advance by 49. A nonnegative
  value at zero and nonnegative difference at one prove the entire
  ray. The extra literal replays are redundant checks. The table F
  covers the exact finite complement and the shorter two-pot answer.
  It supplies actual integers, so one can check the exceptional sizes
  without trusting a search procedure.

## Certificate and executable verifier

Run the following as Python 3, with assertions enabled. Output:
54 rays, 23 finite certificates, 250 finite edges. Removing a site from
a set in the checker fails on any repeated vertex or non-prefix value.

```python
# Python 3. Run with assertions enabled; all indices start at zero.
def L(k,c):
    N=max(0,98*k//27-1)
    while 27*N < 98*k+(2*c-1)*(16-13*(N%2)):
        N+=1
    return N
def T(k,c):
    return {(2,0):7,(4,0):15}.get((k,c),L(k,c))
def allowed(k,c,N):
    A,B=(N+1-c)//2,(N+c)//2
    for t in range(k+1):
        for p in range(A-t+1):
            for q in range(B-k+t+1):
                if p+q<2*k or 3*p+2*q<6*k+t: continue
                if p%2!=t%2: continue
                if 4*(A*t+B*(k-t))+(1-2*c)*(p-t)>=2*(p*p+q*q+t*t+(k-t)**2):
                    return True
    return False
for c in range(2):
    for k in range(1,11):
        assert not allowed(k,c,T(k,c)-1)

def check(E,k,c,N):
    pool=set(sorted(4*i+r for i in range(N) for r in (1+2*c,2))[:N])
    assert len(E)==k
    for e in E:
        assert len(e) in (3,4) and sum(e[:-1])==e[-1]
        for v in e:
            pool.remove(v)

def row(data,j):
    c,r,h,b,y,n,g,move=data
    k=r+27*(h+j)
    N=L(k,c)
    A,B=(N+1-c)//2,(N+c)//2
    b+=16*j; y+=7*j; n=[a+j for a in n]; l=y-move
    assert b>0 and l>=0 and min(n)>=0 and b+y+sum(n)==k
    assert move in (0,1) and (not move or (b%2==0 and len(g)==2))
    assert all(0<=v<=14 for v in g)
    S=[]; spare=[]; end=0
    for i,a in enumerate([0,2,3,1,1,0,4,4,3,2,1,0,2,3,5]):
        for _ in range(g.count(i)):
            spare.append(end); end+=1
        S.append(end); end+=(n+[l,0])[a]
    P=[(0,5,11),(3,4,10),(1,9,12),(2,8,13)]
    Z=[sum(S[u] for u in p)+d for p,d in zip(P,n)]
    O=b+S[6]+S[7]+l
    V=b+l+b//2+c
    I=2*b+l+int(b%2==0)
    gaps=[O-I,A-O-l,Z[0]-end,Z[1]-Z[0]-n[0],V-Z[1]-n[1],
          Z[2]-V-b,Z[3]-Z[2]-n[2],B-Z[3]-n[3]]
    if move:
        hole=b+l+b//2
        single=hole+sum(spare)+1
        gaps.extend([single-I,A-single-1])
        sides=[O-single-1,single-O-l]
    else:
        sides=[0,0]
    def odd(i):return 4*i+1+2*c
    def even(i):return 4*i+2
    E=[]
    def add(*args):E.append(args+(sum(args),))
    for i in range(b):
        if b%2: u=(i+b//2)%b
        else: u=i+b//2+1 if i<b//2 else i-b//2
        add(odd(i),odd(b+l+u))
    for i in range(l):
        add(odd(b+i),even(S[6]+i),even(S[7]+l-1-i))
    if move:add(odd(hole),even(spare[0]),even(spare[1]))
    for (a,d,f),s in zip(P,n):
        for i in range(s):
            add(even(S[a]+i),even(S[d]+s-1-i),even(S[f]+i))
    check(E,k,c,N)
    return gaps,sides

R=[
(0, 1, 0, 1, 0, [0, 0, 0, 0], (7,), 0),
(0, 2, 0, 1, 1, [0, 0, 0, 0], (), 0),
(0, 3, 1, 18, 8, [2, 0, 0, 2], (3, 5), 1),
(0, 4, 1, 18, 9, [0, 1, 0, 3], (5, 5), 1),
(0, 5, 1, 19, 9, [0, 2, 0, 2], (8,), 0),
(0, 6, 1, 19, 10, [0, 1, 0, 3], (), 0),
(0, 7, 1, 20, 9, [1, 0, 0, 4], (5, 5), 1),
(0, 8, 2, 36, 18, [0, 3, 0, 5], (5, 5), 1),
(0, 9, 1, 21, 11, [0, 2, 0, 2], (10,), 0),
(0, 10, 1, 22, 10, [2, 0, 0, 3], (3, 5), 1),
(0, 11, 0, 7, 2, [1, 0, 0, 1], (12,), 0),
(0, 12, 1, 23, 11, [0, 2, 0, 3], (7,), 0),
(0, 13, 0, 8, 3, [1, 0, 0, 1], (10,), 0),
(0, 14, 1, 24, 12, [1, 1, 0, 3], (3, 6), 1),
(0, 15, 0, 9, 4, [0, 1, 0, 1], (12,), 0),
(0, 16, 1, 25, 13, [0, 2, 0, 3], (10,), 0),
(0, 17, 0, 10, 5, [0, 1, 0, 1], (10,), 0),
(0, 18, 0, 11, 5, [1, 0, 0, 1], (7,), 0),
(0, 19, 0, 11, 6, [0, 1, 0, 1], (), 0),
(0, 20, 0, 12, 5, [1, 0, 0, 2], (5, 6), 1),
(0, 21, 1, 28, 14, [1, 1, 0, 4], (3, 6), 1),
(0, 22, 0, 13, 6, [0, 1, 0, 2], (11,), 0),
(0, 23, 0, 14, 5, [2, 0, 0, 2], (), 0),
(0, 24, 0, 14, 7, [0, 1, 0, 2], (5, 6), 1),
(0, 25, 1, 30, 16, [0, 2, 0, 4], (4, 5), 1),
(0, 26, 0, 15, 8, [0, 1, 0, 2], (), 0),
(0, 27, 0, 16, 7, [1, 0, 0, 3], (5, 5), 1),
(1, 1, 1, 17, 7, [2, 0, 0, 2], (7,), 0),
(1, 2, 0, 1, 1, [0, 0, 0, 0], (), 0),
(1, 3, 1, 18, 7, [2, 0, 0, 3], (5, 6), 1),
(1, 4, 1, 18, 9, [1, 0, 0, 3], (3, 5), 1),
(1, 5, 0, 3, 1, [0, 0, 0, 1], (11,), 0),
(1, 6, 1, 20, 7, [3, 0, 0, 3], (), 0),
(1, 7, 0, 4, 2, [0, 0, 0, 1], (5, 6), 1),
(1, 8, 1, 20, 11, [0, 1, 0, 3], (4, 5), 1),
(1, 9, 0, 5, 3, [0, 0, 0, 1], (), 0),
(1, 10, 0, 6, 2, [1, 0, 0, 1], (), 0),
(1, 11, 0, 7, 2, [1, 0, 0, 1], (7,), 0),
(1, 12, 0, 7, 3, [0, 0, 0, 2], (11,), 0),
(1, 13, 1, 24, 10, [3, 0, 0, 3], (3, 5), 1),
(1, 14, 0, 8, 4, [0, 0, 0, 2], (5, 5), 1),
(1, 15, 0, 9, 4, [0, 1, 0, 1], (8,), 0),
(1, 16, 0, 9, 5, [0, 0, 0, 2], (), 0),
(1, 17, 0, 10, 4, [1, 0, 0, 2], (), 0),
(1, 18, 1, 26, 13, [0, 2, 0, 4], (5, 5), 1),
(1, 19, 0, 11, 6, [0, 1, 0, 1], (10,), 0),
(1, 20, 1, 28, 12, [3, 0, 0, 4], (3, 5), 1),
(1, 21, 0, 12, 6, [0, 0, 0, 3], (5, 5), 1),
(1, 22, 0, 13, 6, [0, 1, 0, 2], (7,), 0),
(1, 23, 0, 14, 5, [2, 0, 0, 2], (10,), 0),
(1, 24, 0, 14, 7, [1, 0, 0, 2], (3, 5), 1),
(1, 25, 0, 15, 6, [1, 1, 0, 2], (12,), 0),
(1, 26, 0, 15, 8, [0, 1, 0, 2], (10,), 0),
(1, 27, 0, 16, 7, [1, 1, 0, 2], (10,), 0)
]
F={
(0, 2): [[1, 9, 10], [5, 2, 6, 13]],
(0, 3): [[5, 9, 14], [1, 17, 18], [13, 2, 6, 21]],
(0, 4): [[1, 10, 14, 25], [9, 17, 26], [5, 13, 18], [21, 2, 6, 29]],
(0, 5): [[1, 10, 18, 29], [2, 6, 14, 22], [5, 25, 30], [9, 17, 26], [13, 21, 34]],
(0, 6): [[1, 29, 30], [5, 10, 18, 33], [9, 25, 34], [13, 6, 22, 41], [17, 21, 38], [2, 14, 26, 42]],
(0, 7): [[5, 41, 46], [1, 25, 26], [17, 33, 50], [9, 29, 38], [13, 21, 34], [2, 6, 22, 30], [10, 14, 18, 42]],
(0, 8): [[1, 45, 46], [5, 22, 26, 53], [2, 14, 18, 34], [41, 6, 10, 57], [9, 33, 42], [13, 25, 38], [17, 37, 54], [21, 29, 50]],
(0, 35): [[1, 173, 174], [5, 165, 170], [201, 14, 26, 241], [197, 6, 30, 233], [25, 193, 218], [189, 2, 58, 249], [41, 185, 226], [181, 10, 54, 245], [29, 177, 206], [85, 161, 246], [17, 169, 186], [89, 153, 242], [77, 157, 234], [9, 98, 118, 225], [13, 110, 114, 237], [21, 74, 134, 229], [33, 133, 166], [37, 113, 150], [45, 137, 182], [145, 22, 86, 253], [73, 149, 222], [53, 125, 178], [65, 66, 90, 221], [49, 109, 158], [57, 105, 162], [61, 93, 154], [101, 129, 230], [69, 141, 210], [97, 117, 214], [81, 121, 202], [18, 50, 122, 190], [38, 62, 94, 194], [34, 78, 126, 238], [42, 102, 106, 250], [46, 70, 82, 198]],
(0, 9): [[1, 37, 38], [5, 41, 46], [9, 53, 62], [13, 45, 58], [49, 2, 14, 65], [6, 10, 26, 42], [17, 33, 50], [21, 18, 22, 61], [25, 29, 54]],
(0, 10): [[1, 53, 54], [49, 6, 14, 69], [9, 41, 50], [5, 26, 30, 61], [13, 29, 42], [17, 45, 62], [21, 25, 46], [33, 37, 70], [2, 22, 34, 58], [10, 18, 38, 66]],
(0, 12): [[61, 2, 22, 85], [17, 57, 74], [13, 49, 62], [29, 53, 82], [25, 33, 58], [37, 41, 78], [21, 45, 66], [10, 30, 46, 86], [6, 26, 38, 70], [1, 34, 42, 77], [5, 14, 50, 69], [9, 18, 54, 81]],
(0, 14): [[1, 73, 74], [5, 57, 62], [9, 42, 46, 97], [81, 2, 18, 101], [13, 77, 90], [29, 69, 98], [17, 65, 82], [21, 45, 66], [25, 53, 78], [41, 14, 38, 93], [37, 49, 86], [33, 61, 94], [6, 30, 34, 70], [10, 22, 26, 58]],
(0, 16): [[9, 85, 94], [21, 81, 102], [1, 54, 58, 113], [5, 42, 62, 109], [29, 77, 106], [13, 30, 50, 93], [45, 69, 114], [17, 57, 74], [37, 41, 78], [33, 53, 86], [25, 65, 90], [73, 6, 26, 105], [49, 61, 110], [2, 34, 46, 82], [10, 22, 38, 70], [14, 18, 66, 98]],
(0, 21): [[1, 62, 70, 133], [5, 105, 110], [9, 113, 122], [13, 93, 106], [125, 2, 22, 149], [17, 121, 138], [117, 10, 14, 141], [21, 109, 130], [41, 101, 142], [49, 97, 146], [25, 38, 66, 129], [29, 85, 114], [69, 81, 150], [33, 46, 58, 137], [77, 26, 42, 145], [6, 34, 54, 94], [18, 30, 50, 98], [37, 65, 102], [53, 73, 126], [45, 89, 134], [57, 61, 118]],
(0, 25): [[1, 82, 90, 173], [5, 133, 138], [9, 97, 106], [13, 101, 114], [17, 93, 110], [21, 58, 86, 165], [25, 117, 142], [29, 54, 94, 177], [137, 2, 42, 181], [37, 129, 166], [33, 125, 158], [49, 121, 170], [113, 18, 38, 169], [73, 105, 178], [53, 109, 162], [57, 77, 134], [45, 85, 130], [69, 81, 150], [41, 61, 102], [65, 89, 154], [14, 34, 98, 146], [6, 50, 62, 118], [10, 46, 70, 126], [22, 74, 78, 174], [26, 30, 66, 122]],
(1, 1): [[3, 7, 10]],
(1, 3): [[2, 6, 10, 18], [3, 11, 14], [7, 15, 22]],
(1, 4): [[2, 6, 10, 18], [3, 23, 26], [7, 15, 22], [11, 19, 30]],
(1, 6): [[3, 39, 42], [7, 27, 34], [11, 19, 30], [15, 23, 38], [2, 6, 18, 26], [10, 14, 22, 46]],
(1, 8): [[3, 43, 46], [7, 22, 30, 59], [15, 35, 50], [19, 39, 58], [11, 27, 38], [23, 31, 54], [2, 6, 26, 34], [10, 14, 18, 42]],
(1, 13): [[3, 38, 42, 83], [7, 63, 70], [11, 55, 66], [75, 6, 10, 91], [15, 71, 86], [23, 67, 90], [19, 39, 58], [59, 2, 34, 95], [27, 35, 62], [31, 47, 78], [43, 51, 94], [14, 22, 46, 82], [18, 26, 30, 74]],
(1, 18): [[3, 50, 66, 119], [7, 83, 90], [11, 99, 110], [15, 71, 86], [19, 63, 82], [103, 10, 14, 127], [95, 2, 26, 123], [23, 46, 62, 131], [27, 91, 118], [31, 67, 98], [39, 55, 94], [51, 75, 126], [47, 59, 106], [35, 79, 114], [43, 87, 130], [6, 18, 54, 78], [22, 38, 42, 102], [30, 34, 58, 122]],
(1, 20): [[119, 6, 10, 135], [3, 115, 118], [27, 111, 138], [107, 2, 22, 131], [43, 103, 146], [11, 99, 110], [7, 95, 102], [87, 18, 34, 139], [31, 91, 122], [47, 83, 130], [79, 14, 30, 123], [35, 63, 98], [23, 71, 94], [51, 55, 106], [59, 67, 126], [39, 75, 114], [15, 62, 66, 143], [19, 50, 58, 127], [26, 46, 70, 142], [38, 42, 54, 134]]
}

assert len(R)==54 and {(t[0],t[1]) for t in R}=={(c,r) for c in range(2) for r in range(1,28)}
required=set()
for data in R:
    c,r,h=data[:3]
    assert h>=0
    a,u=row(data,0); b,v=row(data,1)
    assert all(0<=x<=y for x,y in zip(a,b)),data
    assert any(0<=x<=y for x,y in zip(u,v)),data
    for i in (2,3,8,100): row(data,i)
    required.update((c,r+27*i) for i in range(h))
assert set(F)==required|{(0,2)}
for (c,k),edges in F.items(): check(edges,k,c,T(k,c))
print("all",len(R),"rays,",len(F),"finite certificates;",sum(len(x) for x in F.values()),"finite edges")
```
