# Valuation cap three: a 64-bit cylinder forbids descent for 38 steps

Transfer S305, 2026-12-25. [Pinned cap-four theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session305_collatz_core_changes_20261113/CAP4.md) supplies a uniform 26-step mixed-sign hole-safe descent certificate using valuations up to 4. It leaves cap 3 open. Here is a substantial lower bound: **every n≡0xf0059e60382fc235 mod 2^64, n>0, has no descending endpoint through 38 signed odd steps with valuations≤3**, even without excluding 7,21 or imposing reverse-ladder safety. Thus any eventual uniform cap-three bound must be at least 39. This is a finite exact obstruction with infinitely many positive integer lifts, not proof that cap three is impossible at every depth.

## Certificate and replay

Let r=17295404080082960949, K=64, L=38. For each step both signs ±1 are tried. A branch with numerator divisible by 16 is discarded (valuation≥4). Every allowed prefix has affine form (3^j n+b)/2^A. Store its value x at representative r and cumulative denominator exponent A; at fixed j this uniquely determines b. Distinct sign words with identical (x,A) can be merged without losing any future affine image. Before testing a branch check A+4≤K, so even rejection by divisibility by16 is identical on every lift of r. Assert 3^j>2^A at every allowed child, and bound the additive threshold by b≥−5(3^j−2^A). Hence every n>5 in the cylinder has every legal nonempty prefix value strictly larger than n.

The following self-contained Python replay requires no search or external data:
```python
r = 0xf0059e60382fc235
K, L = 64, 38
Q = {(r,0)}
rows = []
rejected = 0
max_threshold = 0
for j in range(1,L+1):
    P = 3**j
    B = set()
    for x,A in Q:
        assert A+4 <= K
        for s in (-1,1):
            y = 3*x+s
            if y % 16 == 0:
                rejected += 1
                continue
            a = 0
            while y % 2 == 0:
                y //= 2
                a += 1
            assert 1 <= a <= 3
            AA = A+a
            b = (y << AA) - P*r
            gap = P-(1 << AA)
            assert gap > 0 and b >= -5*gap
            max_threshold = max(max_threshold, (-b+gap-1)//gap if b < 0 else 0)
            B.add((y,AA))
    Q=B
    rows.append((j,len(Q),max(aa for _,aa in Q)))
assert len(Q)==10838 and sum(row[1] for row in rows)==52644
assert rows[-1]==(38,10838,60)
assert rejected==10503 and max_threshold==5
```

Independent exact affine replay returned counts by depth:
1,2,2,3,3,5,6,8,11,14,18,24,31,40,51,64,82,102,130,163,208,262,328,417,523,671,852,1069,1355,1713,2170,2737,3430,4332,5448,6876,8655,10838.
Max cumulative valuation at depth j never exceeds floor(j log₂3); at depth 38 it is 60. For the representative itself a contracting-slope branch does appear at the next depth, so neither this particular family nor all depth-39 cylinders are excluded by this computation. The unrestricted 38 exclusion is stronger than an exclusion of hole-safe branches, since the latter are a subset.

The initial discovery used an adaptive residue-prefix search and then local mutations of high bits to delay the first contracting slope. The certificate is independent of that heuristic. The source's cap-four certificate gives a positive uniform horizon of 26 whereas cap three now needs >38 even in the relaxed graph. The gap is in physical valuation control rather than the small forbidden ladder cases.

## Cross-archive lenses

- [Case A/B orbit audit](https://github.com/eliottcassidy2000/math/commit/0c3f64a209a1cd40f45155afd3176d3395c55b65): separate exact orbit enumeration from its proposed incomplete formula. Here merge only coincident affine states and replay every sign, not just a greedy path.
- [Half-tiling left/right square complex](https://github.com/eliottcassidy2000/math/commit/14a2f1134f788d0c82db18ca22ef0d6e7cf9e079): symmetry can collapse genuine state multiplicity without preserving all local dynamics; this certificate uses a much stronger equality, exact affine equality, before merging. No code-theory implication.
- [Single-killer clean partition](https://github.com/eliottcassidy2000/math/commit/7b25ad4a7c44d78bca60d75fb7160ca1e1190c91): isolate the residual open class rather than claiming a finite search closes all branches. The surviving cap-three frontier demands a separate infinite argument.
- Peer [unchanged-context pure frontier](https://github.com/eliottcassidy2000/each-problem/commit/a4414cbc0562c66cbf41735600a0f039dc0cbc0b) retains true named words under a different constraint; here one integer cylinder must survive *every* allowed mixed-sign choice at the valuation cap, not just selected pure rewrites.

Next: extend the prefix exclusion or obtain a verified covering partition at cap 3. Neither this finite obstruction nor the proven cap-four mixed controller proves ordinary Collatz or supplies a tournament-ready arithmetic macro.
