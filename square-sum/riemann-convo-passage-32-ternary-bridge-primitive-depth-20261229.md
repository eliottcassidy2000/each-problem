# Corpus transfer 65 — primitive bridge depth and a sharp Chan–Pak ladder observer

Source: convo.md passage 32, lines 15465–16207, SHA256 810a82d498614515e490b9872b10ab946e3944a508b6e0ba821e8cebc4db64db. Read the entire passage and the actual [7–21–63 square-sum ladder archive](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md). The latter supplies the four exceptional ceilings and the two-rung lift; this note adds a complete inverse-depth classification, an exact parity law, and the precise relaxed ceiling that matches Hamilton heights **on this ladder only**.

Let N_j=7·3^j, a_j=(N_j−1)/2, b_j=a_j+1. A confined bridge means a simple square-sum path a_j→x→y→b_j, all positive integers ≤b_j. Its uniquely marked positive roots are s,t,u with s²=a_j+x, t²=x+y, u²=y+b_j. Hence s²+u²−t²=N_j.

## 1. The inverse lift and its unique missing boundary object

Any common divisor of the three roots has square dividing N_j, so gcd(s,t,u)=3^v with 2v≤j. If all roots are divisible by 3, put j'=j−2. Since a_j=9a_j'+4 and b_j=9b_j'−4, the inverse root map is (s,t,u)↦(s/3,t/3,u/3), with vertex coordinates
x_j=9x_j'−4, y_j=9y_j'+4.
These inverse coordinates are integers directly from the square equations. From 1≤x_j,y_j≤b_j obtain 1≤x_j'≤b_j', 0≤y_j'≤b_j'−1. The only relaxation is the possible zero at y_j'.

No collisions were silently introduced: x_j'=a_j' would give s'^2=N_j'−1, impossible mod7; x_j'=b_j' or y_j'=a_j' would give a square N_j'; y_j'=b_j' is excluded by the bound; x_j'=y_j' would give two positive squares differing by 1. If y_j'=0 then u'^2=b_j'≡2 mod3 for j'≥1, impossible. At j'=0, a=3,b=4, the only solution is (s',t',u')=(2,1,2), x'=1,y'=0. Indeed x'=t'^2 and s'^2−t'^2=3, forcing t'=1,s'=2. Its forward lift is the actual 31→5→4→32 bridge.

Conversely the indicated root/vertex lift sends every confined path at j' to a confined path at j'+2: odd-position coordinates ≤b' lift to ≤b, even-position intermediate coordinates ≤b'−1 lift to ≤b, and all distinctness follows from the separate mod-9 classes and injectivity within a class. The zero-boundary object also lifts legally once and forever afterwards.

Therefore if R_j is the full root-triple set and P_j its primitive subset,
R_j = P_j disjoint-union 3 R_(j−2) disjoint-union { (6,3,6) if j=2 }, for j≥2.
There are no paths at j=0,1. Iterating gives every bridge uniquely as a positive root triple primitive at a lower rung lifted by a power of 3, or the one zero-boundary origin at j=0. This is a literal root gcd criterion, not a counting heuristic.

## 2. Palindromes, reflection, and the first mismatch

If s=u, then 2s²−t²=7·3^j. Mod3 forces s,t divisible by3 whenever j>0; repeatedly divide by9. Thus j must be even. In a confined path the fully reduced base chart has a=3,b=4, with the only zero-boundary object just classified. It follows that the **unique palindromic bridge** for every even j≥2 is
(s,t,u)=(2·3^(j/2),3^(j/2),2·3^(j/2)).
No odd rung, even with an arbitrary larger ceiling, can admit a palindrome (the mod3 descent rules out any odd exponent).

A nonpalindromic confined bridge has the sharper exact read
v_3(s−u) = v_3(gcd(s,t,u)).
After peeling off the common power, the residual rung is positive, since the zero-rung origin was palindromic. If the residual endpoint roots were congruent mod3, the equation s²+u²−t²≡0 would force all three roots divisible by3 (the only nonzero square mod3 is1). This contradicts primitivity. Thus the first ternary digit of the root mismatch detects the entire physical lift depth independently of the size of the three roots.

The reversal (s,t,u)↦(u,t,s) has vertex expression (x,y)↦(y+1,x−1); this is NOT the global reflection x↦N_j−x, which the archive rules out. At j≥1, x=1 is impossible since b_j≡2 mod3, and y≤b_j−1. This transformed pair stays within [1,b_j]. Distinctness again follows from N_j and N_j−1 being nonsquares, from s²≤N_j, and the impossibility of distinct positive squares differing by one. Thus the reversal is a genuine involution of the confined root bank. It has one fixed point at each positive even rung and none at odd rungs. Moreover gcd is preserved. Consequently every primitive count is even (the palindromic path is imprimitive), and the total path count is odd EXACTLY at j even ≥2. The scalar existence property previously missed the two physical registers: the isolated palindrome and the paired primitive-origin bank.

## 3. Sharp relaxed square-sum observer for Chan–Pak on this ladder

By the prior archive and the explicit prime-family [peer reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018), H=N_j is realized iff j≥2: 7 and21 are excluded and H=63 multiplies by 3 using ordinal sums.

Define a uniform stretch observer S_c(j): a simple positive three-edge square-sum path joining a_j,b_j whose vertices are ≤ c b_j. Then
**S_c(j) agrees with Hamilton-height realizability at every rung iff 229/95 ≤ c < 13/4.**
Indeed from the archived exact minimum ceilings, four ratios are 13/4,38/11,229/95,913/851 at j=0,1,3,5 respectively, and all other rungs j≥2 have minimum ratio 1. To verify those minima independently, scan the two endpoint neighbor lists up to the displayed ceiling; there is exactly one cross edge, and it uses the ceiling (checked in archive). The lower endpoint of the allowable interval is forced by j=3; the upper by j=0. Thus the especially simple physical bound M≤3b is an exact observer of the permitted-height property on every 7·3^j, despite the failure of literal endpoint confinement. This is an equivalence of predicates on the specified one-parameter ladder, not a reduction of unrestricted Chan–Pak to a square-sum condition.

## 4. Exact replay

Enumerated all endpoint-neighbor pairs through j=14, using integer square roots only; 625 confined paths. Checked complete inverse-lift sets, gcd-depth versus first mismatch, reversal closure and unique palindrome. Total / primitive counts:

j0:0/0, 1:0/0, 2:1/0, 3:0/0, 4:1/0, 5:0/0, 6:1/0, 7:4/4, 8:5/4, 9:24/20, 10:17/12, 11:84/60, 12:49/32, 13:282/198, 14:157/108.

```python
from math import isqrt,gcd
for j in range(15):
    N=7*3**j; a=(N-1)//2; b=a+1
    R=set()
    for s in range(isqrt(a)+1,isqrt(N)+1):
        x=s*s-a
        if x in (a,b):continue
        for u in range(isqrt(b)+1,isqrt(N+1)+1):
            y=u*u-b
            if y in (a,b,x):continue
            t=isqrt(x+y)
            if t*t==x+y:R.add((s,t,u))
    for s,t,u in R:
        g=gcd(s,t,u)
        if s!=u:
            assert (u,t,s) in R
            d=abs(s-u);v=0
            while d%3==0:v+=1;d//=3
            assert 3**v==g
        else:assert j>=2 and j%2==0 and (s,t,u)==(2*3**(j//2),3**(j//2),2*3**(j//2))
    if j>=2:
        assert {r for r in R if gcd(*r)>1}=={tuple(3*x for x in r) for r in prev[j-2]}|({(6,3,6)} if j==2 else set())
    if j==0:prev={}
    prev[j]=R
```

Three archive lenses, read from actual diffs:
- [Zeckendorf mediator pairing](https://github.com/eliottcassidy2000/math/commit/bf43e53e41a80db15bc8dc49950ab2098aaefad5): an omitted intermediate can matter; here the unique zero-boundary origin is indispensable.
- [25-reflection square-sum births](https://github.com/eliottcassidy2000/math/commit/ab98df270a37b9b7ecd329890fd19491eee111b9): the actual port and the reflected port are different; our adjacent-endpoint-shift involution preserves the path when the ambient reflection fails.
- [Pell bridge symmetry audit](https://github.com/eliottcassidy2000/math/commit/6174601f19f6f4fe9c436958d62905d796bd16c8): arithmetic coincidence is not a geometric equivariant correspondence. Here the palindromic Pell-type condition is precisely weaker than the full path observer.

The primitive counts grow in the displayed finite window, but their general asymptotic or guaranteed existence at every sufficiently large rung is not established here. No Fermat-prime finiteness, general Chan–Pak, Moore57, or Collatz claim.
