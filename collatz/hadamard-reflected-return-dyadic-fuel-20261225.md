# Exact dyadic fuel of a reflected Collatz return

The [compressed reflected first-return bank](https://github.com/eliottcassidy2000/each-problem/commit/7552ee598a9d36cf67df4d180e89ff26aa0af5cc) counts formal 2-adic returns to the affine line Y=1−X, with equal odd counts in each row. It has a sharp physical obstruction for **two fixed positive integer seeds**.

Use the shortcut T(n)=n/2 when even, (3n+1)/2 when odd. A length-h word E of odd count j has affine action (3^j x+B_E)/2^h. Suppose two length-h words E,F transport the whole reference line y=c−x to Y=d−X, where c,d are integers. Necessarily the row odd counts agree (the two slopes must cancel), and

3^j c+B_E+B_F = 2^h d.

Now let x,y be actual positive integers realizing precisely those two words, but do not assume their sum equals c. Their terminal values x',y' obey the literal excess equation

x'+y'−d = 3^j (x+y−c)/2^h.

Therefore, unless x+y=c, the nonzero integer excess must have dyadic valuation at least h, with **exact** change

v₂(x'+y'−d)=v₂(x+y−c)−h.

In a coherent sequence of affine-line transports, where the next source offset is precisely the previous destination offset, every block spends its entire length from one initial integer's dyadic fuel. The total number of physical steps is at most v₂(x₀+y₀−c₀), no matter how many alternative words, counts, lengths, or intermediate reference offset values are allowed. This is an exact budget, not a probabilistic estimate.

For the ordinary reflected return c=d=1, two positive integers cannot have sum 1. Thus for fixed positive pair (x₀,y₀), *every coherent concatenation of exact reflected returns* has total length ≤v₂(x₀+y₀−1)≤log₂(x₀+y₀−1). The huge formal prefix-free renewal alphabet cannot by itself give an indefinitely renewable physical two-seed computation. It still supplies real finite cylinders, as the source asserts. The same result holds with c=d=−1.

At a reset from reference d to c_new=d+δ the new excess is old excess−δ. To increase its valuation from v to at least v+r (r>0), the offset change must satisfy δ≡old excess mod 2^(v+r); in particular v₂(δ)=v. If δ has different valuation, the new excess has the smaller valuation. This identifies the extra actual register needed by any attempt to recycle the reflected return macrostructure: a changing reference must pay the literal low-bit matching condition, not merely choose a formal return word.

The proof also shows exactly why a finite word may be realizable on positive pairs while arbitrarily extending it requires new seeds or a changed reference. No claim that every possible encoding must use this line, or that ordinary Collatz is decidable or convergent.

Archive lenses: [ordered four-slot carry](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/collatz_four_slot_compression_20261004.md), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [reflected arithmetic seam](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/reflected_power_staircase_and_tournament_parity_seam.md). This complements the [positive mirror complexity bound](https://github.com/eliottcassidy2000/each-problem/commit/3e8b88f16d33904d5064bc6e85c22d80b131b9a4).
