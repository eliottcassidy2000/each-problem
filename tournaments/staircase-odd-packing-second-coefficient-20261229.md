# Staircase odd-cycle packs: exact second coefficient, all orders

Use the all-zero staircase T_k of the [leading-coefficient proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/7acd551a2cd8466019c172ad2b529203ab3af5c4). In the ranking H_0,...,H_(k-1),L_0,...,L_(k-1), precisely the same-index returns L_i -> H_i go backward. Let N(k,d) count packs of (2k-d)/3 vertex-disjoint odd cycles (zero for invalid arguments). Then

    N(k,d) = k! [z^k y^d] exp(sum_{j=0}^5 y^j P_j(z)),  d <= 5,

with the following integer table: each (s, count) means a contribution count*z^s/s! to P_j.

| j | (s,count) |
|---|---|
| 0 | (3,1) |
| 1 | (2,2) |
| 2 | (1,1), (4,8), (7,36) |
| 3 | (3,6), (6,42) |
| 4 | (5,87), (8,2160), (11,28800) |
| 5 | (4,32), (7,1890), (10,29250) |

Thus the second coefficient is obtained at d=3+(2k mod 3). In particular at k divisible by 3 the ordinary z-EGF is exp(z^3/6)*(2z^3+(67/120)z^6+z^9/140); neither two pentagons nor a heptagon can appear in this residue case. For k=2,...,12 the second coefficient is 1,12,68,317,642,14938,32912,46440,2535090,4247740,5023920. Independent physical-subset recurrence compared both top coefficients for every k=2,...,9.

## Why the finite component calculation gives the all-order answer

Keep index labels, and put all indices used by one cycle in the same component. Two cycles join exactly when they use opposite endpoints at a shared index. Return pairs belong wholly to one cycle. A triangle has one return pair and one spare site; therefore it can attach to at most one other cycle, never mediate between two. Components without long cycles are the isolated unused index, the pair supporting a triangle with two choices, and the triple supporting two triangles with one choice. The defect is additive, with one charge per unused site and length-3 per cycle.

For a component with r cycles of lengths >=5 and total length L, let t be their return count and b the number of indices whose two endpoints are both used as spares by those long cycles. Then t>=r and b>=r-1 by connectivity. They occupy L-t-b indices and leave at most L-2t-2b complementary sites for attached triangles. Each attached triangle adds precisely one index. Hence s <= 2L-3t-3b <= 2(L-3r)+3. In particular every fixed defect has a finite component table. For d<=5 only one 5, one 7, or two 5s can appear, and s<=11. Since the type of a component depends only on its ordered indices, assigning arbitrary disjoint actual labels gives the ordinary labeled-set exponential formula.

## Exact finite replay (Python)

The auxiliary counts are broken out as (index size: defect,count), with omitted entries zero:

- One 5: 3:(3,6); 4:(2,8),(5,4); 5:(4,20); 6:(3,42); 7:(2,36).
- One 7: 4:(5,28); 5:(4,46); 7:(5,1148); 8:(4,1072); 10:(5,2490); 11:(4,2190).
- Two 5s in the same component: 5:(4,21); 7:(5,742); 8:(4,1088); 10:(5,26760); 11:(4,26610).

Enumerating closed simple cycles with a unique least start is essential; cycle masks carry multiplicity. For two pentagons require disjoint site masks and intersecting index masks. In their union, an unused index must provide one return pair to an attached triangle. Its spare is H_j with j>i or L_j with j<i, unused but complementary to a long-cycle site. Count injective choices of spares for these named indices; all unassigned free sites contribute to defect.

```python
from collections import Counter
from itertools import combinations
from functools import lru_cache

def component_table(s):
    allidx = (1 << s) - 1
    n = 2*s
    def arc(i,j):
        return (j != i+s) if i < j else (i == j+s)
    def cycles(length):
        out = Counter()
        def visit(start,end,mask,k):
            if k == length:
                if arc(end,start): out[mask] += 1
                return
            for j in range(start+1,n):
                if not (mask >> j & 1) and arc(end,j):
                    visit(start,j,mask | 1<<j,k+1)
        for i in range(n): visit(i,i,1<<i,1)
        return out
    def idx(mask):
        return (mask & allidx) | (mask >> s)
    out = Counter()
    def add(mask,r,label,weight):
        h,l = mask & allidx,mask >> s
        rest = [i for i in range(s) if not (idx(mask) >> i & 1)]
        d = 2*s-3*(r+len(rest))
        if not 2 <= d <= 5: return
        seats = [((l & ~h) & ~((1<<i)-1)) |
                 ((h & ~l) & ((1<<i)-1)) for i in rest]
        @lru_cache(None)
        def assign(i,used):
            if i == len(seats): return 1
            bits = seats[i] & ~used
            total = 0
            while bits:
                b = bits & -bits
                total += assign(i+1,used|b)
                bits ^= b
            return total
        out[label,d] += weight*assign(0,0)
    five = cycles(5)
    for m,w in five.items(): add(m,1,'5',w)
    for m,w in cycles(7).items(): add(m,1,'7',w)
    for (m,w),(u,v) in combinations(five.items(),2):
        if not (m&u) and idx(m)&idx(u): add(m|u,2,'5+5',w*v)
    return +out

for s in range(3,12): print(s, component_table(s))
```

Independent coefficient check: take the least available site and either leave it unused or remove the support of a named cycle through it, weighted by its multiplicity, decrementing the remaining cycle count in the latter case. For d<=5 no length above 7 can contribute. This coefficient does not settle the unrestricted Hamilton path extremum.

Connections: the archived [anti-palindromic staircase endpoint](https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e) switches the two spare inequalities; [Jacobsthal path versus cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) distinguishes enforcing the seam from closing it, here the shared index for two pentagons; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests a change of grading, here the exact unused-site/length defect rather than a shift of x. The [peer's three binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) uses a shared physical vertex, whereas here a joint shares an index but not a site.
