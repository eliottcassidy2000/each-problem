# S304: a uniform four-step ceiling for nested one-apex negative ternary moves

[Archive S304](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/README.md) rules out one active-spine insertion for H' = 3H−2 and notes the gap when a newborn is inserted farther into inactive padding. It also proves a true physical three-digit fork that may change architecture. We close the padding gap and obtain an all-allowable-insertion-count finite ceiling in the nested one-apex transitive-spine language.

## 1. All inactive padding is covered

Use the source's weighted inversion word w for the apex over a transitive spine. Let its nontrivial active portion start 1 and end 0, length L≥2. Put S=H−1>0, equal to the sum of weights W(j−i) for 1→0 inversions, with W(1)=2 and W(d)=2^(d−1) for d≥2. All weights are even, so S is even. Source S304 shows a single insertion in or immediately adjacent to the active span cannot yield S'=3S. Reverse-complement interchanges the two bit types, so it remains to insert a new 1 into the leading inactive zeros, separated from the old active first 1 by g≥1 zeros. Inserting a 1 into inactive trailing ones cannot change any inversion.

Index the original active word w_0,...,w_(L−1) with w_0=1. Let

    Z=Σ_{j:w_j=0} 2^j.

Then Z is even and Z≥2^(L−1), because w_(L−1)=0. Old inversions are unchanged. The newly inserted 1 sees its g intervening zeros at total weight W(1)+...+W(g)=2^g. Its inversions into the old active word contribute exactly 2^g Z (all their distances are ≥2). Thus

    S'−S = 2^g(1+Z).

For a negative digit S'=3S, this would require S=2^(g−1)(1+Z). At g=1 the right side is odd, contradiction. At g≥2 it is ≥2(1+Z)>2^L. But the source's all-pairs bound S<2^L holds at every active width (also at L=2 directly). Contradiction. Reversing/complementing proves the corresponding result for a newborn 0 in trailing inactive ones.

Hence **no single spine insertion anywhere** gives 3H−2 at any nontrivial active word, including arbitrary dormant padding. This is not a no-go for births that change the transitive deletion core: S304's one-selective-newborn negative family expressly escapes that language.

## 2. Any number of insertions: at most four consecutive negative digits

Allow each stage to insert an arbitrary finite number of spine vertices, anywhere, without changing directions of old arcs or changing the marked apex; keep the deletion spine transitive. There can be arbitrarily many inactive new padding positions. All old active vertices remain inside the new active interval. If the final active interval had zero newborns, all insertions would be inactive and the count unchanged. If exactly one newborn were active, removing every other newborn (outside the new active interval) would leave the same count and a single-insertion negative move, already impossible. Thus each negative digit increases active width by at least two.

The exact upper/lower bounds are

    2^(L−2) ≤ S < 2^L       (L≥2; L=2 separately immediate).

Consequently for a negative step the width rise cannot exceed 3, since L'≥L+4 would imply S'≥4·2^L>3S. Every negative step therefore has width rise 2 or 3, independent of how many inactive insertions are made. If there are t consecutive negative steps and j of them have rise3, then

    2^(L_0+2t+j−2) ≤ S_t = 3^t S_0 < 3^t 2^L_0,

so

    2^j (4/3)^t < 4.

In particular **t≤4**. For t≥3 every step must rise exactly2; at t=2 at most one can rise3. This proves a uniform bound independent of starting height and dormant padding or number of insertions chosen. It rules out *five successive zero ternary digits in (H−1)/2* under the nested one-apex insertion language. We do not claim four is attainable. Actual two-step witness with the same apex is

    1100 → 101010 → 10010110   (H: 11 → 31 → 91),

where each smaller word is a subsequence of the next and all directions among old vertices therefore survive. This shows the universal maximum is at least two. A finite search of all initial widths through16, allowing every two-active-insertion word, found no three-step chain; it does not rule out larger widths.

The new result strengthens the previous asymptotic obstruction to repeated two-insertion or periodic-width moves: arbitrary variable-length insertion, with dormant columns revived as needed, still cannot renew a negative rail indefinitely.

## 3. Mixed digit bound

For stages H→3H−2, 3H, 3H+2, the corresponding S→3S+c with c∈{0,2,4}. Any nontrivial digit increases S and requires an active newborn, so width rises at least one; negative stages rise at least two. Starting from S_0>0, after t digits S_t≤3^t(S_0+2)−2. If z of them are negative (not necessarily consecutive), then L_t≥L_0+t+z and

    z ≤ t(log₂3−1) + log₂((S_0+2)/2^(L_0−2)).

This is a uniform first-hit necessary discrepancy bound for every prefix of a nested mixed-digit trajectory, and the sharper four-step local fence applies to each negative run even after positive/zero moves. No claim that the bound suffices for physical entry. The shift rule is acting on the actual geometry, not merely on residues.

## 4. Exact control

The formula for padding insertion and two-step physical example are checked independently here.

```python
def s(w):
    x=b=h=0
    for a in map(int,w):
        if not a:h+=x+b
        x=2*x+a;b=a
    return h
def is_subseq(a,b):
    it=iter(b)
    return all(any(x==c for x in it) for c in a)
checks=0
for L in range(2,12):
    for k in range(1<<(L-2)):
        w='1'+(format(k,'0%db'%(L-2)) if L>2 else '')+'0'
        Z=sum(1<<j for j,c in enumerate(w) if c=='0')
        for g in range(1,7):
            assert s('1'+'0'*g+w)-s(w)==2**g*(1+Z)
            assert s('1'+'0'*g+w)!=3*s(w)
            checks+=1
assert checks==6138
chain=['1100','101010','10010110']
assert [s(w)+1 for w in chain]==[11,31,91]
assert all(is_subseq(x,y) for x,y in zip(chain,chain[1:]))
```

The padding test uses actual ordered words; the analytic proof treats every g and L. The finite three-step search used only width rises2 (the theorem proves that any three-step chain must do so), recursively inserted two arbitrary bits, trimmed and retained active children only if s'=3s, and rejected any root violating the width-ratio bound. No all-width sharpness conclusion follows.

## Retrieval and proof direction

* S302 weighted inversion / adjacent carries: the newly awakened zeros give an exact dyadic product 2^g(1+Z), whose odd factor blocks the g=1 candidate. The lower and upper endpoint bounds give the finite resource price against a factor3 target.
* S303 fixed eligible pair normal form: those exact ×3 births need a genuinely changed deletion core, unlike this negative digit. No amount of inactive padding produces a new physical mode.
* S296 pure dyadic many-mode atlas obstruction: the four-step fence is a stronger local insertion-language statement, not dependent on a fixed finite chart or an S-unit theorem.
* The older first-crossing Gilbreath Young boundary and Zeckendorf Ferrers diagonal carry: revival of a dormant position is explicitly priced rather than ignored. This is an exact analogy of preserved ancestral words, not evidence that prime gaps satisfy the same bound.
* In the ongoing ternary fork discussion, S304's selective −2 birth demonstrates a real escape; the next work must search for repeatable variation of the deletion core rather than adding more dormant spine space.

Unrestricted Chan–Pak, both one-sign Collatz problems and a common renewable state are still open.
