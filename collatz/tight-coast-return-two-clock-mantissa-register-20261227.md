# Exact two-clock register for chains of tight-deficit coast returns
2026-12-27.

Conditional on the cap-two coast language, use the tight return word 001(011)^j. Its actual endpoints have the verified form
x=2^(3j+4)u-28,
x'=2*3^(2j+1)u-10,
with u odd positive, u mod8 in {3,5,7}; nondecreasing returns have j>=9. We analyze successive returns of THIS tight type, not all coast returns.

**Immediate next-head obstruction.** A second tight return of index j' requires
2^(3j'+3)u' = 3^(2j+1)u+9.
For j>=1 this implies v_3(u')=2 exactly. More directly x'+28=18(3^(2j-1)u+1), and because 3^(2j-1)≡3 mod8, the choices u≡3 or7 mod8 give v_2(x'+28)=2, which cannot fit ANY next tight word (needs valuation 3j'+4>=4). Only u≡5 mod8 can be followed by another tight return. In particular the local ascending witness with j=9,u=3 cannot be followed by a tight return of any index. The next tight label requires exact valuation v_2(3^(2j-1)u+1)=3j'+3; the residue of u modulo 2^(3j'+4) is fixed uniquely by a unit affine congruence, and the additional condition u'≡5 mod8 for one more tight return is a further three-bit test. Thus the previous three terminal mantle phases shrink to one in the interior of a chain.

**Normalized two-clock form.** After the first tight j>=1 put Z=(x+28)/18=2^(3j+3)w, w=u/9 an odd 3-unit. Then Z≡1 mod3 at every subsequent tight boundary, and
Z'=3^(2j+1)w+1,
2^(3j'+3)w' - 3^(2j+1)w=1.
Consequently v2(Z)=3j+3 and v3(Z'-1)=2j+1 exactly: each forward label is recoverable at the next boundary from its ternary valuation, while its current dyadic valuation determines it going forward. This couples the literal clocks, not just their projected parity traces. At an interior boundary w≡5 mod8.

For all-ascending tight returns j>=9, the 3-adic affine maps on Z in 1+3Z_3 are
F_j(Z)=3^(2j+1)Z/2^(3j+3)+1.
Their images are single cylinders depth 2j+2, disjoint as j varies because v3(F_j(Z)-1)=2j+1. The relative Haar fractions are 3^(-(2j+1)); sum over j>=9 equals 3^-19/(1-1/9)=9/(8*3^19). After k consecutive tight ascending returns the permitted predecessor union has exactly the kth power of that relative mass, with unique named backward label at every layer. This is an actual extremely sparse ternary code, but a shrinking relative measure does not itself rule out positive integer trajectories.

A stopped odd-cost count also follows: words over costs 19,21,23,... have generating series x^19/(1-x^2), and the concatenation series is 1/(1-x^19/(1-x^2)). Their growth root lambda>1 solves lambda^19-lambda^17=1; the stopped cylinders at cost at least R with unbounded overshoot require separate treatment for very long labels. No claimed height exponent from that unbounded stopping bank here.

**Smooth-mantissa obstruction.** For any fixed finite set of primes S, there are only finitely many adjacent pairs of tight returns whose normalized mantissas w,w' are both S-smooth: both terms in 2^(3j'+3)w'-3^(2j+1)w=1 belong to the positive S∪{2,3} unit group. The standard two-term S-unit equation has finitely many solutions (Evertse–Schlickewei–Schmidt, https://annals.math.princeton.edu/2002/155-3/p04); the two terms uniquely determine the exponents by their 2- and 3-valuations since w,w' are odd 3-units. Thus an infinite ascending tight chain cannot maintain a fixed mantissa prime bank, and cannot even have infinitely many consecutive pairs in that bank. This is finiteness, not an effective cutoff or exclusion of growing new primes.

The next-head valuation and the disjoint ternary cylinders are additional arithmetic constraints beyond the funded word-length criterion. They leave arbitrary mantissas and mixed coast-return types open; they do not prove an eventual cap or convergence.