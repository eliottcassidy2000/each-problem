# Transfer 516 — canonical CRT return histograms and physical-card cutoff gates

Frozen archive index 4080, opus:2026-07-17:S353, [source receipt](https://github.com/eliottcassidy2000/math/commit/897716d7341aa12d51a9b1fa2d8a24ef16003e9f). The historical LRCArcCounting module proves the aligned half-cell lower bound by a two-set measure induction. Its axiom report is the standard trio; this is not a fresh Lean run. The aligned whole-cell engine does not by itself imply the sharper unaligned defect of THM-1012: counting only floor(Lb)-1 full cells loses up to two cells. Transfer 515 repairs that using exact fractional lengths. The new result counts the full three-owner CRT return histogram without sweeping abc physical cells or all (abc)^2 phase addresses. The section below is an elementary finite proof.

## 1. An exact orbit quotient, not a product of marginals

Use pairwise coprime integers 2<=a<b<c and the cyclic duties (1/b,1/c,1/a). The three combs are independent in every pair for all phases (Transfer 515); all three can still correlate. Condition on a common phase slab, then the admissible residues j modulo abc obey

    j mod bc in cyclic interval [x,x+c),
    j mod ac in cyclic interval [y,y+a),
    j mod ab in cyclic interval [z,z+b).

The phase starts x,y,z are integer representatives in Z/bc, Z/ac, Z/ab. Such integer starts correspond to physical comb starts x/(bc), y/(ac), z/(ab); the entire phase then has one constant count except endpoints. With arbitrary real starts, the integral is a weighted sum over at most seven common slabs. The following histogram counts integer-start phase addresses (or the conditional slab-count law at a fixed fractional y and independently uniform phases), not the law of the integrated overlap under arbitrary continuous phases.

The diagonal translation j -> j+delta acts freely on the three starting residues, since the lcm of bc,ac,ab is abc. It preserves the actual triangle count. There is a unique gauge representative with x=0 and y=0 mod a: fix delta mod bc to remove x, then fix delta mod a from y and CRT gives a unique delta mod abc. Thus the gauge has abc choices (c choices of y=a t, ab choices of z); every representative stands for exactly abc raw phase addresses. This canonicalization preserves multiplicity when that factor is kept; it does not identify unrelated triangle-count collisions.

For fixed t set T=at mod c. First two conditions give exactly a distinct physical addresses: for each i=0,...,a-1, their residues mod a and c are i and k=(T+i) mod c, and their residue mod b must equal k mod b because the first interval is [0,c). Project them to Z/(ab); this is injective since i is distinct. The last condition is now just the count of these a named marks in a length-b cyclic window.

## 2. The two-run carry normal form

Fix D=a*((-c a^{-1}) mod b), with 0<D<ab. Since a is coprime to b, shift the projected coordinates by the common multiple of a with residue T mod b. This preserves all window-count histograms (shift z accordingly).
- If T+i<c for every i, the projected set is the consecutive run P0={0,...,a-1}. Exactly c-a+1 values of T do this.
- Otherwise set h=c-T in {1,...,a-1}. The projected set is exactly Ph={0,...,h-1} union {D+h,...,D+a-1} (mod ab). Each h occurs once. D is a nonzero multiple of a between a and (b-1)a; the two runs are disjoint, their two separating clockwise gaps are D+1 and ab-D-a+1, independent of h.

This is a literal carry at the old c-coordinate, not a random correlation model. It reduces the entire abc gauge to at most a run shapes, with simple integer weights. Denote by W(P;k) the number of b-windows containing exactly k marks of P. The exact quotient histogram is

    H(k)=(c-a+1) W(P0;k) + sum_{h=1}^{a-1} W(Ph;k).

The raw phase histogram is abc times H. The expected slab count is 1, since the independent start probabilities are 1/b,1/c,1/a and there are abc physical cells. Equivalently sum H(k)=abc and sum k H(k)=abc. The complete support is {0,...,a}: the consecutive shape already realizes each value since b>=a and ab>b+a-1.

## 3. Exact staircase extraction from cyclic spans

For a marked set P sorted as p0<...<p_(a-1) on N=ab cells, extend p_(j+a)=p_j+N. For 1<=r<=a let

    M_r=sum_j max(0,b-(p_(j+r-1)-p_j)).

Each summand counts integer starts for which the oriented consecutive r-block fits in the window, including the literal first/last cell. A b-window with k marks contributes max(0,k-r+1) ordered consecutive blocks, because its marks have a unique linear order inside that window (b<N). Thus M_r=sum_k max(0,k-r+1) W(P;k). Set M_(a+1)=M_(a+2)=0. The histogram is read by the second difference

    W(P;k)=M_k-2 M_(k+1)+M_(k+2) (k>=1),
    W(P;0)=N-M_1+M_2.

No actual sweep of the N window starts is necessary. Each shape costs O(a^2), so the complete H costs O(a^3) arithmetic operations, apart from integer bit complexity. This is an exact discrete staircase analogue of S353's aligned-cell count, retaining the named endpoints rather than charging every possible whole window.

The zero count has a closed form even without the staircase, since the number of windows hitting any mark is the sum of min(b,gap) over clockwise gaps:

    H(0)=(c-a+1)[ab-(a-1+b)]
       +(a-1)[ab-(a-2+min(b,D+1)+min(b,ab-D-a+1))].

The no-wrap histogram W0 has W0(0)=ab-a-b+1, W0(k)=2 for 1<=k<a, W0(a)=b-a+1. In fact H=c W0 iff c=a mod b. In that case D=(b-1)a, so the second long gap is one and each split shape is just a rotated contiguous run. Otherwise both separating gaps exceed one and min(b,g1)+min(b,g2)>b+1 (their sum is ab-a+2 and b>a), so every split shape has strictly fewer empty windows. The full distribution therefore distinguishes a nontrivial wrap except in exactly the indicated resonance.

For fixed a,b, and c advanced by ab (preserving coprimality), the carry D does not change, so H_{c+ab}=H_c+ab W0 coefficientwise. More generally for any admissible c,c' congruent mod b the difference is (c'-c) W0. On dividing by abc, the total variation distance to the limiting single-run law is <=(a-1)/c, directly from the mixture. This is a quantitative exact conditional law, not independent-placement asymptotics.

Uniformity on the whole support is even more rigid. The mean 1 forces a=2. Then with dist=min(D+1,2b-D-1), the split shape's two-hit count is b-dist. Hence H2=H0=bc-c+1-dist; uniformity requires c(b-3)=3(dist-1). For odd b>=5 and odd c>b the left side exceeds 3(b-1), impossible since dist<=b. For b=3, dist=1 iff c=2 mod3. Thus uniformity occurs exactly at a=2,b=3,c=2 mod3 (under the coprime ordering). At (2,3,5) the quotient histogram is (10,10,10); at (2,3,7) it is (12,18,12); at (3,4,5) it is (24,18,12,6). All pairwise overlap masses remain fixed.

Exact replay: 79 full gauge comparisons against literal abc-cell scans, 5 raw-phase comparisons (22,189 total address triples), 3,000 arbitrary marked-circle window histograms, and 479 progression/uniform-law checks. The C5 digital block quotient independently shows why preserving a target count need not preserve address weights; here the translation action is free and its exact orbit factor is abc, so unlike that problem all raw weights are recovered by the quotient. This does not give a collision law for C5 outside its named block moves.

## 4. Physical-card gates, not only global zero stripes

Recover the verified 14,629 residual root/type pairs from 515 and recompute the exact 514 first-owner tail gate. A fixed-owner set F may leave a nonempty residual physical mask U on cards even if the intersection of their low-stripe (H=0) cards has zero mass. Partition the base card by the actual masks of all fixed owners and canonicalize U under the affine action. The unknown remaining masks are allowed *all* affine masks for their order and one-bit high flag. This gives necessary integrated inequalities sum w_i H_i >= tau on each positive-width canonical-U card (including its two longest components).

Instead of only testing the full support at cutoff zero, calculate the weighted support of remaining unit numerators strictly above k, including the safe tail beyond128. If it is <tau times card width at k<=32, a positively weighted remaining owner must have numerator <=k. Search the least such k by monotonicity and branch on that owner, even if no common zero-stripe card is present. Only when *every* mandatory short-owner branch is excluded do we close the ancestor. Equal orders are interchangeable in the relaxed pattern family; facet weights are sorted in those groups. All previously known equal-order numerators are excluded from explicit branching, but only the first two are excluded from upper-support calculation, deliberately conservative at deeper marks. We never replace inward-rounded cards by larger ones, and if the zero-stripe card is absent we continue with actual physical cards. A finite cutoff gate is never inferred from an empty or unknown card.

Use ordinary zero-stripe gates first with caps128 at first/two marks,64 at three; physical independent capacity and then joint-card cutoff at32 when the ordinary gate does not close or provide a short branch. At four marks, only immediate contradictions are used. A short recursive search can differ from the previous ordering, but every rejected branch has a finite sufficient certificate. The old necessary bank is the input, so differing search order cannot reintroduce previously excluded roots.

We also implement Transfer 515's stronger saturated quotient count gate (coordinates mod d=2,3,5 dividing c), after the parity test and before exact OR. Each count coordinate saturates at the number of uncovered sites in that class. Mixed-radix state count is product(t_i+1), capped at4096; larger banks skip this filter, not reject. The all-zero option is added as a relaxation even when no actual mask is empty. Reaching the saturated target is necessary, not sufficient for physical OR. The exact pivot still retains any 300-node timeout as UNKNOWN. 

### One scalar surprisingly suffices inside the two-run family

Let q=min(b,D+1,ab-D-a+1). At least one of the two inter-run gaps is >=b, because their sum is ab-a+2>=2b for a>=2. If q=b, a length-b window cannot include marks on both runs. Its positive histogram is the sum of the individual run positive histograms; its zero bin is the remaining number of starts. If q<b, no window crosses the longer gap, and translating the two runs to an ordinary linear pair separated by q retains their entire positive histogram. Reflection exchanges the lengths h and a-h when the short gap is on the other side. Summing over h hence makes H depend on the carry displacement D only through q.

In particular H(0) recovers q once a,b,c are known, since the split summand is ab-(a-2+b+q), and therefore determines the whole unmarked H. It does not recover D or the phase marks. When q=b the entire histogram is blind to every gap beyond width b; the exact observer has a genuine saturation boundary. This complements the peer's fixed-modulus marginal / shifted-product collision distinction: marginal sufficiency here is proved only within a specifically compressed family. Checked 2,444 unit displacement classes for 2<=a<=15, a<b<=30, gcd(a,b)=1. Of these 1,667 collapsed onto a previously seen capped-gap histogram; no mismatches. The following is sufficient to reproduce the extra check after loading hist_window from crt516.py:

```python
for a in range(2,16):
    for b in range(a+1,31):
        if gcd(a,b)!=1: continue
        bank={}
        for d in range(1,b):
            if gcd(d,b)!=1: continue
            D=a*d
            q=min(b,D+1,a*b-D-a+1)
            H=Counter()
            for h in range(1,a):
                H.update(hist_window(list(range(h))+list(range(D+h,D+a)),a*b,b))
            if q in bank: assert H==bank[q]
            else: bank[q]=H
```

## 5. Distinct archival lenses and cross-problem questions

* [Fiber algebra of tournament tilings](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c) identifies tiling counts with fibers of named Hamilton-path descriptions and studies automorphism weighting. We have a literal free translation action with uniform fiber size abc, unlike a general tournament automorphism action. Can a marked deletion-deck scheme isolate an equally uniform free subgroup before weighting other residual orbits? Do not import the archive's large-n numerical automorphism simplification.
* [Anatomy of real-rootedness failure](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) records a nine-site obstruction to real-rooted tournament cycle-independence polynomials; many finite successes did not justify a theorem. Here the triangular truncated-span transform proves an actual histogram nonnegative without assuming a real-rooted generating polynomial. Can the number and positions of genuine gaps classify where a one-variable observer stops recovering overlap? This is a question, not a real-rootedness claim.
* [Odd-class reflection and achievability census](https://github.com/eliottcassidy2000/math/commit/6a783ee64eb888918527648345dc8b9d32da31f5) keeps mirror residue classes and pure cross-variance separate. Our short-gap reflection exchanges h with a-h, which is the exact reason the sum over all h loses orientation. Can the same reflection be used to halve the physical-card numerator bank without forgetting the fixed-owner names? The archive's frame variance theorem does not bound our residual cover.
* [abstract-structures marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) distinguishes ambiguity per card before gluing; the new joint cutoff is literally card-specific. [numerology/3](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) records independent trefoil determinant3 and tripled Keller branching; shared numeral with the three-way closure only. [translations A203069 repeated-sum memory](https://github.com/eliottcassidy2000/translations/blob/main/additive-seam/a203069-odd-sum-frontier-and-empty-direction-closure.md) retains consistent answers at repeated sums in a bounded frontier. The quotient max-count filter retains repeated ownership categories, but no Collatz-style global successor descent is implied.
* [Peer canonical C5 quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798300678789939) keeps the distinct centers but changes band weights; here the free gauge quotient has exact raw multiplicity. [Peer Cayley direct-vs-component tariff](https://github.com/eliottcassidy2000/each-problem/commit/4c8e9b9d08f5bfdc810ca5f8cab04de0f01c4f2d) highlights why a common word is more restrictive than independent local moves; our triangle is precisely a count of shared CRT coordinate assignments. [Peer Erdős 151 coverage-preserving edit barrier](https://github.com/eliottcassidy2000/each-problem/commit/24344586cf6a10ac235ea2aa9e5a26e47828b76d) likewise shows that finite local repair feasibility and global preservation cost are different. Could a marked quotient gate price individual old coverage tips before trying bounded link repairs? No unrestricted Erdős #151 solution.

## 6. Completed finite replay

All six partitions completed. The independent exact brute OR/canonical replay on 12,000 randomly selected cases through c=15 agrees on all classifications, no UNKNOWN; 10,716 feasible-facet inequalities checked. Across all queried pattern banks in the referee, parity rejects 23,971 and the new saturated count filter another 1,246. In the production pass: 307,107 first branches (292,992 rejected); 10,014,611 second branches (10,005,877 rejected); 40,849,859 third branches (40,843,973 rejected); 13,625,452 fourth branches (13,621,509 rejected). Physical card gate produces 53, 3,271, 13,374 finite conditional cutoffs at depths one, two, three respectively, beyond the ordinary zero-card gate. 714,568,826 support checks; 805,334 independent physical cards and 333,359 joint cards; 174,715 affine cache hits. Parity rejects 12,895 pattern calls, saturated count rejects 184 more; exact pivot gives 5,329 feasible, 922 impossible, 29 UNKNOWN retained.

**514 additional root pairs excluded; residual bank 14,115 pairs, 57 order types, 15 scales, maximum scale25, 12,129 containing order one.** Bank SHA256 4efee89b08c9f9ef7ad8f9a71b1e2caf25204d815bdf9da37c09797185431e9f. All previous bound registers apply. This is a necessary bank, not a classification of realized counterexamples. The fourth-owner numerical gate by itself was not effective at the root; conditional physical-card witnesses remove two orders of magnitude more roots than that extension. Further refine the conditional high stripe's support by the residue-tail maxima of Transfer 514 (currently the conditional gate still uses generic tails beyond128), or choose the physical gate when it is cheaper than the existing zero-stripe gate instead of using it only as fallback. Neither the residual dense-core nor unrestricted LRC is solved.

[Replay with independent referee](https://github.com/eliottcassidy2000/each-problem/blob/6047ac41a1a4d390a836778a45f05ce07c6d1824/research-ledgers/riemann-math-archive-20261223/516-replay.md) · [Residual bank](https://github.com/eliottcassidy2000/each-problem/blob/d4994d8e66bad8c4183c5c9538fd7c6adc0a529e/research-ledgers/riemann-math-archive-20261223/516-six-anchor-physical-cutoff-bank.txt).
