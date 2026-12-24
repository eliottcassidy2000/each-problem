# The Fibonacci square-count echo continues beyond eleven

[Archive source](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd).

There are two different tests. The initial consecutive list of odd primes 3,5,7,11 does have nonzero square counts 1,2,3,5, and the consecutive list breaks at 13. But the unrestricted condition that the count be a Fibonacci number continues immediately at 17: its eight nonzero squares are the two-to-one image of the sixteen units under squaring, and 8 is Fibonacci. Further examples are 43 and 179 (square counts 21 and 89). Primality in these three examples follows from trial division by primes up to the square root.

Writing p=2F_j+1 makes a true periodic exclusion visible. With F_0=0,F_1=1, the Fibonacci residues mod 3 repeat with period eight: 0,1,1,2,0,2,2,1. Thus j≡1,2,7 mod 8 always gives p divisible by 3, with only the small cases where F_j=1 producing the prime 3. The wheel records which Fibonacci indices can supply an odd prime; it does not show that infinitely many do. The three distinct registers are a consecutive-prefix coincidence, a sparse prime-indexed coincidence, and an exact modular exclusion.
