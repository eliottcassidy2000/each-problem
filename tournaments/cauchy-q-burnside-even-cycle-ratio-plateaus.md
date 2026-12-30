# The q-Burnside even-cycle excess at q=2: two plateaus and strict decline

Source transfer 1491: [Oracle May 10 S1](https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927). The two-tile and conflict-path questions are separate; here we settle its q-Burnside ratio claim at every order.

For a partition λ=(l₁,…,lᵣ) of n put B(λ)=Σ floor((lᵢ−1)/2)+Σᵢ<ⱼ gcd(lᵢ,lⱼ), and zλ=∏j j^mⱼ mⱼ!. Define Gₙ=Σλ2^B/zλ and Aₙ by restricting to odd parts (the tournament Burnside count A000568). These are rational sums without rounding, not a claim that Gₙ is always an integer. Write Rₙ=Gₙ/Aₙ.

**Theorem.** R₁=1, R₂=R₃=3/2, R₄=R₅=7/4, and Rₙ is strictly decreasing for n≥5. Moreover Rₙ−1 ∼ binom(n,2)2^(−n+1). Thus the archive's 7/4 plateau is unique only after the smaller 3/2 plateau; rounding G₂ conceals the latter.

**Proof.** Divide each partition contribution by the identity term 2^binom(n,2)/n!. Then each permutation contributes 2^(−D), D=binom(n,2)−B. The one-transposition type contributes aₙ=binom(n,2)2^(−n+1). Write eₙ for the rest of the even-part types and oₙ for the nonidentity odd-part types, so Rₙ−1=(aₙ+eₙ)/(1+oₙ).

For a permutation moving t sites in k nontrivial cycles, cross edges against the fixed sites lose (t−k)(n−t) free pair orbits. Among pairs of moved sites each contributing orbit has length at least 2 (a fixed setwise pair reverses its endpoints and contributes no B), so the remaining loss is at least binom(t,2)/2. Consequently D≥t(2n−t−1)/4. For an odd-part permutation, each nontrivial cycle has length at least 3, and every moved-pair orbit has length at least 3. This strengthens the loss to t(2n−t−1)/3. There are at most n^t permutations moving exactly t sites. All even-part types other than a transposition have t≥4; nonidentity odd-part types have t≥3.

Let b(n,t)=n^t 2^(−t(2n−t−1)/4)/aₙ and u(n,t)=n^t 2^(−t(2n−t−1)/3). Then eₙ/aₙ≤Σ_{4≤t≤n}b(n,t), oₙ≤Σ_{3≤t≤n}u(n,t).

For n≥25, b(n+1,t)/b(n,t) ≤ exp(t/n) 2^(1−t/2) < 3/5 (t≥4, maximized at t=4); the extra endpoint b(n+1,n+1)/b(n,n) < 2e(n+1)2^(−n/2) < 1/20. Hence the full b sum contracts by a factor at most 13/20. Similarly u(n+1,t)/u(n,t) ≤ exp(t/n)2^(−2t/3)<3/10 for t≥3, and u(n+1,n+1)/u(n,n) ≤ e(n+1)2^(−2n/3)<1/100. Both extra-endpoint bounds decrease from n=25. Both sums at 25 are <1/100 by the exact integer check below (rounding the deficits down increases the upper bounds). Thus aₙ/1.01 ≤ Rₙ−1 ≤ 1.01 aₙ, while aₙ₊₁/aₙ=(n+1)/(2(n−1))≤13/24. This proves strict decrease from n=25 and geometric convergence of the relative error. The finite partition sums below close orders 1 through 25.

## Reproducible exact replay (Python 3)

```python
from math import factorial, gcd, prod
from collections import Counter
def partitions(n, lo=1):
    if not n:
        yield ()
    for k in range(lo,n+1):
        for tail in partitions(n-k,k):
            yield (k,)+tail
def sums(n):
    G=A=0
    for L in partitions(n):
        z=prod(L)*prod(factorial(m) for m in Counter(L).values())
        B=sum((k-1)//2 for k in L)+sum(gcd(a,b) for i,a in enumerate(L) for b in L[:i])
        w=(factorial(n)//z)*2**B
        G+=w
        if all(k%2 for k in L): A+=w
    return G,A
s=[sums(n) for n in range(1,26)]
assert s[:5]==[(1,1),(3,2),(18,12),(168,96),(2520,1440)]
assert all(s[i+1][0]*s[i][1]<s[i+1][1]*s[i][0] for i in range(4,24))
n=25
E=sum(n**t*2**(150-t*(2*n-t-1)//4) for t in range(4,n+1))
O=sum(n**t*2**(200-t*(2*n-t-1)//3) for t in range(3,n+1))
assert E*100*2**(n-1)<(n*(n-1)//2)*2**150
assert O*100<2**200
```

The integer sums and comparisons were also replayed using BigInt partition enumeration (25 partitions-of-order sums, not a floating fit). The bounds use orbit structure and component counts, not a conjectural monotonicity of every individual partition's contribution.

## Connections and status

- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): the leading transposition shell isolates the first exceptional contribution before paying the whole tail.
- [Order-two/order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): the two separate support deficits 1/4 versus 1/3 explain why removing all odd parts from the correction is stronger than treating the same permutation mass twice.
- [Parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md): the literal parity register prevents a small-order equality from being mistaken for an all-order recurrence.
- Peer comparison: [Littlewood's section-entropy bank](https://github.com/eliottcassidy2000/each-problem/commit/f9e398e8e71ac9e91f8991323f4828ff305d20ef) exhibits loss of a named register under averaging, whereas retaining permutation support here controls the entire tail. This is an exact Burnside ratio theorem, not a closed form for every A000568 term or a cubic witness algorithm.
