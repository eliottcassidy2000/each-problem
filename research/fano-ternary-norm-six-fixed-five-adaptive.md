# The full ternary Fano norm bank: six fixed reads, five adaptive

Use the [21 physical two-bin norm tests](https://github.com/eliottcassidy2000/math/commit/fd9a48f200031d80fb87d0c3011079d53e52176d), retaining the full squared norm \(0,4,8\) rather than pass/fail. The target here is to recover **every incoherent sign assignment modulo global converse**, and to report one common coherent outcome otherwise. These norms are flat on the coherent assignments, so they cannot decode coherent orientation, unlike mixed associators.

**Two labels per test.** Index line flips \(f_n\) by the nonzero normal \(n\in\mathbb F_2^3\). The coherence syndrome is \(s=\sum_n f_n n\). Two tables of equal syndrome differ by a gauge word \(f_n\mapsto f_n+c+n\cdot g\); modulo converse (the constant \(c\)) the fiber has eight words. A test with fixed \(p\) reads 4 iff \(s\cdot p=0\). Otherwise it reads 0 or 8. In either of the two output coordinates the paired products occupy two distinct normals \(n_1,n_2\) both satisfying \(n\cdot p=1\). The gauge changes their relative sign by \((n_1+n_2)\cdot g\). The sum \(q=n_1+n_2\) is the same for the other output coordinate because the four normals fill the affine plane \(n\cdot p=1\). Thus in the failing cosets 0 versus 8 reads one affine \(q\)-bit. The three physical tests at each \(p\) have the three distinct nonzero \(q\) in \(p^\perp\). The explicit label table below verifies this directly.

**Noiseless optimum.** In a fixed bank, every one of the seven nonzero syndromes needs at least three responding bits (the responding \(q\)'s must span). A test responds for exactly four syndromes, so at least six are necessary. Six suffice, for example the following \((p,q)\) labels: \((1,6),(2,5),(3,3),(4,1),(5,2),(6,7)\). For each syndrome the responding \(q\)'s span by the displayed finite check.

Adaptively first read three independent \(p\)'s to know the syndrome. If it is nonzero, at least one has responded; add at most two independent responding \(q\)'s to recover the fiber. Such extensions exist because the four active \(p\)'s supply more than one distinct plane \(p^\perp\). Five reads are necessary: after the first test the 4 branch has 25 possibilities (one coherent plus three fibers of size eight). A second test using the same \(p\) is constant there, leaving 25 possibilities for at most two ternary reads. An independent second \(p\) still leaves a 4 branch with the coherent outcome and one full nonzero fiber. Any third test either leaves this branch intact or splits it into branches of sizes 1, 4 and 4. One remaining ternary read cannot resolve it.

**Fixed banks with errors.** Two incoherent classes with common syndrome \(s\) and gauge difference \(g\ne0\) are separated on exactly those labels with \(s\cdot p=g\cdot q=1\). Different syndromes are separated on every tested label with \((s+s')\cdot p=1\), which already has size at least the worst common-syndrome separation. This also covers coherent versus incoherent. The full distance is six: for each active \(p\) there are two separating \(q\)'s unless \(g=p\), in which case there are none. Exact enumeration below gives optimal fixed sizes 6, 13, 20 for zero, one and two arbitrary ternary answer errors, respectively; three errors are impossible. There are 56, 546 and 21 optimum banks.

~~~python
from itertools import combinations
L = [(1,2,3),(1,4,5),(1,6,7),(2,4,6),(2,5,7),(3,4,7),(3,5,6)]
dot = lambda x,y: (x&y).bit_count()%2
normal = {l:next(n for n in range(1,8) if not any(dot(n,a) for a in l)) for l in L}
nrm = {(a,b):normal[next(l for l in L if a in l and b in l)]
       for a in range(1,8) for b in range(1,8) if a!=b}
labels = []
for p in range(1,8):
    pairs=[(a,a^p) for a in range(1,8) if a<a^p]
    qs=[]
    for (a,b),(c,d) in combinations(pairs,2):
        q=nrm[a,c]^nrm[b,d]
        assert q==nrm[a,d]^nrm[b,c]
        qs.append(q)
        labels.append((p,q))
    assert sorted(qs)==[q for q in range(1,8) if not dot(p,q)]
masks=[sum(1<<i for i,(p,q) in enumerate(labels) if dot(s,p) and dot(g,q))
       for s in range(1,8) for g in range(1,8)]
assert min(m.bit_count() for m in masks)==6
six=sum(1<<labels.index(x) for x in [(1,6),(2,5),(3,3),(4,1),(5,2),(6,7)])
assert min((m&six).bit_count() for m in masks)>=1
for d,answer,nanswer in [(1,6,56),(3,13,546),(5,20,21)]:
    best,count=22,0
    for b in range(1<<21):
        k=b.bit_count()
        if k>best or 16*k<49*d: continue
        if all((b&m).bit_count()>=d for m in masks):
            if k<best: best,count=k,0
            count+=1
    assert (best,count)==(answer,nanswer)
~~~

The scope is this literal norm bank. It uses no associator identity on an incoherent table and asserts no universal optimum among other physical probes.
