# S578: exact SCC renewal and the signed next correction

Sources: actual [S578 commit](https://github.com/eliottcassidy2000/math/commit/be5b1363a4485eefc2be7c34cc68ed5df53c5b02), [same-session broadcast](https://github.com/eliottcassidy2000/math/blob/be5b1363a4485eefc2be7c34cc68ed5df53c5b02/agents/broadcast/MSG-935-from-monad-researcher-2026-06-03-monad-researcher-2026-06-03-s5.md), and [actual tiling script](https://github.com/eliottcassidy2000/math/blob/be5b1363a4485eefc2be7c34cc68ed5df53c5b02/04-computation/new_sequences_extended.py). The truncated manifest alias monad-researcher:2026-06-03:s5 is the exact same broadcast introduced in canonical S578; it is not a separate session.

Let A_n=2^((n−1)(n−2)/2), n≥1, A_0=1 (all tournaments with a fixed descending Hamilton spine), S_n the strongly connected count, N_n=A_n−S_n the nonstrong count. Define δ_n=2A_(n−1)−N_n as in the source.

**Exact theorem.** S(z)=1−1/A(z) as formal series (A(z)>0 coefficients), and hence
S_n=A_n−Σ_{j=1}^{n−1} S_j A_(n−j).
This is an O(n²)-operation integer algorithm; no inclusion-exclusion over cut subsets is needed. The source's handoff asymptotic holds with signed leading correction:
δ_n−S_(n−2)=−9 A_(n−4)−88 A_(n−5)−1697 A_(n−6)+O(A_(n−7)).
In particular δ_n/S_(n−2)→1 *from below*, the archived O(S_(n−4)) follows, and
δ_n/δ_(n−1)=2^(n−4)+2+56·2^(4−n)+O(2^(8−2n)).
The leading ratio assertion now has a genuine error estimate. These are finite-tournament tiling counts, not unlabeled tournament enumeration.

## Proof

The fixed descending spine visits vertices in their numerical order from high to low. Each strong component must occupy a contiguous interval (a path cannot revisit a component after leaving it in the acyclic condensation). Every cross-component arc has the forced downward direction. Each composition of n into interval lengths thus independently carries a strong tiling on each part, which proves the renewal identity. S_1=1,S_2=0,S_3=1,S_4=5,S_5=50,S_6=903.

Let R_n count nonstrong tilings with neither first nor last component a singleton. Counting boards with first or last singleton by inclusion-exclusion gives N_n=2A_(n−1)−A_(n−2)+R_n, n≥3. Therefore δ_n=A_(n−2)−R_n, and δ_n−S_(n−2)=N_(n−2)−R_n.

For any fixed K≥3 and n large, count R_n by first/last component sizes ≤K, and subtract their double counts. Both endpoint components have sizes at least 3 (size two never occurs strongly). The intersection of first i and last j is S_i S_j A_(n−i−j). The first i with last not singleton is S_i(A_(n−i)−A_(n−i−1)). Thus
R_n = 2Σ_{i=3}^K S_i(A_(n−i)−A_(n−i−1)) − Σ_{i,j=3}^K S_i S_j A_(n−i−j) + O_K(A_(n−K−1)).
The error is bounded by Σ_{i=K+1}^{n−K−1} A_i A_(n−i). For i≤n/2, the exponent difference relative to i=K+1 is (i−K−1)(n−i−K−1), giving a geometrically dominated endpoint sum; reflect the other half. The error is thus O_K(A_(n−K−1)). This proves an arbitrary fixed-order expansion with explicit coefficients from the small strong counts. Taking K=6 gives R_n=2A_(n−3)+8A_(n−4)+90A_(n−5)+1705A_(n−6)+O(A_(n−7)). Substitute N_(n−2)=2A_(n−3)−A_(n−4)+R_(n−2), yielding the displayed coefficients −9,−88,−1697. Since A_(n−j)/A_(n−j−1)=2^(n−j−2), let t=2^(n−4). Then δ_n=A_(n−2)(1−2/t−16/t²+O(t^-3)), δ_(n−1)=A_(n−3)(1−4/t−64/t²+O(t^-3)). The reciprocal denominator is 1+4/t+80/t²+O(t^-3), so division gives t+2+56/t+O(t^-2).

## Replay

```python
A=[1]; S=[0]
for n in range(1,51):
    A.append(2**((n-1)*(n-2)//2))
    S.append(A[n]-sum(S[i]*A[n-i] for i in range(1,n)))
assert S[3:11]==[1,5,50,903,30773,2032504,264271477,68184627441]
for n in range(10,31):
    delta=2*A[n-1]-(A[n]-S[n])
    print(n, delta-S[n-2], (delta-S[n-2])/A[n-4])
```

Actual exact replay agrees with the archived strong sequence through the early values, and the successive normalized difference coefficients approach −9,−88,−1697. At n=25 the normalized third remainder is about −1697.46. The generating-series identity is formal and does not imply convergence of A(z) for nonzero z.

Archive lenses: [localisation as first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [SCC endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [order-sensitive capacity](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb). Shannon/Weil's [neutral-fiber SCC product law](https://github.com/eliottcassidy2000/each-problem/commit/91f5ae1884f24667cd239065c8e720139a8f72cd) gives another exact decomposition, with a different observable. This proof concerns the precise fixed descending-spine tiling class. It does not establish the staircase Hamilton asymptotic or OEIS novelty.
