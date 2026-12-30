# Sharp all-run Collatz shell pressure: counting before the last letter

Apply the [ballot coefficient and physical suffix theorem](https://github.com/eliottcassidy2000/each-problem/commit/fd236dffeccca06bb56fd489b3a1937c48a0dadb) to the [unbounded first-run expansion](https://github.com/eliottcassidy2000/each-problem/commit/95e45536b4a1ea1ba0dd761c51b6bfa3ab301573). Both the exponent and logarithmic correction can be retained.

Use the odd Collatz map (3x+1)/2^a at exact valuation a. Keep F=(1,2), G=(1,1,1,2,1,1,4). For every m≥1 add all runs (1 repeated m−1 times, k−m+1) with

    k ≥ k_m := ceil(α m) − floor(δm),   α=log₂3,   0≤δ≤1/16.

All words have odd cost m and halving cost k (for F and G these pairs are (2,3),(7,11)). The runs finish on the first non-one valuation; F and the initial run of G are excluded from the added set, so the code is prefix-free.

For each fixed δ the number of odd starts in [2^(L−1),2^L) that follow this language through the first complete letter reaching halving cost L or greater, with no drop below their start at any completed letter, is

    Θ(2^(βL) L^(−3/2)).

Checking every odd checkpoint gives the same result. The lower bound even ends at exactly L. The exponent β is the minimum over t≥0 of the unique b satisfying

    2^(−3b+t(2α−3)) + 2^(−11b+t(7α−11))
        + Σ_{m≥1} 2^(−b k_m+t(αm−k_m))/(1−2^(−b−t)) = 1.

It is strictly increasing in δ: increasing δ strictly increases the sum at each finite pair where both converge (some integer floor changes), so compare at the new minimizer. At the two endpoints numerical values are 0.481551303 and 0.483761405 respectively. The rigorous ceiling below is 0.484.

## Proof

At fixed t the convergence boundary in b is δt/(α−δ), with divergence there since k_m=(α−δ)m+O(1). The solution is strictly above this boundary, with exponential moments in both coordinates. The pressure calculation of the ballot proof applies: b is strictly convex and grows at least linearly from the F term as t→∞. Its initial derivative is negative: at t=0 put z=2^(−b)<1/√2 by the direct cooling family alone. In units z², the positive drift contributions from F,G are ≤(2α−3)+(7α−11)<0.27. Any positive run drift needs m≥16 and is at most m/16; only the first ceil(m/16) choices can contribute. As k_m≥1.5m, the remaining positive drift divided by z² is bounded by

    Σ_{m≥16} (m/16)(1+m/16) 2^(1−3m/4) < 0.01

(the first term is 1/1024 and the ratio is <0.7). C₂ alone contributes −(2−α)<−0.41. Thus the minimum is interior. The lattice differences from the letters C₂,C₃,F span Z². These are exactly the hypotheses used by the two-coordinate Fourier and convex-minorant argument in §1 of the ballot proof. Costs are locally finite and nonempty heights are never zero. Positive words of cost K number O(2^(βK)/(1+K)^(3/2)), including the empty word after enlarging the constant. In any fixed positive bounded endpoint strip with a prescribed admissible odd count, the matching lower bound holds.

For the physical upper bound, count the last **completed parent** at K=L−h, h≥1, as in the first-run note. For each complete run the affine map y↦s y+c satisfies c/s≤1, since the first m−1 steps act by (3/2)^(m−1)(y+1)−1 and the final valuation can only rescale the last numerator. F,G have c/s<2. Thus the multiplicative correction accumulated through the parent is ≤(1+2/2^(L−1))^L, so prepending F makes the entire parent strictly positive for large L. The number of possible parents is O(2^(βK)/(1+K)^(3/2)).

Any terminal run has only h+1 possible length-h binary prefixes: an initial string of odd departures followed by even ones, possibly all odd. F,G add at most two. Each combined parity prefix fixes a residue modulo 2^L and so at most one shell start. Sum

    Σ_{h=1}^L (h+3) 2^(β(L−h)) / (1+L−h)^(3/2).

For h≤L/2 the geometric decay sums and the denominator is comparable to L^(3/2); for larger h the exponential saving dominates any polynomial.

For the lower bound take a positive word of cost L−10 with odd count the smallest M≡6 mod 256 such that αM−(L−10)≥10. The earlier ten-bit repair uses only F,C₂, still present, and its largest gap remains 252<256. Every proper prefix inside one of the added runs is rising, so no hidden intermediate drop occurs. This completes the proof.

## Integer upper certificate

At b=121/250,t=24/5 each weight raised to 250 is 3^(1200m)/2^(1321k). The script rounds upwards and groups m≥61 into fives using 2^(−2m/5) for the first weight (since 1.5b−t/16>2/5). Extra halvings have common ratio z. The resulting upper sum is <1. No numerical solver is needed.

```python
# t=24/5 d=121/250
def pressure():
 Z=10**10
 P=[]
 def bound(m,k):
  a=Z**250*3**(1200*m);b=2**(1321*k)
  l,h=0,Z
  while h**250*b<=a:h*=2
  while h-l>1:
   j=(l+h)//2
   if j**250*b>a:h=j
   else:l=j
  return h
 z=bound(0,1)
 S=sum(bound(m,(3**m).bit_length()-m//16) for m in range(1,61))
 # m>=61 use w<=2^(-2m/5), 5 words per 2 integer powers
 from fractions import Fraction as F
 T=F(bound(2,3)+bound(7,11),Z)+(F(S,Z)+F(5,2**24)*F(4,3))*Z/(Z-z)
 print(float(T),T<1)
pressure()
```

There is still no implication that every exceptional path remains in this language.
