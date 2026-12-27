# Position-set congruence fails at 9; the cubic statistic is always linear

Source [Opus S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3). For a set I of k positions among n-1 adjacent steps in a permutation, D_I counts permutations where all indicated comparisons are directed forward. D_k=sum_{|I|=k}D_I.

If I consists of two adjacent positions, then exactly

    D_I=(n-3)! [binom(n,3)+2c3].

Indeed choose the unordered triple occupying the consecutive three positions and then permute other vertices freely. Each transitive triple has one directed Hamilton path, each cyclic triple three. Consequently compare the transitive tournament to one cyclic triple with ordinal transitive padding (c3=1). The difference is 2(n-3)!. At n=9 it is 1440, valuation 5, not divisible by 2^(n-1-k)=64. The archived pointwise universality checked at n=5,7 therefore does not extend.

The precise aggregate third-degree identity holds at every n>=4. Write S_j=sum_{|J|=j} sum_permutations product_{i in J} S_(p_i,p_(i+1)), using skew signs. Expanding A=(1+S)/2 and then summing position sets gives

    D_k=2^-k sum_{j=0}^k binom(n-1-j,k-j) S_j.

Path reversal bijects position indices i to n-2-i and negates every j-fold product for odd j, so S_j=0 for odd j. In particular

    D2=(binom(n-1,2)n!+S2)/4
    D3=(binom(n-1,3)n!+(n-3)S2)/8.

Only adjacent position pairs contribute to S2, because independent disjoint edges cancel upon swapping their endpoints within the permutation. A signed directed wedge summed over the six orders of a triple is -2 on a transitive triple, +6 on a cyclic triple. Thus
S2=(n-2)! [8c3-2binom(n,3)].
Equivalently the slope of D3 versus c3 is (n-3)(n-2)!, or (n-3)/2 times the slope of D2. This proves the archived empirical n5,n7 linearity, with its exact general multiplier.

The individual position set is distinct from the full aggregate: cancellation of odd selected degree relies on summing the reflected position set; it is not permission to drop odd terms on arbitrary marked supports.