# Sharp normalized mass: the dyadic infimum is a ternary-unit infimum

Use shortcut T and a bounded nonnegative weight p on positive integers. Assume p(2u)=p(u) and p(u)=(3u/(3u+1))^δ p(Tu) for odd u, with δ=0 (invariant) or 1 (transported). Write

    W_m(a) = m^s ∑_{x>0, x≡a mod m} p(x) x^(−s),   s>1.

This is the critical normalization: W_{2^k}(0)=W_1(0). The [common clock bound](https://github.com/eliottcassidy2000/each-problem/commit/e191f8d2567fdc1ce1151163217905f24340245b) only yields a polynomial bound. Here we identify the exact worst case across conductors, without that theorem's source assumption.

**For every fixed odd d**, the infimum of W over every class of 2^k d, k≥0, is exactly the infimum over the following much smaller test family:

* every class of d;
* for q≥1, the classes b mod 3^q d with 3 not dividing b.

No comparison constant is lost. In particular the sharp exponent-s lower bound on all dyadic classes is equivalent to the sharp exponent-s bound on the ternary units (d=1, for a nonzero profile). In fact one can restrict the dyadic tests to single-run words, including the all-even words. This does not prove that the common infimum is positive.

### Exact change of variables

Take one class mod 2^k d. Its first k parity letters are fixed; after a common prefix of length j the difference of two starts has been multiplied by 3^(odd count)/2^j. Write

    t=T^k x=x/B+R,    B=2^k/3^q,

where q is the number of ones and R≥0 the affine intercept. Fix any representative x₀>0, and b=T^k x₀. The map is a bijection from positive starts in that class to **all** positive t≡b mod 3^q d. Indeed the inverse is x=x₀+2^k(t−b)/3^q. Its parity itinerary holds even before checking positivity, by the prefix difference formula on signed integers. Inverting each letter from a positive integer, the even inverse doubles and the odd inverse (2t−1)/3, whenever integral, is positive. Thus t>R automatically. If q>0 then 3∤b: the last odd step ends in 2 mod 3 and subsequent halving preserves being a unit.

The product of the transport factors telescopes to (x/(Bt))^δ. Hence

    W_{2^k d}(a) = (3^q d)^s ∑_{t≡b, t>0} p(t)t^(−s) (1−R/t)^(δ−s)
                 ≥ W_{3^q d}(b).

This already proves the sharp normalization for the dyadic cost **uniformly in k when q and d are bounded**, provided the finite target classes have positive mass. In particular a low odd count cannot force a loss just because the binary prefix is long.

### Approaching every target with a single run

For q=0 the all-even prefix followed by the chosen d-residue gives equality. Fix q≥1 and a target b prime to three. Use the word q ones followed by e zeros. It has

    t = [3^q (x+1) / 2^q − 1] / 2^e,    R = ((3/2)^q−1)/2^e.

Choose arbitrarily large e such that 2^e b≡−1 mod 3^q. This is possible since the powers of 2 exhaust the units: 2 has order two mod 3 and v₃(4^(3^j)−1)=j+1 by cubing. For t running over positive representatives of b mod 3^q d, the integers

    x = 2^q (2^e t+1)/3^q − 1

have precisely the required prefix (at least q initial ones, then the required halvings) and comprise a class mod 2^(q+e)d among positive starts. Take e large enough for R≤1/2. Its weight lies between W_{3^q d}(b) and (1−R)^(δ−s) W_{3^q d}(b). Taking e to infinity gives the opposite infimum inequality. For example e≥q+u gives R<2^(−u), and there is such a choice within the next 2·3^(q−1) consecutive integers.

### Dual formulation for least representatives

If every test class is occupied, let ℓ_m(a) be the least positive occupied member divided by m. The exact same substitution gives

    ℓ_{2^k d}(a)=ℓ_{3^q d}(b)−R/(3^q d).

Taking the supremum in place of the infimum above gives exactly the same equality of worst-case heights; an empty class corresponds to infinity and is also transported. Thus **for an indicator** the sharp mass bound and a finite supremum of these normalized heights are equivalent: one early occupied representative supplies a term, and the normalized tail past K periods is ≤∑_{j≥K} j^(−s). For a general bounded weight, the mass-to-height implication remains valid but the converse needs a quantitative lower weight. This observation concerns coverage of an occupied component and does not assert descent of a given integer.
