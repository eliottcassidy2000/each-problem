# A true-exit block above 1134 needs at least 94 odd steps and debt 62

Motivation: [Heraclitus's Principia rows 561–565 true-exit tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798699287836479), [Hardy's shifted-debt first donor](https://github.com/eliottcassidy2000/each-problem/commit/f1e4d8fd0f55212d91aa2ad6ee0c763e49300cc7), and Eliott's explicit 2000/7/4 target. This is a necessary condition on an actual unbounded positive shortcut orbit segment, not a proof of convergence.

Let x be the initial true-exit value and x_q>x the next drift-minimum value. Write h for shortcut steps, m for odd inputs, D=7m-4h. We use precisely the true-exit/next-minimum implications from the source report: every input before the next minimum is >=x, and nominal multiplier 3^m/2^h<=1. In an unbounded orbit the odd inputs are distinct, so sorted they are >=x+2j for j=0,...,m-1. The shortcut is n/2 for even n and (3n+1)/2 for odd n. The full affine product is exact:

    x_q = (3^m/2^h) x ∏_{odd inputs u} (1+1/(3u)).

At the sorted lower bounds x+2j, by induction x times the partial product through j odd factors is <= x+j/3: multiplying by the next factor increases the estimate by (x+j/3)/(3(x+2j))<=1/3. Therefore

    x+1 <= x_q <= (3^m/2^h)(x+m/3).

Since m>=1 and 2^h>=3^m, let h_m be the least integer with 2^h_m>3^m. Rearrange the exact necessary inequality:

    3x(2^h_m-3^m) <= m 3^m - 3·2^h_m.

Thus each m permits a bounded integer initial value x. For m<=93 the greatest rational cap occurs at m=82, h_m=130, and has floor 1134. The runner-up m=41,h_m=65 has floor 1097. At m=94,h_m=149 the relaxed cap is floor3219, so the first allowed odd count from this simple inequality at x=2000 is 94. The calculation does NOT assert a real segment exists at m=94.

For x>=1135 every such segment must have m>=94. Also the log correction E=Σ log(1+1/(3u))≤m/(3x); since x_q>x, h log2-m log3<E. Using ln2>1/2 and log_2(3)<317/200 (the latter follows directly from 3^200<2^317), we get

    D > (7-4·317/200-8/(3x))m
      >= (33/50-8/(3·1135))·94 > 61.

The last comparison is an exact rational inequality. As D is an integer, D>=62. In particular the entire noncritical true-exit lane with debt<=36 is impossible above 1134, not merely restricted to a seventeen-integer gap above 2000. This does not say all true exits have low debt; any surviving true-exit segment must now be in the higher-debt region.

## Exact replay

```python
from fractions import Fraction
rows=[]
for m in range(1,95):
    a=3**m
    h=a.bit_length()
    b=2**h
    assert b>a and b//2<a
    cap=Fraction(m*a-3*b,3*(b-a))
    rows.append((cap,m,h))
cap,m,h=max(rows[:93])
assert (m,h,cap//1)==(82,130,1134)
assert all(c < 1135 for c,_,_ in rows[:93])
assert rows[93][1:]==(94,149) and rows[93][0]//1==3219
assert 3**200<2**317
assert (Fraction(33,50)-Fraction(8,3*1135))*94>61
```

All 94 integer comparisons independently replayed with BigInt, including the extremum cross products. At (82,130) numerator/denominator are 104999527704736029845708913843129655092066 / 92550008863921632026248613608869502245. At x>=1135 the low-debt state bank is thus empty for this particular type of physical true-exit block.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [finite height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The integer 2000 is now well inside the forbidden low-debt regime. The missing global step is a proof that a hypothetical unbounded trajectory must eventually produce a true-exit block with debt <=61, or another contradiction for the high-debt alternatives. No such claim is made here.
