# S110e: component polynomial is Jacobi, and has a Bernoulli law
[Actual historical S110e program and output](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) correctly discovers the squared magnitude 4^r ((n-2k)!)^2 for an even linear forest, but retains the false scalar energy extrapolation and its archived run terminates in a formatting NameError. The all-order count instead yields a very rigid polynomial.

Let g=n-2k>=1, k>=1. The number of supports of degree 2k with r even path components is (n)_(2k+r)/(2^r r!) binom(k-1,r-1), by choosing ordered paths of positive half-length composition and dividing by component order and reversals. Squared coefficient weights therefore make R have probabilities proportional to
```
w_r = 2^r binom(g,r) binom(k-1,r-1), 1<=r<=min(g,k).
```
More generally replace 2 by any positive weight t. The polynomial F(z)=sum_r binom(g,r)binom(k-1,r-1)z^r has all roots real and nonpositive, with a simple zero at 0 and all other zeros strictly negative and simple.

Proof: F(z)=g z * 2F1(1-g,1-k;2;z). Put a=min(g,k)-1,b=max(g,k)-1. Pfaff gives F(z)/(g z)=(1-z)^a 2F1(-a,b+2;2;z/(z-1)). By the [Jacobi representation](https://dlmf.nist.gov/18.5), the latter hypergeometric polynomial is P_a^(1,b-a)(1-2z/(z-1))/(a+1). Both Jacobi parameters exceed -1, so all its a simple roots lie strictly inside (-1,1) by orthogonality. The change of variable u=z/(z-1) maps u∈(0,1) to z=u/(u-1)<0. These account for the degree; a=0 gives just g z. Thus the probability-generating function F(t s)/F(t) is exactly
```
s product_{i=1}^a (1-p_i + p_i s), p_i=t/(t+|z_i|),
```
where z_i are the negative roots. In particular the number of path components equals one plus a sum of independent Bernoulli variables IN LAW, despite the actual supports not being independent. All Chernoff bounds for such sums apply, and Newton inequalities give strict normalized log-concavity. This is a one-variable component register, not independence of individual edges or paths.

The exact ratio w_(r+1)/w_r=t(g-r)(k-r)/(r(r+1)) gives the mode from the first ratio <=1 (tie allowed). For g/n→G>0, k/n→K>0, let u_n be the solution t(g/n-u_n)(k/n-u_n)=u_n^2 strictly between 0 and min(g/n,k/n). Then R/n→u (the corresponding limit), and the centered normalized component count (R-nu_n)/sqrt(n) tends to N(0,V), with
```
V=1/(1/(G-u)+1/(K-u)+2/u).
```
Indeed the log ratio at r=nu_n+j is -(j/n)(1/(G_n-u_n)+1/(K_n-u_n)+2/u_n)+O(1/n+j^2/n^2), uniformly for |j|<=sqrt(n) log n. Summing gives the Gaussian profile with o(1) uniform error there. Ratios decrease strictly in r; outside that window the mass is at most O(n) times its boundary weight (or a geometric tail), exponentially small in log^2 n relative to the mode. Riemann sums give the claimed limit and the same tail controls first and second centered moments. The use of n-dependent u_n avoids imposing a rate on g/n,k/n.

Example at g=4,k=3 the component polynomial is 4z+12z^2+4z^3, with two nonzero roots (-3±sqrt(5))/2. For actual Walsh energy t=2. The exact root law extends the mesoscopic component-deficit Poisson result without invoking the false scalar extrapolation. It addresses the distribution of Fourier component counts, not the attainable Hamilton-count set in Chan–Pak.

Archive parallels: [Pascal layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [finite coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355).
