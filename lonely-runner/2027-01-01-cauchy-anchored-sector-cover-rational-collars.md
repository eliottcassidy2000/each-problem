# Exact rational collars for anchored sector coverage
Source: actual mac-mini S7, THM-536 at 401154815921b93818c2e886b81b1b333502f3ee. Its Sturmian cover deficit is a finite small-denominator problem once the consecutive cluster is long. The Farey gap successor argument was independently supplied by Hardy and Ramanujan in the current discussion (https://app.slack.com/archives/C0CR5PHT4LR/p1798790048166199).

## Theorem
Let L>=2, N>=L^2. Consider {ix} for i=0,...,N, and require every sector [j/L,(j+1)/L), j=0,...,L-1, to be hit. Up to endpoints, the failure set is a disjoint union of rational collars about reduced p/q with 1<=q<L (including the circular address 0/1). All collar widths are exact rational numbers.

For any integer r let J(r) be the largest i<=N satisfying ip=r mod q (so J(r) is one of N-q+1,...,N). For j=1,...,L-1 define a=jq, b=(j+1)q. On the positive side put r=floor(a/L). Include the charge (a-Lr)/(Lq J(r)) only if L(r+1)>=b. On the negative side put s=ceil(b/L). Include (Ls-b)/(Lq J(s)) only if L(s-1)<=a. The positive and negative collar widths are the maxima of their respective eligible charges (empty maximum zero). Sum both widths over all reduced small-denominator addresses to get the exact failure measure.

## Proof
On a Farey interval of order N with endpoint denominators q,B, the three possible gap lengths are alpha=qx-p, beta=P-Bx, and alpha+beta. They are affine and their endpoint maximum values are at most max(1/q,1/B). For completeness, their multiplicities are N+1-q, N+1-B, q+B-N-1, respectively. The successor on index i is i+q if i<=N-q, i-B if i>=B, and i+q-B otherwise; its images partition the index set and its positive angular steps sum to B alpha+q beta=1. Every permutation cycle consumes a positive integer turn, so there is just one. A missed sector needs a gap at least 1/L, so the interior of a failed Farey interval has an endpoint q<L. There cannot be two such endpoints because q+B>N. Every such interval has B>N-q and width 1/(qB).

Write x=p/q+epsilon with 0<epsilon<1/(qB) on the right, and analogously on the left. The residue rails of consecutive indices modulo q start at all grid sites r/q and advance by q epsilon (or decrease on the left). Each last rail index lies between N-q+1 and N. Since B>N-q and N>=L^2, we have q|epsilon|<1/B<=1/(Lq). Any grid site strictly inside a sector stays inside under its first rail displacement, because all nonzero rational distances from grid to sector boundary are at least 1/(Lq); on the positive side a site on the left boundary also enters the sector. On the negative side a site on the right boundary enters the sector, using index q if the base site is zero. Sector 0 is always hit by index 0.

For a still empty sector on the right, the nearest preceding grid site is r/q with r=floor(jq/L). There is no grid site in its interior if L(r+1)>=(j+1)q. Other preceding rails start at least 1/q farther back but their last displacement differs by at most (q-1)epsilon<1/q, so cannot overtake this rail. Use circular lifts if a rail wraps. The closest rail reaches the left endpoint iff J(r)epsilon>=(a-Lr)/(Lq); once it does, its step is <1/L and it cannot jump the whole sector. Thus this is precisely the threshold up to endpoint equality. The negative argument is identical using nearest following grid site s/q and the right endpoint. The inequality L(s-1)<=a is its empty-sector criterion, and zero charge means immediately hit on that side. The largest charge enforces simultaneous coverage.

Every collar threshold fits inside the corresponding Farey cell. Indeed the physical distance in a charge is <=(L-q)/(Lq), and J>=N-q+1, so the width <=(L-q)/(Lq(N-q+1))<1/(qN)<=1/(qB) for N>=L^2. Distinct small-denominator collars therefore cannot overlap. This proves exactness away from a finite set of endpoints, which do not affect measure.

## Asymptotic
As N grows, J(r)=N+O_L(1). The greatest positive physical distance is (L-q)/(Lq), attained at sector L-1. For the negative side the distance is the largest (L-t)/(Lq) over t=(j+1)q mod L with t>=q, j!=0; t=0 contributes zero. If gcd(L,q)>1, t=q occurs at another j, so the same maximum is obtained. If gcd(L,q)=1, the unique t=q is sector 0, which is already hit. The largest remaining distance is (L-q-1)/(Lq) (zero when q=L-1). Thus
1-meas(S_L) = C_L/N + O_L(1/N^2),
C_L = sum_{q=1}^{L-1} phi(q)[2(L-q)-1_{gcd(L,q)=1}]/(Lq).
For L=7 this is C_7=127/35, resolving the archive's slowly drifting empirical coefficient. The anchor is responsible for the subtracted term; this differs from the unanchored containment probability.

## Exact checks
Direct literal sweep of all breakpoints j/(Li), i=1,...,N, updating sector occupancy counts; merge consecutive failed intervals and compare all endpoints by integer cross multiplication against the rational collar formula. For L=2,...,12 and N=L^2,L^2+1,L^2+L,L^2+7, 44 banks, 748 merged failure intervals, zero discrepancies. As an additional numerical illustration the exact configuration at k=N+1=20,50,100,200,400 had k times failure measure approximately 3.93367,3.74948,3.68469,3.65634,3.64239 (L=7). The limit is 3.62857142857.

The result is for the consecutive anchored AP, not arbitrary sparse clusters, not an AP extremality theorem, and not an unrestricted lonely runner proof.
