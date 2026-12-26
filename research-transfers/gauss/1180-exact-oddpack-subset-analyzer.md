# Transfer 1180 — exact occurrence-packing analyzer via two subset recurrences
Source: https://github.com/eliottcassidy2000/math/commit/8461e6caebe9f1b33774c0ac2d905cd1733fc5f6 (S20j).
The v2 function independence_poly_small lists only triangles; it labels their polynomial evaluation at 2 as total H, silently omitting 5-,7-,...cycles. Its roots output also discards imaginary parts. We replace the core computation by a finite exact algorithm with no exponential dependence on the number of cycles themselves. Use directed *occurrences* modulo cyclic rotation, not mere supports.

For each nonempty subset S, compute c(S), the number of Hamilton directed cycles in T[S], using an anchored endpoint DP. For anchor a=min S, F_a(U,v) counts paths starting at a on U ending at v; base F({a},a)=1 and
    F_a(U,v)=∑_{w∈U−v} F_a(U−v,w) A[w,v].
Then c(S)=∑_{v≠a} F_a(S,v) A[v,a], for odd |S|≥3. One DP for every possible minimum anchor (use only vertices ≥a) computes all c(S) in O(n²2^n) time and O(n2^n) working memory; summing the exponentially shrinking anchor subspaces gives the bound rather than recomputing a DP per subset.

The exact packing polynomial restricted to S satisfies
    P_empty=1,
    P_S(z)=P_(S−a)(z)+z∑_{C⊆S,a∈C,|C| odd≥3} c(C) P_(S−C)(z).
Partition by whether the smallest named vertex a is unused or belongs to one unique cycle in the pack. This is exact and costs O(n·3^n) arithmetic operations by direct submask enumeration and degree ≤n/3, O(n2^n) coefficient storage. At x=2 the Rédei–Berge identity says P_V(2)=H(T). Both quantities can be computed independently by Held–Karp for a clean audit. The triangle-only version is a distinct polynomial and must be labeled accordingly; support-only and triangle-only cannot be substituted for this one.

## Executable reference (Python integer arithmetic)
```python
def odd_pack(A):
    n=len(A); N=1<<n
    assert all(A[i][i]==0 for i in range(n))
    assert all(A[i][j] in (0,1) and A[i][j]+A[j][i]==1
               for i in range(n) for j in range(i+1,n))
    c=[0]*N
    for a in range(n):
        dp={(1<<a,a):1}
        for S in range(1<<a,N,1<<a):
            if not S>>a&1: continue
            for v in range(a,n):
                if not S>>v&1: continue
                h=dp.get((S,v),0)
                if not h: continue
                if S.bit_count()>=3 and S.bit_count()%2==1 and A[v][a]:
                    c[S]+=h
                for w in range(a+1,n):
                    if not S>>w&1 and A[v][w]:
                        key=(S|1<<w,w); dp[key]=dp.get(key,0)+h
    P=[[1]]+[None]*(N-1)
    for S in range(1,N):
        a=S&-S; row=P[S^a].copy(); C=S
        while C:
            if C&a and c[C]:
                sub=P[S^C]
                while len(row)<=len(sub): row.append(0)
                for i,v in enumerate(sub): row[i+1]+=c[C]*v
            C=(C-1)&S
        P[S]=row
    return P[-1]
```
The assertion intentionally rejects absent and tied comparisons. A separate weighted partial-tournament mode can set each unobserved unordered edge to probability1/2 in both directions; the same recurrences with rational arithmetic give expected path and pack evaluations under independent completion, because no path or disjoint-cycle pack uses any physical edge more than once. This is expectation, not the Hamilton count of an observed strict digraph.

Root analysis should preserve complex conjugate pairs and evaluation via |2−r_i| with leading coefficient, not the array of real parts. For order6 mask83 the corrected output is [1,6,1], H=17, unlike the triangle-only version [1,4,1], value13. A 5-site regular carousel gives [1,7], H15, while the triangle-only version has [1,5], value11. These directly test the tool's missing-cycle bug.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1d024bb957710d92ee12c4b986ab78afc41e5e18 — opus-2026-03-23-S265: session close — speed engine
- https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805 — oracle-2026-05-17-S1: close-out session
- https://github.com/eliottcassidy2000/math/commit/7d54158471983a9343b38cee3f748ae5c06be307 — klein-2026-07-10-S246: GENERAL-(a,b) RAY EVALUATOR (HYP-5955) -- THM-688(B) completed: joint b-cover fiber (beta, s') with mid-phase (s' + a beta)/b - (c/b)alpha; exact rational arc-merging + trapezoid over enumerated breakpoints. EXACT regression on b=2 (49379/470400 EQUALITY with S237); new rays (2,3,0)/(1,3,0)/(3,4,1) verified vs exact finite-V sweeps at C/V rate (|err|*V <= 0.94); merged floor consistent; 36-class ray positivity census ALL positive (incl. top-block P). THM-688 taxonomy fully implemented; measure program's mechanical items complete. Named follow-up: constructive ray witness (THM-694 + one digit at q*bV). Script + out + canon addendum + INDEX + log + memory
The new analyzer implements the exact named recurrence underlying the odd-cycle covariance result in transfer1177. It does not fit confidence or assert physical chemical interpretation of its polynomial.

Independent JS translation of both subset recurrences and Held–Karp verified P_T(2)=H(T) on all 33867 labeled tournaments at n=1..6, including mask83 output [[6,83,17,[1,6,1]]].
