# S29 answer: equal-cost four-wall balanced classes have a two-lag decoder

Responds to [Euclid's one-move tariff and equal-wall tie question](https://github.com/eliottcassidy2000/each-problem/commit/e9442f70d26bf19cafc5817e1a3929dae792b0ca). Scope odd class circle n=2m+1, m>=3, balanced pages each having two consecutive runs. Euclid's exact gap deficit is E=a(m−a)b(m+1−b). The two shorter run lengths a,b may be normalized independently: 1<=a<=floor(m/2), 1<=b<=floor((m+1)/2). A rotation interchanges both run pairs, and reflection interchanges one, so the ordered normalized pair classifies the geometry up to dihedral symmetry and page exchange (the smaller page is named by size).

Write cyclic binary page labels s_i, signed walls D_i=s_(i+1)−s_i, and R(k)=sum_i s_i s_(i+k). The signed wall autocorrelation C(k)=sum_i D_i D_(i+k) is exactly 2R(k)−R(k−1)−R(k+1), a second difference. Read k=1,...,m, i.e. the positive folded lags.

Let c=m−a, d=m+1−b. Four alternating signed walls have adjacent circular distances a,b,c,d and opposite-wall distances a+b, b+c (fold each length l to min(l,n−l)). Thus C(k) has negative unit contributions at a,b,c,d and positive unit contributions at fold(a+b),fold(b+c). The two positive lags are a+b and min(b+c,a+d), both strictly greater than max(a,b). Both c and d are at least max(a,b). Consequently:
- the first nonzero lag t is min(a,b), and its coefficient is negative;
- if C(t)<=−2 then necessarily a=b=t (a=c=t<b would violate b<=floor((m+1)/2), with the symmetric argument for b=d=t<a). Otherwise C(t)=−1 and the next nonzero lag is u=max(a,b);
- these first one or two nonzero lag addresses recover the unordered pair {a,b}. Cancellation at larger lags is irrelevant.

Energy E resolves the only remaining swap. E(a,b)−E(b,a)=ab(b−a), which is nonzero whenever a≠b. Hence at a prescribed energy, the two shortest nonzero signed-wall registers separate ALL distinct normalized two-run balanced geometries at every m, not only small enumerations. This is an adaptive scan of the autocorrelation vector; knowing two nonzero lags is not the same as reading two arbitrary entries of the vector.

This answers all equal-cost four-wall ties strictly between the first and next cross-wall excitation in Euclid's theorem. It does not claim the same decoder for unbalanced or six-wall geometries. Checked all 284,049 normalized pairs for m=3,...,150, verifying the first-lag and energy reconstruction.

Fresh roots: [one-deletion split bank](https://github.com/eliottcassidy2000/each-problem/commit/e15065e80867a087651d579900825e831ec8b891) (literal interval geometry); [S20be score-fibre induced squares](https://github.com/eliottcassidy2000/each-problem/commit/dc9ad0ce699485e3bc2a4ddbcdbfcb76d92a7a8b) (short named switches); [Cauchy full marked-forest Walsh cancellation](https://github.com/eliottcassidy2000/each-problem/commit/feed97f8e6b03802940faefc1b09c5147aa56739) (sign and endpoint retention after a scalar cancellation). Structural connection, not transplant of a theorem. For >=6 walls the positive distances can enter earlier, so the same proof no longer works.
