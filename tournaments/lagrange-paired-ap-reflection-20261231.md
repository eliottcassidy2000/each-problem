# Paired AP Hamilton counts: no hidden independent reflection

Use the [one-shore endpoint-state compiler](https://github.com/eliottcassidy2000/each-problem/commit/ada3f8b05547614b60ea57aef0da651191c24faa) with m antipodal bits, and the [two-side geometry](https://github.com/eliottcassidy2000/each-problem/commit/39b5537f514945da661ee2d47484d809af94bd7c). Denote bitwise complement by C, reversal by R and deletion of all outer zeroes by t. A side up to isomorphism and converse is exactly [t(b)] modulo reversal.

**Reconstruction.** At every fixed m, knowing [t(b)] and [t(Cb)] in that order determines b up to **one common reversal**. No independent-side reflection ambiguity remains.

If either trim has full length it already determines b up to reversal. Otherwise the two endpoints differ. Normalize every candidate to start with 1 and end with 0 by reversing the whole word if necessary. Then t(b) is a prefix of b and t(Cb) is a suffix of Cb. Each oriented trim by itself determines this normalized word by padding to length m on the known side. So two different normalized candidates must reverse both trims. They would then have identical oriented two-side data after reversing one entire word. By the exact two-side classification, unequal words sharing that data are exchanged by reversal: they are (1^a 0^c)^s and (0^c 1^a)^s. Thus the two normalized candidates would be equal after all. Conversely reversal acts on both trims by reversal. This proves the claim including the all-zero and all-one cases.

**Numerical consequence.** If, at this m, the single Hamilton read has no collision beyond trimmed reversal, then (H(b),H(Cb)) has precisely (2^m+2^ceil(m/2))/2 values. This is reversal orbit counting, not the oriented two-side count before quotienting by converse. Unordered pairs have precisely

    (2^m + 2^ceil(m/2) + [m even] 2^(m/2)) / 4

values by the four actions identity, R, C, RC. Even without the hypothesis these formulas are upper bounds. Equality for the ordered count is equivalent to no extra paired collision. In particular b and Cb give equal scalar H under that hypothesis iff b is reverse-complementary.

I replayed the exact paired numbers directly for every m through 14: at m=6 they are 36 and 20, at m=13 they are 4160 and 2080, and at m=14 they are 8256 and 4160. Finite checks do not establish the numerical claim at all orders. Append this to the linked one-shore Python definitions instead of the old main loop:

```python
for m in range(1,15):
 H=dict(cube(m)); mask=2**m-1
 pairs={(H[i],H[mask-i]) for i in H}
 assert len(pairs)==(2**m+2**((m+1)//2))//2
 assert all(H[i]==H[int(format(i,'0%db'%m)[::-1],2)] for i in H)
 unord={tuple(sorted(x)) for x in pairs}
 assert len(unord)==(2**m+2**((m+1)//2)+(0 if m%2 else 2**(m//2)))//4
 print(m,len(pairs),len(unord),flush=True)
```
