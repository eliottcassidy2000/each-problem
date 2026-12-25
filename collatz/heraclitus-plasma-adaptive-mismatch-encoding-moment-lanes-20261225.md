# Adaptive mismatch tape: sharp elementary encoding and certified flat moment lanes

Connects the actual sparse_values local moment (plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754, L851–983), Euler's recent exact total mismatch mass, Hadamard/Lagrange's nonzero-imbalance run charges, and the low-active projection graph. All statements here are for the complete local parity alphabet or subsets of it; no actual integer orbit convergence is inferred.

Fix B, a residue shift h mod 2^B, and q odd steps in both B-step shortcut parity words. Let N_d(h) count ordered residue pairs x,x+h modulo 2^B with exactly d differing parity positions. Necessarily d even and d/2≤min(q,B−q). **Exact adaptive upper bound**
       N_d(h) ≤ C_d := binom(d,d/2) binom(B−d,q−d/2).
Moreover
       sum_h N_d(h)=binom(B,d) C_d,
so for every integer j≥1 the unrounded (and hence marked) d-lane moment satisfies
       sum_h N_d(h)^j ≤ binom(B,d) C_d^j.

Proof: at every depth k, given the first k parity bits of x, its low k bits are recovered by the parity bijection. The first k bits of x+h, and both partial maps, are then known. The two choices for the next input lift by 2^k add odd integers to both next sites, since each partial affine multiplier is 3^(odd count)/2^k. Hence whether the next parity is matching or mismatching is already determined *before* choosing the next bit. Store two strings, one with x's bits at matching sites and one at mismatches, in their internal chronological order. Given h, reconstruct the parity pair online by reading the next bit from whichever string the known status specifies. Because the two counts are q, the mismatch string has d/2 ones, and the matching string q−d/2. Their product number bounds the possible x; no extra binomial factor for the positions is needed. Summing over all shifts is equivalent to summing over all pairs of parity words; now the mismatch positions are free, giving the stated exact total. The moment inequality follows from max^(j−1) times total. If integer increment differences are also read, grouping them into the same residue difference can only increase the jth moment. This is valid for restricted physical symbol alphabets as an upper bound.

## Certified flat lanes at j=12

Put s=1/log2 3, delta=d/B. With H the binary entropy, the moment root per B (log2, after taking jth root) is at most
       V_s(delta) = delta + (1−delta) H((s−delta/2)/(1−delta)) + H(delta)/j.
The actual source certificate root for the fixed-count alphabet via the z=41/25 tilt is log2 Lambda−2s log2 z with Lambda=2307770049/625000000. It exceeds .9838. For all delta≤.1, V_s(delta)<.9835; for all delta≥.5 in the feasible interval delta≤2(1−s), V_s(delta)<.9795. Thus both low and very high mismatch-density lanes have a strict exponent saving relative to the original certified full-alphabet moment. The intermediate .1<delta<.5 lane is not controlled at that rate.

Exact rational proof: .6309<s<.6310. Since the feasible p=(s−delta/2)/(1−delta)≥1/2, the entropy decreases in s, so V_s≤V_.6309 on the relevant domain. This upper function is concave (perspective of entropy plus entropy); the derivative of its first two terms equals 1+ (1/2)log2(p(1−p)), and the derivative of the last term is log2((1−delta)/delta)/12. At .1 the derivative is strictly positive, so the whole [0,.1] interval is bounded by its endpoint; at .5 and later the derivative is negative. Evaluate the endpoint bounds, and the source lower bound with s≤.631. These five exact comparisons implement every decimal claimed:
```js
if(!(3n**6309n<2n**10000n && 3n**6310n>2n**10000n))throw Error('s');
if(!(2307770049n**10000n*25n**12620n >
625000000n**10000n*41n**12620n*2n**9838n))throw Error('source');
if(!(9000n**27000n*10n**2500n <
5809n**17427n*3191n**9573n*9n**2250n*2n**26505n))throw Error('low');
if(!(5000n**15000n <
3809n**11427n*1191n**3573n*2n**11885n))throw Error('high');
if(!(9n*2n**12n*(5809n*3191n)**6n>9000n**12n))throw Error('derivative');
```
For q=sB+o(B), continuity gives the same limiting exponential comparisons. Grouping the finitely many (O(B)) d lanes in the L^j norm costs only a subexponential factor. The lane bound does not imply the whole moment improves because the intermediate-density lane may dominate. The adaptive tape is analogous to the named port/cycle transfer: the branch type is determined by the prefix, so recording a separate arbitrary layout overcounts the possible physical histories. The next challenge is to combine actual component geometry or the moving-level budget with intermediate-density pairs, not to assume an improvement from these two lanes alone.
