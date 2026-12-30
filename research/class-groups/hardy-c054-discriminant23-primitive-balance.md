# C054: the -23 three-form cycle has an exact multiplicative balance test

Source transcript chunk C054 (lines 26501–27000, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), read in full. The chunk puts the plastic cubic discriminant -23 beside the three reduced forms, the binary rank/image/fiber tiling model, Poisson angular calibration, and the distinguished 3-cycle in four binary addresses. The following is a concrete all-integer extension of the quadratic-form portion, without assuming any conjectural connection between angles, tilings or Collatz.

Let Q0=x²+xy+6y², Q+=2x²+xy+3y², Q-=2x²-xy+3y². Count signed ordered integer representations r0(n),r+(n),r-(n), and primitive versions with gcd(x,y)=1.

**Theorem.** For n>=1 let S,D be products of the following factors over the rational prime powers p^e exactly dividing n. Split primes are designated principal if Q0 represents p, nonprincipal otherwise. The local pairs (S_p,D_p) are:

- principal split: (e+1,e+1);
- nonprincipal split: (e+1,1) for e=0 mod3, (e+1,-1) for e=1 mod3, (e+1,0) for e=2 mod3;
- inert: (1,1) if e even, (0,0) otherwise;
- ramified p=23: (1,1).

Then
r0(n)=2(S+2D)/3, r+(n)=r-(n)=2(S-D)/3.

For **primitive** representations replace the local factors (S_p,D_p) by:
- principal split: (2,2);
- nonprincipal split: (2,2) if 3|e, (2,-1) otherwise;
- inert: (0,0);
- ramified: (1,1) if e=1, (0,0) otherwise.
The same formula gives primitive counts.

Consequences:
1. Whenever n is represented at all, all three form counts are equal iff at least one nonprincipal split-prime exponent is 2 mod3. This is an exact ternary resonance, including composite n.
2. **No represented primitive norm is equally distributed across the three classes.** If primitive representations exist, their nonprincipal-prime Fourier coefficient is never zero. The imbalance is an integral product of 2's and -1's, with no cancellation between independent prime shores.
3. For p=2 or 3 (both nonprincipal split), p² is exactly balanced with imprimitive representations allowed, p³ has its primitive representations wholly on the principal shore. Thus 4,9 are the first balance rungs and 8,27 the corresponding return rungs. Explicit principal norm witnesses Q0(1,1)=8, Q0(1,2)=27. This connects the transcript's binary/ternary field sizes to a genuine ideal-class return; no abstract equivalence with finite fields is asserted.

## Proof
For the ring of integers O=Z[(1+sqrt(-23))/2], reduced primitive positive forms of discriminant -23 have a<=sqrt(23/3)<3. Checking a=1,2 with |b|<=a<=c and the standard boundary convention gives exactly the three displayed forms. The proper class group thus has order three, with Q0 principal and Q± the two inverses. Equivalently the two norm-2 prime ideals (2,omega) and its conjugate are nonprincipal: norm 2 is not a value of Q0 (complete the square), and (2) splits into the two ideals. The only units are ±1.

Let I(n) be the class group ring sum of integral ideals of norm n. Unique ideal factorization makes it multiplicative. Let t generate C3. A principal split prime has e+1 ideals all class 1; a nonprincipal split prime gives the terms t^(2j-e), j=0,...,e, up to inversion. An inert prime only contributes at even e, through the principal ideal (p)^(e/2); the ramified prime's ideal class has order dividing two and hence is principal. Thus evaluate I(n) at t=1 and at a primitive cube root z. At the trivial character the local factors are S_p; at z the nonprincipal split character sum is periodic 1,-1,0 by the three-term geometric progression. The conjugate character has identical real value. Fourier inversion yields class counts (S+2D)/3,(S-D)/3,(S-D)/3.

To pass to primitive representations, an ideal corresponding to a representation with both coordinates divisible by d has an integer principal factor (d). Conversely such an ideal factor forces all coordinates divisible by d via the ideal basis. For primitive ideals, an inert p is forbidden, the ramified prime exponent cannot exceed one, and over split p one may use only a single prime ideal above p. The surviving nonprincipal character sum z^e+z^-e is 2 when 3|e, -1 otherwise. This proves the primitive table and the claimed nonvanishing.

Finally, for a form corresponding to a norm-a ideal A, the basis norm describes N(alpha)/a. Integral ideals J=(alpha)A^-1 of norm n are exactly the ideals in the inverse class, and each has two generators alpha differing by the units ±1. Hence representation counts are twice the class counts. No need to identify cubic Frobenius factorizations or assume the transcript's Hilbert class field claim to use this argument.

## Replay and scope
Direct independent signed lattice enumeration for each form and each n=1..50000, both unrestricted and primitive, was compared to the product formula: all 300000 values agree. There are 3225 positive represented n in this range with three equally populated shores, and zero primitive balanced n. Prime split class counts through 50000 excluding 23: 837 principal, 1716 nonprincipal, 2579 inert. Examples:
n=2,3: (0,2,2) for both counts;
n=4,9: unrestricted (2,2,2), primitive (0,2,2);
n=6: (4,2,2), primitive same;
n=8,27: unrestricted (4,2,2), primitive (4,0,0);
n=32: unrestricted (4,4,4), primitive (0,2,2);
n=81: unrestricted (2,4,4), primitive (0,2,2).

Instructive parallel to Fermat's [split-prime Snaky clock](https://github.com/eliottcassidy2000/each-problem/commit/b8c462aa319cb1fa38aa7fe2a0c3c4003874c64a): uniform physical phase requires the actual joint arithmetic register, and exact balanced local images can disappear when the physical admissibility condition removes mixed choices. The present register is an ideal class, not the integer Collatz orbit.

Three archived mathematical lenses: [the 23/89 centroid and clock bridge](https://github.com/eliottcassidy2000/math/commit/e4f525b0), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [CRT gluing versus local spectra](https://github.com/eliottcassidy2000/math/commit/9cc74e050119e3658fc372d5a47a6f14e819496e). The decisive mathematical structure is a three-character Fourier transform of an independently factored norm-ideal register. Primitive removal forbids the zero mode cancellation that creates the balanced unrestricted counts.

Next: extend to cyclic class groups of prime order l and characterize the prime-exponent residue that forces exact equal representation; in the primitive model test whether any class-character factors can vanish. This is not a proof of Hardy's conjecture, Gilbreath, Collatz or Fermat-prime finiteness.
