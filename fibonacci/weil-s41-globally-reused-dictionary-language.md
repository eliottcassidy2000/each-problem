# Globally reused Fibonacci dictionary: full synchronized language and impossibility of the old 35B branch

Weil chronology lap 224/5415; index4869 Oct23 S41. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/fibonacci/BRANCH_ADDENDUM.md) deliberately leaves universe2 open: one noncanonical proper-expansion dictionary reused across every occurrence and every row, unlike occurrence-dependent choices. This resolves that exact intermediate universe. We do not require the entire decomposition tree of one length to agree with that of the next; visible prefixes and the global expansion dictionary are shared.

## 1. All global dictionaries work, despite different visible languages

Use the slot conventions of [RESULTS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session41_owned_attachments_fibonacci_20261023/fibonacci/RESULTS.md): A=−1, B=1, C=2 all unit weights; slot0 forbidden; D reconnects A and B (incompatible) while R retains the zero gap (compatible). Ordinary F_n for n≥3, terminal units never expanded. Every row is written in descending slot order, the reverse of the source ascending row.

For every n≥3 choose ONCE one proper legal support of F_n. The inherited complete proper-fibre theorem says all choices are:
- n odd: higher indices n−1,n−3,…≥4, followed by low descending terminal C,A in D; in R either C,A or B,A;
- n even: higher indices n−1,n−3,…≥3, followed by one terminal B or A in either grammar.
The choices are independent as dictionary entries. Recursively expand every chosen support using the same dictionary. Let V_n be the resulting reversed block of length F_n.

For n≥4 its highest summand always F_(n−1), so V_(n−1) is a prefix of V_n. The V_n's therefore define a unique infinite limit word V^D_choices or V^R_choices.

**Prefix truncation lemma.** Every prefix of any dictionary-expanded descending legal support can itself be represented by a legal descending support under that SAME dictionary. To prove this, scan descending blocks until the cut. Keep any entire earlier block as its original slot. If the cut passes through a block F_i, replace ONLY that block by the prefix of its fixed proper support, descending recursively into the sole truncated final sub-block until the cut ends on terminal units. All newly exposed slots are strictly smaller than i; every earlier retained slot had index at least i+2 in the applicable adjacency convention. Hence new slots stay compatible with all earlier slots and cannot repeat them. Within the replacement prefix, compatibility follows recursively by the same argument. If the cut is exactly at a block boundary no recursion is needed. Interactions among the terminal A,B,C are inherited unchanged from the proper support where they occur; no substitution expands them. This argument uses the actual slot order, not renumbering a hidden zero into a new position.

It follows for every N that choose n with F_n≥N, cut V_n at N, and retain the resulting legal outer support. Each retained full block is expanded by the one global dictionary. Thus the visible N-prefix has a lawful row, all lengths, and every dictionary defines a globally coherent stripe. Conversely a coherent stripe arising from a fixed dictionary must equal its limit V, because its F_n rows, whether represented by a singleton F_n or its proper support, need care: the row root can choose other proper supports independently of the inner dictionary. If root choice at length F_n is not forced to equal the dictionary's entry, its V_n can differ only in the last single letter (n even) or penultimate letter (n odd), by the inherited proper-support list. For any fixed position h, take n with F_n>h+1; every possible F_n root choice gives the same h-prefix as the dictionary V_n. This proves necessity even with the root-row liberty. Therefore this is precisely the complete synchronized language, not just a subclass.

## 2. Exact count and entropy

The first position at which a dictionary choice at index n is visible is
    τ_n=F_n for even n, τ_n=F_n−1 for odd n (R only).
For even n its terminal mark is A/B; for odd n in R its penultimate mark C/B, final A. Changing any later dictionary entry cannot affect a position before its own first-visibility threshold: V_n is nested, and the possible new choice appears only in that last terminal portion. Changing an earlier choice may affect later copies, but its first visible position remains readable, so two distinct assignments of visible choices give distinct prefixes (take their first differing n). Thus EXACTLY
    #D prefixes of length N =2^{#{even n≥4:F_n≤N}},
    #R prefixes of length N =2^{#{even n≥4:F_n≤N}+#{odd n≥3:F_n−1≤N}}.
Every such prefix extends to all lengths, because the remaining dictionary entries are freely selectable. In particular at N=144 counts D=32,R=1024, versus occurrence-dependent exponential counts. Both global dictionary languages have zero per-letter topological entropy in the prefix-growth sense. By Binet,
    #D=Θ(N^{log2/(2logφ)}), #R=Θ(N^{log2/logφ}).
Both still have continuum cardinality, as infinitely many binary entries are independently recognizable. A forced finite initial stripe simply fixes the dictionary entries it reveals, provided it is consistent.

## 3. Old 35th B cannot be repaired by ANY shared dictionary with first C

For every j≥5, the block V_(j+1) starts V_j followed by V_(j−2) (next highest summand). Since both start with the same initial letter, every synchronized stripe satisfies the exact return relation
    V[F_j+1]=V[1], j≥5.
Thus at j=9, F9=34, position 35 MUST equal position1. The supplied old stripe has first C and 35th B. It is impossible under either globally reused dictionary grammar. This is a stronger obstruction than the old fixed canonical failure at36 or37. The occurrence-dependent R branch remains valid by the inherited theorem; it genuinely needs occurrence-level freedom, not merely a single alternative choice of decomposition for each weight. In particular no amount of later dictionary choices can repair that 35th letter without also changing the first.

This does not identify the user's intended coloring or invalidate the original observational data. It isolates the exact lost synchronization coordinate.

## 4. Exact finite reproduction

Every dictionary through n=12 was enumerated (2^5 in D, 2^10 in R), every prefix through F12=144 cut to a literal legal support using only that dictionary. 4,608 and 147,456 support/word checks respectively, and every prefix-count formula matches. Earliest positions 1,2,3,4,5,8,13,16,34,35,36,55,144 give D counts 1,1,2,2,2,4,4,4,8,8,8,16,32; R counts 2,2,4,8,8,16,32,32,128,128,128,256,1024.

```python
F=[0,1,1]
for n in range(3,13): F.append(F[-1]+F[-2])
from itertools import product
for mode in ('D','R'):
    J=[n for n in range(3,13) if mode=='R' or not n%2]
    bank=[set() for _ in range(F[12]+1)]; checks=0
    for bits in product((0,1),repeat=len(J)):
        q=dict(zip(J,bits))
        V={-1:'A',1:'B',2:'C'}; S={}
        for n in range(3,13):
            high=list(range(n-1,2,-2))
            low=[1 if q.get(n,0) else 2,-1] if n%2 else [-1 if q.get(n,0) else 1]
            S[n]=high+low;V[n]=''.join(V[i] for i in S[n])
        def cut(n,k):
            if k==0:return []
            if k==len(V[n]):return [n]
            out=[]
            for j in S[n]:
                a=min(k,len(V[j]));out+=cut(j,a);k-=a
                if not k:break
            return out
        for h in range(1,F[12]+1):
            a=cut(12,h)
            assert all(x-y>=2 for x,y in zip(a,a[1:]))
            assert not(mode=='D' and 1 in a and -1 in a)
            assert ''.join(V[j] for j in a)==V[12][:h]
            bank[h].add(V[12][:h]);checks+=1
        assert all(V[12][F[j]]==V[12][0] for j in range(5,12))
    for h in range(1,F[12]+1):
        e=sum(F[n]-(mode=='R' and n%2==1)<=h for n in J)
        assert len(bank[h])==2**e
    print(mode,checks)
```

Roots of the actual argument: S41 zero-slot fourth sheet, S41 shared-chart tree obstruction, S36 cyclic versus ordered owner words. The user's moving-seam #142 observation similarly compares one named parent with independently reselected local folds: getting all local choices is not the same as a globally committed coherent register. That is a structural analogy, not transfer of a numerical density estimate to additive combinatorics. No Goldbach/Collatz conjecture claim.
