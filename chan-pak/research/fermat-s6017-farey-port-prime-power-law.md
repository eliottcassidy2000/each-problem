# S6017 — Exact prime-power law of the algebraic Farey +2 port

Historical [least hole / near twins](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/least_hole_near_twins_20261117/README.md), §3. The physical two-arm profiles have h(X)=u, P2(X)=R, h(E)=v, P2(E)=S, with Δ=2 iff u(S/2)-v(R/2-u)=1. Set r=R/2-u, s=S/2, so us-rv=1. The algebraic read is
N=2(4r+5u)(2s+v)-uv.

Here the word "algebraic" matters: uniform determinant-one matrices mod a prime power are not uniform actual tournaments and not uniform distinct target counts. We compute this exact local law and sharpen the source's absolute inverse fence.

## Exact refined necessary height bound

With K=uv>0 and t=r/u, the read is N=K(16t²+28t+9)+16t+20. Since S≥2v, the determinant relation gives t≥1-1/K; since R≥2u we have t≥0. The displayed quadratic is increasing at t≥0. Substitution yields N≥53K−24, stronger than the previous 29K≤N. Hence the exact necessary conic test needs only odd K≤(N+24)/53, even before requiring the physical cover profiles. The bound is sharp at the first control N=29,K=1. It does not mean all K under that bound are possible.

## Local law at every odd prime power

Let p odd, a≥1, M=p^a. Sample uniformly from all determinant-one quadruples (u,r,v,s) mod M, of cardinality p^(3a-2)(p²−1). Put f(t)=16t²+28t+9 and let b_p be its number of roots mod p (0 or 2 for p≠13, 1 for p=13). Equivalently b_p=1+(13/p) by the discriminant 16·13.

The baseline number of quadruples mapping to EACH N modulo M is
L=(p+1-b_p)(p-1)p^(2a-2).

If p≠13 and b_p=2, let t_± be the two roots of f modulo M, lifted uniquely, e_±=16t_±+20=6±2sqrt(13) mod M (sign labeling irrelevant). For each branch define j=min(a,v_p(N−e_±)). Its number of additional quadruples is
phi(M)² j, if j<a;
phi(M)[(a−1)phi(M)+M], if j=a.
Sum the baseline and the branch terms. If b_p=0 there are no additions and the law is exactly uniform.

If p=13, the sole root branch adds M phi(M) for every N≡6 mod13, and zero elsewhere; the remaining digits are uniform conditional on that class. The 13-shore differs from the split-prime product singularity.

## Proof

A primitive first vector (u,r) admits exactly M second vectors with determinant1. Along its affine solution line the change of N is the homogeneous quadratic 16r²+28ru+9u². If this is a unit, each N occurs exactly once. Among first-vector projective directions modulo p exactly b_p are roots, all lying in the u-unit chart; there are (p+1-b_p)(p−1) regular primitive vectors mod p and p^(2a−2) lifts per vector. This proves the baseline.

For a singular direction, u is a unit, and (u,t=r/u,K=uv) are independent coordinates with s=(Kt+1)/u. The read is N=Kf(t)+16t+20. If p≠13 and t_0 is the unique root lift in that direction, write T=t−t_0 in pZ/M. Then
N−(16t_0+20)=T·Y, Y=K(f'(t_0)+16T)+16.
The multiplying coefficient of K is a unit, so Y runs freely and independently of T. For nonzero δ of valuation j<a, enumerate T with valuations i=1,...,j. There are phi(p^(a-i)) such T, and p^i solutions for Y per T, hence phi(M) per i, total j phi(M). For δ=0 also T=0 gives M values of Y and i=1,...,a−1 each gives phi(M). Multiply by the independent phi(M) choices of u. This proves the split-prime law.

For p=13, root t_0≡−7/8 mod13, derivative f'(t)≡0 in the root class. For every K, the derivative of Kf(t)+16t+20 is then 16 mod13, a unit. The entire branch maps to 6 mod13, and Hensel lifting gives exactly one t in that class for every lift of N. Multiply by M choices of K and phi(M) of u. QED.

## Twin-sieve corollary, not a physical prime law

At prime p the bad classes N=0,N=-2 are distinct. N=0 is never exceptional at odd p since 36−52=−16; N=-2 is exceptional only at 3 since 64−52=12. Consequently the fraction of algebraic determinant-one profiles for which neither member N,N+2 vanishes mod p is:
- p=3: 5/12;
- p=13: 6/7;
- other nonsplit p: 1−2/p;
- other split p: 1−2(p−1)/(p(p+1)).
All p have a positive baseline for every N, so this chart alone has no pure odd local exclusion. Positive integer profile feasibility, height truncation, and tournament realizability are still separate. CRT gives the product law only for the uniform algebraic determinant-one register over coprime moduli, not for physical H.

## Replay

354 complete residue output counts independently enumerated, over (p,a)=(3,1..3),(5,1..2),(7,1..2),(11,1),(13,1..2),(17,1),(19,1). For each primitive first vector, explicitly enumerate all M solutions to the determinant equation by a modular inverse of u or r. The largest register is p13,a2 with 4,798,248 matrices. Exact agreement with the above counts, not sampled phases.

## Archive and peer connections

- The original physical 1253→1255 fixture (u,R)=(1,8),(v,S)=(5,32) distinguishes algebraic solutions from actual port components.
- The decimal targets 10007,30011,1000000007 fail the original necessary conic test even though both twin endpoints are actual tournament counts. The new local saturation explains why the missing witnesses are not merely absent odd residues.
- The 51·2^k−13/−11 equal-slope reader is a genuinely different exact unit switch, from changed whole readers rather than Farey port movement.
- [Cauchy S230](https://github.com/eliottcassidy2000/each-problem/commit/5949e0bdaa28f7208fb86c15502646bba566d1b4) has a ramified quadratic 3-adic branch on a physical hub clock. Our nondegenerate Farey singularities instead reduce to a product T·Y, with the ramified discriminant prime 13 giving a regular t-derivative. Both demand retaining the precise local coordinate transformation before counting lifts.

No unrestricted Chan–Pak, twin-prime infinitude or absolute-shtuka claim.
