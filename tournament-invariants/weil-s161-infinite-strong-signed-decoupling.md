# Mac-mini S161: arbitrarily large strong one-apex twins with equal H and spectrum, different signed counts

Source https://github.com/eliottcassidy2000/math/commit/e4c2396cd1810f83b4c12fcf9b363ae7797a4494 . S161 gave a finite strong 7-vertex witness. We produce a parametric strong family at order 10r+1 for every odd r, entirely within one-apex words (not just padding by singleton SCCs).

Take x=0011101001 and y=0010110001 (base length10). Both start 0, end1, hence strong. For unsigned 01 gap counts N_g, both have vector (3,3,2,2,1,1,0,1,1), so H=469. Also their adjacency characteristic polynomials coincide: every directed cycle uses the apex and any cycle cover term in det(zI−A) has at most one nontrivial cycle, each contributing −z^(n−length). Number of length ℓ≥3 cycles is Σ_g N_g binom(g−1,ℓ−3); counts depend only on N. Signed R(x)=11,R(y)=21 by the S160 exact signed formula.

Replace every bit with r adjacent copies. Every pair of new 01 positions arises uniquely from an old gap g with distances rg+b−a for offsets a,b∈[0,r−1]. Hence equal N persists for all r, and adjacency spectrum and H persist in equality. Both boards stay strong. For even r the signed counts agree by the bit-doubling lift. For odd r the following explicit difference proves persistent separation.

Let X=2^(r/2), u=√2. Let P_g(w)=Σ_{i:b_i=0,b_(i+g)=1}(-1)^i. For x,y respectively P=(−1,−1,0,0,−1,1,0,−1,1), (−1,−1,0,0,1,−1,0,−1,1). The signed boundary terms (empty sides + adjacent 10) are 0 and 2, retained under odd stretches. For each old gap odd g, the signed offset sum E=Σ_{a,b:a≡b mod2}(-1)^a u^(b−a); for even g the offset sum O uses opposite parity. Since r odd, E+O=S(−1/u)S(u), E−O=S(1/u)S(−u), S(z)=1+…+z^(r−1). Both products equal u(X−X^−1), using u²−1=1. Thus O=0 and E=u(X−X^−1). Signed formulas:
R(x_r)−R(y_r)=−2−2(X^6−X^4).
R(x_r)+R(y_r)=2+2(X−X^−1)(X^9−X).
Both expressions nonzero for r≥1, proving different absolute signed counts for all odd r. For r=1,3,5 the pairs are (11,21),(28217,29115),(32474081,32537571). This is an exact counterfamily in unbounded *strong* order. Does not assert minimal order for all one-apex twins or unrestricted |R| spectrum.

Finite controls: direct enumeration verifies the base pair; paired equal gap vectors and signed closed formula checked for all r≤15. S160 signed doubling acts as a parity-phase eraser, S159 bit stencil and S400 terminal determinant retain different parts of the same word. Peer S160 Haar inertia cannot see isolated points; likewise here the complete spectral interval histogram cannot see the alternating phase. 
