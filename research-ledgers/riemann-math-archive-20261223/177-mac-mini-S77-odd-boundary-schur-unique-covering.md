# Rotation 177/5047 · mac-mini S77 · exact odd Schur boundary

Source [S77 / THM-730](https://github.com/eliottcassidy2000/math/commit/50e4693867501d450ec4852d5d1a5d6ade62d21a) proves the zero-deficit Schur inverse and identifies quantitative stability as the next mathematical problem. [Rotation 176](https://github.com/eliottcassidy2000/each-problem/commit/f146ce094b2abfe55314a60671d7da8751926a03) solved all n>=2D+2, proved the sharp covering deficit floor(n/2), and isolated the first failure one rung below. Here we classify that entire odd boundary n=2D+1>=5, including arbitrary heights.

## Theorem

For a positive integer n-set A, let T count ordered Schur solutions x+y in A with x,y in A, and D=binom(n,2)-T. Suppose n=2D+1, D>=2. Then after division by its least element, A is precisely one of:
1. The p(D) ordinary displacement-partition sets of area D: v_i=i+lambda_i, lambda_i nondecreasing nonnegative with sum D.
2. The single exceptional middle-hole set B_m=[1,2m] minus {m}, m=D+1.

In particular the number of primitive types is p(D)+1. Among primitive sets covering all divisors 2,...,n+1, the unique minimizer of Schur deficit is B_m. Its exact runner maximum is 2/(3m+1)=4/(3n+5). At n=13, D=6: 11 partition types plus one exception, the only covering type {1,...,6,8,...,14}, with M=1/11. Thus the first Schur-deficit covering rung is far from the true candidate covering-min height. This is not a general Schur-to-loneliness implication.

## Proof of boundary classification

Use the established difference-count identity and zero-loss reset from rotation 176. An append b to a previous prefix P costs the number of a in P for which b-a is absent. A zero-loss append reflects P about b/2, so b=min P+max P. Two consecutive zero-loss appends force the whole prefix to be a dilated initial interval. Let h be the length of the initial prefix m0,2m0,...,hm0, where m0=min A. A tail starting with positive loss and no consecutive zero-loss steps has length <=2 times its deficit; an unrestricted-start such tail has length <=2 times its deficit+1. Equality forces alternate 1,0 or 0,1,0 respectively.

First nonmultiple of m0, after i earlier multiples, costs i. The rest has length <=2(D-i)+1, so n<=2D-i+2. Since n=2D+1, i<=1. Thus any nonmultiple must appear at the second entry and then h=1.

**Exclude h=1.** The first positive append b after a=m0 costs one because b!=2a. There are 2D tail entries and total loss D, so losses must be 1,0,1,0,... . In particular the first five entries a,b,c,d,e have c=a+b and e=a+d. Since e is a zero-loss append, symmetry of {a,b,c,d} gives e=b+c=a+2b, so d=2b. But d-b=b is present while d-a=2b-a and d-c=b-a are both absent in {a,b,c} when b>a and b!=2a. The d append costs two, contradiction. Here n>=5 is used. Therefore h>=2, and all entries are multiples of m0. Normalize m0=1.

**No long gap.** If any append b has g=b-max P-1>=h, all h differences b-j (1<=j<=h) are absent; the previous r tail entries have cost at least ceil(r/2). The bound of rotation 176 gives n<=2D-h+2<=2D, contradiction. Thus every gap has g<h. Each missing integer k below max A has a first selected y above it, with y-k in [1,h], so distinct holes give distinct failed pairs and max A<=n+D.

**First crossing y>=2h+2, should one exist.** Let s=#selected entries of [h+1,2h+1]; s<=h as h+1 absent. Every selected j in that interval yields failure of difference h+1 at (j-h-1,j). Every missing k other than h+1 has a failure with difference k by the short-gap argument, at or before y. There are s+(h-s)=h distinct failures through y. Hence n<=h+s+1+2(D-h)+1=2D+s-h+2, forcing s=h or h-1.

Case s=h: all h counted failures precede y. If y itself has positive loss, the resulting bound n<=2D is impossible. Thus y is zero loss and y=2h+2. If D>h, the remaining 2(D-h) entries must have successive losses 1,0,... (because y was zero). Let b,c be the next two entries. Reflection of the new prefix in c/2 gives c=b+1, and since 2 is present it forces b-1 to be in the old prefix. Consequently b=2h+3, c=2h+4. But the sole hole h+1 of [1,b] reflects to h+3, a present integer, contradicting the required symmetry. Thus D=h and this is precisely B_(h+1).

Case s=h-1: equality in the length estimate requires all h budget units through y and the next append z to be zero loss. Before y the selected set is [1,2h+1] minus {h+1,k} with h+2<=k<=2h+1. Reflection in z/2, z=y+1, forces y-1 to be present (2 is present), so y=2h+2 and k!=2h+1. The two holes of [1,y] then must reflect across z=2h+3, so k=h+2. But direct pair counting in [1,2h+2] minus {h+1,h+2} gives (h-1) missing-difference pairs of difference h+1 and h of difference h+2, total 2h-1>h. Contradiction.

If there is no crossing, max A<=2h+1, so each missing k paired with each selected j>k has j-k in [1,h], yielding exactly the Ferrers displacement area D=Σ(v_i-i). Each partition of D yields such a set: h>=n-D=D+1 and, with r=n-h positive parts, max<=n+D-r+1=h+D+1<=2h. All are non-covering because h+1 and its multiples are absent. The exceptional B_m has D=m-1 failed differences (only difference m missing), and covers every divisor up through 2m, since it contains 2m. By the previous full lower bound it is the unique primitive odd-order minimizer.

n=3,D=1 is genuinely exceptional to this classification: {a,b,a+b} for b>a, b!=2a need not have least element equal to gcd. At n>=5 the explicit five-step argument eliminates it.

## Exact runner maximum of B_m

Put r=2/(3m+1). At t=3/(3m+1), a*3 has residue of magnitude 1 only for a=m among 1<=a<=2m (the positive residue 1 would require a=2m+1). Removing m leaves minimal magnitude 2, attained at m+1. Thus M>=r.

Suppose there were t with all retained distances >r. Among the 2m+1 circular points 0,t,...,2mt, there is a consecutive gap <=1/(2m+1)<r. Its endpoints must differ in index by exactly m (all other positive differences are retained). Put delta=||mt||<=1/(2m+1); then delta>r/2 by the retained difference 2m, since ||2mt||=2delta>r. All points are distinct: any collision would have difference m, forcing 2m collision too.

Reflect the circle if needed so mt is the positive small phase delta. The m+1 directed index pairs (i,i+m), 0<=i<=m, have arc length delta. Each such arc is an actual consecutive gap: any intermediate point would be within distance <r of both endpoints, hence would have to differ by m in index from both, impossible for two index positions themselves differing by m. These m+1 gaps are distinct. The other m circular gaps have endpoints with retained differences and length >r. Total circumference would exceed (m+1)r/2+mr=(3m+1)r/2=1, contradiction. This is a marked-pair pigeonhole proof with no numerical convergence assumption.

## Controls

Enumerated all n-subsets of [1,n+D] for D=2,...,7 (n=5,7,9,11,13,15), 202,900 literal candidates. Counts at exactly D were 3,4,6,8,12,16=p(D)+1. Every nonpartition candidate was B_m. Independently enumerated the pair-sum/difference rational grid (also denominators 2v for individual peaks can be added) for B_m at these six orders; M values 1/5,2/13,1/8,2/19,1/11,2/25 match the theorem. For reproducibility: compute D=sum(b-a not in set(A) for a,b in combinations(A,2)); compute area=sum(v-i for i,v in enumerate(A,1)); compare each area!=D candidate to B_m. The mathematical proof certifies arbitrary heights, rather than inferring them from the finite tests.

## Sources and creative translations

- [Cluster gcd tooth-visit pigeonhole](https://github.com/eliottcassidy2000/math/commit/565c62a8be0b6d75d336e312d444700277ef825a): keep actual teeth and divisibility; here each short arc is a literal physical gap, and its other endpoint forces the same marked index difference.
- [Double/LCM patch-tuning](https://github.com/eliottcassidy2000/math/commit/b5653ad8b4985378bd9a350d05d2a5a3899ef9ad): the middle hole is healed by its double, but it minimizes Schur deficit rather than actual covering margin; distinguish these objectives.
- [Score-complement involution](https://github.com/eliottcassidy2000/math/commit/e6fae265fc82d824ef45a3b5d4c9433e5b1d0d13): composing two literal reflections here forces a translation and therefore the initial AP. This is not a tournament reconstruction theorem.
- Active [AP hole maximin translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s55-ap-hole-to-piecewise-rational-maximin.md) and [cyclic occupancy potential](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/heraclitus-one-sided-occupancy-cycle-potential.md) point to the same insistence on physical phase gaps. [22 echo](https://github.com/eliottcassidy2000/numerology/blob/main/22/moore-moment-and-lonely-runner-prefix.md): denominator 22 at n=13 here arises from 3m+1, not the Moore packet multiplier or the different finite-prefix speed 22.
- Peer [omitted menu 110](https://github.com/eliottcassidy2000/each-problem/commit/413f7f5cbd08c5c54779d56183e98041c47c081f) saves rank by deleting specified sites; here deleting just the middle speed permits precisely m+1 short gaps, whose cost is still constrained by the retained double.
- Peer [Moore strip conflict order](https://github.com/eliottcassidy2000/each-problem/commit/6d8c1bbec8327c8a50a36594dc776f34c885be46) illustrates why all higher carriers must be considered; our gap graph is triangle-free, which proves contiguity of all marked short gaps rather than merely assuming disjointness.

The even boundary n=2D and unrestricted LRC are open here. This result is a sharp invariant-classification theorem, not resolution of the analytic Riesz resummation.
