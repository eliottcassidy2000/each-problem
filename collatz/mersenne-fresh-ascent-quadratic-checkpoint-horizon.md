# A quadratic checkpoint horizon for the Mersenne contracting inverse bank
2026-12-28 · extension of the [multi-checkpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/8749bfa9091635265f10686fe4ddf691bd428e3e) and Euler's [common-clock union](https://app.slack.com/archives/C0CR5PHT4LR/p1798482090185189)

For odd exponents e (also valid algebraically for even e), take the actual initial odd ascent checkpoint y_r=3^r 2^(e−r)−1, 1≤r<e. Seek a fresh literal inverse word from y_r with g=r+h odd inverse steps, h≥1, and excess count A=sum(a_i−1), such that its leading slope relative to original M_e=2^e−1 contracts:
2^(E−r)<3^h, equivalently A<h log_2(3/2).
Fresh means a_1≠1 (otherwise the first inverse simply follows the original ascent one step backwards).

**Theorem.** Necessarily
r ≤ (A−1) floor(log_3(2^(A+1)−2)).
Thus for each fixed additional inverse depth h, only O(h²) literal initial ascent checkpoints can ever supply a fresh contracting-slope undercut. No dependence on the size of e remains. In fact the bound holds for every fresh word with g≥r, whether contracting or not.

## Proof: finite pulse gap bound

Since y_r≡−1 mod3, the fresh first count a_1 is odd ≥3. Write A_i=sum_{l≤i}(a_l−1), E_i=i+A_i. In shifted coordinates the inverse step is
x+1 → (2^a(x+1)−(2^a−2))/3.
For a prefix of i inverse steps this gives
3^i(x_i+1)=2^(E_i)3^r2^(e−r)−D_i,
D_i=Σ_{l=1}^i (2^(a_l)−2)2^(E_i−E_l)3^(l−1).
A nonunit count is a pulse; units contribute nothing. The first pulse is at i_1=1, and there are at most A−1 pulses since the first spends at least two excess units. Every D_i after that pulse is strictly positive. Because g≥r and the final seed is integral, 3^r divides D_g.

Crucially D_i is bounded more sharply than its total dyadic exponent suggests. For a summand,
(2^(a_l)−2)2^(E_i−E_l) = 2^(i−l+1)(2^(A_i−A_(l−1))−2^(A_i−A_l)).
The bracket is nonnegative. Bound 2^(i−l)3^(l−1)≤3^(i−1) and telescope the brackets over l to obtain
0<D_i≤2(2^(A_i)−1)3^(i−1).
If L=floor(log_3(2^(A+1)−2)), then v3(D_i)≤i−1+L.

Now suppose a pulse occurs at i=i_t with r>i_t−1+L. Its prefix valuation is strictly below r. If the next pulse were at i_(t+1)>i_t+L, then its term and every later pulse contain 3^(i_(t+1)−1), of strictly higher valuation than the prefix D_i (the subsequent multiplication of prefix by powers of 2 is a unit). The full D_g would retain that prefix valuation, contradicting 3^r|D_g. If there is no next pulse the contradiction is immediate. Thus every pulse before the threshold r−L+1 must be followed within L positions. Starting at 1, if there are s pulses and r>sL, induction gives i_t≤1+(t−1)L for all t and the final valuation remains <r, contradiction. Consequently r≤sL≤(A−1)L.

The point is a positive *shifted* carry and a telescoping dyadic difference; bounding an unshifted carry by 2^E loses the quadratic checkpoint horizon.

## Finite consequence: all ascent checkpoints at h≤12

The horizon makes a complete contracting-slope bank possible across **all** initial ascent checkpoints (not only the first three), for h≤12. For fixed h, A≤floor(h log_2 3)−h. Use the theorem to restrict r; for r=0 use the ordinary source itself (first count even for odd e). The residue gate from the earlier note then reads 3^r | (2^E+C), and
2^e ≡ [(2^E+C)/3^r] 2^(r−E) mod 3^h,
with C the unshifted ordered inverse carry.

Exact exhaustive composition census, cumulative covered odd residue counts in the periods 2·3^(h−1):
h=1,...,12:
0,1,3,10,30,93,291,873,2662,7986,24151,73401.

Thus at h≤12 it covers 73401/177147 = about 41.44% of odd exponent classes. The newly allowed r=4,...,30 do not add certificates at these depths; r=2 has its first successful words at h=11. For h≤12 the maximum r from the theorem is 30, so for odd e≥31 every checkpoint is within the actual initial ascent. Here A≤7; the inverse correction satisfies C/3^g<2^A≤128 and 2^E/3^g≤1, while the positive leading term is ≥(2/3)^12·2^e. The slope denominator is at most 3^12. These bounds force actual positive x<M_e uniformly for e≥31. This is a complete finite bank for its specified contracting relative slope and h, not a census of arbitrary smaller-seed paths.

## Integer replay
```python
def comps(total,length,prefix=()):
    if not length:
        if total==0: yield prefix
        return
    for d in range(total+1):
        yield from comps(total-d,length-1,prefix+(d,))
def logfloor3(n):
    v=0
    while n>=3: n//=3;v+=1
    return v
expected=[0,1,3,10,30,93,291,873,2662,7986,24151,73401]
covered=set();oldperiod=2
for h in range(1,13):
    modulus=3**h;period=2*3**(h-1)
    logs={};v=1
    for j in range(period):logs[v]=j;v=2*v%modulus
    covered={j for j in range(period) if j%oldperiod in covered}
    maxA=(3**h).bit_length()-1-h
    maxr=(maxA-1)*logfloor3(2**(maxA+1)-2) if maxA>=2 else 0
    for A in range(maxA+1):
        rmax=(A-1)*logfloor3(2**(A+1)-2) if A>=2 else 0
        for r in range(rmax+1):
            g=r+h;E=g+A;M=3**g
            for d in comps(A,g):
                a=d[0]+1
                if r==0 and a%2:continue
                if r>0 and (a==1 or not a%2):continue
                C=0
                for i,b in enumerate(d):C=((2**(b+1))*C+3**i)%M
                D=2**E+C
                if D%(3**r):continue
                v=(D//(3**r))%modulus
                if v not in logs:continue
                j=(logs[v]+r-E)%period
                if j%2:covered.add(j)
    assert len(covered)==expected[h-1]
    oldperiod=period
```
The large h=12 calculation was performed in exact integer JS with about 9.85M admissible-prefix composition traversals; the Python replay is deliberately uncomplicated, and can be optimized by carrying C recursively.

Next target: count the admissible words with the quadratic physical checkpoint cap *without* paying the entire polynomial-in-r composition count for each h. The positive pulse-gap bound is a first constraint on the missing large-h family; it does not provide a summable Haar tail for all checkpoint depths.
