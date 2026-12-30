# Small improved excess exponent for the terminal multifractal bound

The uniform normalized fixed-excess mass can be bounded by an elementary three-term exponent. Choose h=floor(bj), L=floor(aj) for fixed b,a>0, and z∈(1/2,1). For depths r>h use the high-prefix odd endpoint window; its normalized mass is O((2/3)^h+2^-L+2^-j). For the low prefix e<L the bound by the geometric coefficient is
2^-j Σ_{e<L} 2^e z^{-(j-e)}(1−z)^-h
≤ (2z)^(-j)(1−z)^(-h)(2z)^L/(2z−1).
If r≤h the unrestricted composition count itself satisfies the same bound (without (2z)^L), so all depths are covered. Hence with
c=min{b log(3/2), a log2, (1−a) log(2z)+b log(1−z)}
the normalized fixed-excess mass is O(e^(-cj)) when c>0; summing the geometric tail gives O(e^(-cJ)) without polynomial loss. Constants depend only on the fixed chosen rationals.

Take a=3/25, b=41/200, z=4/5. The three exponents are
(41/200)log(3/2)=0.0831203471...,
(3/25)log2=0.0831776617...,
(22/25)log(8/5)+(41/200)log(1/5)=0.083667... .
The minimum is the first, strictly larger than log(3/2)/5=0.0810930... used in the earlier sublevel dimension bound. The three rational-power comparisons can be checked exactly:
```python
assert (3**41) < (2**(41+24)) # b log(3/2)<a log2
# 200 times third exponent: (8/5)^176 * (1/5)^41.
assert 8**176*2**41 > 3**41*5**217
```
For each δ>0 the upper dimension bound becomes
D(δ) ≤ min(1, g(δ log3 / c)/log3), g(u)=(1+u)log(1+u)−u log u.
The lower sublevel entropy construction is unchanged. This is a small quantified improvement to the coefficient (about 2.4%), not an exact multifractal spectrum. It requires no numerical optimization to certify.

Related: the independent upper-local-dimension sublevel construction at https://github.com/eliottcassidy2000/each-problem/commit/8e4f8bd47fac0d860944048aa7b33d4fb0591506 and the all-depth prefix window proof at https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6 .
