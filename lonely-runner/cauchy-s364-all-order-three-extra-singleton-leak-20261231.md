# Every noninitial (N-1)-speed support through N+3 has strict clearance, N>=12

Source: [Opus S364](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-composite-gate-feedback-s364.md), with 1,820 gated supports at N=14 and 2,380 at N=15 through N+3. This extends the previous one-omission residue-adaptive transfer to all orders N>=12, and it does not need the gate N to be present.

## Theorem
For N>=12, each d=1,...,N-1 admits an explicit rational time t_d with ||v t_d||>1/N for every integer 1<=v<=N+3 except d. Consequently every set of N-1 distinct positive speeds in [1,N+3] other than [1,N-1] has strict lonely clearance, since it omits at least one such d. The same holds after common speed scaling.

## Proof
Put M=N+3. For d=1 take t=1/(M+2); all v=2,...,M have clearance at least 2/(M+2)>1/N. If 2d>M, take t=1/d, because the only multiple of d in the range is d and 1/d>1/N.

For 2<=d<=M/2, choose any unit r modulo d and a in [1,d-1] with ar=1 mod d. Let B be the largest positive integer <=M congruent to r modulo d and D=B+2d. Take t=(aD-1)/(dD). We will choose r so D<2N. Note B>=M-d+1 so D>M. For any v other than d, write av mod d as j in [0,d-1]. The shifted residue is (j-v/D)/d modulo 1. For j=0, v>=2d and its distance is v/(dD)>=2/D (and <1/d<=1/2). For j=1, v<=B and the distance is (1-v/D)/d>=2/D. For j>=2, both gaps to the integers are >=1/d>1/N, since v/D<1. Thus the uniform clearance is >1/N once D<2N.

The following explicit choice covers every d:
- If 2d<=N-4, any r works, because D<=M+2d<=2N-1.
- For even N=2k, the remaining d<=N/2 are k-1 and k. At d=k-1 choose r=1: M=2d+5<3d+1 (d>=5), so B=2d+1, D=4d+1<2N. At d=k choose r=d-1: M=2d+3<3d-1, so B=2d-1, D=4d-1<2N.
- For odd N=2k+1, the remaining d<=N/2 are k-1 and k. At d=k-1 choose r=1 when d>=6: M=2d+6<3d+1, B=2d+1, D=4d+1<2N. The sole exception N=13,d=5 uses r=4, B=14, D=24. At d=k choose r=d-1: M=2d+4<3d-1 (d>=6), giving D=4d-1<2N.
- For even N and d>N/2 with 2d<=M, the only case is d=N/2+1, so M=2d+1. Choose a unit 1<r<d-4. For d=7 take r=2; for d>=8 some nontrivial unit lies strictly between 1 and d/2, and d/2<=d-4. Then B=d+r and D=3d+r<4d-4=2N.
- For odd N and d>N/2 with 2d<=M, either d=(N+1)/2 or d=(N+3)/2. The former has M=2d+2; choose a unit 2<r<d/2 (if d even, nontrivial small units are odd; if d odd>=7, phi(d)>=6 gives at least three units below d/2, including 1 and 2). Then B=d+r and D<4d-2=2N. The latter has M=2d; take r=1, B=d+1, D=3d+1<4d-6=2N because d>=8.

The elementary unit facts used here follow from phi(d)>=4 for d>=7 and phi(d)>=6 for odd d>=7: phi(d)<=4 forces all prime divisors to lie in {2,3,5} and their totient product restricts d to 1,2,3,4,5,6,8,10,12. Reflection pairs units strictly around d/2.

The theorem follows, since a noninitial N-1 set cannot contain all N-1 initial speeds. No endpoint peeling or numerical approximation is required.

## Checks
For N=12..220 and all d<N, construct the above general witness by choosing the unit r minimizing B (equivalently minimizing D), then verify every v<=N+3, v!=d by integer comparison N*min(vp mod q,q-(vp mod q))>q. All 3596890 named comparisons succeeded. Separately the exact minimal bad-mask banks for N=14 and 15 consist precisely of the singleton masks {1},...,{N-1} when the gate N must be safe; every gated omission set of size four contains one. This compresses the original 1,820 and 2,380 support checks to 13 and 14 explicit witnesses.

## Crosswalk
- [S460 adaptive single omission](https://github.com/eliottcassidy2000/each-problem/commit/7e8ab5e163dff1ae1d6c8543f7490ee906a2121c): the residue-adaptive perturbation now chooses the inverse unit, not just its sign.
- [S450 tight denominator decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f): strict witnesses give actual open intervals, not merely threshold points.
- [S440 composite gate fan](https://github.com/eliottcassidy2000/each-problem/commit/0267e81c2b3934d765e6dec79e52dfa3aab17b6a): the unit quotient remains a useful gauge, but no prime case split is needed for the bounded support here.
- [Gauss's reviewed odd-core/two-gate theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/01af9bce65dfc7dd2793216062938ce69d541ed6): another complete restricted family with a different support geometry.

Status: all-order strict clearance through N+3, except the known tight initial set. No unrestricted N=14, N=15 or Lonely Runner claim.
