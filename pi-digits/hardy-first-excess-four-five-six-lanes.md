# First odd excess: four, five and six lanes at every radix

[Archive two/three-lane theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md). Set m=2b−1, C=binom(m,b−1), D=binom(m,b−2), modulus b^r+1. At r=4,5,6 and b≥3 the global maximizers are exactly the central words with maximal number of changes on the NEGACYCLIC seam (append complement of first digit). For odd r this gives two alternating words; for even r exactly one equal neighbor on the twisted cycle, hence 2r words. At b=2 all 2^r central words maximize by the archived binary theorem.

Exact central transfer: encode digits b−1 and b by 0,1. Put
    A=[[1,C,0],[0,C,1],[0,D,m]], J=antiidentity(3), B=JAJ.
The residue weight of central word w is tr(A_w J) with A_w the product of A (bit0) or B (bit1), low digit first. Indeed for a competing digit vector k', d_i=k'_i−k_i, a matching residue gives sum d_i b^i=j(b^r+1) with |j|≤1 by the digit bound. Choose c_0=−j and recursively c_(i+1)=(d_i+c_i)/b, then c_r=−c_0 and c_i∈{−1,0,1}. Integer divisibility follows by reduction mod b at each remaining digit; the carry bound follows from |d_i|≤b and integer c_(i+1). Conversely each anti-return gives such a vector. The binomial weight of the competing digit is exactly the appropriate entry of A or B. This handles all central words at every lane count. The unique negacyclic maximizing orbit reps (high-to-low string) at lanes 4,5,6 are 0010,01010,001010 respectively.

For r=4 max is C^4+3C^3+C²D+C²m+2C²+3CD+Cm+2Dm+D.
For r=5 max is C^5+5C^4+5C³+5C²D+5C²m+5CD+5Dm.
For r=6 use tr(A_w J) at the stated six-bit representative; equivalently
    C^6+5C^5+C^4D+C^4m+7C^4+7C³D+5C³m+3C³+8C²D+2C²Dm+2C²m²+4C²m+2CD²+6CDm+2CD+Cm²+D²+3Dm²+2Dm.

Proof of maximization, finite symbolic certificate with unbounded b. The archive's noncentral estimate applies for b≥7 at each r=4,5,6: (r−1)/C≤1, D+m≤C, C−D>m+2(r−1)+3·2^r. Check b=7 (C=1716, C−D=429) and propagate by the binomial recurrence. Thus only central words can maximize there. Compare all twisted cyclic orbits via tr(A_w J). Substitute b=4+y, m=2b−1, C=(b+1)m+x, D=C(b−1)/(b+1); x,y≥0 for b≥4 by the binomial recurrence starting at b=4. For each competing orbit, multiply the winner-minus-competitor difference by (b+1)^r and expand in x,y. All coefficients are nonnegative and the constant term is strictly positive. Exact polynomial certificate ledger, competitor reps followed by constant terms:
```
r4 0000 14875000
r5 00000 5093900000; 00010 2407825000; 00100 2144975000
r6 000000 962655750000; 000010 481912375000;
   000100 427555625000; 000110 427555625000; 001100 377342875000
```
All nine comparisons had zero negative coefficients. Reproduction algorithm: enumerate binary masks in lexicographic integer order; remove the orbit under left shift with complemented wrapped bit. For each representative enumerate the three initial carries and all three next carries with nonzero table entry until the anti-return, accumulating monomials C^a D^d m^h. For each difference monomial substitute (C)^a [(b−1)C]^d m^h (b+1)^(r−d) and ordinary polynomial-expand with b=4+y, C=(b+1)m+x. This regenerates the ledger, including constant terms. For b=2..6 independent full residue convolution (15 cases) confirms all maxima and counts. Central transfer cross-check: all radix b=2..9, r=2..12, every central word (65,504 words total) examined by the matrix rule; the same negacyclic maximizing orbit persists through 12, but we prove global maximization only through six.

Examples r=4,b=3 max 14455 (8 residues), r=5,b=3 max160375 (2), r=6,b=3 max1751800 (12). The mechanism is twisted-seam alternation, not direct independence of lanes.

Three archive lenses: [antipodal contact-word inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [C5 group algebra bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Gauss's [separated endpoint-shore positivity](https://github.com/eliottcassidy2000/each-problem/commit/8cfcfdda83de88408b740de3d9830ad7af5f6e79) also uses coefficientwise positivity with a named mark. All-lane maximum remains open; no pi-specific result.
