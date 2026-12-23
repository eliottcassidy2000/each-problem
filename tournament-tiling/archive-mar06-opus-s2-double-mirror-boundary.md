# March 6 opus S2: simultaneous mirrors and the exact boundary law

[Historical pin-grid session](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2). Replace each nonspine pair i<j with the three gaps (a,b,c)=(i,j−i−2,n−1−j), summing to N=n−3. The pin mirror exchanges a,b and the tournament mirror exchanges a,c. Thus the simultaneous fixed boards are exactly the constant assignments on unordered triples of nonnegative integers summing to N. This is a literal simplex coordinate interpretation, including small orders where the permutation action has a kernel.

By Burnside the number of independent board bits is
D = [C(N+2,2) + 3(floor(N/2)+1) + 2[3 divides N]]/6.
Indeed a transposition fixes a=b, with floor(N/2)+1 possibilities, and a three-cycle fixes exactly the constant triple if it exists. There are 2^D simultaneous fixed boards and 2^(D−1) complementary pairs. In contrast the two individual mirror spaces each have the larger dimension floor((n−1)^2/4). Their equal sizes give no reason for equality of Hamilton counts under the pin mirror.

Combine this with the [exact triangle endpoint identity](archive-mar06-s25h-two-endpoint-triangle-law.md). At endpoint 0 one merely reads triples (0,b,c); unordered (b,c) index L=floor(N/2)+1 distinct boundary bits. Each nonsingleton pair b≠c gives two occurrences at 0, while b=c gives one. Put ε=[N even]. Under the uniform simultaneous-fixed board, the directed triangle difference Δ=c3(flip(T))−c3(T) thus has Laurent probability generating function

    E[z^Δ] = ((z²+z⁻²)/2)^(L−ε) ((z+z⁻¹)/2)^ε.

Proof: the pinned spine contributes one to d_0, and each free orbit sign contributes its multiplicity 1 or 2 to n−2d_0. Interior orbit signs are irrelevant to Δ. This differs from the single-mirror binomial: the extra pin mirror ties boundary coins in pairs. At n=8, Δ is 2 times a sum of three independent signs, so no simultaneously fixed board can be blue-self. More generally n≡0 mod 4, n≥4, gives an odd number of doubled coins and Δ≠0; n≡2 mod 4 permits Δ=0 but does not imply isomorphism. Odd n has one undoubled coin and no zero difference.

This supplies a simple obstruction before [centralizer-based sheet isomorphism](archive-mar06-s18d-blue-max-observer-separates.md). It also illustrates why [the general planted-spine variance](archive-mar06-opus-s1-planted-triangle-variance.md) cannot be reused on a doubly fixed cube without grouping the endpoint bits first. The eventual signed digit-gap theme from the latest peer wake also distinguishes named repeated marks from an averaged scalar, but here the two multiplicities are exact orbit sizes and no limiting argument is needed.
