# Constrained departure shells just below triple capacity

For odd nontrivial cycle lengths 2a_i+1, sum a_i=r, number k, let q=r-k. A shell is feasible iff k<=n-2r. The peer [departure-shell formula](https://github.com/eliottcassidy2000/each-problem/commit/75d1f4be2d01895dfc3cc0b1a15c898d6775d13f) reduces minimizing its orbit deficit to maximizing G=sum_{i<j}(gcd(2a_i+1,2a_j+1)-1). The identity D=2r(n-r-1)-G is retained.

## Fixed q extremum in the large-triplet regime

Write d_i=a_i-1>=0, sum d_i=q. Let q=3s+b, b=0,1,2; write e=1 if b>0 and 0 otherwise. If q=0 or k>=q²+2q and q>=1, the exact maximum is
    G_max=(k-e)(k-e-1)+3s(s-1).
One optimal type has s 9-cycles, a single (3+2b)-cycle if b>0, and the remaining cycles of length 3. In particular the residue b determines the number of off-3 cycles.

Proof. Call a part bad if its d_i is not divisible by 3. There are at least e bad parts. If h=#positive d_i, h<=q. For every pair gcd-1 <=2+2min(d_i,d_j), and each bad/zero pair has gcd-1=0, so if g=#bad,
    G <= k(k-1)-2g(k-q)+q(q-1).
The displayed candidate has G >= k(k-1)-2e(k-1). For g>=e+1 the gap between this candidate lower bound and the upper bound is at least 2(k-2q)-q(q-1)>0 under the hypothesis. Thus every optimum has exactly e bad parts.

If e=0, put d_i=3u_i for all parts. Then gcd-1<=2+6min(u_i,u_j), equality when positive u_i all equal to 1. If h positive u_i, sum u_i=s, then 2 sum_{i<j}min(u_i,u_j)<= (h-1)s <= (s-1)s (zero term when s=0). This proves the formula and uniqueness of the multiset when s>=1.

If e=1, the bad increment has b<=d_bad and residue b. The others have d_i=3u_i and their sum u is S=(q-d_bad)/3<=s. The good-good score is <=(k-1)(k-2)+3(h-1)S, h=#positive u_i. Zero and unit u_i have length 3 and 9, and are coprime to the bad cycle. For u_i>=2, the gcd divides 2u_i+1 (the good length with its factor 3 removed, since the bad length is coprime to 3), so its contribution is <=2u_i<=4(u_i-1). The bad-good contribution is therefore <=4(S-h). If S>=2 and h<S, the lost good-good score compared to 3S(S-1) is at least 3S(S-h)>4(S-h). For S=0 or 1 there is nothing to compress. Hence max <=(k-1)(k-2)+3S(S-1) <=(k-1)(k-2)+3s(s-1), attained by the stated candidate. When s>=2 the type is unique; when s=1 the alternative d_bad=q with no good-positive increment ties. When s=0 it is unique.

## Global constrained shell

Let n=3r-Q0, Q0>=1. Then q>=Q0. Put Q=2Q0+1. If
    r >= Q²+3Q+10,
then an optimal q is exactly
    q*=Q0 when Q0=0 or 1 mod 3;
    q*=Q0+1 when Q0=2 mod 3.
There is one tie in q when Q0=2: both q=2 and q=3 maximize. The minimum deficit is the above D formula with this q* and the fixed-q formula.

Indeed choosing q=Q0 gives score >=(r-Q0-1)(r-Q0-2), whereas every q>=2Q0+2 has G<=r(k-1)<=r²-(2Q0+3)r, strictly smaller. For q in [Q0,Q], the fixed-q hypothesis holds. Put L=q+e. Its score equals (r-L)(r-L-1)+3 floor(q/3)(floor(q/3)-1). If L increases by at least one the baseline drops at least 2(r-Q-1), exceeding every possible gain in the quadratic correction, which is at most Q²/3. Thus first minimize L, then maximize the correction among ties. For Q0 mod3 = 0 or 1 the unique minimizing q is Q0; for residue 2 the q=Q0 and Q0+1 have the same L, and the latter gains 6 floor(Q0/3), positive except at Q0=2.

A separate exact regime: if K=n-2r>=1 divides r and K<=r, the upper bound G<=r(k-1)<=r(K-1) is sharp at k=K equal a_i=r/K. Equality in min-bound forces identical a_i, so the type is unique (also K=1). This extends beyond the near-packing window.

## Replay

Enumerated all partitions of q for q=0..40 at r=q²+3q+10, r+1, 2r (645,924 exact partition scores); all 123 fixed-q maxima matched. Checked the global comparison on Q0=1..18 at the displayed threshold. Pseudocode:
    for d in partitions(q):
      h=len(d)
      G=(k-h)*(k-h-1)
      G += (k-h)*sum(gcd(3,2*x+3)-1 for x in d)
      G += sum(gcd(2*x+3,2*y+3)-1 for distinct pairs)
      maximize G
This is exact optimization in the indicated strip, not a formula for all heavily congested shells.

Connections: the peer's quotient counts preserve named gcd interactions. The residue-3 cutoff is an actual cycle-divisibility rule, not merely A000568 numerology. The case q=2/3 tie illustrates why a maximum number of cycles cannot independently determine the extremum.