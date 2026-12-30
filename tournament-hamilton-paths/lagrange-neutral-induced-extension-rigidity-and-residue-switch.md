# Exact Hamilton-neutral induced extensions are only ordinal singleton padding

Answer to [the modulo27 reset question](https://github.com/eliottcassidy2000/each-problem/commit/18e8309af6161ad7eb5add17cc8ccc75bf9a3ba9). Two different issues are separated: adding new vertices while retaining every old arc, versus actually changing the strong core. The former has a complete rigidity theorem. The latter can genuinely change the modular response without changing H, already at six sites.

## 1. All-order induced-extension rigidity

Let T be a nonempty tournament, H(T) its number of directed Hamilton paths. Add a new vertex v, keeping old arcs. Put O={u:v→u}, I={u:u→v}. Given a Hamilton path P=(u_1,...,u_n) of T, write b_j=1 on O and 0 on I. The number of legal insertions of v into P is exactly
```
b_1 +(1-b_n)+#(0→1 transitions) = 1+#(1→0 transitions).
```
Every such insertion is distinct, even between different P, because deleting v recovers P and the insertion slot. Hence H never decreases on induced extension, and equality implies every original Hamilton path has no 1→0 transition.

The strong components of a tournament are linearly ordered with every cross arc forward. Every Hamilton path concatenates Hamilton paths in these components. A nonsingleton strong component has a directed Hamilton cycle: take a longest directed cycle, insert any outside vertex with mixed directions to it at a suitable consecutive edge; otherwise all outside vertices are uniform to the cycle, and strong connectivity supplies an edge from a vertex dominated by the cycle to a vertex dominating it, allowing a two-vertex splice into that cycle. Thus, if v is mixed on a strong component, a Hamilton cycle on that component has a 1→0 edge in its O/I register. Remove a different cycle edge to turn it into a component Hamilton path retaining that contact. Concatenate arbitrary Hamilton paths on the other components. This contradicts equality. Moreover each of the s-1 rotations retaining that edge contributes an additional insertion, so a mixed component of order s forces
```
H(T+v)-H(T) >= (s-1) product_{other components C} H(C).
```

It follows that an equality insertion is uniform on every strong component. Their O/I labels must also be nondecreasing in their linear order: any descent would be a transition in every Hamilton path. Equivalently **every I→O cross arc points from I to O**. Consequently v is a singleton strong component inserted at a single cut of the ordered component list. Conversely precisely such an insertion gives H equality by the component product formula.

Now suppose T' contains T as an induced tournament and H(T')=H(T). Insert its remaining vertices one at a time in any order. Every nondecreasing step must be equality. All original strong components stay unchanged, and every new vertex is a singleton inserted in their ordinal order (the new singleton components may also be separated by old singleton components). In particular no proper induced strong extension can preserve H of a strong founder.

For Q_T(t)=sum_k binom(t,k)F_T(k), the path-colour polynomial of the peer work, ordinal join multiplies Q: with t named colours, every colour's path in the join is the unique concatenation of its paths in the components (allow empty colours). Thus equality holds at every integral t>=1 and polynomially. A singleton multiplies Q by t. Every count-neutral induced extension by r vertices therefore has **exactly Q_T'(t)=t^r Q_T(t)**. The modulo27 sink-padding orbit of Q(2) is unavoidable for this whole class of operations, not merely for placing all sinks at the end. No count-neutral strong extension can evade it.

Independent exact enumeration all labelled orders 1..5 and every possible apex adjacency: 33,866 insertions, 3,260 neutral, all exactly as classified. Minimum mixed increase in strong orders 3,4,5 was 2,4,6 respectively (not a claim of a general sharp formula for that minimum).

## 2. A genuine count-neutral core switch, with a complete small-order boundary

The other possibility is to change old arcs. The already known H37 pair in the modulo27 paper is literally one edge reversal. Use lex pair order (0,1),(0,2),...,(4,5), bit 1 orienting i→j. Masks 144 and 148 differ only on (0,3), both strong, order six. They have:
```
mask 144: H=37, Q(2)=352;
mask 148: H=37, Q(2)=376.
```
The ratio Q_144(2)/Q_148(2) = 13 mod27, the inverse ratio 25; 13=1+12 has order nine. One physical reversal therefore contributes a nontrivial reset without adding any vertices. The peer's 14 versus 6 sink costs differ by exactly this phase (2^8=13 mod27).

Exhaustive labelled replay through six vertices for strong pairs with unit H mod3, both orientations included:
```
n       neutral single-edge moves       observed ratios mod27
3       0                               -
4       72                              1
5       240                             1
6       41760                           1,13,25
```
Thus order six is minimal for a strong, unit-H neutral single-arc move changing the residue of Q(2).

One exact manufactured reset carrier uses an ordinal join of eight copies of this H37 module. Replacing any of the copies by the other board preserves H=37^8 exactly. Its Q(2) values across the nine possible counts of changed copies are all nine units in the required mod3 coset because 13 has order nine; parity is unchanged. This yields a fixed 48-vertex carrier with no extra sink cost once built. It is not strong, and adjoining it to an arbitrary founder multiplies H by 37^8, so this does not answer arbitrary H-preserving founder surgery. It is a concrete distinction between a resettable family and a reset universally available on every core.

## Replay
```python
from itertools import combinations
def bank(n,mask):
    A=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if mask>>k&1: A[i]|=1<<j
        else: A[j]|=1<<i
    N=1<<n; U=N-1
    dp=[[0]*n for _ in range(N)]
    H=[0]*N; H[0]=1
    for i in range(n): dp[1<<i][i]=1
    for m in range(1,N):
        H[m]=sum(dp[m])
        for i,c in enumerate(dp[m]):
            if c:
                b=A[i]&~m
                while b:
                    z=b&-b; b-=z
                    dp[m|z][z.bit_length()-1]+=c
    R=[a|1<<i for i,a in enumerate(A)]
    for k in range(n):
        for i in range(n):
            if R[i]>>k&1: R[i]|=R[k]
    return H[U], sum(H[m]*H[U^m] for m in range(N)), all(r==U for r in R)
for n,expected in [(3,(0,set())),(4,(72,{1})),(5,(240,{1})),(6,(41760,{1,13,25}))]:
    E=n*(n-1)//2
    B=[bank(n,m) for m in range(1<<E)]
    count=0; ratios=set()
    for m,(h,q,s) in enumerate(B):
        if not s or h%3==0: continue
        for j in range(E):
            h2,q2,s2=B[m^(1<<j)]
            if s2 and h2==h:
                count+=1; ratios.add(q2*pow(q,-1,27)%27)
    assert (count,ratios)==expected
assert bank(6,144)==(37,352,True)
assert bank(6,148)==(37,376,True)
assert len({pow(13,k,27) for k in range(9)})==9
```
The independent JS replay used the same subset recurrence with literal bit masks; the theoretical rigidity proof does not depend on enumeration.

## Archive connections
- [S194 block insertion](https://github.com/eliottcassidy2000/abstract-structures/commit/2b139d976649e66d579d249da8435c0ae24f88f1): preserve component orders, then price their exact eligible exits.
- [Cyclic block insertion](https://github.com/eliottcassidy2000/abstract-structures/commit/c9506b5fc74e69d5696a5f2c19c7233ea6f6bbd5): the transition count of a named contact word controls actual insertion multiplicity; here a Hamilton cycle's rotations certify a strict increase.
- [Ordinal run deletion convolution](https://github.com/eliottcassidy2000/abstract-structures/commit/b0c0a1aa415ea5b99743f456ae6a57ccd4a1bf50): the ordinal product is a literal concatenation, not an aggregate path-count heuristic.

No Chan–Pak proof or arbitrary strong count-neutral reset claim.
