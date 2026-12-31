# Exact first gap opening for the cluster placement problem

Combine the [determinant and its small-span optimizer](https://github.com/eliottcassidy2000/each-problem/blob/1fd33be636c585da80f04b70665da1af76250346/gilbreath/cluster-ou-determinant-small-span-optimizer.md) with the strict concavity of log(det(I+2K)) in the nonnegative gaps. Only the established fixed h²-scale cluster limit is used. This is not an assertion about physical trap banks or prime gaps.

To recall the concavity proof: for noisy observations of the covariance K_ij=exp(−|x_i−x_j|/2) with noise variance 1/2, set z_i=−log(1−v_i) for the latent prediction variance v_i. Then z_1=∞ and z_(i+1)=g_i+f(z_i), where f(z)=log((3−2 exp(−z))/(2−exp(−z))). The function f is increasing and concave (its derivative is u/[(3−2u)(2−u)], increasing in u=exp(−z)). Thus z_i is concave in the earlier gaps. The objective log S is Σ log(3−2 exp(−z_i)), each term an increasing concave function of z_i by the innovation determinant identity. Strict concavity follows at the first gap where two arrays differ, since the corresponding z_(i+1) differs affinely. Therefore the exact finite KKT conditions are sufficient and the optimum is unique.

## Even number m=2k, k≥2

The optimizer allocating all span D to gap k persists exactly through
`
D_* = −log(1−1/[k(2k−1)]).
`
The first newly active gaps are k−1 and k+1, simultaneously.

At the central candidate put r=exp(−D). For j<k, divide the derivative difference ∂_k S−∂_j S by 4(k−j). The result is
`
(k+2kj)r − j(1+2k).
`
Indeed pair contributions for ∂_j S/4 are j(k−j)+jk r, and triples add 2j(k−j)k(1−r). Higher terms have at least two zero selected gaps before differentiation and vanish. The central derivative is 4k²r. Thus the KKT threshold is r≥max_{j<k} j(1+2k)/(k(1+2j)), and the maximum is strictly at j=k−1.

## Odd number m=2k+1, k≥2

The optimizer splitting D equally between gaps k,k+1 persists exactly through D_*=−2log r_*, where r_*∈(0,1) is the unique root of
`
r+k r²+2kr(1−r)
= (k−1)[1+2(1−r)+2k(1−r²)+4k(1−r)²].
`
The first newly active gaps are k−1 and k+2, simultaneously.

At the central candidate put r=exp(−D/2). The equal central derivatives divided by 4 are k A(r) with A(r)=r+kr²+2kr(1−r). For j<k the derivative divided by 4 is j A(r)+j(k−j) C(r) with C(r)=1+2(1−r)+2k(1−r²)+4k(1−r)². The first term counts subsets with one marked left site; the second uses two such sites straddling j and optionally the middle site and one right site. Other subsets cannot contribute after one differentiation. Thus the difference divided by 4(k−j) is A−jC, and the most demanding test is again j=k−1. A strictly increases and C strictly decreases in r from 0 to 1; A−(k−1)C increases from a negative value to 2.

For either parity, the Lagrange multipliers for all other zero gaps remain strictly inactive at D_*. Continuity of optimizers (rescale to the fixed unit simplex and use uniqueness) and of the derivatives makes those other inequalities strict just above D_*. Reversal symmetry forces the two neighbors to open together, since the old central configuration no longer satisfies KKT. For m=2,3 there are no extra gaps and no transition. At m=4 the formula gives log(6/5), exactly the independently computed four-trap threshold. The derivative identities were numerically cross-checked in 250 cases by direct principal-minor evaluation through m=12.
