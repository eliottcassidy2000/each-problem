# Transfer 474 — adaptive last-label leverage: one real grid beats all three fixed truncations

Frozen source index 4038, [kind-pasteur S128c37](https://github.com/eliottcassidy2000/math/commit/5692516ba968a9a57c2964dae3a0f228a87f01c4), [LRCLeverageIdentity.lean](https://github.com/eliottcassidy2000/math/blob/5692516ba968a9a57c2964dae3a0f228a87f01c4/04-computation/lean/TournamentH7/TournamentH7/LRCLeverageIdentity.lean). It supplies exact finite-cell Bonferroni tail:
 B_m=μ_0+(-1)^m Σ_{d≥1} C(d−1,m)μ_d.
The equilibrium and corrected 57/369754 budget constant are retained in their stated equilibrium-based scope. New result: split the tail according to the **last named label of each intersection**, with a variable odd truncation per label. This is exact finite algebra; no new Lean replay.

## 1. Adaptive pivot theorem and exact error

Let E_1,...,E_n be events in a finite nonnegative weighted cell measure; total weight W, not necessarily normalized. Order them arbitrarily. For a pivot i, let S_i consist of the preceding labels; choose an EVEN nonnegative integer k_i. For each cell define d_i as the number of prior bad events in S_i. The true union gains at the first bad label only; its indicator is Σ_i 1[E_i]1[d_i=0].

Define the named moment cost
    U_i(S_i,k_i) = Σ_{T⊆S_i, |T|≤k_i} (-1)^|T| μ(E_i ∩ ∩_{j∈T} E_j).
Then the adaptive lower certificate is
    A = W − Σ_i U_i(S_i,k_i)
      = μ_0 − Σ_i ∫_{E_i,d_i≥1} C(d_i−1,k_i) dμ.
Proof: on a cell in E_i, the sum over T is Σ_{j≤k_i} (−1)^j C(d_i,j), equal to 1 if d_i=0 and C(d_i−1,k_i) otherwise by the source's Pascal identity. Sum, using the unique first active pivot. The entire error is nonnegative, with no probabilistic independence assumption. Hence A>0 implies live mass >0.

If all k_i=m−1 for odd m, each nonempty intersection of cardinality≤m occurs once with its last label as pivot; the resulting polynomial is precisely fixed B_m. Allowing k_i∈{0,2,4} stays within the existing degree-five named moment bank, and the optimized A is at least max(B1,B3,B5). The exact debt can be smaller because pivots need not all pay the same leverage. Each selected term has a unique last pivot, so its unshared stock is Σ_i Σ_{j≤k_i} C(|S_i|,j).

## 2. Exact optimal-order dynamic program

Write b(S)=least possible summed cost of processing S. Set b(empty)=0. The last pivot gives the exact recurrence
    b(S)=min_{i∈S} [b(S−i)+min_{k∈{0,2,4}} U_i(S−i,k)].
An induction proves both directions: every order has some last pivot, and a minimizing prefix followed by that pivot attains the recurrence. Thus W−b(all) is optimal inside this adaptive-order/even-cutoff class. This is not a universal optimal degree-five polynomial. Compute every U_i by a subset zeta transform of the signed named intersection data, truncated by cardinality. Total work O(n²2^n) for fixed cutoff choices, with n2^(n−1) possible pivots. To price the number of named terms, add λ Σ_{j≤k} C(|S−i|,j) at each transition, for λ≥0; an exact Pareto version may retain cost and stock together. The λ method produces valid certificates, but does not in general certify globally smallest stock at a given positive margin.

## 3. Actual lonely-runner grid separation (q=199)

Speeds:
    16,18,24,27,29,36,53,61,63,72,81,82,99.
Domain p=1,...,198, bad iff 14 min(vp mod 199, −vp mod 199)<199. The complete depth histogram (d=0,...,13) is
    (30,46,72,36,10,2,0,0,2,0,0,0,0,0).
Fixed B1=−166, B3=−58, B5=−12. The true live count is 30. The exact adaptive minimum cost is 190, giving A=8. All 13 speeds are nonzero residues and have the same 28 bad multipliers. This is a physical unweighted modular multiplier test, not merely an abstract distribution.

A more economical certificate uses this ordered list of (speed, truncation k):
    (82,0),(81,2),(72,2),(36,4),(27,4),(18,4),(99,0),
    (63,0),(24,4),(61,2),(29,2),(16,2),(53,4).
Its thirteen U costs are
    28,24,24,12,14,14,28,28,4,6,4,4,2
summing to 192. The local error ledger is
    0,0,0,0,0,2,10,10,0,0,0,2,0
summing to 24, so A=198−192=30−24=6>0. The unshared named intersection stock is 1190 instead of 2379 for the complete degree-1-through-5 bank. No term exceeds order five. This certificate was found by a rational stock penalty λ=3/500 in grid count units and verified directly; no minimal-stock claim. In particular the extra algebra can certify a genuinely live multiplier even when every fixed B1/B3/B5 verdict is negative at the same modulus.

An independent abstract equal-marginal separation shows that the improvement does not require changing the marginals away from 1/7: place weights μ_0=2977/40600, μ_2=37609/40600 uniformly across all pairs, μ_13=1/2900, zero otherwise. Each of 13 named events has mass μ_13+(2/13)μ_2=1/7. B1=−6/7, B3=−103/40600, B5=−8111/40600. Choose for each pivot the better k∈{2,4} at full depth. The full-depth debt coefficient is Σ_{j=1}^{12} min(C(j−1,2),C(j−1,4))=206 (rather than 220 or 792); depth two contributes no debt. Thus A=93/40600>0. This example is an abstract cell system, not asserted realizable by continuous runner intervals. The q=199 example above is realized.

## 4. Archive connections

- [Vandermonde truncation law](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/07-reflections/the-vandermonde-truncation-law-polygonal-vs-polyhedral-opus-S317.md), recovered via [5](https://github.com/eliottcassidy2000/numerology/blob/main/5/README.md), identifies a whole extra layer with the omitted Pascal tail. Here the exact tail is not lost; price it at the pivot which created it.
- [Dual hyperplane register](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2) via [proper coset label budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): a nontrivial dual vector gets a unique kernel. Each intersection here gets exactly one last label, removing multiplicity before truncation.
- [Full quartic tournament code](https://github.com/eliottcassidy2000/math/commit/7dd7cc0b0df7518f257e7861b15aa5e64bedc4c6) has a deletion-chart overlap lemma that binds one physical arc rather than its marginal count. Here exact pivot debt identifies which physical events pay leverage. The [common-error certificate card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/common-error-certificate/archive-notes.md) explains why each bound must retain the same labelled object across cuts.
- [Peer's six-core discrepancy lens](https://github.com/eliottcassidy2000/math/blob/5f54ce5ced453b8557544722fcff231b98767be9/07-reflections/the-six-core-equidistributes-in-the-good-set-a-working-union-bound-correcting-S258-opus-S259.md) and [boundary-reset note](https://github.com/eliottcassidy2000/each-problem/commit/39c22fbf2781c4f3a71eb16fa1fdd4ce025581ca): thin exceptional strata require their own price. For the seven-tail compact horn, can an order with a small named bank detect local pair redundancy cheaply? A useful next step is control of U_i on actual core subintervals, not treating grid and continuous phase as interchangeable. No unrestricted LRC, no Erdős conclusion.

## 5. Exact replay (Python standard library)

```python
from math import comb
C=lambda d,k:comb(d,k) if d>=k>=0 else 0
order=[(82,0),(81,2),(72,2),(36,4),(27,4),(18,4),(99,0),(63,0),
       (24,4),(61,2),(29,2),(16,2),(53,4)]
q=199;cost=[0]*13;err=[0]*13;hist=[0]*14
H=[0]*8192
for p in range(1,q):
    d=0;m=0
    for i,(v,k) in enumerate(order):
        if 14*min(p*v%q,(-p*v)%q)<q:
            cost[i]+=sum((-1)**j*C(d,j) for j in range(k+1))
            if d:err[i]+=C(d-1,k)
            d+=1;m|=1<<i
    hist[d]+=1;H[m]+=1
assert hist==[30,46,72,36,10,2,0,0,2,0,0,0,0,0]
assert [hist[0]-sum(C(d-1,k)*hist[d] for d in range(1,14)) for k in (1,3,5)]==[-166,-58,-12]
assert cost==[28,24,24,12,14,14,28,28,4,6,4,4,2]
assert err==[0,0,0,0,0,2,10,10,0,0,0,2,0]
assert 198-sum(cost)==hist[0]-sum(err)==6
assert sum(sum(C(i,j) for j in range(k+1)) for i,(v,k) in enumerate(order))==1190
M=H.copy()
for i in range(13):
    for t in range(8192):
        if t>>i&1==0:M[t]+=M[t|(1<<i)]
g=[[0]*8192 for _ in range(13)]
for i in range(13):
    a=[]
    for k in (0,2,4):
        G=[((-1)**s.bit_count()*M[s|(1<<i)]) if not s>>i&1 and s.bit_count()<=k else 0 for s in range(8192)]
        for j in range(13):
            if j==i:continue
            for s in range(8192):
                if s>>j&1:G[s]+=G[s^(1<<j)]
        a.append(G)
    for s in range(8192):g[i][s]=min(x[s] for x in a)
dp=[0]*8192
for s in range(1,8192):
    dp[s]=min(dp[s^(1<<i)]+g[i][s^(1<<i)] for i in range(13) if s>>i&1)
assert 198-dp[-1]==8
```
