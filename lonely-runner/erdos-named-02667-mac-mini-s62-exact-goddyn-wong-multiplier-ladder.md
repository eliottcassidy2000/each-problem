# S62: exact all-multiplier Goddyn-Wong ladder and optimal covering patch

Source [mac-mini S62](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba) confirms the b=2 family up to n=26 and a finite single-swap census. The following gives the exact maximum of every replacement of the penultimate AP speed, at arbitrary height, including all larger tight multipliers.

## Formula

Let k>=3, n=k+2 and

    S(k,w)={1,2,...,k-1,k+1,w}, w>=k+2.
    j(k)=min{j>=2:gcd(j,k)=1}.

Then

    M(S(k,w))=1/k                           if k does not divide w;
    M(S(k,bk))=max(1/(k+2), b/(bk+j(k)))      if b>=2.

The least unit j(k) is the least prime not dividing k; it lies between 2 and k-1.

### Proof

The AP [1,k-1] has maximum 1/k by the elementary circle-gap pigeonhole. At any unit a/k, its smallest distance is exactly 1/k, and the additional speed k+1 has distance ||a/k||>=1/k. If k does not divide w, w also has nonzero residue mod k, so equality follows at 1/k.

Now w=bk. Work first at h>1/(k+2), necessarily h<=1/k. A safe time for [1,k-1] lies between some consecutive fractions a0/u and b0/v in the Farey sequence of order k-1. Their determinant is one, u+v>=k. The necessary inequalities

    t>=a0/u+h/u,  t<=b0/v-h/v

give h<=1/(u+v). Thus u+v is either k or k+1. For q=u+v the mediant c/q lies between them and any safe t satisfies

    -(1-qh)/(uq) <= t-c/q <= (1-qh)/(vq).

If q=k+1, multiplying by k+1 shows ||(k+1)t|| <=1-qh<h, impossible. Consequently q=k, c is coprime to k and u+v=k. Put δ=t-c/k. For the multiplier bk to be safe it is necessary that |δ|>=h/(bk), giving h<=b/(bk+u) on the left, h<=b/(bk+v) on the right.

If u,v>=2, both bounds are <=b/(bk+j(k)). If one denominator is 1, reflect the gap if necessary so the mediant is 1/k, u=1, v=k-1. For δ>=0 use v=k-1>=j(k). For δ<0 the phase (k+1)t-1 is between (k+1)h-1>-h and 1/k. Therefore safety forces it to be >=h, and δ<=-h/(bk) implies h<=b/(bk+k+1), again no larger than b/(bk+j(k)). This establishes the upper bound for all h>1/(k+2).

For attainability, if H=b/(bk+j(k))>1/(k+2), let c in [1,k-1] satisfy cj(k)≡1 mod k, and take t=c/k-H/(bk). The runner j(k) has phase distance exactly 1/k-j(k)H/(bk)=H and the multiplier has distance H. Every core speed with residue not ±1 initially has distance >=2/k, and moves by less than 1/k; the unique residue -1 runner initially moves away from zero by at most (k-1)H/(bk)<1/(2k), retaining distance at least H (k>=3). For k+1, if c not ±1, distance initially >=2/k and its motion <=(k+1)/(2k²)<1/k, so it too is safe. If c= -1 mod k (the only possible ±1 since j>=2), reflect to the point 1/k+H/(bk). The (k+1)-phase increases from 1/k by at most (k+1)/(2k²), remaining between H and 1-H, as k>=3. All runners are safe. If H<=1/(k+2), then 2b<=j(k)<=k-1, so k+2 cannot divide 2b. At t=1/(k+2) the multiplier residue is -2b and all other residues are nonzero. This attains the floor. QED.

## Exact tight-ladder classification

For the penultimate-skip family, tightness is equivalent to 2b<=j(k), i.e. every prime less than 2b divides k. The first k allowing a specified b>=2 is precisely that primorial. The admissible b are 2,...,floor(j(k)/2), so their count is max(0,floor(j(k)/2)-1). For b=2 this is exactly 6|k, the archived n=2 mod6 criterion. But b=3 is also tight for every 30|k, and arbitrarily many distinct tight patches coexist along primorial rungs. This is NOT a full classification of arbitrary tight sets; it only prices the penultimate-skip family.

For k=12 this gives b=2 tight, b=3 M=3/41, b=4 M=4/53, b=5 M=1/13, b=14 M=14/173. These are the entire all-height ladder, not just the finite bank. For k=30 both b=2 and b=3 are tight. The maximum number of tight patches over k<=X grows as (1/2+o(1))log X by the PNT for the primorial, independent of any general tight-locus theorem.

## Exact covering minimum within this split

A covering patch of this family must have k|w (the missing q=k) and n|w (no other speed reaches n), and conversely those two conditions suffice to cover q<=n. The least multiplier is b0=n/gcd(k,2). The formula is increasing beyond the tight shelf, so this b0 is optimal among all covering patches in this family. For odd k, j=2, and the value is n/(nk+2)>n/(n²-n+1). For even k, it is n/(nk+2j). At k=4, 2j=6<k+3; at k=6, 2j=10>k+3, giving the exceptional lower value 4/29<8/57. For every even k>=8, j<=k/2-1: if k=0 mod4 take k/2-1, and if k=2 mod4 take k/2-2, either an odd unit (gcd respectively divides 2 or 4). Therefore 2j<k+3 and the penultimate skip never beats the canonical last-skip construction beyond n=8. This is a family comparison, not the unrestricted covering minimum.

## Replay and archive bridges

570 full exact optimizations of all opposite-slope candidate times for k=3..40, b=2..16 reproduce the formula. A piecewise-linear minimum of circle distances reaches its maximum where a positive and negative slope meet, so all candidate times a/(v+w) over runner pairs including v=w suffice. No finite speed cap is used by the proof.

* [S62 original double patch](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba) is the b=2 rung.
* [S55 unbounded construction ties](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18) already shows primorial shielding at a different target height; this is the closed Goddyn-Wong height ladder without the extra killer.
* [S54 primitive band marker](https://github.com/eliottcassidy2000/math/commit/05ee40b924659b9d5a83e89ff7c08c28a4ef04d2) retains the actual unit inverse, here the winning mediant label.
* [Kaczynski's exposed-envelope filter](https://github.com/eliottcassidy2000/each-problem/commit/9247f622d6aeba2f5dbb7551f7d5cd256a8ba002) independently identifies strict-side lower-hull contacts; the least unit here selects the exact winning side of that hull.

No general LRC or global tight-locus classification follows.
