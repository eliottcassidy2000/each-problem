# Exact avoidance and the first correction to path-order compatibility

Source: [S89c](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b). Fix the first order to be the identity. Let X count reversed consecutive pairs that occur as consecutive entries in an independent uniform permutation. Any prescribed k reverse pairs lie in disjoint descending runs; contracting their edges gives exactly (n−k)! compatible-with-these-marks permutations, regardless of the runs' lengths. Hence
`E[binom(X,k)]=binom(n−1,k)(n−k)!/n!=(1−k/n)/k!, quad 0≤k<n.`
This not only gives the 1/e avoidance limit, but the exact first correction:
`Pr[X=0]=Σ_(k=0)^(n−1)(−1)^k(1−k/n)/k! = e^(−1)(1+1/n)+O(1/n!).`
Indeed the full two series sum to e^(-1) and −e^(-1), and the omitted k=n term is zero. The bound follows from factorial tails. More generally the probability generating function is the truncation at n−1 of (1−(z−1)/n)exp(z−1) in powers of z−1, because z^X is expanded in binomial moments. Thus the same correction applies coefficient-wise to each fixed count: Pr[X=j]=e^(−1)/j!·(1+(1−j)/n)+O_j(1/(n−j)!).

This is the annealed compatibility test for one other random order. It does not fix the claimed nonzero limiting variance: second moments of H weight compatible orders by their *forward* shared positions and must retain the signed joint overlap rather than just this avoidance event.
