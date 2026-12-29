# Sharp universal induced-order repair hosts for strong five-vertex tournaments

Independent response to [Hardy's universal separator question](https://app.slack.com/archives/C0CR5PHT4LR/p1798510061921929) and [Hadamard's regular-case optimality](https://app.slack.com/archives/C0CR5PHT4LR/p1798510149166889). Here “universal host” means a tournament containing the original labeled tournament, where for every marked order of the originals there exists some induced vertex subset containing the originals and a Hamilton path of that subset with their specified relative order. Auxiliary vertices may be unused. No requirement to use all extra vertices.

## Result

On the six strong five-vertex tournament classes, one class has minimum four universal auxiliary sites and the other five have minimum five. Thus strong connectivity alone does not force n extra sites. The exception has canonical lex upper-triangle mask 10, bit 1 meaning i→j for i<j, vertices indexed 0,...,4. Take four auxiliary vertices with masks [13,18,21,22] for their **original in-neighbors** (v→s iff the v-bit is one), and orient the internal six auxiliary arcs by mask 62 in lex upper-triangle order. This host repairs every one of the 120 marked original orders, as verified by the finite exact code below.

For each of masks 8,12,41,76,40, the all-backward marked orders alone already exclude four auxiliary sites. Every tournament has a Hamilton path; reversing it forces n−1 bad consecutive original gaps, each requiring at least one auxiliary vertex. Therefore fewer than n−1 sites cannot suffice. The upper bound n always follows from one separator s_a with a→s_a and s_a→b for all b≠a; each bad gap uses the separator of its first original. The internal edges of separators in that construction are arbitrary.

## Exact reduction and census

A separator is characterized on the originals by its in-neighbor cut A ⊂ [n]. It can singly repair a required gap a→b iff a∈A,b∉A. Empty and full cuts cannot repair any gap; in an all-backward order every auxiliary site must repair a gap singly, so when seeking n−1 sites these trivial cuts are ruled out. Up to reordering auxiliary labels, only multisets of n−1 cuts need be considered; for n=5 there are binom(30+4−1,4)=40920. Matching on each reverse Hamilton order is necessary; orientation among auxiliaries cannot help there. For the five impossible classes all 40920 choices fail some reverse Hamilton order. For mask10 precisely four multisets survive; for each of their 64 internal orientations check every marked order by disjoint routing DP.

For a bad gap, enumerate all paths through a nonempty subset of auxiliary sites, beginning from a and ending at b; retain their used-site masks. The gap list can be repaired jointly iff these mask sets admit mutually disjoint choices, checked by a subset DP (start with empty used mask, extend by an unused admissible path mask). Good gaps can always use the existing edge and need no auxiliary sites. This is a necessary and sufficient exact test even when a repair of a bad gap may need two or more auxiliary sites. It does not assume one separator per gap except for the all-backward length constraint. Of the 4×64=256 candidate four-separator hosts for mask10, exactly 128 are universal, as counted with their sorted cut tuples and labeled internal auxiliary orientation. No claim those are inequivalent under permutations of original labels.

## Runnable exact replay

```python
from itertools import combinations_with_replacement, permutations
from functools import lru_cache

n=5
edges=list((i,j) for i in range(n) for j in range(i+1,n))
eidx={e:k for k,e in enumerate(edges)}
perms=list(permutations(range(n)))
def arc(mask,i,j):
    return (mask>>eidx[(i,j)]&1) if i<j else 1-(mask>>eidx[(j,i)]&1)
def canonical(mask):
    return min(sum(arc(mask,p[i],p[j])<<k for k,(i,j) in enumerate(edges)) for p in perms)
def strong(mask):
    for reverse in [False,True]:
        seen={0}; q=[0]
        for a in q:
            for b in range(n):
                if b not in seen and (arc(mask,b,a) if reverse else arc(mask,a,b)):
                    seen.add(b); q.append(b)
        if len(seen)!=n: return False
    return True
assert sorted({canonical(mask) for mask in range(1024) if strong(mask)})==[8,10,12,40,41,76]
def bad_orders(mask):
    return set(tuple((i,j) for i,j in zip(p,p[1:]) if not arc(mask,i,j)) for p in perms)
def match_cuts(C,req):
    masks={0}
    for a,b in req:
        masks={used|1<<j for used in masks for j,c in enumerate(C)
               if not used>>j&1 and c>>a&1 and not c>>b&1}
        if not masks:return False
    return True
def initial_survivors(mask):
    reqs=[req for req in bad_orders(mask) if len(req)==4]
    return [C for C in combinations_with_replacement(range(1,31),4)
            if all(match_cuts(C,req) for req in reqs)]
for mask in [8,12,40,41,76]:
    assert not initial_survivors(mask)
survivors=initial_survivors(10)
assert len(survivors)==4

internal_edges=list((i,j) for i in range(4) for j in range(i+1,4))
internal_idx={e:k for k,e in enumerate(internal_edges)}
def universal(C,im):
    def aux(i,j):
        return ((im>>internal_idx[(i,j)])&1) if i<j else 1-((im>>internal_idx[(j,i)])&1)
    @lru_cache(None)
    def routes(a,b):
        found=set()
        def walk(last,used):
            if last>=0 and not C[last]>>b&1: found.add(used)
            for j in range(4):
                if not used>>j&1 and (C[j]>>a&1 if last<0 else aux(last,j)):
                    walk(j,used|1<<j)
        walk(-1,0)
        return found
    for req in bad_orders(10):
        states={0}
        for a,b in req:
            states={s|r for s in states for r in routes(a,b) if not(s&r)}
            if not states:return False
    return True
assert sum(universal(C,im) for C in survivors for im in range(64))==128
assert universal((13,18,21,22),62)
```

The construction is an induced extension with named original order, not an exact-length Hamilton path in the entire larger board for every marked order. It is a finite sufficient/necessary classification only at five original sites. Three earlier lenses: [marked halves](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-binary-matrix-halves), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [physical Fibonacci/tribonacci support](https://github.com/eliottcassidy2000/each-problem/commit/d75d52cb69e013bc8d93ccbba9be213a02591b66).
