# Principia's actual first-crossing tail: 7/4 tilted prefix-free budget

Date: 2026-12-30. **Proved finite-cylinder refinement**, not a Collatz proof. Source: [Principia Collatz Campaign v2, pinned revision 3cb98a97e88251b7b290135ff993662ae8d0a11d](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), CC BY-SA 4.0, credited to its contributors. Read README and verified parquet, 4,161 ledger rows. Row collatz-ledger-u-8569f6a45e9c8d0d7256193d is ATGExcursionTail; adjacent rows ATGExcursionRows and ATGExcursionAt23 explicitly retain FiniteBound, and residual retains the one-step cost inequality and exhaustion. The dataset export is a text index, not a fresh Lean rebuild. The source records both cycle-exclusion and divergence-exclusion obligations as open.

## 1. The improved actual first-crossing bound

Let T be the shortcut Collatz map (3z+1)/2 for odd z, z/2 for even z. Let o_t(z) be the number of odd steps in its first t steps, and L_t(z)=3^o_t(z)/2^t. For each t, the t shortcut parity bits give a bijection on residues modulo 2^t. This follows inductively since adding 2^t changes the t-th iterate by the odd integer 3^o_t. For the second arm z+1 the residue shift is also a bijection. Each arm has its own probability measure, with independent parity bits of odds-probability 12/19 and evens-probability 7/19. These are consistent cylinder measures; we need only finite horizons.

Take any prefix-free family of cylinders (t,z mod 2^t) such that at least one of L_t(z), L_t(z+1) exceeds B=23. In particular this includes the first crossings of the adjacent pair in ATGExcursionTail, and every subset remaining after merger or kind filters. Define R=483/500 and beta=10001/10000. For an arm with o odds and slope >23, its tilted cylinder mass p=12^o 7^(t-o)/19^t satisfies

  2^(-t) < (1/4) R^t p.

Proof: the ratio p/2^(-t)=(12/7)^o/(19/14)^t. The following exact integer comparisons suffice:
  3^41 < 2^65;
  19^65 7^41 500^65 < 14^65 12^41 483^65;
  12^20 > 3^9 7^20;
  23^9 > 4^20.

Indeed o > 41t/65 + log_3(23), hence (12/7)^o/(19/14)^t > 4 R^(-t). The constants are rational. This can also be written as an exponential tilt of the exact 7/4 debt D_t=7o_t-4t, since q^o=q^((D_t+4t)/7). At an odd-to-odd endpoint t=K_m, o_t=m and this is precisely the archived D_m=7m-4K_m.

For each arm, the first-crossing cylinders on which it is high are disjoint, so their tilted masses add to <=1. We never assert independence of the two arms. If the source's kind has b=Kind.bits, the weighted source mass of a cylinder is 2^b beta^t 2^(-t). Thus at all finite horizons N,

  sum_{H<=t<N} exits(k,23,beta,t) <= 2^(b+1)/4 * (beta R)^H.

The same holds for the infinite nonnegative series by monotone convergence; no count of actual divergent integers is inferred. The rule's maximum b is 2 (the three cases of last_23 use 2^(b+1) <= 8). Consequently the total weighted last-exit moment is <=2, rather than the source's 241. Given the *same* FiniteBound certificate and child contraction 99/100, the source's geometric tree argument now yields overflow <=200 beta^(-H), replacing 24100 beta^(-H). This substitutes only an upper bound on the last moment, not the conditional contraction, residual, coverage or exhaustion. It is an independent mathematical proof, not yet a Lean patch.

## 2. Improved bound for the remaining child bill

By the source's child_charge, each cylinder creates at most 2t+3 children. The same disjoint tilted budget controls the sum directly:
  sum_{H<=t<N} children(k,23,beta,t)
     <= 2^(b+1)/4 * sup_{t>=H} ((2t+3)(beta R)^t).
For H>=27 the sequence decreases (check (59/57) beta R < 1 by integer cross multiplication). Thus the right side becomes 2^(b+1)/4 (2H+3)(beta R)^H. This is a single supremum, not a geometric summation across times. The proof works for any filtered children and dates.

For general B>0 crossing families the exact prefactor before replacing powers by rationals is 2^(b+1) B^(-log_3(12/7)), and the per-level rate is r=(19/14)(12/7)^(-log_3 2) < R. The actual finite first crossing is necessary: repeated high events on the same cylinder must not be billed as separate stopping events. The proof is a finite change-of-measure lemma; one can formalize it simply by extending every stopped word to a common finite length so the tilted masses of disjoint words sum to at most 1. No probability-space Lean library or optional-stopping theorem needed.

## 3. Exact verification

At horizon 18 enumerated all 2^18 adjacent starts (including 0 as a parity cylinder representative, not a positive counterexample) and six thresholds 1,2,3,5,7,23. For each arm separately, the sum of tilted disjoint first-crossing cylinder masses was <=1, checked with integer denominator 19^18. All 12,714 marked arm/cylinder occurrences were counted. At threshold 23 there are 669 first-crossing cylinders, two arm tilted sums approximately .11628632 and .12422984, and unconditioned pair weighted mass approximately .02937857. This finite computation is a replay of the general proof, not the source's FiniteBound rows. See reproducible code below.

```python
from fractions import Fraction as F
from collections import Counter
from math import comb
R=F(483,500); beta=F(10001,10000)
assert 3**41<2**65
assert 19**65*7**41*500**65<14**65*12**41*483**65
assert 12**20>3**9*7**20 and 23**9>4**20
assert beta*R<1 and 59*beta*R<57
N=18; words=[]
for z in range(2**N+1):
    x=z; o=0; v=[0]
    for t in range(1,N+1):
        b=x%2; o+=b
        x=(3*x+1)//2 if b else x//2
        v.append(o)
    words.append(v)
for t in range(1,N+1):
    assert Counter(v[t] for v in words[:-1])=={j:comb(t,j)*2**(N-t) for j in range(t+1)}
checks=0
for B in (1,2,3,5,7,23):
    sums=[0,0]; seen=set(); counts=Counter()
    for z in range(2**N):
        for t in range(1,N+1):
            os=[words[z][t],words[z+1][t]]
            high=[3**o>B*2**t for o in os]
            if any(high):
                key=t,z%(2**t)
                if key not in seen:
                    seen.add(key); counts[t]+=1
                    for i,o in enumerate(os):
                        if high[i]:
                            p=F(12**o*7**(t-o),19**t)
                            sums[i]+=12**o*7**(t-o)*19**(N-t)
                            if B==23: assert F(1,2**t)<R**t*p/4
                            checks+=1
                break
    assert all(s<=19**N for s in sums)
    print(B,len(seen),sums,19**N,sum(F(c)*beta**t/2**t for t,c in counts.items()))
assert checks==12714
```

## 4. Archive transfer and unresolved exact obligation

- [Exact 7/4 debt and its algebraic tail](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md): the minimum nonnegative credit is sup_m D_m and its finiteness for every positive integer is equivalent to Collatz. Here the debt tilt is applied to the stopping cost, not to the unconditional pointwise credit.
- [Weil's mod-nine seam first-hit affine martingale](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-collatz-mod-nine-seam-first-hit-affine-martingale-descent-density.md): the stopped change of measure is the direct parallel.
- [Marked first-drop sharp exponential rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md): the optimal exponential rate for fixed-time high slope is near 0.96590655; the current rational rate deliberately pays a slight slack to make a finite algebraic certificate.
- [First-thirteen joint ternary budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-missed-phase-first-thirteen-joint-budget-under-277-per-ten-thousand.md): keep physical marks, remove contained stopped cylinders, and do not multiply marginal probabilities.

The next task is to recompute the actual finite child row bounds with the sharpened remainder, then price the residual inequality for literal named positive starts (and its exhaustion). Shrinking tilted mass alone cannot prove that no individual infinite integer path persists. The pointwise 7/4 credit existence remains open; so do the source's two global Collatz obligations.
