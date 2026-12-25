# One-feedback collisions after quotienting reflection

Let B(0)=1, B(2u+1)=B(u), B(2u)=B(u)+u+(u mod 2), and F(n)=B(2n). The one-feedback coefficient is (F(n)-1)/2. Reflect the word of 2n by reversing and complementing its bits (it begins in 1 and ends in 0); its reflection represents twice the reflected address.

If F(n)=F(n+d), d>0, and this is not a reflected pair, then n<=128d². The exponent is attained at every d=2^t: F(4d²)=F(4d²+d), with distinct reflected orbits. At every d=3·2^t, on the other hand, all collisions are reflected pairs.

## Proof

From the [suffix peel](https://github.com/eliottcassidy2000/math/commit/1c6c6fc37a034dd18383234a3e1d31688f7cce5d), B(2^j u+r)=B(u)+a_r u+b_r+J_r(u mod 2), where a_r is the reversed complement of r in j bits, b_r=B(r)-1<=2^j+j, and J_r=1-[r>=2^(j-1)].

Set j=max(1,ceil(log2 d)), Q=2^j, and let k-1 be the highest bit where the addresses differ. If k<=j+1, peel k bits. Their common high quotient solves a linear equation with a nonzero integer coefficient, up to a parity correction, and constant bounded by 2·2^k+d+3. Hence n<=2^k(2·2^k+d+4)<=128d².

If K=k-j>=2, the j-bit low suffixes are r=Q-a, s=d-a for 1<=a<=d. The high parts are V-1 and V, with V=2^(K-1)(2u+1) even, u the common high quotient at k bits. Removing the runs of zeros and ones gives B(V)-B(V-1)=V-3u-(u mod2). Therefore
    F(n+d)-F(n)=M V-3u-(u mod2)+C,
    M=1+a_s-a_r,
    C=d+(s mod2)-(r mod2)+a_r+b_s-b_r-J_r.
Here |C|<=4Q+2. If M is nonzero, its sign and 2^K>=4 force 2^K u+2^(K-1)<=4(|C|+1); hence n<=16Q²+12Q<=128d². If M=0, the ordinary reversed suffixes differ by +1. If this increment carries through t' terminal ones, undoing reversal changes the ordinary suffix by 3·2^(j-t'-1)-2^j, by summing the flipped bit powers. Since s-r=d-Q, necessarily d=3·2^t.

For this exceptional displacement, write n=2^t v+w, 0<=w<2^t, and z the reversed complement of w in t bits. For t>=1, equality reduces to B(v+3)-B(v)+3(2^t+z)+(z mod2)(-1)^v=0. For t=0 replace the last term by (-1)^v from the parity in F. Let delta(a)=B(a+1)-B(a). The recursion gives delta(2b)=-b-(b mod2) and delta(2b+1)=delta(b)+b+1+((b+1) mod2), so delta(a)>=-a/2-1. For v=4a+1 and 4a+3 the B difference is respectively delta(a)+2a+4-2(a mod2) and delta(a)+2a+4, both positive; neither can collide.

Put b0=2^t+z (b0=1 when t=0). For v=4a equality is 3a+(a mod2)=3b0+(b0 mod2), so a=b0. For v=4a+2 equality is a+(a mod2)-delta(a)=3b0+(b0 mod2). The left side is invariant under removing a trailing binary 1, and on a=2b equals 3b+(b mod2). Thus a consists of the binary word for 2b0 followed by j0>=0 ones. In the first case the words for 2n and 2(n+d) are 1 z 00 w 0 and 1 z 11 w 0, with z,w of length t. In the second they are 1 z 0 1^j0 10 w 0 and 1 z 1 0^j0 01 w 0. Each pair is related by reversed complement.

For d=2^t with t>=1, the even recurrence gives B(4d²+d)-B(4d²)=-d; since parities agree this proves the collision. At t=0 use F(4)=F(5). Reflection of the power-of-two address n=4d² is 2n-1, not n+d.

## Controls and consequence

The exact census of n,n+d<2^20 and d<=256 yielded 2229 nonreflected pairs, none with d=3·2^t. The largest observed n/d² was four; this does not prove a sharp constant. The reflected-quotient short-displacement count for d<=W stabilizes once the height cutoff exceeds 128W²+W. Applying the earlier per-bit bound only up to that cutoff improves the cumulative bound to O(W² log(W+1)) uniformly in final height. Long-range factorial moments and the image density are still open.

Three archive crosswalks: [capped-envelope finite band](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11423-L11429), [additive antipodal shells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56855-L56861), and [cellwise drift versus aggregate error](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29982-L29988). Atlas A09.
