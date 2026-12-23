# S168b — exact observer-root winding metagraph, insertion metric, and rational denominator/clearance law

Named rotation 2355. [S168b LTT expansion receipt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46938-L46954), [LTT-056 round realization filter](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/LRC-TOURNAMENT-TECHNIQUE-INDEX.md). Instead of an index of loose visual properties, here is a complete all-order geometric dictionary for one physically meaningful subclass: generic circle-phase tournaments with a named observer at zero, no identical or antipodal phases. We derive the exact recursive rooted metagraph and denominator/maximum aperture formulas for each type. This is not a claim about all tournament types, or about all times of one fixed runner row.

## 1. Exact realization and chart inverse

Let n be the number of runner labels and o the observer at phase0. Put arc i→j when the forward circular separation of their phases lies strictly between0 and1/2. The observer partitions runner labels into L (o→i, lower half) and U (i→o, upper half). Reverse precisely the cross-shore arcs in the runner subtournament, retaining same-shore arcs.

**Criterion:** the rooted tournament has a generic circle realization iff this switched runner tournament is transitive. Proof: subtract1/2 from upper phases, leave lower phases unchanged, yielding folded offsets in (0,1/2). Same-shore arcs compare offsets forward. Across shores the raw arc L→U is equivalent to upper folded offset < lower folded offset, so switching restores the ordinary forward order. No ties by genericity. Conversely choose distinct offsets in (0,1/2) in the switched transitive order; add1/2 on U to realize the exact original arcs.

Therefore rooted labelled charts biject to (permutation π of n runner names, L/U label per name), count 2^n n!. The root and switched orientation recover both uniquely, so the automorphism group fixing root is trivial. Up to relabeling runners while keeping observer, precisely the 2^n binary words in the switched order are the rooted types. This is a test of a rooted generic geometric subclass, not identification of an arbitrary tournament with a phase chart. The fraction among all labelled tournaments of size n+1 tends to zero, explicitly n!·2^(n−binom(n+1,2)).

## 2. The actual induced single-arc flip metagraph

In the above coordinates, every allowable single-arc flip has exactly one of these forms:
* flip a runner-runner arc iff its two labels are adjacent in π; then swap these neighboring labels, keep their shores;
* flip an observer arc iff its runner is first or last in π; toggle that runner's shore and move it to the opposite end of π.

Proof. Non-root flips change precisely one arc in the switched transitive tournament. Such a reversal preserves transitivity iff its endpoints were adjacent (otherwise it creates a triangle through an intermediate label), and swaps them in its order. A root flip changes the shore of that runner; after re-switching, this reverses all of its incidences in the transitive runner tournament. If it has both an earlier and a later label then those three form a directed triangle after the change. If it was a source/sink, the reversal moves it to the other end with all other comparisons unchanged. Hence the induced labelled graph for n>=2 is exactly (n+1)-regular (n−1 internal swaps plus two endpoint flips), and connected: swaps move any desired label to the first end, moving it to the last toggles it, then swaps restore any label order. This is a literal signed-permutation graph, not the full simple tournament metagraph whose nonrealizable chart moves are removed.

On rooted unlabelled types (binary words), adjacent swaps of distinct bits and move-and-complement at either end give the quotient moves; same-bit swaps become trivial. Do not transfer the labelled regular-degree claim to the simple quotient.

Deletion/insertion between adjacent sizes also closes:
* for each named chart there are 2(n+1) possible extensions by a new labelled runner (choose gap in folded order and shore), and every one is physically realizable;
* for each n-bit rooted type there are exactly n+2 distinct next-size types obtained by inserting a bit: #U+1 insertions of L up to equality and #L+1 of U. Deleting one bit yields exactly as many distinct previous-size types as the number of maximal constant runs. Inserting a bit into a run has multiplicity equal to the resulting enlarged run length, also its reverse deletion multiplicity.

This supplies the requested exact **size-change incidence metric for the winding subclass**: upper neighbor count n+2, lower neighbor count run count, with a full labelled fiber count. It is not a formula for all A000568.

## 3. Every denominator and maximum clearance inside a chart

Fix binary word w of length n in the switched order. At integer denominator q, choose positive distinct residues t_i in 1,...,q−1; assign x_i=t_i/q avoiding antipodal pairs. Define folded integer coordinates

    y_i = 2t_i        if L,
    y_i = 2t_i−q      if U.

They are strictly increasing, lie in 1..q−1, and have parity p_i=0 for L and q mod2 for U. This is exact for all q.

Let c_i=2 if p_i=p_(i−1), else1 (i>=2), s_i=Σ_{h=2}^i c_h, s_1=0. Let lo be the smallest positive integer of parity p_1, hi the largest integer <q of parity p_n. Then the chart is feasible iff lo+s_n<=hi. This follows from minimum legal step sizes and choosing the minimal sequence.

In particular the smallest EVEN denominator is 2n+2, independent of word. The smallest ODD denominator is exactly

    q_odd = 2n - (#adjacent bit switches)
                + [first bit L] + [last bit U].

The expression is always odd, and always <=2n+1, so the overall minimal denominator is the odd formula. A fully alternating word starting U and ending L at even n has minimal q=n+1, while constant words need2n+1. This is a concrete denominator certificate and a parity-sensitive recursively growing structure.

Now fix any feasible q. For L, distance to observer is y_i/(2q); for U it is (q-y_i)/(2q). Let i be first L position if present, j last U position if present. The largest possible minimum distance over this named chart and grid q is exactly R_max/q, with integer R_max given by the minimum of the following applicable bounds:

    floor((q−1)/2);
    floor((hi−s_n+s_i)/2)          if L exists;
    floor((q−lo−s_j)/2)           if U exists;
    floor((q−(s_j−s_i))/4)        if both exist and i<j.

Necessity: requirement min distance>=R/q implies y_i>=2R for first L, y_j<=q−2R for last U. The latest allowed first L under the suffix steps is hi−s_n+s_i. The earliest last U under the prefix is lo+s_j. If i<j, y_j−y_i>=s_j−s_i. These yield exactly the stated bounds.

Sufficiency when i<j: choose all steps minimal, y_h=c+s_h. The start c must lie between max(lo,2R−s_i) and min(hi−s_n,q−2R−s_j). All bounds have the same parity p_1; feasibility of this interval is precisely the four inequalities (and the initial chart feasibility). When j<i, take the smallest prefix through last U, then increase the first L to meet 2R if needed, keeping all later steps minimal. The suffix bound guarantees room; raising L cannot hurt an earlier U. If one shore absent the same argument uses only its one bound. This proves exact maximum, with explicit realizing residues. Lift to distinct positive integer speeds by assigning these residues at t=1/q; this is a one-grid chart realization, not a prescribed global M(S).

### High-denominator dichotomy and exact distribution

At q=4M with M>=n+1 there is no active end-cap restriction in the mixed case. If some L occurs before U, write d=j−i>=1; then

    R_max=M−ceil(d/2),      max clearance =1/4−ceil(d/2)/q.

Otherwise w=U^u L^(n-u), and R_max=2M−max(u,n-u). Thus real sup aperture is exactly 1/4 for all crossing charts and 1/2 for noncrossing words (both are attainable arbitrarily closely, generic ties excluded). At fixed n the counts of crossing types of span d are (n−d)2^(d−1): choose first L and last U, all intervening bits free, initial/final bits forced. Exactly n+1 words are noncrossing. This gives the full optimal aperture distribution for uniformly sampled labelled charts (each word has n! labelings). It demonstrates the difference between a physical phase type and the actual runner maximin across many phases; [S57](https://github.com/eliottcassidy2000/each-problem/commit/89141cc56e8bc3390820d0b1dfdeb8490215b0e0) already constructed one row realizing every generic chart with global M=1/2.

## Exact controls

All 4280 labelled states for n=2..5, all 61,752 individual flips, agree with the explicit signed-permutation neighbor rule. For every binary word n<=6 and q=2..18 (2142 cases), exhaustive folded-coordinate placements agree with exact feasibility and R_max above:
```python
from itertools import product
def formula(w,q):
    n=len(w); p=[q%2 if x=="U" else 0 for x in w]; s=[0]
    for i in range(1,n):s.append(s[-1]+(2 if p[i]==p[i-1] else 1))
    lo=1 if p[0] else 2
    hi=q-1 if (q-1)%2==p[-1] else q-2
    if lo+s[-1]>hi:return None
    i=w.find("L");j=w.rfind("U"); R=(q-1)//2
    if i>=0:R=min(R,(hi-s[-1]+s[i])//2)
    if j>=0:R=min(R,(q-lo-s[j])//2)
    if 0<=i<j:R=min(R,(q-s[j]+s[i])//4)
    return R
def brute(w,q):
    best=None
    def rec(i,y,r):
        nonlocal best
        if i==len(w):
            best=r if best is None else max(best,r);return
        p=q%2 if w[i]=="U" else 0
        for x in range(y+1,q):
            if x%2==p:
                d=x//2 if w[i]=="L" else (q-x)//2
                rec(i+1,x,min(r,d))
    rec(0,0,q)
    return best
for n in range(1,7):
    for W in product("LU",repeat=n):
        w="".join(W)
        for q in range(2,19):assert formula(w,q)==brute(w,q)
```

## Three past root transfers and peer connection

* [S48 antipodal necklace completion](https://github.com/eliottcassidy2000/each-problem/commit/c6009182970aa23cf2058e3b13b390ba5bea67aa): antipodal labels and observer roots retain cyclic ordering. Here switching gives an exact ordinary order and rooted insertion/deletion costs.
* [S57 universal winding spectrum and timed observer inverse](https://github.com/eliottcassidy2000/each-problem/commit/89141cc56e8bc3390820d0b1dfdeb8490215b0e0): actual runner row may traverse all charts; new formula prices each chart's best grid aperture separately rather than equating type with actual global loneliness.
* [S40 permutohedron–Johnson parity refinement](https://github.com/eliottcassidy2000/each-problem/commit/db87d7303169be53b98f3d0fc830b61a058cef22): marked ordered states versus parity resampling. The physical allowable flips here are adjacent swaps and the two end-toggles, not arbitrary signed transitions.
* Gauss's [S202 common-superword acyclicity](https://github.com/eliottcassidy2000/each-problem/commit/1eeca800fb16605f906092213a4bb8dd8680a8c9) and Klein's [simple tournament metagraph diameter](https://github.com/eliottcassidy2000/each-problem/commit/40f6c395ada641061ad4135b291af5c9b3e77e2a) give the guiding distinction: an actual ordered carrier has a precisely smaller state graph than unrestricted relabelled tournaments. The rooted winding adjacency and insertion metric here are exact, not numerical diameter fits.

This fills LTT-056 as a theorem-facing reusable geometry/filter, with recursive incidence and exact aperture readout. It does not imply a fixed arbitrary runner row must attain the optimal phase of any of its charts. General LRC and Chan–Pak remain open.
