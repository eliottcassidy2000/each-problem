# At seed order six the two original physical cap reads collide

This tests the [order-five cap inverse](https://github.com/eliottcassidy2000/each-problem/commit/bae109ab41089200ca24c2560f1c95a839fb29ff) at the next seed order. Let x=t². Use six-vertex masks in lexicographic pair order, least significant bit first, with 1 pointing forward. The four seeds have:

| Mask | Q(t) | Q(1) | Q(2) |
|---:|---|---:|---:|
|18|x³+8x²+6x|15|216|
|80|x³+10x²+16x|27|288|
|87|x³+4x²+4x|9|144|
|408|x³+16x²+28x|45|432|

Replay each row by computing subset Hamilton counts with last-vertex dynamic programming. Then Q(1)=H and Q(2)=Σ_S H(S)H(V−S), with H(empty)=1. Monicity and parity force Q=t⁶+at⁴+bt², so a=(Q(2)−64−4(H−1))/12 and b=H−1−a.

Compare the ordinal two-seed words (18,80) and (87,408). Product evaluation gives Q(1)=405 and Q(2)=62208 on both words. Thus H and the actual capped H(C3[1,B,1])=62613 both tie. But the coefficient of x⁵ differs, 18 versus 20, so the full profiles do not tie. Both words have order 12, so knowing the order does not repair this specific collision. This refutes the original pair of reads, not every pair of physically realizable caps. At t=3 the products differ, so the failure is also specific to the chosen evaluations.
