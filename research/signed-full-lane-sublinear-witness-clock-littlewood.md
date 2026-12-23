# Sublinear signed-response witness length in every full lane

Recovering [Opus S80 THM-4882](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb) and HYP-9475(C). The inherited clock may use O(|target|) periods. We improve to **O_{a,b}(sqrt(1+|r|)) literal vertices** for every fixed interior odd-denominator slope and permissible signed target. By fixed suffix transport this also applies to the unique full lane at even denominator. The logarithmic target remains open inside full lanes. No prescribed positive Hamilton count follows.

Use f(v)=g(v+1), with binary recurrence f(2v+1)=f(v), f(2v)=f(v)+v+(v mod2), f(0)=1. Strong inputs are positive even v (n=v+1 odd>=3). For reduced slope 1/2<a/b<1, b odd, write F(v)=a(v+1)−bf(v). It has parity a−b. By [KPS S12 Lemma 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_response_2adic_structure_20261105/PROOF.md), there is a constant word W of length k=ord_b(2), ending 0, with F(v.W)=F(v)−K for all strong v, K positive even. We seek a seed congruent to r mod K with surplus O(sqrt(|r|)).

## 1. Fixed-length residue steering from any prefix

The loop comes from [S197 JOINT_MODULAR_GADGET](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/modular-gadget-universality/PROOF.md). Extend it to arbitrary prefixes, with an EXACT middle length depending only on M=K.

Let M=2^s q, q odd, d=ceil(log2 M). Append d bits representing −2^d v mod M to reset initial v mod M to zero; f remains odd. The archived loop A=1^h 0^s, h>=2 with 2^h=1 mod q, returns v mod M to zero and increments f by Δ with gcd(Δ,M)=2. Choose j∈[0,M/2−1] loops to set the desired f after appending a d-bit word for the desired v residue. Pad with zeros just AFTER resetting v to zero, where zeros change neither residue. Thus the segment has EXACT length L=2d+(M/2−1)|A| for every starting residue pair and target pair with f odd.

If a trailing word of length l ending0 is fixed, v_final=2^l v_middle+R0, f_final=f_middle+an even increment determined by v_middle. Choose middle v so a v_final+a≡r mod d0=gcd(b,M). This is possible because d0 odd and a,2^l invertible modulo d0. Then b f_final≡a(v_final+1)−r mod M has an odd solution: the right side is divisible by d0, and odd because v_final even and r≡a−b. Subtract the even suffix increment to obtain the desired odd f_middle. The fixed middle steering therefore enforces F≡r for any high prefix and fixed low suffix ending0.

## 2. Approximation by the two ends, then the exact clock

Let R=1+|r|. Use a prefix of length l equal to 10^(l−1), a middle of length L and suffix length l. Then v lies in [V,V+2^(l+L)), V=2^(2l+L−1). Choose l minimal above a fixed slope-dependent lower bound with V>=C R for a sufficiently large C. Thus V=Θ_{a,b}(R), 2^l=Θ_{a,b}(sqrt R).

For z(v)=sum (1−b_j)2^(-j−1) with b_j bits from low end (zero above top), recurrence unrolling gives f(v)=v z(v)+O(log(2v)) uniformly. Fixing the suffix sets the first l bits of z(v). For any chosen z_* in a compact subinterval of (1/2,1), choose a suffix ending0 so |z(v)−z_*|<=2^-l for EVERY middle continuation. Consequently

    |F(v) − V(a−b z_*)| <= C1 (sqrt R + log(2R)).

This follows from |v−V|<2^(l+L), |z−z_*|<=2^-l, and the approximation to f.

Pick z_* by V(a−b z_*)=r+2C2 sqrt R, with C2 sufficiently large. Since a/b is strictly interior, V>=C R and sqrt R/V→0, z_* stays in the required interval for all large R. The finitely many smaller R may use the old complete-lane proof with constants enlarged. Choose that low suffix and use section 1 to splice a middle enforcing F≡r mod K. Since C2 sqrt R dominates the uniform error, the positive even seed satisfies

    r<=F(v)<=r+O_{a,b}(sqrt R), F(v)≡r mod K.

Its bit length is O(log R). Append W exactly (F(v)−r)/K=O_{a,b}(sqrt R) times. Literal source size is O(log R+k sqrt R)=O_{a,b}(sqrt R), proving the sublinear bound for either target parity and both signs. There is no need for two coprime clocks.

For even denominators with nontrivial odd part, THM-4883 T2 supplies a fixed tail transporting the unique full class from an odd-denominator interior slope by affine scaling and translation. Append to the compact strong head, preserving the asymptotic bound. Outside full lanes the preceding KPS S12 normal-form pass proves logarithmic size. No compact full-lane O(log R) bound yet.

## 3. Controls and scope

42 exact BigInt seeds at slopes 2/3,3/5,4/7,5/7,7/9,6/11, targets of both signs and up to 10^6. Verified parity, seed surplus interval, target residue, and exact one-period drop on each actual seed. Repetition counts retained symbolically and NOT all final witnesses expanded, since constants are large: middle bound 66 bits at 6/11, two bits for 2/3. The bound is asymptotically sublinear for each FIXED slope, not a practical pointwise runtime guarantee nor uniform in denominators.

S197 modular gadget, S199 maximal clock fibers, S200 carried signed response, S201 high/low height read, and S78 local series meet at the literal two-ended splice. Low word picks slope, high word fixes magnitude, bounded middle independently fixes residue. Peer S6024's fixed-time phase warning matters: zeros are legal padding only after an actual modular reset. No positive-count or Chan–Pak conclusion.
