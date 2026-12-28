# C081: exact complement-line seam gluing and universal two-plus factorization

Read receipt: lines 40001–40500 of conversation SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source gives the marked-spine overlapping-window recursion, line quotient by full complement, and a concrete double-plus model of the square-sum forest. Here are exact line-level descent, blue-completion counts, and a general finite presheaf construction. None identifies the physical metagraph quotient with a sheaf of unmarked tournament isomorphism classes, or proves Chan–Pak.

## General line-window gluing
Let M be the named free chord positions of a fixed Hamilton spine, m=|M|>=1. A global line is t∈F2^M modulo the all-ones vector. A window W⊂M supplies its local line t|W modulo complement. Assume every window nonempty. Form the chord-contact graph Γ with vertices M and an edge between every two positions occurring in one window (an isolated vertex is retained even when unobserved).

The joint local-line map has kernel dimension c(Γ)−1 and rank m−c(Γ): its differences are precisely the masks constant on every window, equivalently on each component of Γ, modulo the global constant. Every compatible deck therefore has exactly 2^(c(Γ)−1) global lifts. Minimum additional named binary pair comparisons to reconstruct a lift is exactly c(Γ)−1 (a tree joining the components suffices, cardinality forces the lower bound).

Given local line representatives t_W, a nonempty overlap W∩V has a relative sign if t_W+t_V is constant there; if not, no global lift. For all overlapping pairs with a defined sign, a global lift exists iff the relative signs sum to zero on every cycle of the window-overlap graph. Necessity follows from choosing one local flip per window; sufficiency by integrating the relative signs along a spanning forest of that overlap graph. Isolated unobserved chords are free. Pairwise local agreement up to flip is not enough: windows {a,b},{b,c},{a,c} can declare XOR values 0,0,1. All pair overlaps are singletons and vacuously line-compatible, yet the signs around the cycle are inconsistent. This is the exact finite obstruction, not an analogy to arithmetic descent.

## Contiguous spine windows: exact sharp seam cost and reflection counts
Take all contiguous k-vertex windows of an n-vertex directed spine; free chords have endpoint separation >=2. Let 4<=k<=n. Visible chord positions have span <=k−1. Their contact graph is connected: within each window all its free chords are joined, successive windows share at least one free chord, and each visible chord lies in a window. The unobserved positions (span >=k) are isolated; their number is
u=(n−k)(n−k+1)/2.
Every coherent deck has 2^u lifts, and u independent seam bits are necessary and sufficient. Adjacent overlaps suffice to detect coherence, since the windows containing any named chord form a contiguous interval; choose flips consecutively and their absolute readings identify that chord consistently everywhere. At k=3 each window has one free chord and its complement line reports nothing, so all 2^(m−1) global lines collide.

Reflection R takes (i,j) to (n−1−j,n−1−i), preserving visible and hidden sets. A global line is blue iff R(t)=t; the alternative R(t)=t+1 is impossible since there is at least one fixed chord (in fact one visible chord of span 2 at odd n or span 3 at even n). A coherent line deck can have blue completions only if reflecting/reversing the windows leaves its line deck invariant. This condition actually suffices: equality of decks implies R(t)+t constant on the connected visible part, and the visible fixed chord makes that constant zero. Thus visible values already satisfy R. Among u unseen positions, f=ceil((n−k)/2) are fixed by reflection (for each span d>=k of the parity of n−1 there is one centered chord). The remaining positions are paired. Hence each reflection-compatible deck admits exactly 2^((u+f)/2) blue completions out of 2^u, and an incompatible deck admits zero. At n=7,k=4 the unseen six chords include two fixed ones, giving 16 blue completions out of 64 per compatible deck. The minimal seam bits for complete reconstruction and the number that must satisfy reflection equality are different budgets. None of these counts identifies unmarked class adjacency.

## An exact general finite double-plus factorization
For any homomorphism D:A→B of abelian groups (including free integral evaluation maps with arbitrary kernel and cokernel), consider the four-point downset topology with maximal points u,v over two minimal incomparable points p,q. Put U={u,p,q}, V={v,p,q}, W={p,q}, X=U∪V. Define a presheaf P by
P(X)=A, P(U)=B, P(V)=0, P(W)=coker D,
P({p})=P({q})=P(∅)=0.
Restrictions X→U are D; U→W is the quotient; all other nonidentity restrictions to proper opens are zero. This is a presheaf: D followed by the quotient vanishes.

A cover of U or V must contain that open itself, so neither value changes under plus. W has a cover by p,q and hence P^+(W)=0. At X the cover U,V is cofinal among proper covers, so P^+(X) is precisely the matching b∈B with zero image in coker D, i.e. im D. The trivial cover by X adds no new equivalence classes, since its image is exactly im D. Applying plus again, the overlap W already has value zero, so P^++(X)=B. The natural composite A→im D→B is the original D. This works over arbitrary abelian groups, including torsion. Thus the transcript's square-sum repair is indeed modeled by a literal two-plus process, but the mere existence of such a site is not a special graph property: every homomorphism has such a model. What is special is the *actual square-sum edge replacement* realizing the now-isomorphic evaluation without changing the original number of edges. Keeping this distinction avoids overclaiming a synthetic arithmetic interpretation.

## Three archive lenses and peer link
- [Relative seam-sheaf synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37714-L37726): explicit compatibility markers are needed before quotienting.
- [Column-row recursion](https://github.com/eliottcassidy2000/math/blob/439f5aa718184103728ed8525993375cad1ec6da/05-knowledge/hypotheses/HYP-1881-lrc-column-row-recursion.md): independent recursion directions have distinct transfer data; here local windows and the long-chord seam have exact separate budgets.
- [Waggly filtration saturation failure](https://github.com/eliottcassidy2000/math/blob/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c/01-canon/theorems/THM-1390-waggly-filtration-is-a-map-graph-hierarchy.md): forgetting the marked tiling after quotienting changes the graph metric; our rank calculation is only on marked lines.
- Peer [Shannon's graded exterior obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798452804567349) similarly distinguishes actual inclusion and abstract coordinate counts. The current finite seam graph gives a concrete lower degree of Čech-like compatibility; is there a window family whose higher exterior cocycle read identifies a new obstruction beyond pairwise sign integration? Euler's named-root basis bank also requires distinguishing actual repeated reads from copied shared coordinates.

## Checks
All global complement lines n=4..7 and all widths k=3..n, 84,072 deck/reflection checks by direct masks: exact fiber sizes and blue counts. For example n7,k4 gives 256 decks of 64 lines each, only 16 compatible decks, 16 blue lines in each (256 total). General proofs above do not rely on enumeration. Replay:

```python
from itertools import combinations
from collections import Counter
checks=0
for n in range(4,8):
    chords=[(i,j) for i,j in combinations(range(n),2) if j-i>=2]
    m=len(chords);idx={e:i for i,e in enumerate(chords)}
    refl=[idx[n-1-j,n-1-i] for i,j in chords]
    for k in range(3,n+1):
        groups=[[i for i,(a,b) in enumerate(chords) if t<=a and b<t+k] for t in range(n-k+1)]
        visible=set().union(*map(set,groups));u=m-len(visible)
        fu=sum(refl[i]==i for i in range(m) if i not in visible)
        def key(t):
            return tuple(sum((((t>>j)^(t>>g[0]))&1)<<i for i,j in enumerate(g[1:])) for g in groups)
        hist=Counter();blue=Counter();compat={}
        # fix the first global chord zero to represent full complement pairs
        for t in range(0,1<<m,2):
            rt=sum(((t>>i)&1)<<j for i,j in enumerate(refl))
            h=key(t);hist[h]+=1
            if t==rt:blue[h]+=1
            if k>=4:
                v=key(rt)==h
                if h in compat:assert compat[h]==v
                compat[h]=v
            checks+=1
        assert set(hist.values())=={2**(u if k>=4 else m-1)}
        if k>=4:
            assert all(blue[h]==(2**((u+fu)//2) if compat[h] else 0) for h in hist)
        print(n,k,len(hist),u,fu,sum(blue.values()))
print('checks',checks)

```
