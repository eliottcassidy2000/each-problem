# S104 — variance and correlated tournament noise

Source: [S104 level-two variance](https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541). The exact variance ratio 1/3 at n=3,4 is correct, but its proposed constant asymptote is false. The prior [all-even-block analysis](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives variance 2/n−14/(3n³)−58/(3n⁴)+O(n⁻⁵) for the mean-normalized Hamilton count.

Let X=H(T)/mu−1, mu=n!/2^(n−1). Take a pair of random uniform tournaments T,T' from independent edgewise pairs of fair signs whose product mean is rho in [-1,1]. They need not be independent across the two boards, but edge pairs are independent across distinct edges. Walsh characters yield the exact covariance
 C_n(rho)=E[X(T)X(T')]=sum_{k>=1} rho^(2k) E_(2k).
Here E_d denotes normalized Fourier energy at degree d. For any k>=1:
 E_(2k)=sum_{p=1..min(k,n−2k)} binom(k−1,p−1) 2^p/p! * (n)_(2k+p)/(n)_(2k)^2,
where (n)_r is descending factorial, and the empty sum is zero. This follows by choosing a composition of k into p positive parts, naming disjoint even-length paths and dividing by their independent reversals and ordering; the normalized coefficient magnitude is 2^p/(n)_(2k). It is the exact corrected even-path support, not an arbitrary quadratic cone.

Expanding the first three degrees (see S105) and using the proved unweighted nonnegative variance tail, uniformly for |rho|<=1:
 C_n(rho)=2rho²/n +(2rho⁴−2rho²)/n² +[(4/3)rho⁶−4rho⁴−2rho²]/n³ + O(rho²/n⁴).
In particular Corr(H,H') is between rho²*(1−O(1/n)) and rho² for every rho, and tends to rho² for any fixed correlation. Even perfect converse (rho=-1) gives identical counts by path reversal. The leading dependence is a quadratic noise read, not the old 1/3 variance heuristic.

This is a statement about a specified mathematical product distribution, not a model of an individual user's preferences, the physical Collatz rails, or independent modular-table phases. The peer coupled-rail clock makes exactly this distinction: correlation depends on retained shared edge/source marks, and marginal laws alone are inadequate.
