# The two-thirds-scale correction to Hamilton Walsh layer mass

From the [exact even-block layer formula](https://github.com/eliottcassidy2000/each-problem/commit/5e1ba8dfc1f96a19f19fe542187a7cfcdd4538e5), suppose r/n^(2/3) tends to a finite a>=0. Then
```
S_(2r) / [2^r/(r! n^r)] -> exp(-7 a^3/12).
```
The conditional component deficit is still within o(1) total variation of Poisson(lambda), lambda=r²/(2n), even when a>0.

For a=0 the linked result suffices. For a>0 write B for the all-wedge term as in that note. Expanding the log of each factor of its ratio to 2^r/(r! n^r) gives
```
log(B/[2^r/(r! n^r)]) = -lambda -11 r³/(6n²)+o(1).
```
Indeed the squared-index sum difference between lengths 3r and twice length 2r is (27-16)r³/3+O(r²), and the next total term is O(r^4/n³)=o(1).

Divide the j-defect ratio R_j from the linked note by lambda^j/j!, and call the result W_j (zero for j>=r). Its numerator contributes log sum of (1-i/r)(1-(i+1)/r) for i=0..j-1; its remaining denominator relative to n^j is the product of 1-(3r-i-1)/n. For J~Poisson(lambda), J/lambda tends to 1 in probability, and the log expansion on J=O(lambda) gives
```
log W_J = -J²/r + 3rJ/n + o(1) -> 5a³/4.
```
One may bound the errors there by O(J³/r² + J²/n + r²J/n² + J/n)=o(1). Also 0<=W_J<=(1-(3r-1)/n)^(-J). Its second moment is bounded because the Poisson generating function gives an exponent O(lambda r/n)=O(1). Thus W_J converges in L¹ to exp(5a³/4). The defect law is the Poisson law weighted by W_J/EW_J, proving the TV claim. Summing the ratios now contributes exp(lambda + 5a³/4+o(1)), which combines with -11a³/6 to give -7a³/12.

This concerns the physical squared Walsh masses, not a uniform bound on the unsquared high-degree evaluation for a fixed founder.
