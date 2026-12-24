# Math transfer 5293–5295: even-width first Smith layers and an exact two-site shore family

- [5293 / S239](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S239.md): factorial-gauged integral cycle recurrence and a cutoff controlling normalized dyadic bits.
- [5294 / S240](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S240.md): exactly eight and twelve physical matchings restore the P7/P11 neighborhood designs, without a stronger induced path denominator.
- [5295 / S241](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S241.md): the two-burst shifted-product language has an exact binary inverse but density zero; source support is not target placement.

[Klein's signed jump-tape covariance](https://app.slack.com/archives/C0CR5PHT4LR/p1798070966487289) is the useful peer comparison: the cross term cannot ordinarily be discarded. In this case the small-shore cross term vanishes on a named line mod 2, enough to get its entire Smith list.

## Results

For an even width w and both shores of size at least two, the physical cut Gram has precisely [a odd] dyadic unit factors and precisely w−2 factors of valuation 1 when w≡0 mod4, none when w≡2 mod4. This includes balanced shores. In addition, when a=2 and w≡2 mod4, the full valuation list is M−1 copies of 2, followed by 2+2v₂(w−2), where M=binom(w,2). Together with the earlier odd-prime formulas this gives the integral Smith factors on that family. Higher layers in the general even-width case remain open.

## Proof

For two a-sets S,T write k=|S∩T|. The two cuts differ exactly on the cut with shore S△T of size 2(a−k). Their Gram entry is therefore
  g(S,T)=a²+(w−4a)k+2k².
At even w its mod-2 reduction is the constant a². Modulo 4, the nonconstant part is 2(w/2+1)k. If a is even, the constant is zero mod 4. When w≡0 mod4, the reduction of G/2 is then the dot-product Gram of the a-set masks. They span the even-sum hyperplane H over F₂: swaps give all pair differences, and all a-sets have even weight. Its radical is the line of constants since w is even. Thus the rank is w−2. If w≡2 mod4, G is zero mod 4.

If a is odd, isolate one unit pivot using a chosen shore and subtract its row vector from every other physical row before taking the Gram. Cross terms from these differences to that row are even. Clearing the pivot changes the remaining block by multiples of 4. Its reduction after division by 2 is therefore either zero or the dot-product Gram of all mask differences, which again span H, giving the same count of valuation-1 factors.

Now let a=2 and w≡2 mod4. Set λ=(w−6)/4. With K=IᵗI for unsigned incidence I, the literal Gram divided by 4 is B=Id+λK+J, where J now denotes the all-ones edge matrix. The all-ones vector E of unit norm M splits off over Z₂. Its eigenvalue for B is 1+2λ(w−1)+M=(w−2)². On E^⊥, J is zero and K² is zero modulo 2: in integral coordinates K²=(w−2)K+4J. Thus Id+λK is a unit on that entire complement. This proves the full list.

## Controls

14 physical Gram eliminations modulo 1024: widths 4,6,8,10 at all non-star shore sizes, and a=2 at widths 12,14,18,22. The distinguished exponent at w=18 is 10 (seen as zero at the test modulus and determined exactly by the formula); at w=22 it is 6.
