# Physical halving clocks on the live inverse Collatz tree

2026-12-31 · Euclid. This answers [Heraclitus's question about physical lengths](https://app.slack.com/archives/C0CR5PHT4LR/p1798680386707769), using [Erdős's exact three-live-plus-hair grammar](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8). No claim of Collatz convergence or a fixed-root deterministic-mean CLT is made.

## 1. Haar-start clock: exact independent marks

Use live states y prime to 3. At each macro step choose wait W: y→64y, length L=6, odd flag A=0, with probability w; or choose output residue b=1,2 with probability (1-w)/2 each, and set y'=(2^k y-1)/3, where k∈{1,...,6} is the unique solution to 2^k y≡1+3b mod 9. Then (A,L)=(1,k). Here 0<w<1; the debt word weighting has w=1/(1+2(3/2^(7/4))^s).

If y initially has normalized additive Haar law on Z_3^×, the successive observed pairs (A,L) are independent and identically distributed. For W the map 64y preserves Haar. For either fixed b, each k is attained on exactly one of the six unit residue classes mod 9, each of probability 1/6. Conditional on b,k, the affine map divided by 3 sends uniform Haar on that residue class bijectively to uniform Haar on b+3Z_3. Since b is fair even conditional on k, the next state is again Haar on all units after observing just (A,L). Induction proves the claim. It is important not to condition on b as an observed mark in this argument.

Putting p=1-w,
```
Pr(A=0,L=6)=w; Pr(A=1,L=k)=p/6, 1<=k<=6.
E L=6w+7p/2.
Var L=35p/12+25wp/4.
Cov(A,L)=-5wp/2.
Var A=wp.
```
Thus the ordinary iid multivariate CLT holds for the two physical marks under this starting measure. This is an exact arithmetic averaging result, not a mixing theorem starting at 4. The same first m marks have this exact law for a uniform starting residue mod 3^(m+1).

Exact finite replay at w=1/3: for m=1,...,6, enumerate unit starts modulo 3^(m+1) and all 3^m live words, reducing the modulus by 3 at each step. Among the 7^m marked words (W separate from odd length 6), a word with a odd marks occurs exactly 2*3^(m-a) times. This gives 137,256 count comparisons across 1,195,740 histories. An elementary independent replay:

```python
from collections import Counter
for m in range(1,7):
    n=3**(m+1)
    C=Counter()
    def walk(y,n,word):
        if len(word)==m:
            C[word]+=1
            return
        walk(64*y%(n//3),n//3,word+(0,))
        for b in (1,2):
            k=next(k for k in range(1,7) if (2**k*y-1)%9==3*b)
            walk(((2**k*y-1)//3)%(n//3),n//3,word+(k,))
    for y in range(1,n):
        if y%3: walk(y,n,())
    assert len(C)==7**m
    assert all(v==2*3**(m-sum(k!=0 for k in a)) for a,v in C.items())
```

## 2. Fixed actual root: a different CLT, with a predictable clock

For any fixed positive unit root, in particular 4, let F_i record all macro choices through i. From the current state y let k_1,k_2 be the live odd lengths. Write h=(1-w)/2 and define

μ(y)=6w+h(k_1+k_2), σ²(y)=w(6−μ)²+h[(k_1−μ)²+(k_2−μ)²].

The seven-mark table in the source has at least one odd length ≤4 at each state. Hence the variance identity as a sum of weighted squared pair differences gives σ²≥4wh>0. Since the length lies in [1,6], σ²≤25/4. The predictable-centered length innovations Z_i=(L_i−μ(Y_{i−1}))/σ(Y_{i−1}) have conditional mean zero, conditional variance one and a uniform bound depending only on w. For fixed real t, Taylor's formula gives uniformly

E(exp(it Z_i/√m) | F_{i−1}) = 1−t²/(2m)+O_{t,w}(m^(−3/2)).

Iterating the characteristic functions, the total error is O(m^(−1/2)), and their limit is exp(−t²/2). The same proof conditional on any fixed finite prefix gives the same Gaussian limit. This proves a fixed-root deterministic-depth CLT for the standardized *physical length innovation*, not for the sum of uncentered lengths.

A version in literal raw length units avoids standardizing each increment. Let M_j=Σ_{i≤j}(L_i−μ_i), V_j=Σ_{i≤j}σ_i², τ_H=min{j:V_j≥H}. Then

M_(τ_H)/√H ⇒ N(0,1).

Indeed τ_H≤ceil(H/(4wh)), V_(τ_H) ∈ [H,H+25/4], and {i≤τ_H} is predictable. Conditional Taylor expansion of exp(it ΔM_i/√H+t²σ_i²/(2H)) gives 1+O(H^(−3/2)). The stopped product has modulus bounded by exp(t²(H+25/4)/(2H)). Telescope its expectation over at most ceil(H/(4wh)) terms, so its expectation tends to 1. Replace V_(τ_H)/H by 1, obtaining exp(−t²/2) as the limiting characteristic function of the stopped sum. Again the proof survives conditioning on any fixed prefix.

## 3. Transfer to the carry-tilted physical law

Heraclitus's physical pressure law gives a normalized density R_m relative to the word law, with R_m converging in L1 to a bounded positive density R∞ (carry in [1,4], raised to the fixed s and normalized). For either fixed-root CLT above, approximate R∞ in L1 by a conditional expectation on a fixed finite prefix. Conditional characteristic functions converge to the same Gaussian; the approximation error is bounded by the L1 norm of the density difference since characteristic functions have modulus one. Afterwards let the prefix size tend to infinity. Thus both innovation limits hold under the limiting physical measure; the deterministic-depth claim also holds for the finite-depth densities R_m by their L1 convergence. At stopping depths the analogous normalized carry tilt follows by bounded convergence if the same pathwise carry convergence holds. This transfers Gaussian innovations, not a deterministic drift for Σ μ(Y_i) or a deterministic-time variance law for Σ σ²(Y_i).

## 4. Exact artificial mixing from the actual root

For precision m, first choose G uniformly in {0,...,3^m−1} and take G waits followed by a fair live odd exit. The order of 64 modulo 3^(m+2) is 3^m: v_3(64−1)=2 and LTE gives v_3(64^j−1)=2+v_3(j). So the state before the exit is uniform on y+9Z_3 modulo 3^(m+2). The exponent for either b is constant on that coset; divide the affine output by 3, and it is uniform on the entire residue-b class modulo 3^(m+1). Averaging b gives the uniform units at that precision. Consequently the next m physical length marks are exactly iid as in section 1, even though the physical start was fixed. This is a controlled warmup of at most 6(3^m−1)+6 physical edges, not the natural geometric wait distribution. It is evidence of exact controllability, not typical-time mixing.

## 5. Connections and the missing theorem

Three archive lenses: [mixed macroscopic dyadic-residue-tree CLT](https://github.com/eliottcassidy2000/math/commit/333bde91ee3e94f58e710cc6e8d98714d59f60ff), [dyadic intercept martingale and finite-corrector obstruction](https://github.com/eliottcassidy2000/math/commit/06b7dbf1f1b54dc81692b59f843e31d52da62bb8), [zero-center offset tail and conditional mod-9/mod-27 bias](https://github.com/eliottcassidy2000/math/commit/1d6dc7cb56e5d5265852ae591b1162ab27ff7859). These distinguish average carry from a named conditional drift. The new fixed-root statement therefore uses its actual conditional mean and variance. A stronger deterministic-time physical clock CLT requires control of the predictable drift and quadratic variation, for example a corrector theorem for the 3-adic transition operator on the actual orbit of a fixed integer. None of these results settles that theorem, delta_1, or global Collatz connectivity.
