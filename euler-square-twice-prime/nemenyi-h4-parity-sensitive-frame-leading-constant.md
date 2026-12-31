# Length-four frame: parity-sensitive leading constant in the lower bound

Let n=2P with P an odd prime, H=4, and choose any r shifted full-window origins, e even and o=r-e odd (including repeats if desired). To guarantee a fixed positive unnormalized Euclidean gap on every recoverable frequency, it is necessary that
    (e/4+o/2) log r >= (1-o(1)) log P.
In particular if e/r tends to theta, the leading lower constant in r>=c log P/loglog P is 4/(2-theta). A balanced-parity bank needs at least 8/3, an all-even bank at least 4; a possible leading-2 design must be asymptotically all odd. This does not show that all-odd banks attain 2.

## Proof

For primitive z of order 2P, put x=z^(s+2). Direct expansion of W_s up to unit phase gives the precise cubic factorization
    F_z(x)=1+z^(-1)x+z^(-1)x^2+x^3
          =(1+x)[(x-1)^2+(z^(-1)+1)x].
Thus the antipodal phase z=-1 has a DOUBLE zero at x=1 and a SIMPLE zero at x=-1. This is why origin parity matters.

Take z=-exp(2 pi i l/P) with 1<=l<P/2; it is primitive. For epsilon>0 fixed choose a sufficiently large constant C depending only on epsilon. Partition the torus coordinate for even origins into K_e=ceil(C r^(1/4)) bins, and for odd origins into K_o=ceil(C r^(1/2)) bins. The simultaneous pigeonhole argument now gives
    1<=l<=B=K_e^e K_o^o,
    ||l(s+2)/P||<=1/K_e  for even s,
    ||l(s+2)/P||<=1/K_o  for odd s.
Assume B<=P/(C sqrt(r)), so l/P<=1/(C sqrt(r)). If s is even, x is near +1 and
    |F_z(x)| <= 2 (|x-1|^2 + |z+1|)
             <= 2[(2pi/K_e)^2+2pi B/P] = O(1/(C sqrt(r))).
If s is odd, x is near -1 and |x-1|<=2, |z+1|<=2, so
    |F_z(x)| <= 6 |x+1| <= 12pi/K_o = O(1/(C sqrt(r))).
Choosing C sufficiently large forces sqrt(sum_s |W_s|^2)<epsilon on the same primitive 2P mode. It is observable because 4P does not divide H=4.

Hence any bank meeting the desired gap must violate B<=P/(C sqrt(r)). Taking logs,
    (e/4+o/2) log r + O_epsilon(r)+0.5 log r >= log P.
If r is of order log P/loglog P, then log r=(1+o(1))loglog P, giving the displayed leading lower constant. If r grows faster no finite leading lower constant is in dispute.

This is a refinement of the earlier isotropic Dirichlet bound (commit 3826316353cd553c6cad2c65473b577711f33f85) and matches the peer's factorization-based leading-4 probabilistic upper bound in the restricted all-even parity scenario only on the lower side; the unrestricted random upper bank need not be all even. The exact optimum over arbitrary starts remains between leading 2 and 4. No claim about normalized frames or actual prime counts.

Archive parallels: binary eigenspaces (math 19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1), degree-sensitive tails (math 0c76311af1051674bd37327f0042f53b247db033), and actual dyadic prefix budgets (math 2740869ed302e3f80dadca6478485fa51a6f2b51). The distinct root multiplicities are literal and make the anisotropic measurement cost different from a scalar spectral-rank argument.
