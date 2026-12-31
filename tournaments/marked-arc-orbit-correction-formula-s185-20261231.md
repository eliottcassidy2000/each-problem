# S185 marked arc orbit correction versus simple degree

[Actual S185](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c) script and output read. The total number O_n of marked directed-arc orbits under relabeling has an exact partition sum. For a partition lambda of n into odd parts, with a_i multiplicities and z_lambda=prod i^a_i a_i!, the unordered edge orbit count is
e(lambda)=sum_parts (l-1)/2 + sum_pairs_of_parts gcd(l_i,l_j).
All edge orbits admit both orientations compatibly since the permutation order is odd. Any even part, on the other hand, has an antipodal pair reversed by a power of the permutation; its fixed tournament count is zero. The source code tests parity of orbit length incorrectly in general: any return that exchanges endpoints forces zero.
Then
O_n=sum_{lambda odd} 2^e(lambda) binom(a_1,2)/z_lambda.
This counts marked arc orbits exactly, not unoriented simple class edges. It gives 4,16,88 for n=3,4,5.

Writing V_n=sum_{lambda odd}2^e(lambda)/z_lambda, the exact arc-orbit deficit is
M V_n-O_n=sum_{lambda odd}[M-binom(a_1,2)]2^e(lambda)/z_lambda.
Its leading term comes from lambda=(3,1^(n-3)): loss M-binom(n-3,2)=3n-6, e=M-2(n-2), z=3(n-3)!. Thus relative to M*2^M/n!, the deficit is asymptotic to
(3n-6)/M * 2 binom(n,3) * 2^(-2(n-2)).
To justify dominance, a permutation with s moved vertices and odd cycles moves >=s(n-s)+s(s-1)/2 edge coordinates; each nontrivial edge orbit has length >=3, so loses at least 2/3 of its moved count. Summing over <=n^s permutations, s>=5, gives exponentially smaller contribution even with polynomial factors. More explicitly for 5<=s<=n/10, the moved count is >=0.9sn and loss >=0.6sn, while for s>n/10 loss is >=s(n-1)/3=Omega(n^2), dominating n^n. No odd-cycle permutation has support four, and the support-three terms are exactly the displayed class.

There is a simple counterexample to the archive's claimed degree(C)=M-self for asymmetric classes: S185's own n=5 class 6 has H=9, Aut=1, zero self orbits, ten cross orbits, but only seven distinct targets. This is a parallel-flip collision, not an automorphism orbit. Hence the exact total marked deficit above is only one part of the simple degree deficit; one must still subtract loops and merged targets. Combined with [S184](https://github.com/eliottcassidy2000/each-problem/commit/9265ca7474720ec26a99ab57adbe833b5eedb765), it resolves the leading asymptotic but not the first nonzero simple-edge correction.
