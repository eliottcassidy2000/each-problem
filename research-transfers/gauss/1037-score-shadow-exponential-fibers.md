# Transfer 1037 — the named-score shadow has exponentially separated Hamilton fibers

Source: https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01 (Opus S100, seven shadow tools). The archived uniform-accuracy and unconditional anonymity claims require a distribution, not merely completeness.

## Exact obstruction
Use vertex labels 0,...,4, enumerate pairs i<j lexicographically, with bit 1 denoting i→j. Masks 12 and 41 both have named outdegrees (2,1,2,2,3); their Hamilton path counts are respectively 11 and 13. The following complete path recurrence is sufficient to reproduce the small certificate:

```python
def data(mask):
    n=5
    a=[[0]*n for _ in range(n)]
    k=0
    for i in range(n):
        for j in range(i+1,n):
            a[i][j]=(mask>>k)&1
            a[j][i]=1-a[i][j]
            k+=1
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for U in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if not (U>>j)&1 and a[i][j]:
                    D[U|(1<<j)][j]+=D[U][i]
    return [sum(row) for row in a],sum(D[-1])
assert data(12)==([2,1,2,2,3],11)
assert data(41)==([2,1,2,2,3],13)
```

Take r named blocks of size five, each independently one of these boards, with every arc between blocks oriented forwards. In any Hamilton path the blocks occur consecutively in their fixed order, so H is the product of their H's. All 2^r boards have exactly the same **named** score vector (add 5(r-i) on block i, numbered 1..r), yet the attainable H values are 11^(r-k)13^k, k=0..r. In particular maximum/minimum=(13/11)^r. If a predictor uses only that common score vector, its worst endpoint relative error is at least (13^r-11^r)/(13^r+11^r), which tends to one. Indeed minimax at the endpoints is the harmonic mean, obtained by equating the two relative errors. No uniform relative-accuracy theorem can follow from completeness. Score-derived triangle counts do not repair this ambiguity: c3=binom(n,3)-sum_i binom(d_i,2).

The unconditional privacy claim also fails: a named transitive score vector has exactly one realization (remove the unique source recursively). Even a strong board can be constructed with explicitly limited privacy at a given order: reverse just the end-to-start arc in a transitive n-board. Every balanced subset of arcs to reverse decomposes into directed cycles, each of which uses the unique backward arc. Therefore a nonempty balanced subset is exactly a single cycle determined by a nonempty subset of the n-2 interior vertices. Including the empty reversal, its named-score fiber has 2^(n-2) realizations. This is an exact example, not a claim of minimum strong fiber size.

Connection to Littlewood's current noisy Moore comparison bank: scores are a cut read, and balanced reversals are the unobserved circulation. More generally for any oriented connected graph and edge log-ratio vector x, the l∞ distance to gradients is max_C |sum_C x|/|C| over simple cycles: one direction is telescoping, the other is feasibility of the two signed difference inequalities per edge, equivalently no negative directed circuit. If a retained check bank B spans cycle space, its sharp worst repair tariff under |Bx|≤δ is
δ max_C min{||λ||_1 : B^T λ = c_C}/|C|.
This is linear-program duality applied to each cycle, then the finite maximum. If the check bank loses span, an undetected circulation can be scaled arbitrarily. Thus the exact erasure question for Littlewood's 57-cycle Petersen certificate reduces to signed l1 representation after each erased subset, not simply the number of checks. Source: https://github.com/eliottcassidy2000/each-problem/commit/f43491e2466722582687a419661889be0f02a89e. No numerical erasure tariff is asserted here.

Three archive lenses (different kinds of failure of coarse observations):
- https://github.com/eliottcassidy2000/math/commit/a24ca95c7021b3c7309312ae574931ce49878a97 — klein-2026-07-04-S128: covering-min spectrum isolated-min at deep well 14/183 (gap 35/16287), monotone in swap-depth, deep well = GLOBAL covering-min (HYP-4086; multiswap enum + freeslot/bounded checks + reflection). Deleted duplicate LRCDeepWellLadder.lean (kps-S5 LRCOneSwapLadders is canonical). No Lean added.
- https://github.com/eliottcassidy2000/math/commit/ec5e8a40b0d2f65aef9543de7ad7050b71dd03cc — opus-2026-03-23-S228: effective tournament + BBK descent chain
- https://github.com/eliottcassidy2000/math/commit/3baa6c7dd5db9b93316050ecef1c6174eaf965bb — boxeph-2026-07-09-S13: HYP-5862 REFUTED -- 3a-ruler/anchor incompatible with covering (mod-3 duty = kill set; 20% rulers dead, exact 2650-set bank); hB5 doubling-rich arm is measure-route-only; script+out+log
