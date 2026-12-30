# Semilinear Paley Burnside compiler: unequal orbit lengths and first order-nine example

The prime-field [affine offset compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798669633685279) extends exactly to every automorphism g of a tournament. Commuting permutations preserve the length of the g-orbit (both directions, as the permutation has an inverse). For each orbit size d separately, choose an origin in each orbit, put E_ij(t)=1 if origin i points to g^t(origin j), and write a commuting permutation as a permutation of these labels with cyclic offsets. A quotient cycle of length l and total offset t lifts to gcd(d,t) cycles of length ld/gcd(d,t). Each marked offset has to pass its arc test, except an identity singleton, which contributes weight 1. Every tournament automorphism has odd order: otherwise a nontrivial involution (a power of it) exchanges two vertices, reversing their mutual arc. Thus d is odd, and the parity test is simply l odd. Weight a legal nonidentity quotient cycle by X^gcd(d,t). Multiply the fixed-polynomial factors of the different orbit sizes. This gives Burnside for any explicitly supplied automorphism group; no assertion about the full group classification is necessary.

Over F_q, q=p^f ≡3 mod4, use the affine semilinear Paley automorphisms x→a x^(p^j)+b with a a nonzero square. These preserve square differences. For the first nonprime q=27, use u³=u+1 and encode a+bu+cu² as a+3b+9c, with digits in F3. For g(x)=x³+u², g³ is translation by Tr(u²)=2 and g has order 9. Its three ordered orbits are
```
0 9 25 2 11 24 1 10 26
3 13 18 5 12 20 4 14 19
6 17 23 8 16 22 7 15 21
```
The offset bank (leftmost bit for offset zero) is
```
011010100 110111100 000011010
011000010 000010111 101110110
110100111 010010001 010001110
```
There are 3!·9³=4374 commuting permutations. Literal enumeration retaining directed odd cycles gives the fixed polynomial
```
1+171X+27X²+84X³+18X⁴+27X⁵+3X⁶+9X⁷+28X⁹.
```
Independent offset convolution and direct permutation enumeration agree. Translation by 1 instead has nine orbits of size 3, and its fixed coefficients by degree 0..9 are
```
1,1999899,1313856,2031213,1016514,833292,215625,180423,17910,10801
```
The Frobenius x→x³ has three fixed sites and eight 3-orbits. Its size-one factor is 1+X (the F3 directed triangle); the size-three factor is
```
1,89492,152656,84962,117004,28358,24034,4118,1849
```
Consequently the product is
```
1,89493,242148,237618,201966,145362,52392,28152,5967,1849.
```
These are fixed-packing polynomials, not an orbit polynomial without the identity and all other group classes. They illustrate that Frobenius and translation of the same order already differ markedly, and a mixed Frobenius-translation can have a new order. The compiler preserves physical orbit origins and can be marked by further incidence constraints; it does not yet count Fano decompositions.
