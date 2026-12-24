# S249: exact critical forest tilt and Poisson law

Source: [S249 sequence compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/SYNTHESIS.md), joint heat/support series
F_n(y,z)=[x^n] sum k! f^k, f=x+2yz³x³/(1-yz²x²). It counts a signed-forest pair after squaring, hence coefficients are nonnegative. This note uses growing formal tilt y=n a (a>=0), not an actual heat kernel beyond its physical range.

For every fixed a,z>=0,

    F_n(na,z)/n! -> exp(2 a z³).

Moreover, under the normalized coefficient measure at y=na,z, the number R of non-isolated path components tends to Poisson(2az³); with probability tending to one every such component has exactly three vertices. The number of Fourier edges and non-isolated vertices consequently converges jointly to (2R,3R). This is a transition on the marked expansion, not a distributional statement about individual tournament H.

## Proof

Let r be the number of nontrivial components and J the sum of half-edge counts j>=1, so there are J>=r and vertex support 2J+r. The total number of blocks k=n-2J. Choosing which r blocks are nontrivial, their ordered positive j composition, and their weights gives the exact contribution to F_n(na,z)/n!:

    (n-2J)!/n! * binom(n-2J,r) * binom(J-1,r-1)
      * 2^r (na)^J z^(2J+r),

for r>=1, J>=r, 2J+r<=n, plus the constant 1 for r=J=0. This follows by directly expanding the inherited rational f. For fixed r,J it is asymptotic to n^(r-J) * binom(J-1,r-1)2^r a^J z^(2J+r)/r!. Thus only J=r survives pointwise, with contribution (2az³)^r/r!.

For uniform summation, the largest 2J factors of n! have geometric mean at least (n!)^(1/n)>=n/e. Therefore the factorial ratio <=(e/n)^(2J); also binom(n-2J,r)<=n^r/r!, binom(J-1,r-1)<=2^J. Set s=J-r. Taking M=max(1,a,z)^4 and C=4e²M gives a convenient bound C^(r+s)n^(-s)/r! for the contribution (all nonnegative). For n>=2C this is dominated by summable C^r 2^(-s)/r!. Dominated summation proves the limit; it also shows total nontriangle mass O(1/n) from s>=1. Dividing by the partition sum proves the claimed Poisson law, including a=0 or z=0.

For subcritical y_n=o(n), the same bound with a_n=y_n/n->0 proves F_n(y_n,z)/n!->1, with R=0 tending to probability one, for fixed z. In the supercritical y_n/n->infinity and z>0 the r=J=1 term grows without bound (exact coefficient 2 y_n z³ (n-2)/(n(n-1))). Thus y~n is the precise scale at which the first nonconstant support records have finite nontrivial mass.

Three archive roots: S248's vertex-support oscillator distinguishes 2-edge versus 3-vertex cost; S249 connected path-assembly factorial series differs from its exponential coherent-birth series; S239 normalized 2-adic Burnside filtration offers a contrasting degree cutoff on a different carrier. The new result gives an explicit limiting *joint* marked law rather than a scalar moment fit. No Chan–Pak conclusion follows.
