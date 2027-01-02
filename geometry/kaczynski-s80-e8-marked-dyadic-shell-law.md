# S80 synthesis: exact dyadic shell correction, not a constant E8/cubic ratio

Actual sources read to EOF: math/04-computation/theta_lattice_tournament.py and grand_rosetta_S80.py at 7aa86d85a019c1b5744e217af7c38e608234b470. The former explicitly corrects a prior theta-series conflation; the latter retains numerical comparisons. For example 15 is the ratio of total counts at unmatched grading conventions for odd divisor sums, not the ratio of actual equal-norm shells. Also the extended Golay code is not perfect before puncturing, the E8 squared-norm 12 shell count is 240·252 rather than 252, and the Petersen graph has 12 pentagons, not 24. The source's seven-domain dictionary is a useful inspiration list, not an identification theorem.

At actual squared norm 2n, write n=2^a m, m odd. The E8 shell has
    E(2n)=240 σ3(n)=240(8^(a+1)−1)σ3(m)/7.
By the classical Jacobi eight-squares identity (the signed divisor formula in the actual source), the cubic shell has
    Z(2n)=16(Σ_{d|2n} (−1)^d d³)
         =16(8^(a+2)−15)σ3(m)/7.
Consequently the exact equal-shell ratio is
    E(2n)/Z(2n)=15(8^(a+1)−1)/(8^(a+2)−15).
It is 15/7 in odd n, strictly decreases with a and approaches 15/8, not15. Subtraction gives the particularly clean correction
    E(2n)−Z(2n)=16·8^(a+1)σ3(m).

This has a literal geometric carrier: E8=D8 union (D8+(1/2,...,1/2)), D8={x∈Z^8:Σ x_i even}. Every cubic vector of even squared norm lies in D8 because squares agree with their residues mod2. The correction therefore counts exactly the half-integer coset. Equivalently, if Q_odd(8n) is the number of ordered signed representations of 8n as eight odd squares, scaling by 1/2 gives the half-integer vectors of norm 2n. Exactly half satisfy the D8 parity constraint: flipping the first coordinate changes its integer translate by an odd number and is a fixed-point-free involution preserving the norm. Hence
    Q_odd(8n)=32·8^(a+1)σ3(m).
For n=1 this is 256 odd signed unit tuples, half of which give the extra 128 E8 roots over the 112 cubic norm-two vectors. This is the exact marked half-grid parity count at every dyadic valuation, not a shared shell merely because two scalar coefficients both involve σ3.

All S80 actual scripts and the hypothesis list are now dispositioned by the linked transfers: the cyclotomic/366 structural verifier, shifted Kneser cokernel, marked Golay–Fano register, staircase hook tariff, 7·3^k projective classification, affine McKay four-coordinate Smith, and this final matched-grading synthesis. No general numerical Chan–Pak realizability claim is made.
