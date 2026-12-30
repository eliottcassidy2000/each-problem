# Exact reverse tariff on the negative 5–7 cycle and lifted 110 ascents

This is a uniform all-exponent result for a defined family of inverse words, not a Collatz proof. It strengthens the finite reverse-tree analyses by a direct logarithmic potential. It also distinguishes noncycle words (a branch deviating somewhere from the named reverse rail) from words whose *first* inverse edge is different.

## 1. Negative reverse cycle has a sharp exponent tariff

For the accelerated map on negative odd integers, write n for the positive magnitude. An inverse edge is

    n -> n'=(2^a n+1)/3,  a>=1,

when integral. The seed5 has the cyclic reverse rail 5→7→5 with successive exponents 2,1. Permit a terminal multiple of3 but require integrality at every actual edge. For any admissible length-r word from5 ending at magnitude n, write S for the sum of exponents.

**Theorem.**

    S−3r/2 >= log_2(n/5).

If the word deviates anywhere from the alternating cyclic rail, it satisfies the stronger integral bound

    S >= ceil(3r/2)+1.

Proof: the positive magnitudes1 and3 cannot reverse-reach5 (their forward 3n−1 odd trajectories reach1). An off-cycle reverse word cannot reenter the cycle, by determinism of the forward map; every such magnitude after departure is odd and at least9. The pointwise inequality

    a−3/2 > log_2(n'/n)

holds whenever n>=9 because it is equivalent to

    1/(2^a n) < 3/sqrt(8)−1,

and the left side is <=1/18. It also holds on a departure edge from5 or7: the exponents must respectively be >=4 or >=3, giving an even smaller left side. A cyclic prefix has excess exactly0 if even length, and 1/2 if odd length, which is >=log_2(7/5). Telescope the inequality after departure. This proves the displayed tariff for every word, with strict inequality for noncycle words. Their final n>=9 gives excess >log_2(9/5)>1/2; S−3r/2 is an integer at even r and a half-integer at odd r, proving the stated integral strengthening.

This argument does not bound the number of large exponents or assume any asymptotic 3n−1 conjecture.

## 2. Positive lifts: exact noncycle gap 2y+1

Let L>=1,m>=1 be integers, and set y=8^L m−5 (positive odd if m is any positive integer), z=9^L m−5. The positive shortcut Collatz orbit of y repeats parity block 110 exactly for at least L blocks: each 110 step block sends u+5 to 9(u+5)/8, and before the Lth block u≡3 mod8. Each completed block increases u, and both odd intermediate steps increase height. The accelerated odd record reaches the last odd vertex before the final even shortcut step, or reaches z itself if it is odd. For the following inverse-word statement we require z odd, equivalently m even. If m is odd, z is even; the statement concerns the last odd record only after the appropriate additional division, which is not silently included here. On the m even branch, z is the accelerated odd meeting vertex: the second odd step in each 110 block has accelerator exponent2 when the block exit is odd. For all earlier exits indeed u+5 is divisible by8; after the final exit m even makes z odd. Thus the forward accelerated exponent rail to z is (1,2)^L, and its inverse is (2,1)^L.

Take any length r<=2L accelerated inverse word at z, with arbitrary positive exponents. It is admissible also at negative seed −5 because z≡−5 mod3^{2L}; each integral inverse edge loses at most one ternary digit. Let the lifted word end at x>0 and its negative counterpart at −n. Put lambda=2^S/3^r. The literal affine identity is

    x=lambda(z+5)−n.

By the tariff, n<=5 lambda (3/sqrt(8))^r. A noncycle word has lambda>=2(8/9)^{r/2}. Since r<=2L,

    x >= lambda[9^L m−5(3/sqrt(8))^r]
      >= 2(8/9)^L[9^L m−5(9/8)^L]
       = 2y.

The quantity in brackets is positive. Both x,y are odd, so in fact

    x >= 2y+1.

The cycle word itself has x>=y by the same argument without factor2; the full alternating rail of length2L ends exactly at y.

The noncycle bound is sharp for every L>=2 and every allowed m: take (2,1)^(L−2) followed by (2,3,1,1). At negative seed5 the final four magnitudes are 7,19,13,9. The full word has r=2L,S=3L+1,n=9. Its lifted endpoint is

    x = 2(8^L m)−9 = 2y+1.

This sharp word follows a shared inverse prefix; it need not use a different *first* incoming edge at z. The bound applies to all immediate-fresh words as a subset, but sharpness for that smaller subset is not asserted.

For example L=2,m=2 gives y=123,z=157, reverse word (2,3,1,1) and x=247. The two positive paths meet before y's exit z; the first incoming edge at z agrees.

## 3. Arbitrarily long two-sided non-descent cylinders

A separate exact obstruction holds at the positive fixed point. If odd y>1 satisfies y≡1 mod3^R, *every* admissible odd inverse word of length r<=R, regardless of exponent sizes, is also admissible at1. Its affine composition is x(y)=(2^S y−C)/3^r with C>0. Since x(1)>=1, one has 2^S−3^r>=C>0. Consequently x(y)−y>0. There is no smaller pure inverse ancestor within R edges (while mixed meetings are a separate issue).

Combine this congruence by CRT with y≡−5 mod8^L: there are infinitely many positive odd y with no pure inverse smaller ancestor within R accelerated edges, while their next L shortcut blocks are rising 110, without 111 or a forward height-drop inside these blocks. The condition fixes one progression modulo 3^R8^L. Any finite additional parent phases modulo integers coprime6 can be imposed independently, subject to mutual CRT compatibility. Thus arbitrary finite prime phase marks combined with bounded pure forward/reverse checks cannot settle descent. This remains an obstruction to a class of arguments, not an obstruction to mixed joins or a proof of nonconvergence.
