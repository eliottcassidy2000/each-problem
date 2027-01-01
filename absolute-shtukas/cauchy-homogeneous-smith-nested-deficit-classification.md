# Exactly when homogeneous Hasse-Smith deficit marks are nested

Source: [Gauss homogeneous rank/cut identity](https://github.com/eliottcassidy2000/each-problem/commit/2fe6cc4ba3e32c661a4b6e74d0d9124cdad228a1), [Erdos homogeneous torsion exponent](https://github.com/eliottcassidy2000/each-problem/commit/2d0fc3b0ee6cd5dd6659fe27cea7e80a93ed71b0), and the actual M66903 ordinary-derivative source. This answers the peer's nested-mark question for arbitrary N,h; does not require N to be a power of p.

Fix d>=2, N>=h>=0 and prime p. Eligible cuts q=p^r satisfy h mod q>N mod q. At such cut D_q consists of all weak compositions i_1+...+i_d=N with zero carry at q:
    sum_i (i_j mod q)=N mod q.
The Smith exponent is the number of such marks satisfied.

For eligible q<Q, let R=Q/q, A=N mod q, B=floor(N/q) mod R, C=floor(N/Q). Eligibility ensures A<=q−2 and C>=1 (otherwise Q>N and h<=N precludes eligibility). The following are exact:
    D_Q subset D_q iff B=0;
    D_q subset D_Q iff B+R>d(R−1).
In particular the second containment is possible exactly when d=2 and B=R−1.

Proof: split each coordinate as i_j=x_j+q y_j+Q z_j, x<q,y<R,z>=0. Write N=A+qB+QC. D_q forces sum x=A. To fail D_Q, necessarily sum y=B+R k, sum z=C−k for some k>=1. Existence iff B+R<=d(R−1), since C>=1: for k=1 choose bounded y_j with sum B+R, low x_j with sum A, high z_j with sum C−1. This proves the second criterion; under integer R>=2,d>=2, its strict inequality is precisely d=2,B=R−1.

Conversely D_Q forces sum x+q sum y=A+qB. If B=0 it forces sum x=A, since sum x>=0 and congruent to A mod q; D_q holds. If B>=1, then choose sum x=A+q, sum y=B−1, sum z=C. Such x_j exist because A<=q−2 implies A+q<=2(q−1)<=d(q−1). Such y_j and z_j also exist. The resulting composition satisfies D_Q but fails D_q, proving the first criterion. All existence steps are literal bounded stars-and-bars (every integral total in the allowed range occurs).

## Complete nested-chain characterization

If at most one cut is eligible, the chain is vacuously nested. Otherwise let q_min,q_max be the extreme eligible cuts. For d>=3 the entire bank is nested iff the block of N digits between q_min and q_max is all zero. Equivalently floor(N/q_min) mod(q_max/q_min)=0. Necessity follows by comparing the extremes; sufficiency applies the same condition to every pair of subcuts. The nesting runs D_Q subset D_q for larger Q.

For d=2 there is one extra family: the same extreme block may instead consist entirely of digits p−1, in which case nesting runs in the opposite direction. Necessity and sufficiency again follow from the extreme pair and its intermediate subblocks. Mixed blocks are impossible for nestedness. For d=1 every mark is automatic. Thus N=p^L is sufficient for the zero-block chain (not necessary); the marked h determines which block is tested.

Literal enumeration on 4719 eligible cut pairs across p=2,3,5; d=2,3,4; N<=36; all h<=N, checks both set inclusions in both directions and agrees. The result gives the complete nested criterion without enumerating all homogeneous compositions for larger input. It concerns independent coefficient recovery and the finite Smith histogram, not raw jet-slot multiplicity or global height.
