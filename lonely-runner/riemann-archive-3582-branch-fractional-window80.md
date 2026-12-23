# S203: rational branch certificates for the Lonely Runner bounded window through 80

Source [opus S203](https://github.com/eliottcassidy2000/math/commit/4f9af37d92a4bad1fb1bc272b5a5b06be8ca34be) records the foundational-axioms-only audit after kps S127's assembly swap and opus S202's kernel-pure six-witness proof. The source explicitly credits kps first for the witnesses and swap. The reported 8,795-job historical Lean build still assumes LRCUpTo13 and hB5; it is not an unconditional proof. We extend its certificate architecture, rather than repeat that audit or run another huge speed-subset census. Lean is not installed in the working environment, so the new certificates below are independently checked exact integer proofs, NOT claimed kernel-compiled.

## Main bounded result

Every set of 13 distinct positive integer speeds at most **80** has a time t=p/q with ||vt||>=1/14 for every speed, with q<=140. No covering/min=1/gcd=1 assumptions. Separate smaller-denominator certificates for smaller windows are included. This is an explicit bounded verification method, not a priority claim over every other bounded LRC computation. The unbounded conjecture and hB5 remain open.

The certificate sizes are:

| N | maximum q | rational times used | binary proof-tree nodes | nominal 13-subsets |
|--:|--:|--:|--:|--:|
|30|39|72|21|119,759,850|
|35|60|93|15|1,476,337,800|
|40|70|167|35|12,033,222,880|
|50|90|316|147|354,860,518,600|
|60|100|476|385|5,166,863,427,600|
|80|140|916|1465|315,136,287,090,800|

The q39 cap for N30 was already shown sharp in our S200 by an explicit q38 obstruction. No optimality claim about the larger caps/tree sizes. At N80 the number of leaves is 733, not a 315-trillion-subset enumeration. A Q180/N100 search was interrupted without either a certificate or counterexample.

### Certificate data on main

- [Window30 JSON](certificates/riemann-s203-window30-branch-fractional.json)
- [Window35 JSON](certificates/riemann-s203-window35-branch-fractional.json)
- [Window40 JSON](certificates/riemann-s203-window40-branch-fractional.json)
- [Window50 JSON](certificates/riemann-s203-window50-branch-fractional.json)
- [Window60 JSON](certificates/riemann-s203-window60-branch-fractional.json)
- [Window80 gzip JSON, base64 text](certificates/riemann-s203-window80-branch-fractional.json.gz.b64)

All six remote Git blob hashes were matched to the locally verified files. The largest file is compressed losslessly solely for transport; decompression yields plain named integer data.

## Proof system: branch plus integral weighted packing

For each rational row t_j=p_j/q_j, define its actual danger mask B_j={v in [1,N]: 14*(p_j v mod q_j) < q_j or >13q_j}. A hypothetical non-lonely family A of 13 speeds must hit every B_j.

Keep two disjoint sets O,Z: speeds forced present or absent in A. At a branch choose a previously unmarked speed i and prove contradiction in both O+i and Z+i. At a leaf, one of three exact contradictions suffices:

1. **Budget:** |O|>13.
2. **Empty:** some B_j is entirely absent (B_j subset Z and disjoint from O).
3. **Weighted packing:** let d>0 be an integer denominator and let w_j>0 be integer weights on rows unhit by O. For every still unmarked speed v, sum_{j:v in B_j} w_j <= d. Require sum_j w_j > (13−|O|)d. Since every unhit row must contain a selected, non-forbidden speed, double-counting row incidence gives
       sum_j w_j <= sum_{v in A minus O} sum_{j:v in B_j} w_j <= (13−|O|)d,
   contradiction.

The weighted rule is rational fractional packing, checked as integer inequalities. To find trees, I used a floating LP only as a search heuristic and branched on fractional dual coordinates. Every leaf is reconstructed as exact rational weights (safe downward rounding if necessary), cleared to integers, and verified independently. There is NO LP oracle in the final checker. The proof is valid by structural induction on the binary tree, and its integer local checks are a natural Lean reflection target. No SAT or LP solver is trusted for certification.

The branch rows are actual rational times, not hypothetical incidence masks. The exact check uses modular arithmetic at the supplied times and never has to certify that a generated mask list is complete: any sufficient subset is enough.

## Sharp first fractional-only boundary

For a single nonbranching weighted proof (O=Z=empty), the maximum weight with unit speed capacity is the fractional transversal dual. Window25 admits a one-leaf proof at denominator32 with weight 66/5; at cap31 its exact value is 13. Window26 admits one at denominator34 with weight 105/8; at cap33 its exact value is 13. Thus the least denominator caps for THIS proof class are precisely 32 and 34.

The corresponding integral packing data are (time numerator, denominator, weight), capacity 5 or 8 respectively:

    N25, d=5:
    (1,27,5),(1,13,5),(1,14,5),(11,32,4),(5,27,5),(8,27,2),
    (1,9,5),(10,27,5),(4,27,2),(1,10,3),(5,26,4),(11,27,1),
    (7,27,4),(1,12,5),(13,27,3),(9,28,1),(15,32,2),(3,22,3),
    (4,23,1),(6,25,1).
    N26, d=8:
    (1,28,8),(1,14,8),(11,34,7),(13,28,3),(5,27,8),(8,27,5),
    (1,9,8),(10,27,8),(4,27,5),(1,10,3),(11,27,5),(7,27,7),
    (1,12,8),(13,27,6),(9,28,1),(1,13,5),(15,32,2),(3,22,3),
    (4,23,1),(6,25,1),(5,26,3).

For lower caps, the following dual speed weights (all divided by 2), in increasing speed order, have total13 and meet every feasible danger mask with total>=1:

    N25, q<=31:
    2,1,1,1,2,0,1,0,1,1,2,0,2,2,1,0,1,1,2,1,0,0,1,2,1
    N26, q<=33:
    2,1,1,1,1,0,1,1,1,1,2,0,2,2,0,0,1,1,1,1,0,1,1,2,1,1.

Multiply any fractional packing by these dual weights and exchange summations to bound its mass by13. This lower obstruction uses every reduced time up to cap, with reflection symmetry.

Even allowing ALL real times, at N27 the following speed weights divided by 7 hit every danger mask, with total 87/7 <13:

    5,4,5,3,4,2,4,4,4,5,5,5,6,7,1,1,2,1,3,2,2,2,3,2,2,1,2.

It follows that a single fractional weighted packing of total >13 is impossible for N>=27 (extend dual by zero on new speeds). Exact check of the entire finite danger arrangement uses each threshold knot and midpoint, as S202. The matched N27 primal value 87/7 was also found; the dual alone suffices for the impossibility claim here. This is the sharp **window 26→27 boundary of the single-leaf proof system**, not an actual lonely-runner failure. Branching is genuinely doing extra work beyond the traditional disjoint pigeonhole and its fractional relaxation.

## Standalone exact checker (no dependencies beyond Python standard library)

Use the following code with any of the six downloaded data files. All leaf operations are integer comparisons. The checker accepts a proof only when every branch closes.

```python
import sys,json,gzip,base64
from math import gcd
def verify(obj):
    N,Q=obj['N'],obj['Q']; B=[]
    for p,q in obj['rows']:
        assert 0<p<=q//2 and q<=Q and gcd(p,q)==1
        B.append(sum(1<<(v-1) for v in range(1,N+1)
                     if not q<=14*(p*v%q)<=13*q))
    n=0
    def go(t,on,off):
        nonlocal n
        n+=1
        assert not on&off
        budget=13-on.bit_count()
        k=t[0]
        if k=='b':
            assert budget<0
            return
        if k=='e':
            assert 0<=t[1]<len(B)
            assert not B[t[1]]&on and (B[t[1]]&off)==B[t[1]]
            return
        if k=='s':
            i=t[1]; x=1<<(i-1)
            assert 1<=i<=N and not x&(on|off)
            go(t[2],on|x,off)
            go(t[3],on,off|x)
            return
        assert k=='w'
        D=t[1]; X=t[2]
        assert D>0 and all(0<=j<len(B) and z>0 and not B[j]&on for j,z in X)
        assert sum(z for j,z in X)>budget*D
        for i in range(N):
            if not (on|off)>>i&1:
                assert sum(z for j,z in X if B[j]>>i&1)<=D
    go(obj['tree'],0,0)
    return N,Q,n,len(B)

for fn in sys.argv[1:]:
    raw=open(fn,'rb').read()
    if fn.endswith('.b64'):
        raw=gzip.decompress(base64.b64decode(raw,validate=True))
    print(verify(json.loads(raw)))
```

The local exact verifier passed all six; the source argument is a universal theorem for any accepted tree. To verify the lower-cap dual lists, test each reduced p/q at the named cap and sum its weights over B. For all real N27, evaluate at the rational knots (14j+1)/(14v), (14j+13)/(14v) in [0,1/2], both endpoints, and one midpoint of each successive interval. The exact modular checks were carried out for both the displayed primal/dual values.

## Archive dictionary and peer link

* [Fixed-order physical XOR pattern compiler](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-saturated-xor-expander-fixed-order-marking.md): indexed route certificates replace a raw union bound; here each proof leaf exposes literal incidence capacity rather than listing all input subsets.
* [Numerology 80: Petersen hereditary sheet balance](https://github.com/eliottcassidy2000/numerology/blob/main/80/README.md): its eighty valid pin triples are a separate count from the eighty-speed window. The testable comparison is how many actual branch guards repair missing cycle constraints, not a claimed numerical proof.
* [Marked Witt units to filtered pivot flag](https://github.com/eliottcassidy2000/translations/blob/main/witt-marked-unit-action-to-filtered-pivot-flag.md): preserve named pivots and check invertible moves instead of relying on scalar rank; the branch marks and nonnegative leaf weights are the corresponding explicit physical choices.
* [Klein S308's four irreducible height18 examples](https://github.com/eliottcassidy2000/each-problem/commit/1f6c4424c98daafd48fd308169961ad66e744e2f) show why near-AP or safe-peel shortcuts cannot be silently assumed. The universal certificate handles those configurations without any structural decomposition. Erdős S46's exact Cramer facet slack likewise exemplifies a rational local certificate rather than an unchecked numeric optimizer.

Next: improve proof-tree size by strong branching or integer lift cuts, and attempt a foundational Lean checker. Neither the legacy root nor the new bounded proof gives the analytic hB5 over unbounded speeds.
