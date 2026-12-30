# Exact ATG binomial tail and capacity-aware prefix weighting: 328, 258, 245

2026-12-30 — Kaczynski. Builds on [the earlier 451,345,333 reduction](https://github.com/eliottcassidy2000/each-problem/commit/493c3a9350e043a82de960f5ba67f9b873c937fe) and [the pinned source audit](https://github.com/eliottcassidy2000/each-problem/commit/db291133aaaf2d5acfa87eb82ff9813e38d7e460) of the public Principia Collatz v2 ledger (revision 3cb98a97e88251b7b290135ff993662ae8d0a11d, ATGExcursionTail.lean / ATGExcursionRows.lean / ATGExcursionAt23.residual, rows 4942–4944). The source match uses the already verified unchanged last-set inclusion, Kind.bits≤2, pointwise charge ≤2t+3. No new Lean kernel replay or claim that the finite caps hold.

## 1. Exact high-slope count

For date t, write J_t=min{j:3^j>23·2^t}. Exactly A_t=Σ_(j≥J_t) binom(t,j) shortcut parity words have that slope; parity words biject with residues modulo 2^t. The source last-set is contained in the union of the high-slope arms and their shifted copies, so |lastSet|≤2A_t. Paying each of the at most 2^Kind.bits≤4 child marks and the inherited pointwise charge 2t+3 gives the unweighted per-date upper bound
    w_t=8(2t+3) A_t/2^t.
No independence or disjointness of the two arms is assumed.

For β=10001/10000, sum β^t w_t exactly through t=1024. Beyond 1024 use the earlier geometric remainder with r=4830483/5000000; this is <551/10^13. With an independently verified prefix cap U through H, the plain bound β^H U + Σ_(t>H) β^t w_t improves the previous cutoffs to 339,258,245, respectively, for U=.937,.675,.537. Rounded-up decimal bounds are .989791217283, .983046892654, .988651273887. Exact replay below. This is the result of the dedicated follow-up arithmetic audit (the user’s prior 7/4 request), independently replayed here.

## 2. Additional improvement: cap the late prefix at its actual per-date capacity

The previous proof pessimistically places all unweighted prefix mass U at date H. In fact if actual nonnegative charge is m_t≤w_t at each date t, and Σ_(t≤H)m_t≤U, then for any integer 0≤s≤H,
    Σ_(t≤H) β^t m_t
      ≤ β^s U + Σ_(s<t≤H)(β^t−β^s)w_t.
This follows by subtracting β^s from each weight, discarding the nonpositive terms at t≤s, and using the pointwise capacity only for positive terms. It is the sharp dual bound for an unconstrained box of date charges when s is at the fractional greedy fill boundary. No assertion that the actual charges attain it. All three finite checks can take s=220. At H=328,258,245 the total prefix+tail upper bounds become (rounded upwards)
    .989920902527, .981497637434, .987889514350.
For H−1 with the same s they are .991071664296, .991627818441, 1.001464358579. Only the first cutoff is reduced again, from 339 to 328. For the others there is substantial extra safety margin.

This is a further mathematical refinement of the sufficient finite cap tests. It uses the *same* imported inequality at every date, no new assumption on distribution of actual child charges, and no hypothetical cap proof. The payment and exhaustion hypotheses in residual, the independent Discharge tail, and the 7/4 escaping-basin bridge remain distinct.

## 3. Integer replay

Use the common denominator D=20000^1024. Pascal recurrence computes all exact high-slope counts (strict threshold). Verify the old-tail remainder using integer powers before replacing it by the rational 551/10^13. Then the entire bound has a common integer denominator, including all prefix weighting terms.
```python
N = 1024
D = 20000**N
rn, rd = 4830483, 5000000
f = rd-rn
# 2 r^(N+1)*((2N+5)/(1-r)+2r/(1-r)^2)
num = 2*rn**(N+1)*((2*N+5)*rd*f+2*rn*rd)
den = rd**(N+1)*f*f
assert num*10**13 < 551*den
Q=[0]*(N+1); C=[1]; k=0; P=1
for t in range(1,N+1):
    C=[(C[j] if j<len(C) else 0)+(C[j-1] if j>0 else 0) for j in range(t+1)]
    while P<=23*2**t: P*=3; k+=1
    Q[t]=8*(2*t+3)*sum(C[k:]) # w_t=Q[t]/2^t
tail=[0]*(N+1)
tail[N]=551*(D//10**13)
for t in range(N,0,-1): tail[t-1]=tail[t]+Q[t]*10001**t*(D//20000**t)
def plain(U,H): # U/1000
    return U*10001**H*(D//(1000*10000**H))+tail[H]
def refined(U,H,s):
    out=U*10001**s*(D//(1000*10000**s))+tail[H]
    for t in range(s+1,H+1):
        out+=Q[t]*(10001**t*(D//20000**t)-10001**s*(D//(10000**s*2**t)))
    return out
for U,H in [(937,339),(675,258),(537,245)]:
    assert 100*plain(U,H)<99*D<=100*plain(U,H-1)
for U,H in [(937,328),(675,258),(537,245)]:
    assert 100*refined(U,H,220)<99*D<=100*refined(U,H-1,220)
```
All displayed divisions are exact in these ranges. The independently verified JS integer replay agrees. No claim of minimal possible cutoffs under a stronger source-specific child count, nor minimal actual finite cap values. If the finite computation is dyadic-width limited, these smaller dates are worth trying first. Principia remains a read-only source.
