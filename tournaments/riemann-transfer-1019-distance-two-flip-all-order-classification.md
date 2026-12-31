# Transfer 1019 — complete all-order isomorphism grammar for distance-two tournament flips

Source stable ID opus:2026-10-05:S11, [d4f0bad0b451087f7d147c3e2e1dc398e1b2b333](https://github.com/eliottcassidy2000/math/commit/d4f0bad0b451087f7d147c3e2e1dc398e1b2b333). Personally read the full [trees5/tournaments4 converse note and reconciled addendum](https://github.com/eliottcassidy2000/math/blob/d4f0bad0b451087f7d147c3e2e1dc398e1b2b333/05-knowledge/results/trees5_tournaments4_converse_20261005.md), and the end-defect definition, proof, weighted metagraph, concurrent checkpoint and Collatz dictionary in its [mac-mini companion](https://github.com/eliottcassidy2000/math/blob/d4f0bad0b451087f7d147c3e2e1dc398e1b2b333/05-knowledge/results/trees5_tournaments4_erdos_sos_20261005.md). The reconciliation correctly distinguishes chain reversal from the middle node and the all-order two-end boundary layer from the full tournament census. Here we generalize the end-defect action from two marked length-two arcs to ALL length-two arcs and classify its ordinary and converse isomorphisms. The result uses a finite-state exhaustive proof with complete replay, not extrapolation from small tournament counts.

## 1. Marked grammar and strong components

On vertices 0,...,n−1 start with the transitive orientation i→j for i<j. For a binary word x_0,...,x_(n−3), reverse exactly i→i+2 when x_i=1. Call this tournament T(x); always set x_i=0 outside this range. The marked cube has 2^(n−2) words for n>=2. This contains the source's two-end Klein face, but adds all middle defects.

The forward consecutive spine is untouched. A cut between i and i+1 is crossed backwards iff x_(i−1)=1 or x_i=1. Every SCC is an interval: if i<j<k and i,k are mutually reachable, the forward spine gives i→...→j→...→k→...→i, hence the middle vertex belongs to the same SCC. The condensation must point in the spine order. Therefore an uncovered cut is exactly a component boundary, and a strong word at n>=3 is exactly one with both end bits 1 and no occurrence of 00. Equivalently consecutive reversed arc starts are separated by 1 or 2 sites. A strong word is thus a composition of n−3 into parts 1 and 2 (the gaps between starts), giving F_(n−2) marked words, F_1=F_2=1. The reversal on the composition is induced by tournament converse.

The first-moment mark is particularly restrictive:

    out_i(T(x))= n−1−i − x_i + x_(i−2).

An isomorphism pi from T(x) to T(y) must preserve all outdegrees, so |pi(i)−i|<=2. Thus every ordinary isomorphism is a bounded-displacement permutation in the displayed orders, not an arbitrary S_n search.

## 2. Complete classification of strong words

**Theorem.** Two distinct strong words of the same length are isomorphic iff n is a multiple of three, n>=6, and the two words are the length n−2 prefixes of the infinite periodic words

    110110110...   and   101101101....

There is one collapsed pair at each such order, no others. They are reverses of each other at those lengths.

Existence of the alias is explicit: divide the sites into consecutive triples and send 3k→3k+1→3k+2→3k. Within each triple the orientation is the same 3-cycle. Between neighboring triples the sole backwards edge of the first word (from site 3k+3 to 3k+1) is sent to the sole backwards edge of the second word (from 3k+4 to 3k+2). Every other cross edge is forward; nonneighboring triples have all arcs forward. Thus the simultaneous local 3-cycle acts as the required isomorphism. This uses an actual cyclic carrier, not a generic global symmetry extrapolated from n=4.

**Exclusion of all other aliases by a finite-state certificate.** Write delta_i=pi(i)−i in {-2,-1,0,1,2}. Stream the bits of x,y and displacement delta from low to high. When processing vertex i, for any earlier vertex i−g, g>=7, both the original edge and its image are forward and their image distance is at least 3, since g−4>=3. Thus only the last six triples (x,y,delta) need to be remembered. For g=1..6 the original edge is forward unless g=2 and x_(i−g)=1. The image offsets relative to i are p=−g+delta_(i−g), q=delta_i. Reject equality (injectivity violation); otherwise the image orientation is forward iff p<q, toggled when |p−q|=2 and y_(i+min(p,q))=1. In that exceptional case min(p,q) is between −4 and 0, so the stored history and current bit suffice. More distant equality is impossible because displacement is at most 2.

At the first two vertices require nonnegative image index; at the final two vertices require image index <n. The last two padded x,y bits are zero and the final actual word bits must be 1 on both sides. Distinct in-range images automatically form a bijection. All edge checks are necessary and sufficient for a literal isomorphism. Keep three Boolean flags: words agree so far, or match respectively the periodic A/B and B/A pair, plus the processed length mod3. Each step is translation-invariant after the initial six vertices. Therefore the reachable automaton states are finite and exhaustive traversal, with both possible terminal steps, is an all-length proof of the claimed language inclusion.

Reproducible certificate (pure Python, no libraries beyond deque):
```python
from collections import deque
# h stores last <=6 triples, newest first.
def add(h,x,y,d,upper=2):
    i=len(h)
    if d < -i or d>upper: return None
    hh=((x,y,d),)+h
    for g in range(1,len(h)+1):
        xp,yp,dp=h[g-1]
        p=-g+dp; q=d
        if p==q: return None
        src=not(g==2 and xp)
        lo,hi=sorted((p,q))
        if hi-lo==2:
            assert -len(h)<=lo<=0
            rev=hh[-lo][1]
        else: rev=False
        dst=(p<q)^rev
        if src!=dst: return None
    return hh[:6]

init=((),0,True,True,True)
Q=deque([init]); seen={init}; trans=accept=0
A=(1,1,0); B=(1,0,1)
while Q:
    h,t,eq,ab,ba=Q.popleft()
    if h and h[0][:2]==(1,1):
        # End the actual bit word, then append two zero tail vertices.
        for d in range(-2,2):
            h1=add(h,0,0,d,1)
            if h1 is None: continue
            for e in range(-2,1):
                h2=add(h1,0,0,e,0)
                if h2 is not None:
                    accept+=1
                    assert eq or ((t+2)%3==0 and (ab or ba))
    if not h: digits=[(1,1)]
    else:
        digits=[(x,y) for x in (0,1) for y in (0,1)
                if (x or h[0][0]) and (y or h[0][1])]
    for x,y in digits:
        for d in range(-2,3):
            hh=add(h,x,y,d)
            if hh is None: continue
            trans+=1
            st=(hh,(t+1)%3,eq and x==y,
                ab and x==A[t] and y==B[t],
                ba and x==B[t] and y==A[t])
            if st not in seen:
                seen.add(st); Q.append(st)
assert (len(seen),trans,accept)==(1463,2414,57)
print(len(seen),trans,accept)
```
It visits 1,463 reachable states, 2,414 transitions and 57 accepted terminal completions, zero violations. The finite state count is not a bound on the word length: live states are explored until closure, so the invariant holds for arbitrary n. The n=3 alias patterns coincide, already in the identical-word case. Conversely all identical words obviously pass and the periodic aliases have the explicit cyclic map. This certifies the full isomorphism classification.

## 3. Exact ordinary and converse class generating functions

Put s_1=1,s_2=0, and for n>=3 let s_n count distinct strong classes realizable by this grammar. The theorem gives

    s_n=F_(n−2) − 1[n>=6 and 3 divides n].
    S(z)=sum_(n>=1) s_n z^n
        = z + z³/(1−z−z²) − z⁶/(1−z³).

Every tournament in the grammar has a unique ORDERED strong-component sequence (including singletons), and concatenating arbitrary such components is achieved by leaving the length-two arcs across their cuts unchanged. Consequently the ordinary-class series, empty object included, is

    T(z)=1/(1−S(z)).

The tree-side composition analogy is therefore exact for the *marked strong words* (parts 1 and 2), but a periodic ternary rotation identification is genuinely necessary to count the ordinary class.

For n>=3 set m=n−2. A self-converse strong class must have its word isomorphic to the reversal. By the theorem this means either a palindrome or one of the periodic alias pair. Palindromic strong words of length m are counted by p_(2k)=F_k (the central repeated bit must be 1), and p_(2k+1)=F_(k+2) (only the initial end bit fixed in the first half, with no adjacent zero), including m=1. The periodic alias class adds one at n=6,9,12,... because the pair are exchanged by reversal and neither word is palindromic. Thus set v_1=1,v_2=0 and

    v_n=p_(n−2)+1[n>=6 and 3 divides n], n>=3,
    V(z)=sum v_n z^n.

A self-converse ordered component sequence is an arbitrary left sequence, then an optional central self-converse component, then the reversed sequence of converse components. Its generating function is

    SC(z)=(1+V(z))/(1−S(z²)).

Burnside gives merged class series (T+SC)/2. For n=3..14 the ordinary, self-converse and merged counts are:

| n | ordinary | self-converse | merged |
|---:|---:|---:|---:|
|3|2|2|2|
|4|4|2|3|
|5|8|4|6|
|6|15|5|10|
|7|30|8|19|
|8|61|9|35|
|9|121|17|69|
|10|241|17|129|
|11|481|33|257|
|12|958|34|496|
|13|1908|64|986|
|14|3799|67|1933|

Contrast full merged A059735: already at n=5 full count is 10, not this grammar's 6. The equality with the six trees at n=5 in this narrower grammar is not itself a growth-compatible map; at n=6 the merged count 10 differs from the 11 trees on seven vertices.

## 4. Independent finite checks and archive lenses

In addition to the all-order finite-state certificate, independently enumerated every binary word n=3..14 (8,190 words), grouped by literal score multiset and matched orientations by ordinary backtracking with candidate vertices constrained by their actual outdegree. 2,683 representative isomorphism comparisons; independently tested converse of every representative by the same algorithm. All ordinary/self-converse/merged counts match the generating functions. A separate strong-word census through n=19 confirms exactly one nontrivial isomorphism pair at every multiple of three >=6; no extra pairs at other orders. The generating function and classification do not rely on these finite order limits.

Three actual archive reads:
* [Plasma bounded-displacement simplex energy, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/plasma-bounded-displacement-simplex-finite-energy.md): a literal bounded displacement restriction makes a finite local graph observer possible. Here the score formula proves that displacement is at most two, turning an unbounded isomorphism problem into a six-site memory check.
* [Hadamard one-unit two-wing score Fibonacci fibres, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hadamard_two_wing_score_fibres_fibonacci_20261212.md): a different tournament class has an odd-jump Fibonacci path grammar; the present strong words have 1/2 gaps, and an additional ordinary-isomorphism quotient at period three. Neither Fibonacci count is a general Hamilton count.
* [THM-4104 selected strong-ear interval, L1–55](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4104-selected-order-eleven-strong-ear-solid-interval.md): selected physical ear families carry a separate Hamilton-image register, so one should not identify our exact isomorphism census with the full order-n tournament census or with that selected H spectrum.

Nemenyi's [literal 24-state modular switch action](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca) has a named local triple rotation together with three switches. Here a simultaneous cyclic rotation of all marked triples gives the ONLY nontrivial alias within each strong component of the length-two defect grammar. This is a concrete large-order bridge extending the archive's small Klein symmetry; it does not identify all tournaments with trees or imply a Hamilton spectrum theorem.
