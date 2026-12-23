# A000568 normalized pole banks: exact leading coefficients and controlled asymptotic hierarchy

Source: [S98 all-poles core expansion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/README.md). This extends its exact meromorphic pole locations/orders into explicit coefficient-bank asymptotics.

Let beta_n=n! A000568(n)/2^binom(n,2). For core mu of m total nontrivial-cycle vertices and c odd cycles >=3, bank k=(m-c)/2. Inherited core term is (m!/z_mu) 2^(E-binomial(m,2)) z^m /(1-z/4^k)^(m+1), where E is the core edge-orbit exponent. Its nth coefficient is exactly 4^(-kn) times
```
2^(E-binomial(m,2)+2km) (n)_m / z_mu,
```
with falling factorial (n)_m, zero for nonnegative n<m. Thus each entire bank is 4^(-kn) P_k(n), where P_k is a polynomial in the falling-factorial basis with positive rational coefficients; its degree is 3k.

## Leading two degrees, all k
For k>=1 the unique core of maximal m=3k is k copies of3. Its coefficient of (n)_(3k) is
```
A_k = 2^(3k²+k)/(3^k k!).
```
Indeed E=k+3 binom(k,2), binom(m,2)=(9k²-3k)/2, z_mu=3^k k!. For k>=2 the unique next core m=3k-1 consists of one5-cycle and k-2 three-cycles, with E=k+3 binom(k-2,2)+(k-2) and z_mu=5*3^(k-2)*(k-2)!. Its coefficient is
```
B_k = 2^(3k²-3k+6)/(5*3^(k-2)*(k-2)!).
```
All remaining cores have m<=3k-2: the classification is the partition of k by half-excess of each nontrivial cycle. The two displayed falling-factorial coefficients give the leading two ordinary monomial coefficients explicitly:
P_k(n)=A_k n^(3k)+[B_k-A_k*3k(3k-1)/2]n^(3k-1)+O_k(n^(3k-2)).
For k=1 use B_1=0, since its bank has only one core.

In particular
```
P_0=1,
P_1=(16/3)(n)_3,
P_2=(8192/9)(n)_6+(4096/5)(n)_5.
```
These are exact finite-bank polynomials, not approximations inside the bank.

## Asymptotic tail with a rigorous separation
For any fixed K>=0, subtract banks 0 through K+1 as rational functions from B(z). The inherited normal meromorphic convergence proves the remainder analytic in |z|<4^(K+2). For any fixed radius strictly between 4^(K+1) and 4^(K+2), Cauchy's coefficient estimate bounds its coefficients O(R^-n). Consequently
```
beta_n = sum_(k=0)^K 4^(-kn) P_k(n)
         + 4^(-(K+1)n) P_(K+1)(n) + O_K(R^-n).
```
This makes the error after any finite number of banks asymptotically equal to the next explicit polynomial bank and gives its sign/scale. In particular beta_n-1 ~ (16/3)n³4^-n. Since beta_n is exactly the mean automorphism-group size of a uniformly random labelled tournament (Burnside), this shows its excess symmetry expectation is dominated by the single 3-cycle core; it is not the probability of a symmetry being present, and no large-n practicality is claimed for exact class enumeration from truncated asymptotics.

Historical cross-index: S89 normalized low-bit checks isolate minimal 2-adic valuation core types, S79 named root-switch blocks preserve actual stabilizer orbit data, S95 zero-product repeated spectral roots retain prime-power depths. Here analytic pole banks distinguish a separate graded symmetry budget. No unrestricted metagraph neighbor reconstruction or exact A000568 reading without arithmetic follows.
