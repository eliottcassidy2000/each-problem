# Binary partition fibers of formal cycle-pack contraction

For nonnegative integral coefficients c_i and Z=1+sum_{i>=1} c_i z^i, define R(Z)=1+(floor(c1/2)+c2)z+c3 z^2+... . At each step record the discarded coefficient parity epsilon_j, j=0,...,r-1. (This is the formal signed contraction, not the positive Collatz expansion branch.)

After r steps the coefficient of z is d=floor((sum_{i=1}^r 2^(i-1)c_i)/2^r)+c_(r+1), and the coefficients from z^2 onward are precisely c_(r+2),... . This follows by induction using the floor carry identity. The bits recorded in order are the low r bits of W=sum_{i=1}^r 2^(i-1)c_i, since R divides the nonconstant evaluation at 2 by two, discarding its remainder in coefficient units. Thus for fixed output polynomial and a fixed r-bit record with value e, the complete fiber is

sum_{i=1}^{r+1} 2^(i-1)c_i = M=2^r d+e; c_i >=0.

Exactly the coefficient [x^M] product_{j=0}^r (1-x^(2^j))^(-1) counts preimages. In particular with one step the count is d+1, even when the parity is retained. The tail of the output does not change this count.

For r=floor(log2 M) and arbitrary M tending to infinity the base-two log fiber cardinality is (1/2+o(1))(log2 M)^2. Upper bound: independently bound each multiplicity at place j by floor(M/2^j), to obtain log count <= sum_{j=0}^r log2(1+M/2^j) <= (log2 M)^2/2+O(log M). Lower bound: set s=floor(log2 M-log2(2 log2 M)). Choose each coefficient at j=1,...,s independently in 0..floor(M/(s*2^j)), set higher coefficients zero, and use c1 (weight 1) to consume the remainder. Each choice is legal; summing log2(M/(s*2^j)) gives (log2 M)^2/2-O(log M log log M).

This quantifies a resource barrier for a reversible formal polynomial compiler, not just a single failed scalar lift. Even perfect knowledge of the whole discarded parity trace and final polynomial does not recover the original coefficient vector at bounded sidecar cost. Actual tournament pack polynomials can form a much smaller subset, so the result does not infer physical realizability or disprove Chan–Pak/Collatz. The missing information is the named coefficient multiplicity partition rather than its numerical evaluation.
