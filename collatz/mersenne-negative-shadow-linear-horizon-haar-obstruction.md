# Negative-shadow injection: a linear ascent horizon and <47.652% Haar coverage for the entire contracting first-ascent bank
2026-12-28 · exact arithmetic extension of [quadratic checkpoint horizon](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d), [direct bank Haar bound](https://github.com/eliottcassidy2000/each-problem/commit/89012064a3c8cb19529a7c43060fd457348366f0), and Euler's [prefix-paid refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798482421529879).

## Scope and new result

For odd Mersenne exponents e, consider every fixed physical checkpoint y_r=3^r2^(e−r)−1 with 0≤r<e on the initial all-odd ascent. Consider every fixed inverse word with g=r+h accelerated odd steps, h≥1, and total excess A=E−g, E the total halving count. Require its limiting slope relative to M_e=2^e−1 to contract: 2^(E−r)<3^h, and when r>0 require the first inverse count ≠1 (otherwise undo one original step and decrement r). As in the previous papers, each fixed word supplies at most one odd exponent cylinder via the exact modulo 3^h carry.

**The union of all such fixed-word exponent cylinders, over every initial ascent checkpoint and every finite length, has Haar measure <0.47652 among the odd profinite exponent classes.** Thus the entire contracting-slope initial-ascent bank is incomplete in Haar measure, not just the direct bank at M_e. Equivalently its finite-bank natural-density supremum is below 0.47652. This does NOT prove existence of a positive integer missing all words, an upper natural-density bound for an infinite arithmetic union, or any Collatz nonconvergence. Meeting points after the initial ascent and noncontracting slopes remain separate.

The proof also improves the physical checkpoint horizon from quadratic to linear in A.

## 1. Exact negative shadow and endpoint injection

For a valid inverse word from y_r, compare the inverse recursion beginning at the constant part −1 rather than y_r. For i≤r, the difference between the actual state x_i and this shadow z_i is
x_i−z_i=2^(E_i+e−r)3^(r−i).
This is an even integer (r<e). Since x_i is a literal positive odd integer, z_i is an odd integer too; inverse maps (2^a z−1)/3 retain negative sign. Therefore w_i=−z_i is an actual positive odd inverse trajectory of the negative-magnitude map, starting w_0=1 and obeying
w_i=(2^(a_i) w_(i−1)+1)/3.

Freshness forces the first count odd≥3, so w_1≥3. Once w>1 no inverse step can return to 1, hence all later odd w are at least3. For a unit count, w'−1=(2/3)(w−1). For any a≥2 with w≥3,
w'−1=(2^a(w−1)+(2^a−2))/3 < 2^(a−1)(w−1).
The first fresh step similarly gives w_1−1=(2^a−2)/3<2^(a−1).

Let A_0 be the excess spent in the first r steps, s the number of nonunit counts there. Then
2≤w_r−1<2^(A_0)(2/3)^(r−s),
and s≤A_0−1 (the first spends at least2). In particular
r < (A_0−1)(1+log_(3/2)(2)) ≤(A−1)(1+log_(3/2)(2)).
This is the promised **linear checkpoint horizon**.

Moreover different fresh negative inverse prefixes give different endpoints w_r: the forward negative odd map is deterministic, and its first arrival at 1 recovers the entire prefix, since no intermediate inverse state returns to 1. Thus with exact excess A_0 the number K_(A_0) of possible negative prefixes is bounded by 2^(A_0−1), simply because w_r>1 is odd and w_r−1<2^(A_0). Include the empty prefix at r=0, K_0=1. The physical positive state at inverse position r is exactly x_r=2^(e+A_0)−w_r. This is an integer dyadic–ternary shadow, not a probabilistic approximation.

## 2. First-passage suffix count

For a contracting certificate with total length r+h, no inverse prefix through r can have contracting slope relative to M_e: its slope is 2^(E_i−r)3^(r−i)≥(3/2)^(r−i)≥1. Beyond r, retain the first contracting prefix; any fixed contracting word has one, and for sufficiently large exponents in its cylinder that prefix is an actual smaller seed. Thus the total excess at first passage is exactly A=floor(h log_2(3))−h, and for each suffix position i<h the cumulative excess including A_0 must be at least ceil(i log_2(3))−i. There is no overshoot because each excess increment a−1 is nonnegative and the boundary grows by less than one per step.

For fixed h,A, initialize dp(s)=K_s for 0≤s≤A. For i=1,...,h−1 update
dp_new(s)=1[s≥ceil(i log_2 3)−i] Σ_{t≤s} dp(t).
Each transition corresponds to the unique nonnegative extra count s−t in that step. At final i=h take Σ_s dp(s), since the total excess is exactly A and there is exactly one choice of the last excess A−s. This is an *upper bound* on the number of admissible certificates: no suffix divisibility or first-count parity beyond the negative shadow is imposed. Each certificate supplies at most one odd exponent class modulo 2·3^(h−1). Deduplicating would only lower this count.

For low excess K_s can be counted exactly by the negative inverse tree rooted at 1: skip the unit self-loop; each next count a with (2^a w+1) divisible by 3 gives a uniquely determined new w and adds a−1 to cost. Prune above cost20. Unit steps strictly reduce w−1, and fresh steps cannot create another path to the same endpoint, so this recursion terminates. The exact integer K_0,...,K_20 are
1,0,1,0,1,1,2,2,5,7,10,14,22,36,54,70,105,158,251,376,560.
For s>20 use K_s≤2^(s−1).

## 3. Rational certificate of incomplete infinite-bank coverage

The [complete h≤12 bank](https://github.com/eliottcassidy2000/each-problem/commit/03f2ede6d979a566bad4112d52bb67d574d4387d) covers exactly 73401/177147 odd exponent residues. For h=13,...,250 apply the preceding DP with the exact small K and upper bounds for larger K. The total additional mass is <0.061548188746.

For h≥251 simply ignore the partial-sum constraints: at a given h and A there are at most
Σ_{s=0}^A 2^s binom(h+A−s,A−s) < 4 binom(h+A,A)
certificates. Indeed successive terms relative to their predecessor have ratio ≤2A/(h+A)<3/4 since log_2 3<8/5. As in the previous direct-bank note, with E=h+A, binom(E,h)≤(8/3)^E(5/3)^(−h), so
4 binom(E,h)/3^(h−1) < 12(19/20)^h
using log_2(3)<27/17 and 8^27·4^17<3^27·19^17. This tail is at most 240(19/20)^251 <0.000614944852.

Consequently
73401/177147 +0.061548188746+0.000614944852 <0.47652.

Here is the complete exact arithmetic certificate, with the already published finite h≤12 count as input.

```python
from fractions import Fraction as F
K=[0]*21; K[0]=1
def neg(w,A):
    for d in range(21-A):
        if w==1 and d==0: continue
        v=2**(d+1)*w+1
        if v%3: continue
        y=v//3
        assert y>1 and y%2
        K[A+d]+=1
        neg(y,A+d)
neg(1,0)
assert K==[1,0,1,0,1,1,2,2,5,7,10,14,22,36,54,70,105,158,251,376,560]
mass=F(73401,177147)
for h in range(13,251):
    A=(3**h).bit_length()-1-h
    dp=[K[s] if s<=20 else 2**(s-1) for s in range(A+1)]
    for i in range(1,h):
        minimum=(3**i).bit_length()-i
        nxt=[];c=0
        for s in range(A+1):
            c+=dp[s]
            nxt.append(c if s>=minimum else 0)
        dp=nxt
    mass+=F(sum(dp),3**(h-1))
assert 8**27*4**17<3**27*19**17 and 2**27>3**17
mass+=240*F(19,20)**251
assert mass<F(47652,100000)
```

The finite DP and upper-tail proof show that the infinite Haar limit is effectively approximable, with a uniform bound on omitted h. This is a genuine bridge between the negative Collatz unit basin and the positive Mersenne undercut compiler. It replaces the quadratic pulse-gap estimate with a linear bound and an injective counting resource, rather than trying to infer independence of neighboring residues. The remaining positive Mersenne problem needs new meeting points beyond initial ascent, or an alternative to finite contracting-slope inverse certificates.
