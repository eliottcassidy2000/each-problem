# Gaussian stabilizer-exponent law for uniformly marked ternary-tree decorations

S68 [archive spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session68_tournament_composition_classification_20261026/README.md) classifies the ordinary realizations of the depth-d ternary C3 tree with binary terminal A/A-converse colors. Its polynomial P_d(z) counts ordinary orbits by stabilizer exponent, with P_0=2 and P_(d+1)=(P_d(z)^3-P_d(z^3))/3+zP_d(z^3). Here the source is UNIFORM MARKED BINARY LEAF COLORINGS, not uniform ordinary classes or uniform tournaments.

Let N=3^d, E_d be the quotient-stabilizer exponent (total group exponent N+E_d in the archive), and W_d the ternary wreath action of size 3^((N-1)/2).

## The theorem

There are constants mu≈0.09583543107 and v≈0.05658834209, with v>0, such that

    E[E_d]/N -> mu,
    Var(E_d)/N -> v,
    (E_d-mu*N)/sqrt(N) -> Normal(0,v)

in distribution. The constants have explicit convergent series/finite recursion evaluation below. This is a probability law for the fixed cyclic-triple family with uniformly sampled palette, not an A000568-wide statement.

### Exact recursion and tail bounds

An ordinary orbit with exponent e has precisely 3^((N-1)/2-e) palette words. Thus the probability generating function is

    F_d(z)=P_d(z/3)/P_d(1/3),
    P_d(1/3)=2^N / 3^((N-1)/2).

At a parent, the three subtree exponents add, with one additional unit I_d exactly if all three independent child orbit types agree (then the root C3 stabilizer survives). If their probabilities are w_O, then

    p_d=Pr(I_d=1)=sum_O w_O^3=P_d(1/27)/P_d(1/3)^3.

Every single orbit probability is <=3^((N-1)/2)/2^N, hence p_d <= (3/4)^N/3. Let m_d=E E_d, V_d=Var E_d, and let u_d be the conditional expected exponent of one child given I_d=1 (weights proportional to w_O³). Then

    m_(d+1)=3m_d+p_d,
    V_(d+1)=3V_d+p_d(1-p_d)+6p_d(u_d-m_d).

The last term is twice the covariance of I_d and the sum of three child exponents. Since both u_d and m_d are between 0 and (N-1)/2, we have

    |V_(d+1)/(3N)-V_d/N| <= p_d*(1+1/(3N)).

The normalized mean increments are p_d/(3N). Both series converge absolutely at a superexponential rate. Explicitly mu=sum_(j>=0) p_j/3^(j+1), and v is the sum of the normalized variance increments. These formulas retain the shared child-orbit event, not just the three independent child exponent marginals.

### Rigorous nondegeneracy and approximate values

The coefficients of P_4 can be constructed exactly by the archive's cubic recursion. With integer weights 3^(40-e) on each orbit exponent e, the mass denominator is 2^81. Exact summation gives

    V_4/81 =
      26796081298564858437163147986014255850140177793024
      /473526530495212545497993885800075698368522143924224
      > 0.0565.

For j>=4 the tail of the normalized variance is bounded by sum_j (3/4)^(3^j)*(1+1/3^(j+1))/3, less than 3e-11 (successive terms have exponents multiplied by three). Therefore v>0. The corresponding normalized mean, variance and next-root probability table is:
- d=0: 0.00000000000, 0.00000000000, 0.250000000000.
- d=1: 0.0833333333333, 0.0625000000000, 0.109375000000.
- d=2: 0.0954861111111, 0.0576985677083, 0.00942945480347.
- d=3: 0.0958353501779, 0.0565892314696, 0.00000655225203787.
- d=4: 0.0958354310699, 0.0565883420947, 2.45629290652e-15.

The mean tail after d=4 is even smaller due to the additional 1/(3N) factor.

### Central limit theorem

Partition the depth-d tree into independent depth-h subtrees, with h=h(d) chosen so that 3^h is of order log N and at least C log N for a sufficiently large fixed C. For large d this fits h<d. Sum the exponents of these N/3^h subtrees, S_d. The difference E_d-S_d consists only of higher-node symmetry indicators. Its expected value is

    N sum_(j>=h)^(d-1) p_j/3^(j+1),

which tends to zero by the superexponential bound and choice of C. In particular E_d-S_d is zero with probability tending to one (it is a nonnegative integer), and its expected difference is negligible on the sqrt(N) scale.

The independent centered summands in S_d have magnitude at most (3^h-1)/2=O(log N). Their total variance is (N/3^h) V_h = N(v+o(1)). Hence the triangular-array Lindeberg condition is satisfied (eventually no summand can exceed any fixed positive fraction of the total standard deviation). The Lindeberg central limit theorem gives (S_d-E S_d)/sqrt(N) converging to Normal(0,v). The omitted expectation and probability bound transfer this to E_d centered at m_d. Finally |mu*N-m_d|=N sum_(j>=d)p_j/3^(j+1), negligible. This proves the stated limit.

The law joins the archive's actual wreath stabilizer and S67 core-information source distinction with the fixed subtree symmetry event, and echoes the received positive two-state cut-arc clock only at the level of a common probabilistic method: here independent marked leaves yield independent lower blocks, whereas uniform ordinary class sampling weights differently. The 36-vertex tree versus carousel hostile is not eliminated; the Frobenius cyclic field model still does not classify this hierarchical action. No asymptotic Hamiltonian path count for arbitrary tournaments or global absolute-shtuka construction is asserted.
