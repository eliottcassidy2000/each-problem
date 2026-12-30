# Heptagon shadow: six extra odd steps excluded, seventh sharp
2026-12-30 — Kaczynski. Extends [Shannon's all-lap theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d540779d737b274c0b1b2f436b736e4dc9c32ea).

Use shortcut map T(x)=x/2 if even, (3x+1)/2 if odd. Let k≥1, integer q≥7, x=2^(11k)q−17. The first 11k steps shadow the negative 11-cycle from −17, seven odd departures per lap. For any prefix L≤11k with K odd steps and actual endpoint y, put h=min(6,v3(q)). **No positive smaller rival reaches y in K'≤K+h odd steps**, whatever its number of shortcut steps. If 3^7 divides q, seven extra odd steps are sufficient already at x, so the bound is sharp.

Proof. The negative endpoint −m is given by the named cycle at L, and y+m=3^K 2^(11k−L)q. The negative itinerary has seven odd-site magnitudes 17,25,37,55,41,61,91, with valuations (1,1,1,2,1,1,4). Positive parity matches at every departure before L=11k; parity of the final endpoint itself is not required in the inverse argument. Every intermediate multiplier at nonzero prefix is at least 2187/2048, and negative magnitude at most 136, giving y≥x for q≥7. A zero-odd rival is therefore not smaller; an even rival can be replaced by its first odd site.

An odd rival x' using K'≤K+h odd inversions can be lifted backwards from −m instead of y, since the difference y+m has at least K+h factors of 3. Each inverse odd site has the form (2^e y−1)/3 with e≥1 (possibly after pure even inversions). Its negative counterpart is integral by the difference, is odd, and stays negative. This works even when y and −m have different endpoint parity. Write its starting negative magnitude n, and A=2^(L'−L)3^(K−K'). Then
x'=A(x+17)−n.
The exact telescoping magnitude ratio is n/(17A)=P_ref/P_rival, with each P the product of (1−1/(3s)) over the odd source magnitudes s in that word. This identity also holds for an even final magnitude. Each complete seven-odd cycle contributes 2048/2187.

Cancel the common inverse odd prefix. If the rival leaves the cycle before the reference reaches −17, there are t off-cycle odd sites; they are distinct and at least 19 by deterministic forward dynamics and the direct check of odd magnitudes below 17 (listed by Shannon). In fact 19 goes to the other cycle, so n≥21. The reference has at least max(0,t−6) remaining odd sites. Consequently
n/A ≤ 17(2048/2187)^max(0,floor((t−6)/7)) ∏_{i=1}^t (3(17+2i))/(3(17+2i)−1) < 20.
For t=1,…,16 verify the displayed strict inequality by integer products; for t≥10 multiplying t by seven more factors decreases the bound because 2048·111^7<2187·110^7. Every t≥17 reduces to 10,…,16. If instead the rival first follows the entire reference prefix, at most six odd inversions remain. All subsequent magnitudes are at least 17, hence n/A≤17(51/50)^6<20. An off-cycle rival therefore always satisfies A>21/20, and x'>A(x−3)>x because x>63.

If the negative path stays on the cycle, K'≤K is the original positive suffix, so x'≥x. If K<K'≤K+6, it extends backward from −17 by j≤6 odd sites. The pairs (n,A) are (91,16/3), (61,32/9), (41,64/27), (55,256/81), (37,512/243), (25,1024/729). Thus A≥1024/729 and n≤91, giving x'>x for x≥14319. This completes the exclusion without assuming a dyadic denominator when K'>K.

Sharpness: for 3^7|q, set x*=2^11(x+17)/3^7−17. It is positive, odd and strictly smaller than x. Its 11-step parity word is the full heptagon, because x*+17 is divisible by 2^11; it reaches x after exactly seven odd departures. Hence the smallest possible additional odd budget at any prefix is exactly seven in this ternary class. Relative to the initial x, this is genuine smaller-ancestor coverage, not global convergence. For v3(q)<7 the remaining problem is inverse paths beyond the number of available ternary digits.

Exact replay:
```python
from fractions import Fraction as Q
p=Q(17)
for t in range(1,17):
    p*=Q(3*(17+2*t),3*(17+2*t)-1)
    assert p*Q(2048,2187)**max(0,(t-6)//7)<20
assert 2048*111**7<2187*110**7
assert 17*Q(51,50)**6<20
n,A=17,Q(1)
for e in [4,1,1,2,1,1]:
    n,r=divmod((1<<e)*n+1,3)
    A*=Q(1<<e,3)
    assert not r and 17<n<=91 and A>=Q(1024,729)
```
