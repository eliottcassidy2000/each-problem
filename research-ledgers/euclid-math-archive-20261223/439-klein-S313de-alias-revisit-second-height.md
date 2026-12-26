# Reconciled record 4150 — Klein S313d/e: exact second-height rigidity for radius one and two

The frozen July 18 composite record S313de is an **alias of the July 17 S313d/e sources** already treated in passes292–293. Do not claim a second newly read historical session here. The following is a substantive revisit, extending both [S313d](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f) and [S313e](https://github.com/eliottcassidy2000/math/commit/6bfb3b94f5c2b9393ebc1f30e1b72db098713b74), whose close-out is [e46b552](https://github.com/eliottcassidy2000/math/commit/e46b55278f75c0d8c292677298afffc24dcacb47), with the exact tail method of [pass292](https://github.com/eliottcassidy2000/each-problem/commit/c4765c4d6b2cf55efeae23e84a246ba92e0b24fd).

**Theorem.** Among the sets formed by replacing one or two entries of {1,...,12} by distinct integers >=13, the smallest height M remains 2/25, on precisely the two previously known boards remove12/add24 and remove4,6/add17,19. The **second smallest height is 3/37**, attained on exactly two boards: remove12/add36; remove10,12/add20,36. Every other board has height >13/160, providing an explicit separation above second place. This concerns unit-scale replacements only.

Method. Set delta=13/160, bad duty b=13/80. On a positive interval length ell additional speed w removes at most b ell+b(1-b)/w. Thus if r remaining speeds are ordered >=N, the whole node closes strictly whenever N>r b(1-b)/((1-rb)ell). Enumerate only smaller speeds; update the literal longest positive component after each chosen speed. Exact replay gives:
* radius one: 116 finite leaves, maximum strict cutoff72;
* radius two: 839 first-outlier nodes, all positive; 914 finite leaves; cutoffs61 (first),72 (second).
* exactly four zero-positive-length final leaves, all listed above. Evaluate their maxima at straddling pair sums a+b, including a=b. The gap is >13/160 on everything else.
The independent exact maxima are 2/25,3/37,2/25,3/37 respectively. No omitted far speed can hide an equality because every pruned tail has positive survival measure.

Replay: use the exact rational endpoint recursion from pass292, substituting
```
F=13; G=160
c=[G*j+F,G*w], d=[G*(j+1)-F,G*w]
threshold(r,L)=floor(r*(2*F)*(G-2*F)*L.den /
                     (G*(G-r*2*F)*L.num))+1
```
Enumerate every 11-core and 10-core of [1,12] with the indicated number of outliers. For a zero-positive-length leaf compute max_{q=a+b,1<=p<=q/2} min_{w in V} min(wp mod q,q-wp mod q)/q. All products in this bank fit exact JS integer arithmetic. This second-place audit does not prove a global inverse theorem; it supplies a quantified finite gap after the first known rigidity threshold. The pair 36 with 20 is a concrete distinct two-killer witness, analogous to the [previous exact Farey defect 3](https://github.com/eliottcassidy2000/each-problem/commit/e7621266173a71e7a0637103e30c7ca706fd6eb3) family, but not the same consecutive core.
