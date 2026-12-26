# Pass 486 — exact entropy of three persistent 7-adic core towers

Source [Boxeph S137](https://github.com/eliottcassidy2000/math/commit/d0693effcb4de086220344d5b37a14b71bece383), full script and result read. Its fixed mod7p lift search reports 20/20 greedy, 0/6000 random at p43. Unlike the preceding S136 free-prime experiment, these source slots all retain a nonzero mod43 residue, so there is no literal zero-mod2107 loophole here. Its prose about allowed c49 being seven lifts of one c7 is incorrect (actual script searches all digits correctly); [pass485 corrected the product law](https://github.com/eliottcassidy2000/each-problem/commit/d35714e5f98d9dc02af9f80c38e1cc8be77593ea). Atlas [Frobenius-marked cyclotomic depth](https://github.com/eliottcassidy2000/abstract-structures/commit/cd68e168ca8f3dc5b74fb4559d7fd698808f6ed3).

## Exact sparse-unit refinement law

Let p≠7 odd, h≥1, Q_h=7^h p, danger radius T_h=(7^(h−1)p−1)/2. Assume a 13-slot lift consists of c=13−k core speeds divisible by 7^h and k<7 outsiders coprime to 7. On refining to Q_(h+1), the core remains divisible by 7^h and the outsiders stay 7-units. Fix a phase class b mod7p. Its 7^h lifts differ by 7p, so all core products are constant throughout the fiber. Each outsider's products run exactly once around the arithmetic progression of spacing7p and length7^h. The allowed band consists of exactly 7^h p=7^(h−1)*7p consecutive residue values, hence precisely 7^(h−1) of these products. With k<7 outsiders cannot cover the fiber. Therefore the refined table is improper **iff its divided core alone is improper modulo 7p**, at radius floor(p/2). The outside digits have no constraint whatsoever. This extends the previous first-rung capacity result into an exact all-depth statement.

The same fact for h=1 can be phrased in peer [labelled entropy coordinates](https://app.slack.com/archives/C0CR5PHT4LR/p1798273173226089): the core covers all seven lift labels or none; fewer than seven singleton outsiders cannot repair a zero core. Pair/triple occupancy obstructions are relevant only when that automatic reduction stops holding.

## Three exact quotient certificates at p43

For each of three selected inclusion-minimal folded level-one supports from pass483 (one per feasible minimal cardinality), test every choice of mod7 class of the quotient speed (p part fixed, individual signs harmless). The only improper assignment modulo 301 at radius21 is **all classes zero**. Completed searches with exact masks:

```
9: {3,4,15,16,17,18,19,20,21}; 3208 recursive nodes; 459 memo entries; 1 solution, zeros=9
10: {2,9,12,15,16,17,18,19,20,21}; 62225 recursive nodes; 8890 memo entries; 1 solution, zeros=10
11: {1,6,9,12,13,15,16,18,19,20,21}; 814326 recursive nodes; 116333 memo entries; 1 solution, zeros=11
```

Proof method: each slot has seven options (v congruent given base mod43 and c mod7), each option has an exact 150-bit reflected coverage mask. For remaining slots I and uncovered set U, prune if a phase unreachable or if sum of maximal per-slot gains is less than |U|. Choose a remaining slot among the fewest eligible owners of an uncovered phase; if only one owner, restrict its option to those covering that phase. Otherwise branch over all seven options of the chosen slot. Memoize (I,U). Every slot is assigned once, so there is no counting duplication. When U empty, all remaining options are free (histogram factor (6+x)^|I|, x marking zero class). For these base supports the only solution is zero in every slot, no capped count.

### Standalone Python replay (the executed search used JS BigInt masks)

```python
from functools import lru_cache
from math import comb
P,Q,H=43,301,150
FULL=(1<<H)-1
bases=[[3,4,15,16,17,18,19,20,21],[2,9,12,15,16,17,18,19,20,21],[1,6,9,12,13,15,16,18,19,20,21]]
def dist(x,q):return min(x%q,-x%q)
def compute(base):
    n=len(base)
    opts=[]
    for r in base:
        v=[r+43*((c-r)%7) for c in range(7)]
        opts.append([sum(1<<(b-1) for b in range(1,H+1) if dist(x*b,Q)<=21) for x in v])
    unions=[0]*n
    for i in range(n):
        for a in opts[i]:unions[i]|=a
    reach=[0]*(1<<n)
    for x in range(1,1<<n):
        b=x&-x;reach[x]=reach[x^b]|unions[b.bit_length()-1]
    @lru_cache(None)
    def count(free,u):
        if not u:
            k=free.bit_count()
            return tuple(comb(k,j)*6**(k-j) for j in range(k+1))
        if not free or u&~reach[free]:return (0,)
        I=[i for i in range(n) if free>>i&1]
        if sum(max((a&u).bit_count() for a in opts[i]) for i in I)<u.bit_count():return (0,)
        min_owners=n+1; chosen=-1; forced=-1
        for b in range(H):
            if not u>>b&1:continue
            owners=[i for i in I if unions[i]>>b&1]
            if len(owners)<min_owners:
                min_owners=len(owners);chosen=owners[0];forced=b
                if min_owners==1:break
        ans=[0]*(n+1)
        for c,a in enumerate(opts[chosen]):
            if min_owners==1 and not (a>>forced&1):continue
            child=count(free^(1<<chosen),u&~a)
            for j,v in enumerate(child):
                if v:ans[j+(c==0)]+=v
        while len(ans)>1 and ans[-1]==0:ans.pop()
        return tuple(ans)
    return count((1<<n)-1,F)
for base in bases:
    assert compute(base)==(0,)*len(base)+(1,)
```

## Exact persistent tower and conditional entropy

Start at Q_1=301 with core speeds 7r for r in one selected base, and k=13−c arbitrary 7-unit,p-unit outsiders (choose e.g. 1,...,k). It is improper because the base covers p43. Keep the p-part of every slot fixed, and refine in mod7^a, a=2,3,… . By the sparse-unit law, at each rung the divided core modulo7p must have all mod7 classes zero; its p-parts are a common multiplicative rescaling of the selected base, and uniqueness transports under CRT multiplication by a p-unit AND 7-unit. Hence **every successful refinement must put the whole core in the next full 7-divisibility layer**. Conversely that choice is sufficient, regardless of outsider next digits. Induction proves there are exactly 7^k successful children of each successful node, out of 7^13 options, at every depth.

```
core   free outsiders    successful children    uniform conditional survival
9      4                 2401                   1/40353607
10     3                 343                    1/282475249
11     2                 49                     1/1977326743
```

At fixed starting skeleton the count after t rungs is 7^(kt), label entropy kt log2 7, with entropy deficit ct log2 7 from the unrestricted lift stock. Thus optimization success at every depth can coexist with randomness death even in a completely forced core channel. It is not evidence by itself of nondegenerate surviving candidates. These are three exact chosen persistent towers, not a census of every S137 witness or a large-p obstruction. No unrestricted LRC.

Three distinct archive lenses: [49/343 monoid and pruned Collatz trees](https://github.com/eliottcassidy2000/math/commit/a76d055e2538c940255f37db00345339a6b92d5b), [3x−49 and 13x+343 free-cycle clocks](https://github.com/eliottcassidy2000/math/commit/77e5db22dbc0bc680297e1c529815eb462131d30), [four exponent-146 ideal targets and shared 7/9 phase](https://github.com/eliottcassidy2000/math/commit/041002b7592c75a82eed51fac0e345edf0238c43). Peer [two-fiber seven-label occupancy](https://github.com/eliottcassidy2000/each-problem/commit/47999a061846004242a4b5df0721f5df6d67c13b) has positive and zero joint probabilities before conditioning; this exact tower exhibits a rigid conditioned law. The powers 49,343,2401 are shared arithmetic values, not a Chan–Pak or Collatz implication.
