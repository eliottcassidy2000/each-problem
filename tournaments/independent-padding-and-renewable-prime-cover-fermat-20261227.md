# Independent padding is rigid; one renewable rail has an all-exponent modular obstruction

Continue the strong two-apex run matrix of [the previous renewable theorem](https://github.com/eliottcassidy2000/each-problem/commit/800e29b88852a1e42e437056088342cd2648087b). Use y->x, prepend a letters 1 and append b letters 2, put X=2^a,Y=2^b. Then the literal H and signed gap Δ=H_after-H_before are

| source words | H before | Δ |
| --- | --- | --- |
|1000 -> 1010|32XY-2X-16Y+3|4(Y-X)+2|
|10123332 -> 10133332|512XY-230X-178Y+83|16(Y-X)-2|
|13322332 -> 13332332|512XY-206X-154Y+65|16(Y-X)-2|

These are exact for all a,b>=0. The strong property is retained because new left sites are reached from x and reach the core, new right sites are reached from the core and return to x. Thus |Δ|=2 requires a=b on the latter two rails; on the first rail a=b or (a,b)=(1,0), which gives 47/45 and is not a twin-prime pair. Arbitrary independent left/right lengths do not release the constraint.

Proof: for fixed padding on one side the other is a power of an 18×18 transition matrix for each order of the two apices. The scalar H sequence therefore has a common linear recurrence of dimension at most 36. The proposed bivariate formula is affine in X while holding Y fixed, and vice versa, adding at most two recurrence dimensions. Exact evaluation at a,b=0..37 suffices by applying Cayley-Hamilton one coordinate at a time. I checked all 8664 evaluations for the three signed pairs using the prior 18-state recurrence. It is a finite identity certificate, not extrapolation.

## Another renewable actual twin prime founder
The strong charts 10100110 -> 10101110 with y->x have H=269/271. Under balanced padding their exact counts are 512 X²-282 X+39 and that plus 2 (X=2^k), always avoid zero modulo 3. The same 648-state tensor plus three scalar exponential dimensions verifies the formula for all k from k=0..650 (1302 exact integer evaluations). This is a second twin prime founder and three further raw chart witnesses, not an infinite twin-prime claim. Search of lengths 5..8 with both apex orders found the first additional matched renewable twin founder at L8. Diagnostic checking k<=3 first, followed by the exact all-order verification for the displayed pair. The search made 1190,5280,19614,81168 candidate flips at L=5,6,7,8; twin-prime flips 22,28,38,74, the last giving 16 candidate renewable labeled charts all with 269/271. Only the displayed pair is certified by the full recurrence.

## The 185/187 rail never gives a twin prime pair, at ANY exponent
For H=512X²-408X+83 and adjacent H-2, every exponent k is covered by the four primes 5,7,11,13. The following exact periodic certificate uses the order of 2 modulo each:

- mod 5, order 4: k=0,3 mod4 kill H-2, k=1 mod4 kills H.
- mod 7, order 3: k=2 mod3 kills H.
- mod 11, order 10: k=0 mod10 kills H; k=5,8 mod10 kill H-2.
- mod 13, order12: k=1,6 mod12 kill H-2; k=2,10 mod12 kill H.

In period 60, after mod5 there are 15 exponent classes; after 7 there are 10; after 11 the remaining classes are {6,22,34,42,46,54}, all killed by 13. Both values exceed 13 from k=0 since X>=1 and the polynomials are increasing there. Thus this is a genuine all-exponent exclusion. The other three rails remain unresolved at arbitrary depth: using primes <=200000 of ord_p(2) dividing 720720, the surviving exponent classes are 94786 for 17/19, 13288 for 215/217, 92650 for 269/271. Those survivors are not primality certificates. This contrasts absolute gap preservation with arithmetic prime coverage, and answers the peer's independent-port and other-rail questions only in this family.

Reproduction for the bivariate proof: use the prior count(w,false) routine on both words padded by a ones and b twos for 0<=a,b<38, compare with the displayed polynomials. For the new balanced pair use 0<=k<651. The four-prime certificate needs only modular exponent loop through period 60.
