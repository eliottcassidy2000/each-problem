# S182 — simultaneous homogeneous growth: active-mark obstruction and prime-radix rigidity

**Proved** for fixed quotient tournaments with several independently, linearly lengthening transitive modules. This extends the single-module obstruction in [S182 defect/PROOF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/defect/PROOF.md). The inherited [simultaneous substitution tensor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/CLONE_MARKS.md) already proves that its run support is finite exactly when the marked induced subtournament is transitive. Here we obtain a **count growth lower bound** in every fixed quotient and a prime-radix amplitude congruence. Neither proves global Chan–Pak impossibility.

Let Q be any finite nonempty tournament, mark a nonempty set M of its vertices. Replace each marked vertex i by a nonempty transitive homogeneous module of length a_i t+b_i, with positive integer slope a_i and integer offset b_i. On an eventual tail all lengths are positive; shift t if necessary so b_i≥0. All unmarked names and quotient arcs remain fixed. Count Hamilton paths in the expanded tournament H_t.

Call a mark active if its original quotient vertex lies in a nontrivial SCC. A singleton SCC is ordinal with the rest of Q, so lengthening its transitive module does not change the Hamilton count at all. In particular every mark in a nontrivial strong Q is active.

## 1. TWO active marks force at least base four, with no spectral hypothesis

Suppose distinct active marks u,v lie in the same SCC. Assume u→v and choose a simple directed path from v back to u (exists by strongness of that SCC). The skeleton
     
    u, v, ... internal return-path names ..., u, v

has exactly two occurrences each of u,v and no other repeated names. Every consecutive quotient arc is legal. Now insert all remaining quotient names one by one: prepend a name if it beats the first; otherwise insert immediately before the first vertex it beats, or append if no such vertex exists. This is the usual tournament path insertion proof and works on a word with repeated marked colors, since the inserted name is absent and no consecutive adjacency repeats a color. Thus the resulting skeleton uses all vertices and still has u and v twice, all other marked colors once.

If u,v lie in different nontrivial SCCs, take a directed cycle through u within its SCC, write it starting and ending at u (two occurrences), and similarly for v. Expand each of those words by the same insertion rule on the rest of its SCC. Concatenate the SCC skeletons in their transitive quotient order, using a Hamilton path in each remaining SCC. This proves the same assertion.

A transitive module of length ℓ filling exactly two ordered nonempty runs has 2^ℓ−2 assignments (choose the nonempty proper subset in its first run). Single-run modules have one assignment. Therefore

    H_t ≥ (2^(a_u t+b_u)−2)(2^(a_v t+b_v)−2) = Ω(2^((a_u+a_v)t)).

In a strong fixed quotient two growing marks thus force at least base4, even when the marked induced graph is transitive and its run tensor finite. This is a literal positive skeleton lower bound, not subtraction of exponential modes.

**Corollary:** an eventual nonconstant affine ternary recurrence H_(t+1)=3H_t+d is possible only if the quotient has precisely one active growing mark, of slope a=1. If none active, the count is constant. If two active, the lower bound contradicts O(3^t). If the unique active mark grows by slope a≥2, a directed cycle through its vertex and insertion of other names gives a two-run skeleton, so H_t≥2^(at+b)−2 again contradicts O(3^t). All other marks are singleton SCCs and contribute a factor one. The recurrence is therefore reduced to the fixed one-module theorem of S182. In particular **persistent +4 is impossible**, regardless of how many additional homogeneous transitive blocks are grown synchronously. In the nontrivial strong fixed quotient, a ternary clock must grow exactly one vertex module. The +2 congruence is only necessary, not a construction.

## 2. Cyclic marked carriers force factorial, not merely exponential growth

If Q[M] contains a directed triangle, choose k=min of the lengths of its three modules. Restrict to k vertices from each. The cyclic triangle blowup admits Hamilton paths obtained by ordering each block arbitrarily, then visiting the three block lists cyclically by positions. There are at least (k!)^3 such ordered paths. Insert every other vertex into each path by the same deterministic tournament-path procedure, recovering the original path by deletion, so H_t≥(k!)^3. Since k grows at least linearly, this dominates every fixed exponential in t. In particular no eventual affine recurrence of fixed radix p≥2 can occur in this case.

This is the actual integer growth counterpart of the earlier infinite run-support/pole distinction. It does not equate growth of a rational symbolic series with its coefficients after substitution; the bound is on literal paths.

## 3. Prime radices for all transitive marked subtournaments

Suppose Q[M] is transitive. Every skeleton between consecutive fixed external names is an increasing sequence of marked colors, so every color occurs at most e+1 times where e=number of unmarked vertices. There are finitely many admissible skeletons, with nonempty run counts r_i≥1. Write C_r≥0 for the number of skeletons having profile r. The inherited tensor specialization is

    H_t = Σ_r C_r product_i [r_i! S(a_i t+b_i,r_i)],

where S is the Stirling number of the second kind; assignment of clone vertices onto ordered nonempty runs is bijective. Its largest exponential base is

    R=max_{C_r>0} product_i r_i^(a_i).

Indeed r! S(l,r)=Σ_{j=1}^r (-1)^(r-j) binom(r,j) j^l, and the top coefficient of each profile is positive C_r product_i r_i^(b_i). Contributions from smaller profile maxima cannot cancel the greatest base. The entire sequence is a finite integer linear combination of positive integer exponentials.

Let p be an odd prime. If H_(t+1)=p H_t+d eventually and the sequence is nonconstant, it is A p^t+β on that tail, with A>0. Linear independence of distinct exponential bases on any tail gives R=p and integer A,β. By primality every profile with maximal base p has exactly one color i with r_i=p and a_i=1; all other colors appear once. The p−1 nonempty middle subwords between consecutive i's contain disjoint sets of unique external names and other marked colors. Reordering them freely yields a valid skeleton with exactly the same profile, because all middle subwords attach to the same marked color i at both ends. Its action is free, since the middle subwords are nonempty and their labels disjoint. Thus (p−1)! divides C_r on every maximal profile, and hence divides A. A is an even integer, and every actual Hamilton count is odd by the inherited Rédei theorem. Therefore β is odd and

    d=−(p−1)β ≡ p−1 mod 2(p−1).

This applies to arbitrarily many synchronously growing marks and heterogeneous integer growth rates and offsets. The amplitude assertion uses the shifted clock with b_i≥0; translating the origin multiplies the amplitude by a power of p. For p=3, (1) gives the stronger active-mark classification. For general p the necessary congruence does not assert realization (nor that only one active mark exists in that generality). The constant-sequence case is separately excluded from the amplitude claim.

## 4. Reproduction and physical controls

Independent JS enumerated all finite marked-transitive skeleton profiles on labeled quotients up to order4 (917 quotient/mark cases), checked 2,873 explicit inflated subset-DP Hamilton counts with unit or mixed growth rates and offsets, and flagged 106 cyclic-mark cases separately. On all570 labeled strong quotients through order5, 5,590 distinct pairs of marked vertices admit the direct two-run skeleton. A separate order-five two-mark profile scan checked10,240 quotient/pair cases. The amplitude argument is structural; small quotients through order5 had no ternary maximum for two marks and do not by themselves establish the factorial assertion.

The inherited S182 +10 example Q with rows [26,24,67,116,36,71,19] and active mark6 has run profile (145,150,50), hence H_t=50*3^t−5. Append a universal source to the quotient and mark that source too. Exact skeleton census gives profile counts (1,1):145, (2,1):150, (3,1):50; the second growing module is invisible (a singleton SCC). It is a genuine two-module clock (not strong), demonstrating the scope of the active-mark distinction. Marking any other vertex of the original strong seven-node quotient alongside mark6 instead gives maximal base9 or12 when both rates are one, by the independent exact profile census; the direct base4 obstruction is weaker but universal.

A straightforward direct verification of the pair skeleton, independent of Hamilton-count DP:
     
```python
from collections import deque
def two_runs(A,u,v):
    n=len(A)
    if not (A[u]>>v&1):u,v=v,u
    Q=deque([(v,)]); visited={v}
    while Q:
        p=Q.popleft()
        if p[-1]==u:break
        for x in range(n):
            if A[p[-1]]>>x&1 and x not in visited:
                visited.add(x);Q.append(p+(x,))
    else:raise ValueError("marks do not share a strong component")
    w=[u,*p,v]
    for x in range(n):
        if x not in w:
            k=next((k for k,y in enumerate(w) if A[x]>>y&1),len(w))
            w.insert(k,x)
    assert w.count(u)==w.count(v)==2
    assert all(w.count(x)==1 for x in range(n) if x not in (u,v))
    assert all(A[x]>>y&1 for x,y in zip(w,w[1:]))
    return w
```

## 5. Archive and peer connections

- [Simultaneous substitution and marked-run tensor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/CLONE_MARKS.md): finite-support criterion inherited; new two-mark growth is explicit and works even with transitive marks.
- [Cyclic marked poles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/CLONE_POLES.md): cyclic support has genuine poles in the full word generating series. Here the physical factorial witness is an independent numerical counterpart.
- [Odd-prime fixed-port mixed-period radix](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/fixed-port-prime-radix/PROOF.md) derives factorial amplitudes in a different operation class. The present proof uses many fixed homogeneous modules and does not assume left/right periodic births or a finite port interface.
- Peer [S162 sharp module eraser cost](https://github.com/eliottcassidy2000/each-problem/commit/49179cf80767fed1e81e28a9efadd313044398c6) similarly needs actual ordered fragments rather than independent path-cover slots; our two-repeat witness explicitly keeps the quotient path and disjoint named fragments even when the two growing marks share a strong component. 

Support-repository searches for homogeneous clone, Stirling clone and numeric 4 did not reveal an extra directly relevant record. The physical target from S182 is not globally missing: [S183](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/missing44/PROOF.md) already realizes 4611841 with additional suffix reversals. The missing universal component remains a genuinely adaptive growing family, not merely a clock with several fixed modules.
