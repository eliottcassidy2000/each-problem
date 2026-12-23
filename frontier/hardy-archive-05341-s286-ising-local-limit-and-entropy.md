# S286 — exact Ising-fiber entropy and local multiplicity at all interior scales

Source [central fiber theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/automata/PROOF.md). Index 5341. The physical fixed-deletion h=13 fiber (A|BE*C)* corresponds bijectively to k-1 free pinned binary spins at word length k. Its normalized count difference is j=N-9 sum s_i s_(i+1)=9R-8N, and absolute H=H(A^k)+2*13^(k-2)j. The source proves exact support and moments. Here we price distinct rooted-class multiplicity, not just attainable energies.

Define K(z)=[[1,exp(z)],[1,exp(-8z)]], real s, lambda=larger eigenvalue

    lambda(s)=(1+exp(-8s)+sqrt((1-exp(-8s))²+4exp(s)))/2,
    psi(s)=log lambda(s),
    P(s)=(1-lambda_minus(s))/(lambda(s)-lambda_minus(s)).

Let M_k(j) be the number of actual rooted classes in the specified fiber at energy j. The generating polynomial is (K(z)^k)_(00). For j/k in any fixed compact subset of (-8,1/2), choose the unique real s with psi'(s)=j/k.

**Theorem (uniform tilted local law).**

    M_k(j) = P(s) lambda(s)^k exp(-s*j)
             / sqrt(2*pi*k*psi''(s)) * (1+o(1)),

uniformly on that compact set as k→∞. In particular the entropy per block is psi(s)-s*j/k. At uniform class weight the ordinary lattice local limit holds:

    sup_j | sigma_k M_k(j)/2^(k-1)
         - (2*pi)^(-1/2) exp(-(j-mu_k)²/(2*sigma_k²)) | -> 0,

where mu_k=4-7k/4, sigma_k²=(337k-832)/16 from the source. Consequently the maximal multiplicity is asymptotic to

    4*2^(k-1)/sqrt(2*pi*337*k).

This is a sqrt(k) improvement over the pigeonhole lower scale 2^k/k for the largest fiber. All probabilities concern actual rooted classes in this particular central family.

Proof. K(s) has strictly positive entries, distinct real eigenvalues and positive Perron eigenvector. The (00) Perron projection is P(s)>0 by the two-by-two eigenvalue formula. For s real, the log of the (00) generating polynomial equals k psi(s)+log P(s)+exponentially small error, with its first two real derivatives on compact intervals. The second derivative is variance under the finite tilted path law. It is bounded below by a positive constant times k: condition on the states at even positions (and the fixed final position). The interior odd states are then independent, and whenever both endpoints of a two-step block are 0, the alternatives 000 and 010 have actions 0 and1 with probabilities bounded away from0 and1 on each compact tilt interval. A positive fraction in expectation of even-endpoint pairs are 00, because the positive-matrix powers divided by their Perron scale converge uniformly to a strictly positive projector away from endpoints. Thus the conditional variance contributes >=c k. This proves psi''>0. Direct asymptotics lambda(s)~exp(-8s) as s→−infinity and lambda(s)~exp(s/2) as s→+infinity, together with convexity, give derivative limits -8,1/2. Hence unique finite s for every interior slope.

For theta in [-pi,pi] not zero, the spectral radius of K(s+i theta) is strictly less than lambda(s). Indeed equality in the Perron triangle inequality forces the phase-twisted transitions to be a diagonal phase conjugate of K(s) times a common unit factor. The 00 loop of action0 forces the common factor1; the 01,10 cycle of total action1 then forces exp(i theta)=1. One can derive the equality condition by applying absolute values to a modulus-maximal eigenvector and pairing with the positive left Perron vector: all inequalities must be equalities, and all coordinates are nonzero. Compactness gives a uniform strict ratio away from zero; powers of these 2x2 matrices are bounded uniformly by a polynomial in k times the smaller exponential rate, even at coincident eigenvalues, e.g. by the Schur triangular formula.

Coefficient extraction is exact Fourier inversion:
 
    M_k(j)=exp(-s*j)/(2*pi) integral_(−pi)^pi
             (K(s+i theta)^k)_(00) exp(-i*j*theta) dtheta.

Near zero the leading eigenvalue and projector are analytic, with log eigenvalue psi(s)+i theta psi'(s)-theta² psi''(s)/2+O(theta³), uniformly on compact s. The other eigenvalue has a strict smaller modulus. Integrate on |theta|<=k^(-2/5); the cubic remainder is uniformly o(1), the oscillatory linear term cancels by the chosen tilt, and rescaling by sqrt(k psi'') gives the Gaussian integral. Outside that near window but within a fixed small neighborhood, the quadratic real decay gives exponentially small in k^(1/5); outside the neighborhood use the spectral gap. This proves the tilted theorem.

At s=0, the same Fourier comparison against the Gaussian on the rescaled frequency axis gives an L1 difference o(1) of characteristic functions, which bounds the Fourier inversion error uniformly for all j (the phase exp(-i*j*theta) has modulus1). The finite mean and variance differ from k psi'(0), k psi''(0) by constants via the source moments, so replacing them is harmless in the uniform scaled estimate. Choosing nearest integer to mu_k gives the lower bound for max, the uniform limit gives upper bound. This establishes the stated sharp constant, not just a central limit theorem.

Exact integer transfer controls at every k<=400: verify mass 2^(k−1), first and second moments against source formulas; maximum scanned at k=25,50,100,200,400 has ratios (max normalized against Gaussian height) 2.5803,1.9812,1.4367,1.0967,1.0052 respectively. Slow finite convergence is real, so no finite Gaussian certificate is asserted. Recurrence from U,V states: each U_j goes to U_j and V_(j+1); each V_j goes to U_j and V_(j-8). Start U_0=1,V empty.

Three archival roots: S282 rational carry alphabet, THM-559 line-graph Ising energy, Nov11 five-core binary localization. Kaczynski S82 nonuniform join representation mass and Shannon S165 moving-slot size bias motivate pricing the actual fiber distribution instead of assuming uniformity among distinct counts. The physical mesh 2*13^(k−2) and baseline still remain: even a complete tilted local theorem does not produce a prescribed odd target outside the fiber. The reset lane removes content but has a different energy and interface.
