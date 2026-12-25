# The exact ghost relation 8x−9y=1 renews indefinitely with a shared cooling phase

Use the 4/7-step strict-prefix pair with words \(\mathtt{1101}\), \(\mathtt{1111100}\), starts \(x=107+288t,\ y=95+256t\) and exit \(z=182+486t\). Direct affine calculation gives \(8x-9y=1\) identically. Unlike same-duration displacement-four collars, the construction here keeps the *unequal-slope affine relation* and the original difference of three in durations.

For any \(r\ge0\), prepend \(r\) odd shortcut steps to each arm. Choose
\[
 y+1=96+256t\equiv0\pmod{3^r},\qquad
 z=182+486t\equiv0\pmod{2^h}.
\]
Both are single residue conditions, modulo \(3^r\) and \(2^{h-1}\) respectively for \(h\ge1\). They combine by CRT; the legal exit progression has stride \(2^h3^{r+5}\). The first congruence also makes \(x+1\) divisible by \(3^r\), since \(8(x+1)=9(y+1)\). The new starts are
\[
 X+1=(2/3)^r(x+1),\qquad Y+1=(2/3)^r(y+1).
\]
Along the prepended blocks the shifted positive states multiply by \(3/2\), and they are actual odd states until they enter \(x,y\): at the \(j\)-th step their values plus one are divisible by \(2^{r-j}\). This proves the literal prefix and shows the invariant \(8X-9Y=1\) exactly.

To synchronize the first drop, choose \(r,h\) with
\[
 2^{h-1}<\frac{27}{16}(3/2)^r
 <\frac{243}{128}(3/2)^r<2^h .
\]
There are infinitely many such \(r\), in fact with density \(1-\log_2(9/8)\), by equidistribution of the irrational rotation \(r\log_2(3/2)\bmod1\); equivalently the fractional part after adding \(\log_2(27/16)\) must lie in \((0,1-\log_2(9/8))\). Irrationality here follows from unique factorization. For any such \(r,h\) and every sufficiently large exit in the compatible progression, the strict slope inequalities ensure that \(h-1\) following halvings stay above both new roots and the \(h\)-th drops below both. Before the join even the old intermediate states clear the new roots: the new prefixes grow strictly, and the old nonempty strict-prefix states clear the old roots.

The terminal bits remain different, so there is no earlier equal-duration join. More generally, along each incoming arm every suffix state is an affine function of the exit. Distinct suffixes have distinct functions: equal slopes force equal lengths and odd counts, and equal constants would encode the same parity word by unique dyadic entrance residue. Thus undesired intersections of distinct suffixes can remove only finitely many exit parameters, and none after a finite guard. Outgoing nonempty halving states have slope \(2^{-j}\), which cannot equal an incoming suffix slope \(2^k/3^a\) by unique factorization. The same finite guard handles the two families together.

This supplies lengths \(4+r,7+r\) with the exact same ghost relation and a fresh first join for arbitrarily large \(r\). It does **not** renew the single-halving property: \(h=r\log_2(3/2)+O(1)\). In fact a common prepended word, used on both sides, can preserve the ghost relation on this entire affine family only if it fixes \(-1\); an affine shortcut word fixing \(-1\) must be the all-odd word by the parity residue test. So a renewable single-halving ghost comparison would need a genuinely different construction, not a common-prefix variant of this one.

For example at r=1, h=2, the smallest compatible exit is 1640 with roots 647 and 575. The general conclusion is finite physical histories at the selected lengths, not a claim about infinite ordinary orbits.
