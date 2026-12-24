# Rotation 176/5047 · mac-mini S76 · sharp Schur-deficit inverse and partition law

Source [S76](https://github.com/eliottcassidy2000/math/commit/8c40abf4f3f5f99aa9e6f66d0a90e4442bf52bbc) locates the remaining LRC problem in the translation-sensitive Schur count rather than ordinary additive energy. Here is a genuinely quantitative inverse, with an all-n sharp cutoff, and a precise divisor-covering consequence. This does not supply the full Riesz resummation or unrestricted LRC.

## Theorem

Let A={a_1<...<a_n} be positive integers, n>=2. Define T=number of ordered (x,y) in A² with x+y in A (including repeated x=y), D=binom(n,2)-T. If n>=2D+2, then after division by m=a_1:
* A/m is an integer set {b_1<...<b_n}, b_1=1, with gcd 1.
* D=sum_i (b_i-i). Thus the reversed displacements are precisely an integer partition of D. Conversely every partition of D yields one such primitive set for n>=2D+2; there are exactly p(D) primitive sets, independent of n.
* If h is the length of the initial consecutive prefix of A/m, then h>=n-D, the maximum M0=b_n<=2h+1, and the runner maximum M(A)=max_t min_a ||at|| is exactly 1/(h+1).
* The threshold n>=2D+2 is sharp: A=[1,2D+2] minus {D+1}, at n=2D+1, has deficit D but displacement area D+1.

For primitive n-speed sets meeting every divisibility requirement q=2,...,n+1, the **exact minimum Schur deficit is floor(n/2)**. In particular n=13 requires D>=6, hence T<=72. At n=13 the low-defect histograms D=0,1,2,3,4,5 are 1,1,2,3,5,7. Only the AP has M=1/14 there; each other set has M>=1/13.

## Proof, with actual difference marks

The [archived deficit formula](https://github.com/eliottcassidy2000/math/commit/9b4721f5e2c37669bfc45f3d06a43910ed802164) follows by the bijection (x,y)->(x,x+y) to pairs x<z with z-x in A. Consequently D counts unordered pairs whose positive difference is missing. When appending a new greatest b to a prefix B, its loss d_b counts a in B with b-a not in B, because b-a<b and future entries cannot restore it. D is the sum of these integer losses.

**Zero-loss reset.** A zero-loss append b reflects B onto itself by x->b-x. In particular b=max B+m. If the next append c also has zero loss, c=b+m; composing the two reflections shows a+m belongs to B union {b} for every a in B. Every increasing m-chain must terminate at b. Hence the entire prefix through c is an AP of step m starting at m. Once a prefix is not such an AP it can never become one by appending larger entries, and it cannot have two consecutive zero-loss steps. Let h be the initial mmultiple prefix m,2m,...,hm. The first append after h is defective; if a tail of length r starts with a defect and has no two consecutive zero-loss steps, it costs at least ceil(r/2). If its first step is unrestricted it has length at most 2*(remaining deficit)+1.

**All multiples.** At the first nonmultiple b, after i earlier multiples, every difference b-a is a nonmultiple and absent. This costs i. Its subsequent tail has length at most 2(D-i)+1, hence n<=i+1+2(D-i)+1<=2D+1, contradiction. Divide by m. If D=0 the AP already follows; assume D>0 and h<n.

**No long gaps.** If at some append b the number g=b-max B-1 of intervening holes is >=h, all h differences b-j for j=1,...,h exceed max B and fail. If r intervening appends occurred after the initial prefix but before this large gap, their loss is at least ceil(r/2). Thus n<=h+r+1+2(D-ceil(r/2)-h)+1<=2D-h+2<=2D+1. Contradiction. Every gap has g<h. For each hole k up to the last entry, let y be the first selected integer above k. Then 1<=y-k<=g<h, so y-k belongs to the initial prefix and (y-k,y) is a missing-difference pair of difference k. This counts distinct holes and establishes max A<=n+D.

**No crossing 2h+1.** Suppose y is the first entry >=2h+2, and let s be the number selected in [h+1,2h+1]. The first hole h+1 is missing, so s<=h. Each of these s selected j gives a failed difference h+1 via (j-h-1,j); each of the other h-s missing k in this interval has its own failed-difference witness by the short-gap argument, at or before y. These are distinct pairs, giving cumulative loss at least h. The prefix now has h+s+1 entries and the rest length <=2(D-h)+1. If s<h then n<=2D+1, contradiction. If s=h, all h counted failures occur strictly before y. If y has positive loss, cumulative loss is >=h+1 and n<=2D. If y has zero loss, any remaining tail must start with a positive loss, giving n<=h+s+1+2(D-h)=2D+1. Thus there is no such y.

**Ferrers accounting.** Since max A<=2h+1 and the first hole is h+1, every j in A above any missing k has 1<=j-k<=h and so gives exactly one failed pair of difference k. The number of failed differences therefore equals the number of pairs (hole, selected larger integer), namely sum_i(b_i-i). These nondecreasing nonnegative displacements give the partition bijection. Conversely, for a partition of D place its parts in nondecreasing order padded by zeros, set b_i=i+part_i. The initial prefix length h>=n-D, the maximum b_n<=n+D, but more precisely if r>0 displacements are positive then their maximum is <=D-r+1, hence b_n<=n+D-r+1=h+D+1+? explicitly h=n-r, so b_n<=h+D+1<=2h+1 because h>=n-D>=D+2. Thus the same Ferrers accounting applies, no loss of cases.

The [1,...,h] prefix gives M<=1/(h+1): among 0,t,...,ht mod1 some circular gap is <=1/(h+1), giving a difference jt, 1<=j<=h. At t=1/(h+1) every entry is nonzero mod h+1, because h+1 is absent and max<=2h+1; hence equality (rescale time by m). The sharp cutoff example [1,2D+2] minus {D+1} has D failed pairs of that one missing difference, but D+1 selected entries beyond it.

**Exact divisor-covering deficit.** If n>=2D+2 and A is primitive then m=1. At D=0 the missing divisor n+1 has no multiple in A. Otherwise h<n and h+1 is absent; since max<=2h+1 no divisible entry exists. Hence D>=floor(n/2) for every primitive covering set. Equality carrier A=[1,n+1] minus {floor((n+1)/2)} covers all q (the missing divisor has its double in the set; when n=2, omitted 1 is not required). Its sole missing positive difference has exactly floor(n/2) failed pairs, and gcd=1. This is an exact extremal theorem on T, not a claim that T determines all runner maxima.

## Exact controls and replay

110,608 finite subset controls in [1,n+floor((n-2)/2)] for 2<=n<=15; 401,698 arbitrary subsets of [1,21] for 3<=n<=8 (including nonprimitive). Enumerate combinations, compute D as sum(b-a not in set(A)), check when 2D+2<=n: every a is a multiple of a_1, reduced sequence begins [1,..,n-D], sum(b_i-i)=D, and max<=n+D. The primitive p(D) counts were 1,1,2,3,5,7,11 through D=6; direct equality-carrier checks at all n<=15. At n=13, exact maxima follow the theorem; for D=0..5 their min/max pairs are (1/14,1/14), (1/13,1/13), (1/13,1/12), (1/13,1/11), (1/13,1/10), (1/13,1/9).

## Archive bridges

- [KPS S125's realized two-subset deficit](https://github.com/eliottcassidy2000/math/commit/9b4721f5e2c37669bfc45f3d06a43910ed802164) now has an exact integer partition regime, not just the zero-loss endpoint.
- [Staircase Young DNA](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd) supplies the named staircase; our holes are boundary boxes above the staircase, not a claim of tournament/H equivalence.
- [Lagrange deformation and displacement partition](https://github.com/eliottcassidy2000/math/commit/87706e843081a0c924398e7f65a86f9cf5e53d0e): the new partition is of arithmetic input displacements b_i-i, not optimal phase displacements. Inside the sharp band it counts missing pair incidences exactly; a larger hole can absorb two missing labels, producing the sharp failure at n=2D+1.
- [Abstract primitive phase/divisor receiver](https://github.com/eliottcassidy2000/abstract-structures/blob/main/euclid-primitive-phase-and-farey-divisor-receiver.md) and [marked phase translation](https://github.com/eliottcassidy2000/translations/blob/main/farey-to-marked-clock-and-multiplicative-tiling.md): no scaling is lost because the least speed is proved equal to gcd. [13 omission census](https://github.com/eliottcassidy2000/numerology/blob/main/13/cauchy-1797738289-square-omission-sharp-spread.md) suggests keeping the named omission, though its host size is a different object.
- Peer [missing-rung chain test](https://github.com/eliottcassidy2000/each-problem/commit/0daa4c899e00776a0a58d82fd84e05be3e225bde) similarly shows a missing slot changes the literal events. Here the first missing speed gives the exact optimizer, until a second multiple can enter.

The next genuine structural boundary is D=floor(n/2), where some divisor-covering sets occur. This does not settle general LRC or infer the full physical danger distribution from the Schur count.
