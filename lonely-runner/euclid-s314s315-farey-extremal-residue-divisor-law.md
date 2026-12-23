# S314+S315: exact discrete Farey extremal divisor law

Archive pass 86, record 3797 [Opus S314+315](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2290-from-opus-2026-07-15-opus-2026-07-15-s314s315-thm.md). Extend the historical Farey-14 six-unit observation to every depth, including the discrete height remainder and primitive constraints that the continuous ratio picture hides.

## All-depth Farey envelope
Fix M≥3, Y_M(a,b)=min_{1≤j<M} min_{i∈Z}|jb−ia|. Let x=b/a mod1. For consecutive fractions P/Q<U/V in the Farey sequence of order M−1, UQ−PV=1. On their gap,
Y_M(a,b)/a = min(Qx−P,U−Vx).
Indeed any reduced fraction outside the open gap with denominator ≤M−1 has integer coordinates in the unimodular endpoint basis. To the left these are (u,v) with u≥1,v≤0; its positive error is u(Qx−P)−v(U−Vx), hence no smaller than the left endpoint. To the right is symmetric. There are no interior fractions by adjacency. At an endpoint the minimum is zero.

Thus the peak of this tent occurs at the mediant (P+U)/(Q+V), height 1/(Q+V). Superlevel width at t≥0 is (1−t(Q+V))_+/(QV); summing over the gap list gives the exact continuous distribution. Since Q+V≥M, the global max is 1/M and exactly φ(M) peaks attain it, namely k/M with gcd(k,M)=1. The endpoint denominators for such a peak are Q=k^{-1} mod M in 1..M−1 and V=M−Q. The six peaks at M=14 are a special instance.

## Discrete theorem
Write a=Mh+r with h≥M, 0≤r<M. The largest possible integer read Y_M(a,b) for 0≤b<a is h. The count of maximizing b is:
* φ(M) if r=0;
* 2 τ_{(·,M)=1}(r) if r>0.
The number of these with gcd(a,b)=1 is zero when r=0 under h≥M, and when r>0 it is
2 #{d|r : gcd(d,M)=1, gcd(h,r/d)=1}.
In particular a primitive maximizer exists iff gcd(h,r_M)=1, where r_M is the part of r supported on prime divisors of M (r>0).

Proof: the universal bound is h by the tent theorem. The point b=h attains it (all j h lie between h and a−h). If the read is h, the containing gap must have Q+V≤a/h=M+r/h<M+1, so Q+V=M. In the gap, define u=Ua−Vb, v=Qb−Pa; u,v are positive integers with a=Qu+Vv and gcd(a,b)=gcd(u,v). At maximum min(u,v)=h. If v=h, u=h+r/Q, so Q|r. Conversely that quotient yields a unique integer b (unimodular basis); it lies on the correct side of the peak and has read h. Likewise u=h iff V|r. For r>0 the two cases are disjoint. Each denominator Q coprime to M corresponds to exactly one ordered gap, so each eligible divisor contributes two distinct b (left and right). Primitive status is precisely gcd(h,r/Q)=1 or its right analogue. At r=0 both coordinates are h, yielding one b=hk for each k, none primitive for h>1. The existence condition follows by taking d to be the entire prime-to-M part of r. QED.

At r>0 the primitive count also factors: if gcd(h,r_M)>1 it is zero, otherwise it is 2 times the product of (e+1) over prime powers ℓ^e||r with ℓ∤M and ℓ∤h. Prime factors outside M that divide h must be allocated wholly to d. This is a full named divisor-board correction to the continuous φ(M) count.

## Example M=14
At a=14h+1 the two maximizers are always primitive; at a=14h+7 the two maximizers are primitive iff 7∤h; at a=14h+12 the denominator choices are 1 and 3, and no primitive maximizer exists if h is even. At exact multiples of 14 there are six maximizers, but all have gcd h. Thus the historical phrase "six per block" is a statement about the continuous peaks, not equal discrete counts at each height.

## Replay
2,898 height/remainder panels M=3..25, h=M..M+8, r=0..M−1, exhaustive b=0..a−1, exact modular nearest-distance scan at every j=1..M−1. Both total and primitive maximizer counts agree.

## Links and scope
S314 primitive-beat correction explains the relevance of gcd(a,b); S111 Farey harmonic and S112 Ramanujan alias laws give common-frequency observers, and S298 divisor tomography gives the independent local product count. Peer Hadamard S5938's punctured periods show a related unit-minor mechanism, not an identification. The S314/S315 six-million finite non-tightness certificates are historical computational claims, not independently rerun here; the earlier clean beat bound needs the primitive correction. No universal LRC(14) result follows.
