# The exact capped moment interval, including the upper bound

For a nonnegative integer visit count X, suppose its first m≥3 binomial moments equal Poisson(2), and X≤K. Write A_d for the mean of consecutive Taylor sums of exp(−2) from the [uncapped interval](https://github.com/eliottcassidy2000/each-problem/blob/42b9b3916f2ac01356aa690d7442ca93116dcd36/erdos-422/sharp-poisson-two-occupancy-moments-all-orders.md) ([seven-moment numerical correction](https://github.com/eliottcassidy2000/each-problem/blob/eb2083ee6b1344b0f2162caa760938698b76d094/erdos-422/sharp-poisson-two-seven-moment-upper-value.md)). Then:

- **K≤m:** no such law exists.
- **K=m+1:** exactly one law exists, the generating polynomial F_m from the uncapped proof; its zero mass is A_m.
- **K≥m+2:** the endpoint of parity m stays A_m. Put d=m−1. The other endpoint is
```
A_d − (−1)^d 2^d / ( K (d−2)! d (d+1) ).
```
  It is a lower bound for even m and an upper bound for odd m. Both endpoints are attained. This extends the [independent cap-dependent lower certificate](https://github.com/eliottcassidy2000/math/commit/f4b3bce33393e4a461a602b86f05c49c27264f13) to the upper endpoint and identifies the exact feasibility boundary.

## Proof

Write d=m−1. For K≥d, the expectation of the nonnegative polynomial (K−X)(X)_d is (K−d−2)2^d, by the two prescribed consecutive factorial moments. Thus K<d+2 is impossible (K<d already contradicts its positive d-th factorial moment). At K=d+2 every support point is in {0,…,d−1,d+2}. There are d+1 permitted sites, so moments through d already determine the law, and F_(d+1) is supported there. This also gives the boundary case of the theorem.

For K≥d+3 multiply the certificate P_d(x) by (1−x/K). Its sign on the capped support is unchanged and the value at zero stays one. The lower d moments are already matched by F_d; on its support x P_d(x)=0. Its next factorial moment is 2^d instead of 2^(d+1); therefore the difference of expectations of xP_d is 2^d times the leading coefficient (−1)^d/((d−2)!d(d+1)). That gives exactly the displayed endpoint.

For attainment let S contain 0 and the d roots of P_d, and let L(x)=product over i in S of (x−i). Start with the law F_d on S. Add mass 2^d/L(K) at K, and at every i∈S subtract
```
2^d / ((K−i)L'(i)).
```
The Lagrange interpolation identities verify preservation through order d. The expectation of monic L rises from zero to 2^d, exactly the deficit in the next factorial moment, so order d+1 is correct too. At K=d+3 the same law is F_(d+2): its support is contained in S∪{K}, and those d+2 sites determine a unique matching law. In particular all masses are then nonnegative. For any larger K each subtraction of positive sign decreases in magnitude, while subtracting a negative quantity cannot create a negative mass. So the explicit law is feasible for every displayed K and supported precisely where the cap polynomial can give equality. The other endpoint F_(d+1) already fits every K≥d+2.

This treats the count cap as a mathematical assumption. A maximum observed in a finite Hofstadter band is not a uniform bound for future occupancies, and the theorem does not control late first visits or prove permanent omissions.
