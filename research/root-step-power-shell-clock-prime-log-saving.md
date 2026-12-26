# The power-root feedback clock is independent of the power in shell coordinates

2026-12-26. Extend the [square-root feedback](https://github.com/eliottcassidy2000/each-problem/commit/f1ccddd443a12b20d1fa5c5509a0c2730d0c8d23) to T_d(n)=n+floor(n^(1/d)), fixed integer d≥2. All powers have the same exact chain-label system. For d≥3 the fraction of prime sites on any fixed chain up to time t is O_d(1/log t) asymptotically. This is not about primality along Collatz.

## Exit register and chain labels

The kth shell is [k^d,(k+1)^d). Its width is kQ_d(k)+1, where
```
Q_d(k)=((k+1)^d-k^d-1)/k
      = sum_{r=1}^{d-1} binom(d,r) k^(d-r-1).
```
An offset x exits into shell k+1 at offset (x−1) mod k after ceil((kQ_d(k)+1−x)/k) steps. No shell can be skipped. On entry to a shell the old-chain offsets 0,...,k−2 map to k−1 if zero and to x−1 otherwise. The missing entry k−1 is the unique new chain root k^d+k−1; this also gives root 1. Equivalently each root k is labeled by the first power root 2k−1 and subsequent power roots double. Each of the k distinct chains present occupies a single residue class of offsets mod k. The chain entering at zero gets Q_d(k)+1 sites and every other chain gets Q_d(k).

From an arbitrary n=k^d+x with x>0, put r=x mod k. The first power root is K=k+r if r>0, and K=2k if r=0. Its exact delay is the exit time plus sum_{j=k+1}^{K−1} Q_d(j). At x=0 the delay is zero. The power epoch starting P^d has length 1+sum_{k=P}^{2P−1}Q_d(k), e.g. (9P²+3P)/2+1 at d=3. From any fixed seed the site at time t is asymptotic to (((d−1)/d)t)^(d/(d−1)), by summing the polynomial shell quotas and the one-bit seam cost. The first-hit formula was replayed by direct forward iteration on 739 inputs in degrees 2..5 and shells 1..7.

## Uniform prime upper bound on an epoch, for d≥3

In an epoch P^d to (2P)^d, the entry offsets are 0 at k=P and 2P−k at P<k<2P. Thus every site in shell k is congruent to 2P modulo k. If gcd(k,2P)>1 there are no primes for P≥2, since all sites exceed every common divisor. Otherwise [Montgomery–Vaughan's Brun–Titchmarsh interval bound](https://doi.org/10.1112/S0025579300004708) gives at most 2W/(φ(k)log(W/k)) prime sites, with W=(k+1)^d−k^d. As W/k is comparable to P^(d−2), the total across the epoch is
```
O_d(P^(d−2)/log P) * sum_{P≤k<2P} k/φ(k)
= O_d(P^(d−1)/log P).
```
Indeed k/φ(k)=sum_{r|k} μ(r)^2/φ(r), whose average is bounded by the convergent product ∏_p(1+1/(p(p−1))). The epoch length is Θ_d(P^(d−1)), and powers double, so summing complete epochs and bounding a final partial epoch by a whole one gives the claimed logarithmic prime-site density bound for any fixed chain. At d=2, W/k stays bounded and this argument gives no saving; the square-root result instead retains the solitary quadratic candidate per shell.

Archive connections: [Faulhaber anchor expansion](https://github.com/eliottcassidy2000/math/commit/42b468d7b41bb47ef35f3d0ad801af3c4ecde680), [random-access tournament algorithms](https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310), and [factorial prime windows](https://github.com/eliottcassidy2000/math/commit/976da0191eb334e4e08e5f2ef003907bbe44cd13). They motivate polynomial time accounting, the distinction between a direct state read and forward replay, and keeping the physical short interval in which a prime residue count is used.
