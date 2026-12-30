# Linearly growing fresh-reverse exclusion beyond the cooled 110 rail

Companion to [the two-halving spill threshold](./negative-cycle-cooled-spill-reverse-threshold.md), corrected commit 1e85a4ed30e6a5d678ceeee7e0b35c1ebb5f3d92. This note extends the actual cooled odd vertex w=(9^L m−5)/4 for y=8^L m−5, m≡1 mod8, L>=10. Throughout, "immediate-fresh" means the first accelerated inverse exponent differs from the original incoming exponent4 at w. This excludes paths that first follow the original incoming edge, then diverge earlier in the ascent.

**Theorem.** No immediate-fresh inverse word of length

    1 <= r <= 2L + floor(log_{3/2}((729/722)^L))

has an odd endpoint smaller than y. There is no restriction on the size of the individual exponents. This extends the excluded depth by an unbounded quantity asymptotic to L·log(729/722)/log(3/2).

## 1. Quantitative negative reference growth

We use the same literal lift to reference −5/4 for the first 2L edges. The companion covers all depths 1 through2L already, so consider the length-2L prefix of a longer immediate-fresh word.

Case I: first exponent a>=6. Decrease it by2 and use the formal reference −5 at even coordinate z=9^L m−5. The first reference edge now leaves the 5→7→5 cycle. In magnitudes all subsequent states are odd >=9, and at the first departure the product 2^a n is even larger than18. Each reference edge therefore satisfies

    n'/n = (2^a/3)(1+1/(2^a n)) <= (19/54)2^a.

Telescoping from n=5 gives 2^S >= (54/19)^{2L} n/5 for the modified exponent sum S. With lambda=2^S/3^{2L}, the actual prefix endpoint x equals lambda·9^L m−n, and hence

    x >= (n/5)[(729/722)^L · 8^L m−5].

Write F=(729/722)^L. Since n>=9 and y+5=8^L m, this implies x+1>=F(y+1): indeed the lower bound minus F(y+1) is at least (4/5)Fy+8(F−1).

Case II: first exponent a=2. The reference magnitude becomes2. A second exponent2 ends at reference3, a terminal multiple of3, impossible in a length-2L prefix with L>=10. Hence the second exponent is >=4, with second magnitude >=11. Its forward accelerated minus orbit reaches1 directly, since 3n−1=2^{a+1}. No subsequent reference magnitude is 1,3 (they cannot forward-hit that second vertex), 5,7 (the other cycle), or9 (its forward minus orbit is 9→13→19→7→5). Thus all subsequent odd magnitudes are >=11. For each of the remaining 2L−1 edges we have 2^a n>=22 (the departure from2 itself gives >=32), so

    n'/n <= (23/66)2^a.

Telescoping from2, including the initial exponent2, yields lambda>= (2n/3)(22/23)^{2L−1} for the original word, where lambda=2^S/3^{2L}. The actual endpoint from w is x=lambda·9^L m/4−n, giving

    x >= n[(23/132)(1089/1058)^L ·8^L m−1].

Since n>=11, 1089/1058>729/722, and y>=3, the bracket is positive and x+1>=F(y+1). Explicitly the difference is at least (121/132)Fy+(1133/132)F−10>0.

Both cases establish the same exact lower bound at the 2L-depth prefix.

## 2. Arbitrary later edges

No 3-adic reference transfer is needed after the prefix. Every actual odd inverse edge x→(2^a x−1)/3 obeys

    x'+1=(2^a x+2)/3 >= (2/3)(x+1).

After h further edges, x_h+1 >=(2/3)^h F(y+1). This is >=y+1 precisely throughout the stated range h<=floor(log_{3/2}F). The floor can equivalently be evaluated by exact integer comparison 3^h 722^L <=2^h 729^L, with no floating approximation. This completes the proof, including arbitrary terminal multiples of3.

## 3. Why the first-edge freshness condition matters

The earlier sharp endpoint 2y+1 at length2L comes from an alternating prefix followed by a late deviation (2,3,1,1) in the reference−5 chart; after restoring the first exponent by adding2 it uses the original first exponent4 from w whenever L>=2. For y≡8 mod9, two additional exponent-one inverse steps are admissible:

    2y+1 -> (4y+1)/3 -> (8y−1)/9 < y.

The congruence y≡8 mod9 is compatible with m≡1 mod8, by choosing m≡4(−1)^L mod9. Thus longer shared-prefix words can indeed attain smaller endpoints by depth2L+2. This is not a fresh incoming competitor at w, and does not contradict the larger immediate-fresh exclusion. It is an exact limitation on extending the older noncycle-gap theorem without retaining the location of the first disagreement.

No result here excludes other starting shapes, arbitrarily long immediate-fresh paths, or alternative meetings elsewhere on the original ascent; these are finite-prefix descent certificates, not a global proof.
