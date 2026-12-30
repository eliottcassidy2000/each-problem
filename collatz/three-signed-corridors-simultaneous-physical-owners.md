# Three neighbouring starts, one address: simultaneous avoidance of earlier Collatz owners

Use the odd return S(z)=(3z+1)/2^v₂(3z+1), on positive odd integers. Put

    X = 2^(33b+1) q,   b ≥ 1,    x_p = X−p,   p=1,5,17.
    J_1=33b,   J_5=22b,   J_17=21b.
    α=log₂3,   σ=H₂(1/α)=0.9499555…  (binary entropy in bits).

**Joint physical theorem.** Fix any sufficiently large integer Q. For **more than one eighth** of the integers Q ≤ q < 2Q, simultaneously for all three p and every 0 ≤ i ≤ J_p, there is no smaller positive odd z < x_p with

    S^d(z)=S^i(x_p),    0 ≤ d ≤ i + floor((log₃ Q)/σ).

The lower bound is uniform in the choice of b, which can vary with Q (chosen before q). In fact one can add β log₃ log Q inside the numerator for any fixed β<1/2. This is a statement about growing finite windows. Not even one nonconvergent orbit is asserted. Different odd starts on different corridors use the very same X. Their inverse tests are not independent.

This combines the [height-first founder method](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5), the [seven-cycle product comparison](https://github.com/eliottcassidy2000/each-problem/commit/4c8e81331e3203dd6cf79b2a7d9db8cbeddf46bb), and [first-passage weights](https://github.com/eliottcassidy2000/each-problem/commit/a175321bfff66adad86d9d99d02d5737786ed58e). The new steps are pruning cylinders across different trees **before** multiplier passage, and counting beyond the complete-period range in a real q interval. Compare [nested Kraft budgets](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917) and [laminar prefix tests](https://github.com/eliottcassidy2000/math/commit/a387559d3a4530bc41446bb0ca803aea86909d39).

## 1. Exact initial corridors and their inverse endpoints

For negative magnitudes use F(u)=oddpart(3u−1). The cycles based at p, with their successive exponents, are

    1                         (1)
    5 7                       (1 2)
    17 25 37 55 41 61 91     (1 1 1 2 1 1 4).

Write c_i=F^i(p), E_i for the accumulated exponent. For each p, E_J=33b at J=J_p. Because X is divisible by 2^(E_J+1), the actual positive orbit is S^i(x_p)=3^i X/2^E_i−c_i through J, including the exact valuations. At J this is Y=2q·3^J−p. Any earlier meeting extends to Y with unchanged excess d−i. It suffices to test Y.

Every legal inverse word of length l≤J from Y lifts from −p, since Y+p is divisible by 3^J. Write its negative initial magnitude as h, so F^l(h)=p. Let s be the first time from h to the cycle, and K_s the exponent sum to this point. It enters at c_i, i=J−l+s. If P_s is the product of (1−1/(3u)) over the s pre-entry sites and D_i the corresponding product on the first i cycle steps from p, the positive inverse endpoint is exactly

    z=R X−h,  R=3^(i−s) 2^(K_s−E_i) = (h/p) P_s/D_i.

The second identity follows by evaluating the common entry magnitude from both directions. When h is already on the cycle, z is the actual (J−l)th state, ≥ x_p since D_i≤1 and h≥p.

Off-cycle sites are distinct by determinism. They are ≥3, 9, 21 respectively: below 21 the odd magnitudes outside the displayed seven-cycle enter 1 or the 5-cycle, by direct inspection. For p=1, P_s/D_i≥(4/3)^s from (8/9)/(2/3). For the 5-cycle,
    
    P_s/D_i ≥ ((26/27)^2/(8/9))^floor(s/2),

with an additional factor (26/27)/(14/15)>1 when s is odd. Here i≥s, so D_i≤D_s.

For p=17 put ρ=2048/2187. Sort the off-cycle magnitudes. Bound group j of seven below by the product over 21+14j,23+14j,…,33+14j (j starts at 0). Group 0 costs >.914, group 1 gives >ρ, and each further group gives ≥(146/147)^7>ρ·2^(1/50). A final group of ≤6 costs >.924. These inequalities follow by integer multiplication. Since .914·.924>5/6, with m=floor(s/7),

    P_s/D_i ≥ (5/6) · 2^(max(0,m−2)/50).

Thus off-cycle R≥h/C_p with C_1=1, C_5=5, C_17=102/5. In all cases h>C_p, so z≥h(X/C_p−1)>X−p for X large, uniformly. This settles l≤J.

At l=J one has i=s and R=2^δ for δ=K_s−E_s. Call (δ,h) a founder. Necessarily δ≥0, and h≤C_p·2^δ. Given the entry phase c_s, these founders are independent of b except for the restriction s≤J: insert complete turns after entry to reach length J. For the unrestricted union drop s≤J. All founders with δ≤11 have s≤4320: for s>4320 the displayed group bounds would force R>2^11, including in the two shorter cycles. No assumption on other negative orbits is used.

## 2. A single ternary mask for all three cycles

From the founder z₀=2^δ X−h append inverse exponents a₁,…,a_t≥1, z_i=(2^a_i z_(i−1)−1)/3. Put A_i=δ+Σ_{j≤i}a_j. Then z_i=(2^A_i X+b_i)/3^i with b₀=−h, b_i=2^a_i b_(i−1)−3^(i−1). Integrality at the last step is exactly one X residue modulo 3^t, and implies all prefix integrality by reduction. All our physical X are even, hence all actual inverse entries are odd.

For now retain only words at the first strict slope passage 2^A_t < 3^t. Let U be the union of these ternary cylinders over all founders and all t, including founders from arbitrarily long corridors. Use normalized Haar measure μ on Z₃. The following is an exact rational upper bound:

    μ(U) ≤ 5455/6561 + 358586729/8589934592
         = 49210780728329/56358560858112 < 7/8.

Here is the accounting. Each founder has initial weight 4^(−δ). Children with a≥1 take fractions 3·4^(−a), which sum to 1. A node at t has weight 3^t/4^A_t, at least its Haar cost 3^(−t) at passage. Founders above δ=11 are charged in full: at δ≥12 there are at most (1+5+21)2^(δ−1) possible odd h in total, so their bill is ≤27/4096.

For the others, form the exact union S_t of marked residues through t, t≤9. The levels 1,…,9 have sizes 2,7,21,65,195,592,1806,5418,16365. No higher founder can contribute there, since A_t≥t+δ. Price S₉ once, then prune a word at the **first** prefix whose X residue belongs to S_t, even if the prefix's own slope has not crossed. Every extension is already covered. This is valid across cycles because the residue is in X, not in x_p. Only prune through t=9 with A_t≤18. All unseen branches keep their full weight. Prefix-freeness within each tree now bounds the cost outside S₉ by the remaining weight, including the high-founder bill. The following integer replay gives the stated fraction. The recursion in mark omits a child only if even all remaining a=1 steps cannot cross by R.

~~~python
from fractions import Fraction as F
from collections import Counter
def founders(p,M=11):
    v=[]; e=[0]; a=p
    while not v or a!=p:
        v.append(a)
        b=3*a-1; i=(b&-b).bit_length()-1
        a=b>>i; e.append(e[-1]+i)
    n=len(v)
    for h in range(1,{1:1,5:5,17:21}[p]*2**M+1,2):
        u=h; K=0
        for s in range(360*(M+1)+1):
            if u in v:
                d=K-(s//n)*e[-1]-e[s%n]
                if u==v[s%n] and d<=M:
                    assert d>=0
                    yield d,h
                break
            if u in (1,5,17): break
            b=3*u-1; i=(b&-b).bit_length()-1
            u=b>>i; K+=i
def test(P,R=9,L=18):
    E=set(pair for p in P for pair in founders(p))
    S=[set() for i in range(R+1)]
    def mark(j,b,t,m):
        if (1<<j)<m:
            S[t].add(-b*pow(1<<j,-1,m)%m)
            return
        a=1
        while t<R and (1<<(j+a+R-t-1))<3**R:
            mark(j+a,(b<<a)-m,t+1,m*3)
            a+=1
    for d,h in E: mark(d,-h,0,1)
    for t in range(1,R+1):
        S[t].update(x+i*3**(t-1) for x in S[t-1] for i in range(3))
    def saved(j,b,t,m):
        if (-b*pow(1<<j,-1,m))%m in S[t]:return m*4**(L-j)
        if t==R:return 0
        return sum(saved(j+a,(b<<a)-m,t+1,3*m) for a in range(1,L-j+1))
    base=F(len(S[R]),3**R)
    tail=sum(F(1,4**d) for d,h in E)+F(sum({1:1,5:5,17:21}[p] for p in P),2**12)
    prune=F(sum(saved(d,-h,0,1) for d,h in E),4**L)
    print(P,[len(z) for z in S], Counter(d for d,h in E))
    print('base',base,'tail',tail,'prune',prune,'left',tail-prune,'total',base+tail-prune,float(base+tail-prune))
for P in ([1,5,17],[5,17],[17],[5],[1]):test(P)
~~~

For comparison the resulting individual upper bounds are .49324, .53942 and .54392, respectively (rounded up). Adding individual bounds would prove nothing for the triple.

## 3. Why the physical clock can exceed the ternary digit budget

Let H=floor((log₃ Q+β log₃ log Q)/σ). Suppose a smaller positive odd ancestor reaches Y in J+t steps, 1≤t≤H. Split off its J-step founder. If a prefix crosses, retain that prefix instead. Otherwise all prior slopes were ≥1, so

    z_t=(2^A_t/3^t)(X−h/2^δ−Σ_{i=1}^t 3^(i−1)/2^A_i)
        ≥(2^A_t/3^t)(X−21−t/2).

In particular the final multiplier must be <1+O(H/Q), uniformly in b. For each fixed cutoff M, for Q sufficiently large there is no noncrossing exception t≤M: a slope >1 differs from 1 by at least 3^(−M), and equality is impossible. Thus any such short witness forces X into the mask through M. This costs ≤μ(U)+O(3^M/Q) in q frequency, as q↦X is a unit dilation modulo every ternary power.

For M<t≤H it suffices even to count **all** words with A_t≤L=floor(αt)+1. The number per founder is binom(L−δ,t) by positive compositions. Summing O(2^δ) founders costs at most a constant times binom(L,t): successive majorant terms have ratio ≤2(L−t)/L, eventually strictly below 1. Stirling gives

    O(3^(σt)/√t)

words in total. Each costs at most 3^(−t)+1/Q in q frequency, **even when 3^t>Q**. The total extra charge is

    O(Σ_{t>M} 3^(−(1−σ)t)/√t + 3^(σH)/(Q√H)).

The last term tends to zero for β<1/2. First let Q and then M grow. The strict slack below 7/8 proves the joint theorem. This does not confuse multiplier passage with exact descent at moving t: the narrow band above unit slope was included in the long-word bill.

In fact when b tends to infinity the failing fraction tends to μ(U). Any fixed finite collection of passing cylinders eventually fits in the actual J's, and on each, the strict multiplier inequality gives a positive smaller odd ancestor for large Q. Take increasing finite unions for the reverse bound. For fixed b the same proof uses precisely its available founders.

## 4. Scope

The same lower bound holds **among odd q**: use step 2 in the q interval, still a unit modulo each ternary power, at most doubling the rounding error. This fixes the exact dyadic valuations of all three x_p+p at 33b+1, so the obstruction cannot be explained by unspent whole turns in their initial power of two.

The extra budget is measured in odd returns, not shortcut steps. All three starts can still descend after the stated windows. The result rules out forcing a smaller join on every marked prefix using only this amount of additional inverse time. The arithmetic question left is how continued exploration past the record corridors changes the short-window owner.
