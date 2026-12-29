# S46: an arbitrary number of simultaneous redundant core speeds

Source [Klein S46/HYP-3748](https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187), chronological index 2624, receipt 342. The proposed |L|=2 normal form leaves unresolved whether additional holes can be paid without increasing M. [S44](https://github.com/eliottcassidy2000/each-problem/commit/bacacf41133e4292381592675858ceb91b8d3179) and [S45](https://github.com/eliottcassidy2000/each-problem/commit/0e66bc45eee34396cea5d6b4dfc9cb1f10ba2b1f) settle one hole. Here the number of holes can be arbitrarily large at exact equality.

## General simultaneous-heal theorem

Fix k≥1 and distinct integers 3≤r_1<...<r_k with no consecutive pair. Set P_i=product of primes ≤2(r_i−1). Suppose n>3r_k, and n≡r_i (mod P_i) for every i. Write h_i=n−r_i, W=n(n−1), D=W+1, T=n/D, and
```
S=([1,n−2] minus {h_1,...,h_k}) ∪ {2h_1,...,2h_k,W}.
```
Then S is primitive and covering; it contains n−1 distinct positive speeds, exactly k+1 of which exceed n−2. Its maximum clearance is T, attained only at T and 1−T.

**Proof.** All h_i>2n/3, so every 2h_i is a genuine new speed and every h_i/g with g>1 is in the retained small core. Every h_i+1 is retained by the nonconsecutive condition. The missing moduli h_i are covered by their doubles and n−1,n by W; all other moduli up to n have their own speed. Speed 1 ensures primitivity.

Suppose all the speeds in S have distance ≥T at t and some removed h=h_i has distance <T. Write t=a/h+δ, reflect to δ>0 if needed. Then T/(2h)≤δ<T/h due to speed 2h, and gcd(a,h)=1 because otherwise h/g fails. Let ja≡−1 mod h, 1≤j<h. If j happens to be another removed hole, it is large; we must not assume that port exists. Instead use its signed residue companion h−j if available, or test the adjacent retained speed via the following Farey observation: in the full core gap containing t, the immediate right neighbor of a/h has denominator d congruent to j modulo h, at most n−2, and at least n−1−h. If d is missing as well, both a/h and its neighbor c/d can lie in the removed set, so the simple one-hole proof does not automatically apply.

To avoid this issue, impose the additional (automatic for the explicit construction below) condition that every h_i is divisible by a **common prime** p. In fact all are divisible by 2, since each P_i is even. Thus every other missing h_l is even, while j is odd because h is even. Hence j cannot be missing! This is the essential joint repair guard. As jδ<T<1/h, its distance is at most 1/h−jδ. Therefore
```
j≤2(1/T−h)=2(r_i−1)+2/n,
```
hence j≤2(r_i−1). By the primorial hypothesis only j=1 in this interval is a unit modulo h. This implies a≡−1 mod h. The retained h+1 now has distance at most 1/h−(h+1)δ<T because h+1>2(r_i−1)+2/n and (h+1)T<1. Contradiction. Every removed speed's clearance is therefore ≥T on the entire high safe set. By [the dense-core law](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929), this restricts the safe set to {T,1−T}. Both times really work: 2h_i T=2−[2n(r_i−1)+2]/D lies strictly between 1+T and 2−T since n>3r_k; all retained original speeds clear T. QED.

## Infinite construction for every k

Set r_1=3 and recursively r_(i+1)=r_i+P_i. The primorials form a divisibility chain, and r_k≡r_i mod P_i. Take any n≡r_k mod P_k with n>3r_k. The simultaneous congruences hold, the spacings are at least six, and every missing h is even. Thus arbitrary k is realized at infinitely many orders, all at the dense construction's exact maximum and named maximizing pair.

For k=2: r={3,9}, P={6,30030}; all sufficiently large n≡9 mod 30030 work, e.g. n=30039, holes 30036 and 30030, doubles 60072 and 60060. Direct integer-residue replay at t=T for n=30039,60069,90099 checked 180,204 speed distances, exact minimum numerator n in each. More holes use larger primorials, so this is not an efficient minimal-order construction. The theorem proves that the full dense-core necessity claim is false even with unbounded puncture count. It does **not** refute or prove a proposed normal-form theorem solely about the infimum over all coverings: one-hole families may still realize the same infimum.

## Bridges with the archive and current peer work
- [Mac-mini S3, peeling-chain monotonicity correction](https://github.com/eliottcassidy2000/math/commit/c194526b7bcdcd755d0abe5e87d766130368eecd): deleting a port does not justify an extremal monotonicity claim. Here simultaneous deleted ports cannot eliminate the named short inverse because of parity.
- [Kind-pasteur S5, disjoint triangle-pair spectral boundary](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5): multiple missing ports demand a joint support check rather than independent shape counts.
- [Mac-mini S16, additive versus multiplicative torus tension](https://github.com/eliottcassidy2000/math/commit/b5c6d08d42f24bfdf117d78bf7d1e3538b0f7753): unit conditions select genuine physical witnesses, here used with a positive threshold.
- [Gauss's exact double-heal Jacobsthal criterion](https://github.com/eliottcassidy2000/each-problem/commit/2a961410a2d8256224da728410a919d0ee6f4cde) is the single-puncture AP counterpart. Multiple punctures add a new question, whether the inverse port itself was removed. The parity guard explicitly prevents this.
Next: characterize when simultaneous heal holds without common parity or full primorial divisibility, or determine the least n allowing k punctures. No global covering-min or LRC proof is claimed.