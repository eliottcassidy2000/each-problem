# No lower-tail hypothesis needed at six binary ranks

Use T(n)=n/2 when even and (3n+1)/2 otherwise, τ the first hit of 1 (possibly infinite), K_t the number of odd inputs before t, and D_t=K_t−t/2. Write

    c=1/(1−(log₂3)/2)=4.818841679…,
    β=1/log₂(3+1/65)−1/2=0.128005780… .

**All-clock statement.** For every fixed ε>0, outside O_ε(Y^(1−δ)) starts n≤Y for some δ>0, simultaneously at every integer t≥0,

    β L_t − ε log₂Y ≤ D_t ≤ L_t/2 + ε log₂Y,
    L_t = (min(t,τ) − c log₂Y)_+.

Consequently the six-rank lower tail is already negligible with a power saving. For a uniform start through Y, m=6 floor(log₂Y), the following are equivalent:

1. limsup E[K_m]/m ≤ 1/2.
2. K_m/m → 1/2 in probability.
3. τ/log₂Y → c in probability (infinity allowed on the exceptional set).
4. sup over **all clocks** t≥0 of |D_t| divided by log₂Y tends to zero in probability.

The upper-mean premise is **not** proved. The statements are about large-sample probabilities, not descent for every start.

## Imported result and proof

Use [Inselmann, arXiv:2402.03276v3](https://arxiv.org/pdf/2402.03276), Definition 2.6, Theorem 2.18 and Theorems 3.3–3.4. In particular the starred-density versions matter: the exceptional counts are O(Y^(1−δ)), not merely o(Y). For any fixed small η>0 one may simultaneously impose, with j=floor(c log₂ n),

* |D_t|≤η log₂ n for t≤j;
* y=T^j(n) ≤ 2n^η, by the upper trajectory estimate at j;
* τ>(c−η) log₂ n.

Also discard n<Y^(1−η). All four costs are power-saving. Thus j=c log₂Y+O(η log₂Y+1).

After j, put s=t−j≥0. If τ≤j the new discrepancy is bounded in absolute value by 1/2 since the cycle alternates. Otherwise take l=min(s,τ−j). The l pre-hit steps add at most l/2 to the discrepancy. For the lower bound, the first v=(l−71)_+ of those steps use only inputs >64: an input ≤64 would hit 1 within 71 steps, too early. The small check is

```python
def hit(n):
    t=0
    while n!=1:
        n=(3*n+1)//2 if n%2 else n//2
        t+=1
    return t
a=[hit(n) for n in range(1,65)]
assert max(a)==71 and [n for n,t in enumerate(a,1) if t==71]==[54,55]
```

With q odds on these v steps, positivity gives 1≤y(3+1/65)^q/2^v. Hence q−v/2≥βv−log₂(y)/log₂(3+1/65). The remaining at most 71 pre-hit steps lose at most 71/2, and any following cycle costs at most 1/2. Thus the discrepancy after j is between βl−O(η log₂Y+1) and l/2+O(η log₂Y+1), including D_j. For τ≤j take l=0. Replacing j by c log₂Y changes the positive-part excess by at most |j−c log₂Y|. For t≤j the claimed bounds follow directly. Choose η sufficiently small and then Y large. There is no union bound over an infinite clock bank.

## Consequences

At m the lower inequality makes E[(−D_m)_+]/m=o(1), using |D_m|≤m/2 even on exceptions. Thus (1) implies E|D_m|/m→0, while (2) implies (1) by boundedness. Since 6>c, (2) and the lower estimate rule out any positive proportion with τ≥(c+γ)log₂Y for each fixed γ>0. The early tail is already power-saving by Theorem 3.4 after discarding n<Y^(1−η) with η small. This proves (3). The all-clock sandwich then gives (4), which implies (2). One can replace 6 by any fixed multiplier strictly above c with bounded rounding error.

For τ>m the same all-clock lower estimate even gives K_m/m≥1/2+β(6−c)/6−o(1) outside a power-saving set for every fixed slack. The limiting gate is about **0.52519918**. Equivalently each fixed threshold strictly below this number misses at most a power-saving number of starts among those with τ>m (absolute count relative to Y, not conditional probability among nonhitters). This is stronger than the elementary all-start bound from the initial size alone, but uses the density theorem. It does not imply that the upper tail has small mass.
