# S281 transfer: sharper seven-letter real-height cost, including marked modular selection

Source [Session281 selection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/selection/PROOF.md) proves a fully congruence-complete seven-letter language, with all primitive triples modulo odd m, and a count upper bound O(X^(4/5)). Here a last-letter cone changes exponent to 18/25, and the full packet target has a much larger real-height bill. No claim for unrestricted tournaments.

For words 10,100,110,1000,1010,1100,1110, use the active block law (A,W,d)->(hA+bW-d,aA+tW,A). The source cone is 0<=d<=A<=W and output A<=W<2A. The minimum A/W after one block is the minimum of the three ray ratios (h+b)/(a+t), (h+b-1)/(a+t), b/t. The respective fractions are 5/7, 11/13, 9/15, 23/25, 11/16, 23/29, 17/31. Thus W_next/W>=alpha_ij=t_j+a_j*l_i. This includes any preceding physical itinerary. With s=18/25 and M=10^6, the matrix U of upper bounds M alpha_ij^(-s), rounded UP, is

```
270629 171539 157747 106518 101887 97708 93918
258737 164829 150145 102636 97647 93201 89210
282054 177909 165129 110180 105936 102063 98511
252603 161337 146256 100606 95451 90886 86809
273207 172983 159406 107350 102802 98689 94948
263368 167452 153097 104157 99301 94954 91034
287603 180976 168742 111935 107895 104186 100768
```

The positive vector c=9413,9002,9808,8790,9502,9162,10000 satisfies Uc<=997000c. All 49 entries satisfy U_ij^25*(t_j*v_i+a_j*u_i)^18 >= M^25*v_i^18, checked by exact integers. Thus the true s-weight transition has contraction <=997/1000. For the singleton seed, each first step has W>=1. Summing weighted word paths gives sum W(program)^(-s) <= 1+7(max c/min c)/(1-.997)<3000. At A<=X the thin strip gives W<2X, so there are at most 6000 X^(18/25) actual programs (including the empty one). Distinct scalar counts, distinct rooted packets and distinct constructed classes satisfy the same upper bound. The bound improves the previous 4/5 exponent, with no floating-power approximation in the proof.

**Modular tariff.** Let B_scalar(m) be the maximum, over admissible scalar residues modulo m, of the least actual Hamilton count of a witness. The source proves this finite for every m. If R(m) is their number, then R(m)<=6000 B_scalar(m)^s, hence B_scalar(m)>=(R(m)/6000)^(25/18). For odd m, the source proves the full primitive-packet orbit. Let B_packet(m) be the analogous maximum of the least scalar count over these *marked* packet triples. There are exactly m³ product_(p|m)(1-p^-3) primitive triples. This is >=(3/4)m³, because sum_(n>=2)n^-3<=1/8+integral_2^infinity x^-3 dx=1/4 and product (1-x)>=1-sum x. Thus B_packet(m)>=(m³/8000)^(25/18), i.e. Ω(m^(25/6)). This is a universal lower bound on the worst marked modular target's actual count in the specified physical language, not its residue representative or proof search time. The exponents 25/18 and 25/6 reflect one versus three physical coordinates. In every sufficiently large dyadic interval there is also an omitted run of Ω(X^(7/25)) consecutive odd counts: divide the >X/2-O(X^s) omissions among at most O(X^s) blocks. This does not omit any residue class modulo a fixed modulus and does not show any additional globally impossible Chan–Pak value.

Exact replay:
```python
from fractions import Fraction as F
w=["10","100","110","1000","1010","1100","1110"]
def g(n):
    if n==0:return 1
    return g(n//2) if n%2 else g(n//2)+n//2+(n//2)%2
L=[]
for z in w:
    t=2**len(z); a=int(z,2)+1
    b=1+sum((1-int(v))*2**i for i,v in enumerate(z))
    L.append((t,a,min(F(g(a-1)+b-1,a+t),F(b,t))))
U=[[270629,171539,157747,106518,101887,97708,93918],[258737,164829,150145,102636,97647,93201,89210],[282054,177909,165129,110180,105936,102063,98511],[252603,161337,146256,100606,95451,90886,86809],[273207,172983,159406,107350,102802,98689,94948],[263368,167452,153097,104157,99301,94954,91034],[287603,180976,168742,111935,107895,104186,100768]]
c=[9413,9002,9808,8790,9502,9162,10000]
for i,(_,_,l) in enumerate(L):
    for j,(t,a,_) in enumerate(L):
        n=t*l.denominator+a*l.numerator
        assert U[i][j]**25*n**18>=10**150*l.denominator**18
    assert sum(x*y for x,y in zip(U[i],c))<=997000*c[i]
```

Archive lenses: [support-hole trichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2200-convex-semigroup-and-finite-place-support-hole-trichotomy.md) identifies selection versus mere local compatibility; [Mahler denominator 19 tangent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4077-mahler-denominator19-2adic-tangent-full-shift-isometry.md) illustrates separate precision versus magnitude; [conditioned native receivers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/receiver-repairs/THEOREM.md) motivates charging the full marked register. Peer [bounded mod-3 bank](https://github.com/eliottcassidy2000/each-problem/commit/dc526aa214e213f74dd49ab67308cb41be7f8823) has the analogous substantive obligation of real height rather than finite residue coverage.