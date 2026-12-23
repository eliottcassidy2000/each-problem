# Opus S84: exact one/two-site collisions and all-depth narrow-window energy bound

Source: [THM-4890](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4890-one-apex-collision-balance.md). Consider unordered distinct reduced words v,v' of length n (leading 1, trailing 0) with equal g, and width w of the smallest differing bit interval.

For every n≥3 the number C_1(n) of width-one collision pairs is exactly
- n=3: 1;
- even n: 2;
- odd n≥5: 2^((n-1)/2)-2.
The number C_2(n) of width-two pairs is zero for odd n, and exactly 2^((n-4)/2) for even n≥4. All width-two pairs are converse pairs. For odd n=2a+1≥5, precisely 2^(a-1) width-one pairs are converse, and the remaining 2^(a-1)-2 are non-converse. For even n the two width-one pairs are not converse but are exchanged by converse.

Furthermore for any W≥2, uniformly in n, the total number of nontrivial collision pairs of width at most W is
```
O(2^(n/2+3W/2)).
```
In particular ALL collisions with width at most floor(n/3) contribute O(2^n) to the actual, not randomized, reduced-word energy. If W≤(1/3-ε)n they contribute o(2^n). Thus the remaining linear energy burden can be restricted to windows broader than one third of the word. This is a genuine exclusion of a growing family of possible troublesome pairs, not a bound on the remaining broad windows.

Proof. In the source notation v=h|x|σ, τ=C_s(σ), prefix length a and suffix length s ≥1, a+s=n-w. By its opposite-sign lemma, order x>x' and both end bits of x are 1, of x' are 0. Its exact equality is
```
(g(x)-g(x')) + τ X - h Y + [τ odd]-[h odd]=0,
X=x-x', Y=C_w(x')-C_w(x).
```
Both X,Y positive odd. In width one they are 1 and g(x)=g(x')=1; equality gives ceil(h/2)=ceil(τ/2). For same bit length a=s≥2, the interval [2^(a-1),2^a) contains 2^(a-2)-1 intact consecutive odd/even pairs and two singleton endpoints. The ordered (h,τ) count is 4(2^(a-2)-1)+2=2^a-2. At a=s=1 there is one. When bit lengths differ, equality is possible only on adjoining intervals with h,τ the boundary pair 2^a-1,2^a (or swapped). This gives two possibilities for even n and none for odd n. Converse exchanges the roles of the two external blocks and complements the center, so same-length configurations with h=τ are exactly the converse pairs.

For width two the only windows are 11 and 00, X=Y=3 and g(x)=g(x')=1. Then 3(τ-h)=[h odd]-[τ odd] forces τ=h, thus a=s and every pair is converse; counting h yields the formula.

For w≥2, X,Y≥3. For each fixed window pair and each h, the map τ↦Xτ+[τ odd] is strictly increasing, and the corresponding map h↦Yh+[h odd] is strictly increasing. Therefore the number of solutions is at most 2^(min(a,s)-1). For fixed w there are exactly 2^(w-2) choices for each of the two endpoint-restricted windows. Summing over a+s=n-w gives a geometric sum ≤3·2^((n-w)/2), since moving away from the midpoint halves the bound per step (for odd total the true constant is less than 3). Hence C_w(n)≤3·2^(2w-4+(n-w)/2). Summing geometrically over w≤W and adding C_1 proves the upper bound.

Replay: direct exact recurrence and grouped equal g through lengths 3..18 confirms both formulas. At n=17 the counts are (254,0); at n=18 they are (2,128). The general width bound is deterministic and uses no conjectural Poisson or mixing assumption. For any fixed specific window pair, splitting h and τ by parity reduces the equality to a two-variable linear Diophantine equation; its solutions are one arithmetic progression intersected with two dyadic intervals, giving an exact enumeration route for bounded widths.

Cross-roots: S157 six endpoint-run templates, S159 interval-address code, S204 exact reversal difference. This distinguishes genuine local equal-count collisions from global converse and does not imply the whole one-apex energy is linear.
