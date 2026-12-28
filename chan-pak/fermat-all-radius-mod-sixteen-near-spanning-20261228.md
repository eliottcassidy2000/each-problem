# All-radius mod sixteen: near-spanning cycle register

For n>=4, M=binom(n,2), let H be the Hamilton path count, c_l the directed simple cycle count (zero for even l). Set J=4c_n+8c_(n-1), B=8[n=2 mod 4], D=-2nH+J. Then **every** radius sum is
```
sum_(|S|=j) H(T^S) = binom(M,j) H + binom(M-2,j-1) D
  + B (binom(M-2,j-2)+binom(M-4,j-4)) mod 16.
```
Use zero outside binomial range. This extends the [integer cut law](https://github.com/eliottcassidy2000/each-problem/commit/d3bcec24758ec14f41589795810326aea8e228b6); no absolute Chan–Pak realization. It is the near-spanning cycles, not a generic unmarked low-degree polynomial, that control the new register.

Proof. In that law let D_r be the sum of r-fold named flip differences, P_j unordered j-path covers. Contract each disjoint odd-cycle packing F (with k cycles, total L sites) in the odd-cycle expansion of every path-cover block. Then exactly
```
P_j = sum_F 2^k S(n-L+k,j)
```
where S is Stirling of the second kind. This is literal: each contracted cycle belongs to one partition block, and every chosen cycle order was already counted in F. Put m=n-L+k. H=sum_F 2^k, m has parity n, and m>=k. Define J'=sum_F 2^(k+m). Since n>=4 the empty packing vanishes modulo16; all k>=2 vanish (k+m>=4). A single cycle yields exponent n-l+2, so J'=J mod16. As S(m,2)=2^(m-1)-1 and S(m,1)=1, the cut formula gives D_1=-2nH+J'.

For r=2, D_2=6P3-4(n-2)P2+4 binom(n-1,2)H. The identity 6 S(m,3)=3^m-3*2^m+3 applies to every m>=1. Since m≡n mod2, 3^m≡3^n mod8; after multiplication by 2^k, nonempty terms agree mod16, and the empty term agrees exactly. Thus
```
D_2 ≡ [3^n+3+2(n-2)(n+1)]H -(2n-1)J (mod16).
D_1+D_2 ≡ [3^n-1+2n²-4n]H-2(n-1)J ≡ B.
```
The last J term vanishes because when n is odd n-1 even, and when n is even J multiple8; inspect n modulo8 and use H odd.

For r=3 the cut law gives D_3≡8P4+4(n-3)P3+8 binom(n-2,2)P2+8 binom(n-1,3)H. P4,P2,H reduce to Stirling numbers mod2. P3 modulo4 differs from S(n,3) by a sum of 2 S(n-l+1,3) over single odd cycles. For n even these are even (including S(2,3)=0); for n odd n-3 is even. Thus these corrections vanish in D3 mod16. For n>=4, S(n,3)≡2 if n even and 1 if odd modulo4 (use 6S=3^n-3*2^n+3), S(n,4)≡[n even] mod2, S(n,2)≡1. The binomials cancel on each parity: even n the two binomial parities agree; odd n binom(n-1,3)=0 mod2 and binom(n-2,2)≡(n-3)/2. Hence D3=0 mod16.

For r=4, D4≡8(P5+binom(n-3,2)P3). The Stirling parity recurrence gives S(n,5)≡binom(n-3,2) and S(n,3)≡[n odd] for n>=4 (initial n=4, then alternate S(n,4)). Consequently D4=B. For r>=5 the factorial valuation cutoff makes every term divisible16. Insert D1,D2,D4 in the radius identity and use Pascal. For n=3 the empty-pack term must instead be retained; this note intentionally starts at n=4.

Independent exact replay: all 33,856 labeled boards n=4,5,6. Hamilton counts by subset endpoint DP; named c_n or c_(n-1) by anchored simple cycle enumeration; apply simultaneous edge-polynomial convolution (p,q)->(p+y(q-p),q+y(p-q)) on the entire labeled cube, compare every coefficient mod16. All pass. At n=4 even the first correction can switch between 0 and 8; at n=6 the new universal fourth-cut term is 8. Peer comparison: [strong mirror-fixed packing lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798451802543359) retains individual fixed packings, while this full radius aggregate can forget nearly all of them; [named simple-even-path Fourier formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798451996697169) also contracts literal selected path blocks, but in a vertex-switch rather than arc-flip cube. The next precision is modulo32, where cuts 5 and 6 can survive and packings of two near-spanning cycles appear.