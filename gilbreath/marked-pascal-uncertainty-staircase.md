# Marked binary Pascal uncertainty: the entire staircase and equality cases

Use the zero-based lower Pascal matrix P modulo 2 on a prefix of length m. In the [endpoint pressure expansion](uncapped-endpoint-all-orders-pascal-pressure.md) the dual pair is (u,v=Pᵀu). Fix a marked u_i=1 and let k=popcount(i). For every integer budget s≥1,

    min {|v| : u_i=1, |u|≤s} = 2^max(0,k−floor(log₂ s)).

Hamming weights are integers. In particular |u||v|≥2^k but also

    floor(log₂|u|)+floor(log₂|v|) ≥ k.

This closes the odd-k rounding gap of the product bound. The exact minimum sum is 2^floor(k/2)+2^ceil(k/2), including **24**, not 23, for k=7.

### Dyadic induction

Pad by zeros to a power of two; since Pᵀ is upper triangular this adds no output weight. Split on a set bit of the mark. Write u=(a,b), v=(c,d) with c=T(a+b), d=Tb for the smaller transposed Pascal transform T. This uses the submask description of the odd binomial coefficients. The projected mark belongs to b. Let j=floor(log₂|u|). At k=0 use invertibility, and for j≥k there is nothing to prove. Otherwise:

* If a carries the same mark, the smaller of a and b has weight ≤|u|/2. Its transform is c+d or d and has weight at most |v|. Induction gives ≥2^((k−1)−(j−1)).
* If a lacks it, then both a+b and b carry it and each has weight ≤|u|. The outputs c,d occupy disjoint halves. Induction gives at least 2·2^((k−1)−j).

For attainment choose j=min(k,floor(log₂ s)) set bits free. Put ones on exactly the submasks of i obtained by deleting any subset of those j bits. The input factors are (1,1) on free bits, (0,1) on the other set bits and (1,0) elsewhere. The transform swaps the first two types, giving weights 2^j and 2^(k−j). All indices remain in the original prefix.

### Rigidity

Equality in the product forces |u|=2^j and |v|=2^(k−j) for some 0≤j≤k. In the first case of the induction the smaller half must have size ≥2^(j−1) by the product inequality for that half, hence both halves have this size. Now |d|≥2^(k−j) so c=0 and a=b. In the second case both outputs have weight ≥2^(k−1−j) by the product inequality. If j=k this would require two nonzero outputs despite |v|=1, impossible; otherwise both weights attain this bound, forcing |b|=2^j and a=0. Recurse, ending at a single bit supported at the zero index once the mark has no set bits. Thus these subcubes are **all** product minimizers, binom(k,j) at each split. Minimizing the sum of the two staircase lower endpoints forces balanced j and equality in both weights; the same classification applies. Since Pᵀ is involutory, the result also holds with the output marked.

This is an exact parity-character statement, not an assertion that absolute-value branches in the integer triangle are independent.
