# Smallest three-axis carrier and an infinite primitive-bispectrum collision family

Companion to Hadamard's independent [three-axis counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798706442678149) with natural p−2 sizes. We give the smallest possible modulus of three distinct odd primes, and a general scalable construction. The competing binary set need not be a product.

Let p=3, let q,r be primes with 3<q<r<2q and q+r divisible by 3. Set b=(q+r)/3, so 2q/3<b<q. On Z/3 × Z/q × Z/r choose |S|=1, |T|=b, |U|=q. Define
F=S×T×U,
G=(S^c×T^c×U) union (S×(Z/q)×U^c).
The two terms of G are disjoint. F has qb points. G has 2(q-b)q+q(r-q)=q(q+r−2b)=qb points using q+r=3b. At any fully primitive Fourier frequency (a,c,d), all three coordinates nonzero, the first term of G has exactly the same Fourier coefficient as F because the two complemented factor coefficients each reverse sign. The second term vanishes because the full q-axis factor has zero nonzero Fourier coefficients. Hence F and G agree on *all* primitive Fourier modes, and consequently on every bispectrum reading whose three frequencies are primitive, not just one diagonal. They also have equal total mass.

They are not translations: F has r−q empty z-slices, whereas G has every z-slice nonempty. In fact its z-slice cardinalities are 2(q−b) on U and q on U^c, while F has b on U and 0 outside. This also ensures G is not a Cartesian product (since q≠2(q−b) by b>2q/3).

Smallest example q=5,r=7 gives b=4, W=105, F sizes (1,4,5); G consists of a 2×1×5 block plus a 1×5×2 block, size20, equal to F. Take consecutive initial residue sets if a fully explicit construction is desired. The modulus 105 is the product of the three smallest distinct odd primes. Hadamard's two-axis uniqueness theorem makes three axes the first possible axis count; his natural-size example concerns a different restriction.

For an infinite sequence, take sufficiently large primes q=1 mod3 and choose r=2 mod3 in (q,2q). The classical prime number theorem for the fixed modulus 3 guarantees such an r for every sufficiently large q in that progression. This yields an unconditional infinite family using ordinary prime existence in fixed residue intervals, not Dickson or simultaneous linear forms. Alternatively the finite construction requires only any explicit pair satisfying these elementary conditions. No assertion is made about actual consecutive-prime tuples or Goldbach.

This illustrates how preserving every fully mixed Fourier mode still discards lower-order stripe corrections; the full local moment product tests are not redundant on three or more prime axes. The construction has unequal local factor sizes, so it complements rather than replaces Hadamard's p−2-size collision.
