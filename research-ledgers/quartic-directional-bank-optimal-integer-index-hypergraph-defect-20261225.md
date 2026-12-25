# Quartic directional bank: an optimal integral pair/triple hypergraph defect
2026-12-25. Extends the [cubic tournament cube](https://github.com/eliottcassidy2000/each-problem/commit/26d13698c8c286e60badc87418502fd5f5a4d323). Let D=C(d+3,4) be the real dimension of homogeneous quartic polynomials in d variables, using the ordinary integer monomial coefficient lattice (not the differently scaled raw tensor lattice).

## 1. A minimum-cardinality bank also minimizes the integer determinant
Use the following integer directional evaluations, grouped by literal support:
- on singleton i, e_i;
- on pair i<j, e_i+e_j, e_i−e_j, e_i+2e_j;
- on triple i<j<k, e_i+e_j+e_k, −e_i+e_j+e_k, e_i−e_j+e_k;
- on quadruple i<j<k<l, e_i+e_j+e_k+e_l.
There are d+3*C(d,2)+3*C(d,3)+C(d,4)=D reads. Remove lower support terms by integer row operations. This is legitimate, not an elimination using denominators: every restriction of a higher-support direction to a pair is one of (±1,±1), whose quartic evaluation equals one of the existing first two pair rows by global negation. Every restriction to a singleton is a pure row, and quadruple restrictions to triples are all-plus rows. First subtract pure terms, then matching adjusted pair terms, then adjusted triple terms on the quadruple rows. The residual matrix is block diagonal.

Singleton and quadruple blocks are [1]. Pair blocks in basis x_i³x_j,x_i²x_j²,x_ix_j³ are
    [[1,1,1],[-1,1,-1],[2,4,8]], 
with absolute determinant 12 and Smith factors (1,2,6) (add row1 to row2; subtract twice row1 from row3 then row2; clear the upper row by integer column operations). Triple blocks in basis x_i²x_jx_k,x_ix_j²x_k,x_ix_jx_k² are
    [[1,1,1],[1,-1,-1],[-1,1,-1]],
with absolute determinant 4 and Smith factors (1,2,2). Thus the exact Smith form is
    1 repeated d+C(d,2)+C(d,3)+C(d,4),
    2 repeated C(d,2)+2*C(d,3),
    6 repeated C(d,2).
The dimension argument proves no fewer than D linear real evaluations can work.

There is a stronger universal integral optimality. At every integer direction, modulo two the three monomial values in a fixed pair support are equal, and likewise the three monomial values in a fixed triple support. These impose 2*(C(d,2)+C(d,3)) independent column relations on *every* integer-direction quartic evaluation matrix. Modulo three, x_i³x_j and x_ix_j³ agree for every integer input, one independent relation per pair. Consequently every square full-rank integer directional bank has determinant divisible by
    2^{2(C(d,2)+C(d,3))} * 3^{C(d,2)}.
The exhibited bank attains this lower bound exactly. It also generates the entire lattice spanned by all integer directional evaluation rows: every such row lies in the congruence lattice defined by the named pair/triple relations, whose index is the displayed product by independent CRT conditions; the chosen bank has the same index. The row-span index is therefore intrinsic to this ordinary monomial lattice, not an accident of the sample grid.

## 2. Named defects and explicit congruences
On each pair let A,B,C be its three adjusted readouts. The pair block imposes A+B even and C−3A−B divisible by 6. Thus each pair contributes two independent binary defects and one ternary defect. On each triple the adjusted reads A,B,C must have equal parity; equivalently C+A and B+C even. Each triple contributes two binary defects. Singleton and quadruple reads introduce no defect. The full cokernel is
    (Z/2)^{2(C(d,2)+C(d,3))} × (Z/3)^{C(d,2)}.
This is a literal marked pair/triple hypergraph label bank: pair labels (two bits, one trit), triple labels (two bits). The two pair-bit banks may separately label tournaments relative to a reference orientation; the ternary and triple registers are genuinely new and cannot be replaced by the old cubic one-bit-per-edge cube. No hypergraph adjacency is asserted by this coordinate bijection.

Full dimension/minimum integer index of degree four does not require noninteger sample directions. For actual real-key blocks, the degree-four Prouhet partition of {0,...,15} by popcount parity has all scalar moments through three equal and fourth difference 4!*2^6=1536. Pure fourth powers span symmetric fourth tensors by polarization. Multiplying each packet by a real positive fourth root of the desired absolute coefficient and swapping the two shores for negative coefficients realizes arbitrary signed fourth tensor differences with lower moments equal. Concatenation and common rescaling give equal-size bounded real-key blocks. Hence the dimension lower bound corresponds to genuine moment-record collisions (in the class of linear directional measurements) as in degree three. This does not bound all nonlinear encodings.

## 3. Numerological table with precise reasons
d   D    #1  #2  #6   rank mod 3
2   5     3   1   1    4
3   15    7   5   3    12
4   35   15  14   6    29
5   70   30  30  10    60
6   126  56  55  15    111
7   210  98  91  21    189
8   330 162 140  28    302

- In 2 variables the quadratic/cubic/quartic dimensions are literally 3,4,5; the quartic has three binary-field surviving directions, rank four mod three, rank five over R. This is a precise three-field 3-4-5 occurrence, not a geometric Pythagorean theorem or Moore graph implication.
- In 3 variables quartic dimension 15 and binary rank 7 recover the 3,7,15 numbers in the rank table (3 factors 6, 7 units, 15 total). At d=4, quartic dimension 35, binary rank 15 and ternary rank 29; d=5 dimension 70 and ternary rank **60**, the Prouhet second sum and the earlier balance-family constant in separate exact roles. The d=5 ternary loss is 10=C(5,2), attached to named edges, not a mysterious subtraction.
- At d=7 exactly 210 reads, a new realization of the common Q3/Q4 grid count; its 21 pair supports and 35 triple supports keep physical labels. Its 91=7*13 factors 2 and 21 factors 6 are exact counts. The earlier d=7 cubic bank had 84 reads with 21 factors 2 and rank 63; the quartic extends it to 210, not by a scalar rescaling.
- d=9 has precisely 255 characteristic-two surviving directions out of 495, another Fermat product 3*5*17=255 but no implication about additional Fermat primes.
- The d=4 binary defect has 20 bits and 3^6 ternary alternatives, so the index 2^20*3^6=764,411,904. The cubic predecessor had 6 bits and determinant 64; the new triple ledger charges genuinely extra support. In d=4 choose(4,3)=4, exactly the tetrahedron faces; this is a named hypergraph carrier, not an identification with tetrahedral geometry.

Exact rank replay independently built each direction matrix and eliminated modulo 2,3,1009 for d=2..12: all 33 ranks matched the claimed Smith factors; largest bank had 1365 directions. The block proof is unconditional for all d. Minimal determinant and universal row span are proved, not extrapolated from this finite check.

## 4. Next structural step
Degree five: pair support has four monomials, triple support six, quadruple support four. The prime-field and prime-power relation bank should be investigated before selecting signed evaluation directions. Does a support-local integer bank attain the intrinsic row lattice index at every degree, and where is the first genuinely prime-power defect beyond the single p-level? This returns directly to the prior p,p³,p²qr divisor board; it may require different directional chart choices at different primes.

Connections: [earlier degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes sample evidence from all-order tail estimates; [mixed skew multiplicity moments](https://github.com/eliottcassidy2000/math/commit/c6edfc2441dadf49593db6cd3fedc66ab245b9e5) separates named seam from higher-order term; [Paley square mixed moments](https://github.com/eliottcassidy2000/math/commit/52343a4aa53f0e3acc3789718566da8300529c88) extracts actual coordinate coefficients, while this theorem prices the integral readout. All constructions are independent of claims about Pollock, Fermat primality, Collatz convergence or neural performance.
