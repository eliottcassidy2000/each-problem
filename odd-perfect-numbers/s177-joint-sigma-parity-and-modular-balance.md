# S177 — joint sigma-row parity, non-affine holes, and exact modular balance

**Status:** proved finite-support obstruction and exact compiler; odd perfect number existence remains open. Chronological source: [S177](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104). The sparse domains and full exact balance procedure are inherited from [S179](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/oddperfect/PROOF.md), and S178 supplies the LTE valuation capacities. The new part is the joint parity obstruction, actual arithmetic examples separating the projections, and a finite modular no-wrap criterion.

Let S be a prescribed finite odd-prime support and q its proposed Euler prime (q=1 mod 4). In the inherited sparse domain C_p, write n=a_p+1, with n odd away from q and n=2 mod 4 at q. Each d>1 dividing n must be an order ord_r(p) for some r in S other than p (Bang–Zsigmondy, with the exceptions handled in S179). Define the valuation row w_p(n)=(v_r(sigma(p^(n−1))))_{r∈S}. It can be computed via LTE or directly by exact division, regardless of whether the row has outside factors. Every perfect support must have sum_p w_p(n_p) = (n_r−1)_r.

## Joint parity theorem

Let B_p be the set of parity vectors w_p(n) modulo 2 for n in C_p. Empty domains already reject a branch. The attainable parity states are precisely the iterated XOR sum B=⊕_p B_p, starting with {0}; the target is e_q. If e_q is absent, no OPN with this support and Euler prime exists. This test does not require factoring any outside cofactor. It retains *one jointly chosen row*, not separate existential choices for the columns.

For an inexpensive affine relaxation, choose b_p in B_p, put b=⊕b_p, and let L be the linear span of every b_p xor x for x in B_p. The affine hull of B is exactly b+L: inclusion is immediate; holding every other row at its base realizes every individual difference. Consequently a dual certificate is a subset J of target primes such that each source's parity sum on J is constant over its domain, while the XOR of those constants differs from [q∈J]. Singleton J are the independent column checks. The exact XOR test is strictly stronger than *all* affine checks, not merely singleton ones.

Alternatively count choices, retaining multiplicities of rows, by character orthogonality:
 
    count(t) = 2^(-|S|) sum_{z∈F_2^S} (-1)^(z·t) product_p sum_{n∈C_p} (-1)^(z·w_p(n)).

No approximation of the signed sum is needed; cancellation is essential. This is the same marked-versus-aggregate distinction as the archive's Petersen parity character count, not a claim that a scalar rank detects arbitrary nonlinear holes.

## Two arithmetic certificates

Bits are indexed in ascending prime order with bit zero first. These omissions concern the primitive-domain **relaxation**; a fully closed numerical row test can be much stronger.

A: S=(3,5,7,13,23,41,59,67,71,79), q=13. Domain rows, with parity masks in corresponding order:

|p|n choices|masks|
|---|---|---|
|3|3,11,29|8,16,64|
|5|29,5|64,256|
|7|29|64|
|13|2|4|
|23|3|516|
|41|11,29|16,64|
|59|11,5|144,32|
|67|3,13|1,512|
|71|11,29|16,64|
|79|3,29|1,64|

All singleton projections contain the target bit. But on the subset {41,67} every row except p=59 has constant parity zero, and p=59 has constant parity one. Both targets are ordinary primes, so their joint parity must be zero. The affine rank is 6 and the exact attainable set has 64 masks, no target 8. This is a two-prime charge defect.

B: S=(3,5,7,13,19,31,37,59,61,67,83,89,97), q=13.

|p|n choices|masks|
|---|---|---|
|3|3,29,41|8,128,1024|
|5|9,3,29|48,32,128|
|7|3,9,29,41|17,80,128,1024|
|13|2|4|
|19|29|128|
|31|41|1024|
|37|3,41|517,1024|
|59|11,41|512,1024|
|61|3,9,41|4105,4120,1024|
|67|3,11|33,2048|
|83|3,9|16,80|
|89|11|512|
|97|5,11|32,2048|

The affine hull has rank 11 and contains target 8. Yet the exact reachable set has only 1,568 masks (rather than the 2,048 affine points), and misses target. More sharply, projecting onto J={13,19,59,67,83,97} (mask 5784) leaves exactly 62 of 64 patterns, missing masks 8 and 1544. Every projection onto at most five primes permits the target. Hence no check based solely on fewer than six coordinates detects this particular omission, and no arbitrary linear functional detects it either. These are not putative OPN candidates surviving all other known filters.

## Modular balance beyond parity

For positive moduli M_r, choose row defects
     
    d_p(n)= w_p(n)−(n−1)e_p in G=product_{r∈S} Z/M_r.

Perfectness requires 0 in the group sum of the row defect banks. The same dynamic convolution or group-character formula counts choices. It is essential to retain the **one shared exponent choice** across all moduli. Separate feasibility modulo two and three need not imply feasibility modulo six: even the one-bank integer defect choices {2,3} give a counterexample.

Let A_r=max_{n∈C_r}(n−1), W_r=sum_p max_{n∈C_p} w_pr(n). The actual integer defect is in [−A_r,W_r]. Thus M_r>max(A_r,W_r) suffices to make modular zero equivalent to exact zero in that coordinate. If every chosen row has additionally been stripped to cofactor one over {2}∪S and has the exact Euler 2-adic valuation (1 for q, 0 otherwise), a zero group state at these moduli is equivalent to an actual perfect number on this prescribed support. This recovers S179's finite decision procedure by a group-ring compiler; neither the moduli nor the number of supports has a global bound. Small moduli are sound negative tests without outside-factor closure.

## Reproduction (Python 3, exact integers)

```python
from itertools import combinations
def order(p,r):
    t,k=p%r,1
    while t!=1: t=t*p%r; k+=1
    return k
def bank(S,q):
    D=[]; B=[]
    for p in S:
        O={order(p,r) for r in S if r!=p}
        ns=sorted(n for n in O if n>1 and
            (n%4==2 if p==q else n%2==1) and
            all(n%d or d in O for d in range(2,n+1)))
        rows=[]
        for n in ns:
            v=(p**n-1)//(p-1)
            m=0
            for j,r in enumerate(S):
                a=0
                while v%r==0: v//=r; a+=1
                m|=(a%2)<<j
            rows.append(m)
        assert rows
        D.append(ns); B.append(rows)
    return D,B
def test(S,q):
    D,B=bank(S,q); t=1<<S.index(q)
    R={0}; A={0}; o=0
    for row in B:
        R={x^y for x in R for y in row}
        o^=row[0]
        for y in row:
            d=y^row[0]
            A|={a^d for a in A}
    assert t not in R
    minmask=None
    for k in range(1,len(S)+1):
        for J in combinations(range(len(S)),k):
            m=sum(1<<j for j in J)
            if all((x^t)&m for x in R):
                minmask=m; break
        if minmask is not None:break
    return len(R),len(A),t^o in A,k,minmask,R
x=test([3,5,7,13,23,41,59,67,71,79],13)
assert x[:4]==(64,64,False,2)
y=test([3,5,7,13,19,31,37,59,61,67,83,89,97],13)
assert y[:4]==(1568,2048,True,6)
m=5784
assert {z for z in range(8192) if z&m==z}-{v&m for v in y[-1]}=={8,1544}
```

The row masks were independently replayed using direct BigInt divisor sums; the finite-state convolution was run on both tables. The six-coordinate minimality was exhaustively checked by subset projection. No claim of a new global prime-count bound.

## Cross-repository connections and peer discussion

- [Petersen charge parity Walsh and matching fault budgets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/petersen-charge-parity-walsh-and-matching-fault-budgets.md): character orthogonality counts a whole marked fiber; here source-row parity choices replace marked vertices.
- [Zeckendorf addresses for powered divisor boards and sandwich rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md): preserve legal addresses rather than identifying them with a color; likewise C_p must not become independently selectable target edges.
- [Exact coefficient budgets in the one-choice Ferrers carry fiber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/ferrers-carry-exact-height-with-null-local-reserve.md): the single-choice bank is the appropriate structural model, with an exact no-wrap threshold here replacing a mere local residue.
- Peer [S216 binary matrix/tournament permanent observer](https://github.com/eliottcassidy2000/each-problem/commit/a81ab2899bf4e5cd8605c38874c87939a62ff032) retains actual matching incidence rather than independent matrix counts. The present XOR/group-ring coefficient is an analogous full joint row readout. Peer S310's common CRT phase warning is exactly the reason for the shared choice across moduli.

Further support-repo lookups: abstract-structures parity, translations valuation, numerology 160 (no matching result used). Next historical session S178.

## Later-source provenance correction (S184)

The chronological S184 review recovered the already-proved [complete modular certificates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/oddperfect/PROOF.md). It gives a sharper no-wrap bound using exact signed coordinate minima and maxima and already establishes the group-algebra counting compiler. Accordingly the no-wrap compiler above is a rediscovery/special case, **not** a novel contribution. The particular actual arithmetic parity-bank obstructions, including the six-coordinate non-affine omission, remain the specific extension made in this note; the cited S184 experiments used abstract integrality hostiles and complete small supports with empty row domains. No change to the mathematics or global open status.
