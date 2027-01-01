# Monad-explorer S1: all composite product tail, with a sharp uniform density gap

Source: [THM-433](https://github.com/eliottcassidy2000/math/blob/24dec2148f50e1c28c0ded428ba0650d5cde0abb/01-canon/theorems/THM-433-avgdeg-additive-under-product-N-star-is-nonproduct.md). Its finite check covered composite N≤42, so the claim for all composite N≥32 needed a separate proof. The recent [Hexagon Theorem 1.3, 2612.05573v1](https://hexagonmath.org/pdf/2612.05573v1#page=3) establishes exact u(22..28)=60,64,68,72,76,81,85. This also corrects the archive lower table at 24,25,26 (which entered 72,75,78) and fixes N*=28, rather than only [25,28], using the paper's result and [AMP exact small table](https://arxiv.org/abs/2412.11914). These are deductions from the published proof, not an independent replay of its finite geometric exclusion.

Write u(s) for the maximum unit pairs and P(N) for the maximum among abstract Cartesian products of at least two nontrivial planar unit-distance graphs (not arbitrary additional geometric contacts). Their density e/n adds. Disjoint union of planar configurations can always be made unit-distance by translating components well apart, so positive lower bounds on density persist under partition of the order into seed lengths.

## The all-height tail
Every integer b≥16 can be partitioned into blocks of lengths 16..31: sums of k such lengths fill [16k,31k], and successive intervals overlap or touch for k≥1. By AMP and Theorem 1.3, all lengths 16..28 have density ≥43/17, with the minimum at 17. For 29,30,31 add isolated points to the certified 28/85 witness; 85/31>43/17. Thus u(b)/b≥43/17 universally for b≥16.

Likewise every b≥11 partitions into [11,21]; the minimum density in that exact seed bank is 23/11. Every b≥7 partitions into [7,13]; its minimum density is 12/7.

Now take a composite N≥32 and its smallest prime factor p, b=N/p≥p.
- p=2: b≥16. The Cartesian product K₂ □ G_b has density ≥1/2+43/17 = 3+1/34.
- p=3: b≥11. Product density ≥1+23/11 = 3+1/11.
- p=5: b≥7. Product density ≥7/5+12/7 = 3+4/35.
- p≥7: both factors have order at least 7. Product density ≥24/7 = 3+3/7.

Consequently for every composite N≥32,
```
P(N) ≥ 3N + ceil(N/34).
```
This is a uniform positive gap, stronger than merely beating the 3N line. The relative constant 1/34 is SHARP: N=34 has only nontrivial factor pair 2×17, and exact AMP u(17)=43, hence P(34)=2·43+17·1=103=3·34+1. The method requires no conjecture about large-n optima and uses only finite seeds and disjoint union. For prime N the Cartesian product family is empty. If a special (nongeneric) geometric placement has extra contacts, it is not an abstract Cartesian product; the definition deliberately excludes those contacts.

The earlier product cap at N≤31 still follows from exact small factors ≤15 and is unaffected by the corrected atomic values at 24–26; the new theorem fixes the unrestricted first crossing N*=28, still strictly before the product first crossing N=32. It does not assert that all non-product extremizers belong to a specific ring.

Archive lenses: [dense but low-chromatic product](https://github.com/eliottcassidy2000/each-problem/commit/1217551df20967fdf019747ea52f0411e42ee978), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The other team’s marked SCC factor arguments in Chan–Pak similarly distinguish a small exact seed bank from the unbounded factor closure.
