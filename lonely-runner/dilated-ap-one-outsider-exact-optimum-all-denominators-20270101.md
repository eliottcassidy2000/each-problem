# S90: exact optimum and clock inventory for a dilated AP plus one outsider

Read [S90 actual session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49851-L49875) and [source certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_ap_boundary_core_certificate_codex_s90.py) for AP12 plus one outsider. It proves a lower certificate at target 1/14 and explicitly handles the exceptional residue tail. The following strengthens to the exact optimum, all maximizing times, and arbitrary composite AP denominator.

For an integer p>=3 consider distinct positive speeds {t,2t,...,(p-1)t,V}, and divide t,V by their gcd to obtain coprime T,U. Write M=max_x min of distances to Z. Then

- if T=1 and p divides U, write U=pm. Exactly M=m/(pm+1);
- otherwise M=1/p.

The first branch is exceptional even at composite p; primality of p is unnecessary. Time witnesses below return to the original bank by dividing time by the gcd, and all solutions modulo1 are the corresponding lifts.

## Proof

Let A(x)=min_{1<=j<p} ||jx||. On each adjacent Farey pair a/b<c/d of order p-1, A(x)=min(bx-a,c-dx). Indeed any integer (r,s) with 1<=s<p represents a Z-linear combination of (a,b),(c,d) because their determinant is a unit. Its reduced fraction is outside the open cell. If r/s<=a/b, its coefficients have the signs +,- (or the second zero), hence sx-r is a nonnegative integer combination of bx-a and c-dx with at least one positive coefficient. The analogous argument applies on the right. The endpoints themselves attain the two distances. Its maximum in the cell is 1/(b+d), at their mediant. Farey neighbors have b+d>=p, so the maximum 1/p occurs exactly at reduced fractions a/p, gcd(a,p)=1.

For T>=3, choose any unit a modulo p. The T lifts (a+pj)/(pT) of the maximizing AP phase have outsider phases evenly spaced by 1/T, since gcd(T,U)=1. Some distance to Z is >=(T-1)/(2T)>=1/3. At T=2 the same bound is 1/4, sufficient for p>=4. At p=3,T=2, U odd; the two lifts 1/6,4/6 already give a distance >=1/3 (check U=1,3,5 mod6). Thus T>=2 attains exactly 1/p. If T=1 and p does not divide U, every unit a/p gives a nonzero outsider residue, of distance >=1/p.

In the exceptional T=1,U=pm case, x=m/(pm+1) is within 1/[p(pm+1)] to the left of 1/p. For all j=1,...,p-1, jx lies between x and 1-x (in fact (p-1)x<=1-x), so A(x)>=x, and Ux=m-x has distance exactly x. For the upper bound, any point with margin delta>m/(pm+1)>=1/(p+1) must lie in a Farey cell with b+d=p, since otherwise its AP margin is <=1/(p+1). Its mediant a'/p is a zero of the outsider. Set h=|x-a'/p|. The outsider requires h>=delta/(pm); on its side of the mediant the AP margin is 1/p-bh or 1/p-dh, with b,d>=1. Hence delta<=1/p-delta/(pm), contradiction. For m>1 the actual optimum strictly exceeds 1/(p+1), so equality in this argument requires the endpoint denominator on the displaced side to be 1. The only such cells lie around 1/p or (p-1)/p, and their displacement is uniquely fixed. The two reduced optimal times are m/(pm+1) and 1-m/(pm+1). At m=1 the bank is simply {1,...,p}, with all phi(p+1) reduced optimal times. 

## Exact number of optimal times on the nonexceptional clock

Let g=gcd(U,pT), D=pT/g, h=gcd(p,D). The a in Z/(pT) with gcd(a,p)=1 are allowed AP clocks. Multiplication by U/g permutes Z/D; a residue r modulo D lifts to exactly C=g product_{prime l|p, l not |D}(1-1/l) admissible a if gcd(r,h)=1, otherwise none. To see the Chinese remainder factor, prime factors of p already dividing D impose only that residue test, and each remaining prime divides g so excludes exactly its 1/l fraction of lift indices independently. Thus the exact number of maximizing reduced times is

C * #{r: ceil(D/p)<=r<=D-ceil(D/p), gcd(r,h)=1}.

The lower-bound proof ensures this positive outside the exceptional branch. In the exceptional branch it is zero, since the AP maximizing clock never makes the outsider safe. This is a complete marked clock inventory, not merely existence. Scaling back by gcd(t,V) multiplies the number of solutions modulo1 by that gcd.

## Exact replay

For p=3..31, t=1..20, V=1..10p excluding duplicate speeds, check every allowed a mod pT against the formula; 90,784 input banks, 783 exceptional, all match. Independent exact maximum replay for p=3..10,t=1..4,V=1..36 enumerates candidate fractions a/(u+v) for u,v in the reduced speed bank, including u=v. Every positive maximum of the lower envelope occurs where an increasing and decreasing affine tent branch meet (possibly the same runner), thus these denominators suffice. All comparisons use integer residue numerators and cross multiplication. 976 banks agree on both maximum value and number of optimal times; 67 exceptional m>1 cases each have exactly two. No all-runner theorem.

Archive lenses: [S89 span collapse](https://github.com/eliottcassidy2000/each-problem/commit/8823a5888af03b164db3a4d4049b702594d84fd4) prices a bounded certificate rather than an exact maximum; [Farey safe-mass limit](https://github.com/eliottcassidy2000/each-problem/commit/6a1adfff50ef5d092defe635e8dac2d8cdde68a5) keeps the true denominators; [finite ruler histogram](https://github.com/eliottcassidy2000/each-problem/commit/8ca79770f7b836ce3467fcda8b1b8c86710e7929) separates origin shifts from exact clocks. The [two-outsider CRT proof](https://github.com/eliottcassidy2000/each-problem/commit/5b392cf77b0d0253e1fd3a993f5bd48935a8b9b1) supplies more complicated shared-lift conditions; the exact optimizer inventory here concerns only one outsider.
