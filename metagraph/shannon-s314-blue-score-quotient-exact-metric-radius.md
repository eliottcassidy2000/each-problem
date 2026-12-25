# The blue score quotient has an exact metric, diameter and rounded-staircase center (S314)

**Scope:** the *unweighted score-profile quotient* of the merged blue tournament line multigraph, not its fine class graph, not the single-arc-flip graph. We use [S314's all-order support theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/BLUE_PROFILE_SUPPORT.md). It establishes physical existence of a line somewhere between the profiles; shortest quotient paths need not lift to one path of named classes.

For n>=3 put m=floor(n/2), M=m if n is odd, M=m-1 if n is even. A profile a is a nonincreasing nonnegative integer m-vector satisfying
```
D_r(a)=rM-binomial(r,2)-sum_(i<=r)a_i >=0, 1<=r<=m.
```
It is strong iff every D_r>0. Distinct profiles are adjacent iff they differ by one Young-lattice box and at least one endpoint is strong. Even same-profile loops have no effect on distinct-node distances. Set t_i=M-i+1, A=sum t_i=mM-binomial(m,2). For two profiles define c=min(a,b) coordinatewise.

**Theorems.**
- For a!=b, d_blue(a,b)=||a-b||_1+2·1[c nonstrong], and d(a,a)=0.
- Diameter is exactly A, hence m(m+1)/2 at odd order 2m+1 and m(m-1)/2 at even order 2m.
- Radius is exactly ceil(A/2). An explicit center is obtained by rounding the cumulative half-staircase upward: z_i=ceil((sum_(j<=i)t_j)/2)-ceil((sum_(j<i)t_j)/2).
- The pairs that pay the extra two edges partition into blocks indexed by a common first tight prefix. Their number has an exact finite row-convolution formula.

This strengthens the source's distance-to-zero result into the entire metric. The (rounded) staircase is on actual score profiles rather than a Euclidean embedding of the whole tournament metagraph.

## 1. Exact geodesics

The feasible set is downward closed among partitions; the strong set is a downward ideal. In particular c is feasible. A tight prefix cannot end in the interior of an equal run: if D_r=0 and a_r=a_(r+1), then D_r-D_(r-1)<=0 implies a_r>=M-r+1, making D_(r+1)<0.

Suppose first c is strong. If a is not strong, let r be its first tight prefix. Since c has positive slack there, at least one index i<=r has c_i<a_i. Take the last row j of a's equal run containing i; j<=r by the preceding observation, and c_j<a_j. Removing this corner preserves feasibility, gives positive slack at every prefix (all earlier slacks were positive and all later increase by one), and stays above c. If a was strong to begin with, any removable corner in its difference from c works. Continue downward to c; every subsequent point is strong. Do the same for b. Reversing the second leg gives a path of length ||a-b||_1, necessarily optimal.

If c is nonstrong, let r be its first tight prefix. Because c<=a,b and their slacks are nonnegative, a_i=b_i=c_i for every i<=r: otherwise the prefix sum of a or b would exceed the tight bound. In particular a,b have the same first tight r and are both nonstrong. The first move out of a must enter a strong profile, so it removes a coordinate from this shared prefix. That coordinate must be restored by the time b is reached. Thus at least two steps beyond L1 are compulsory. Choose the last row of the shared top equal run, which lies before or at r and is a removable corner for both. Remove that same box from a and b. Both new profiles are strong and their meet is strong; their L1 distance is unchanged. The preceding construction plus one entry and exit edge attains the extra-two lower bound. Even an available horizontal loop cannot save a step.

This supplies a greedy shortest-path algorithm on the quotient, with a single common repair box if needed, without enumerating class representatives.

## 2. Diameter and farthest pairs

For nonnegative decreasing profiles with entries <=M, let A_a=sum a_i and A_b=sum b_i. Since min(a_i,b_i)>=a_i b_i/M (M>=1), Chebyshev's rearrangement inequality implies
```
||a-b||_1 <= A_a+A_b-2 A_a A_b/(mM).
```
Both areas lie in [0,A], and A>=mM/2 (exactly so at even order). A bilinear function takes its maximum over a rectangle at a corner; here the bound is <=A. So the ordinary L1 branch has diameter at most A. If the first r entries agree at a tight prefix, the tails are feasible profiles of length m-r with parameter M-r (when the tail is empty the two profiles are identical). Hence the same bound applied to the tails gives L1<=A_tail=A-rM+binomial(r,2). For M>=2, A_tail+2<=A. At M=1, use the two-vertex quotient directly. Finally the zero profile and the staircase t have distance A, proving the diameter formula.

At n>=7 (M>=3), the detour branch is strictly below diameter. For odd order A>mM/2, equality in the bilinear bound requires one zero profile and one of full area A. At even order A=mM/2, equality requires at least one full-area profile. If both nonzero, equality in Chebyshev requires one profile constant (the covariance of two nonconstant decreasing lists is strictly positive), and equality in the pointwise min bound then forces the other profile to have only entries 0 or M. Since the prefix of length two cannot contain two copies of M, the other profile is (M,0,...,0). At n>=8 that is not full area, so the constant profile must have entries M/2, possible exactly when M is even. These two profiles have strong meet and indeed reach A. This gives all diametral pairs in those ranges, including zero/full-area pairs. The small n=5,6 detour branch can itself achieve diameter.

## 3. An explicit exact center, using the continuous profile polytope only as a bound

Let T_i=sum_(j<=i)t_j. Round the half-area cumulative sums upward, defining z_i=ceil(T_i/2)-ceil(T_(i-1)/2). Then z_i is floor(t_i/2) or ceil(t_i/2); decreasing t by one at each step ensures z is decreasing. Its area is ceil(A/2); every prefix slack equals floor(T_i/2), hence strong if M>=2. Its distances to all profiles are ordinary L1.

We bound the L1 distance using the real polytope given by the same linear constraints. Each vertex consists of consecutive positive constant blocks, followed by a possible zero tail, and the prefixes at the end of each positive block are tight. To prove the last assertion, contract each positive equal run into one variable. Active prefix constraints cannot lie strictly inside a run, as shown in Section 1. Once the run equalities and zero-tail equalities are imposed, there is one independent variable per positive run. Full rank at a vertex requires a tight prefix constraint at each run end. A tight prefix in the zero tail cannot supply a missing one, since its slack is nondecreasing there. Consequently on a block [i,j], the value is the average (t_i+t_j)/2.

Every positive block value is >=t_i/2, and therefore >=all z on that block except possibly its first row when t_j=0 and t_i is odd and rounded up. The latter is possible only for the last block through row m (even order). In all ordinary vertices the positive prefix dominates z there and the rest is zero. Their distance is
```
sum z + T_j - 2 ceil(T_j/2) <= ceil(A/2).
```
In an exceptional vertex the sole deficit from z on the full positive prefix is 1/2, its full area is A, and its distance is A-ceil(A/2)+1. This already obeys ceil(A/2) for odd A. For even A the continuous maximum is at most A/2+1, and only exceptional full-area vertices can attain that larger value. If an *integer* feasible profile had distance >A/2, it would attain A/2+1; convexity of L1 and a convex decomposition into vertices force every contributing vertex to attain that same upper bound and hence to have area A. The integer profile then also has area A, contradicting parity: integer L1 is congruent to A+area(z)=A/2 mod2, not A/2+1. Thus the rounded center has eccentricity <=ceil(A/2) on the actual integer profile set. Its distance to zero equals that number. The general radius lower bound from diameter proves optimality. M=1 is the trivial two-node case.

This is a sharp covering-radius theorem, not just a relaxation: the one-unit continuous rounding defect is excluded by the exact integer parity.

## 4. Counting the extra-two pairs

For r>=1 define b_r as the number of nonnegative decreasing r-vectors q satisfying
```
i(r-1)-binomial(i,2)-sum_(j<=i)q_j >0 for i<r,
i(r-1)-binomial(i,2)-sum_(j<=i)q_j =0 for i=r.
```
Thus b_1,...,b_8=(1,0,1,1,3,7,21,61). A first tight prefix of length r in the original (m,M) polytope has a_r>=M-r+1. Subtracting M-r+1 from each prefix entry gives exactly one of these b_r patterns, bijectively. The feasible continuations are independent arbitrary profiles of length m-r and parameter M-r: subtract the tight prefix equality from each subsequent constraint. The first remaining entry is <=M-r, strictly below the last prefix element, so no additional ordering restriction.

By Section 1 two different profiles pay the detour exactly when their first tight prefixes coincide, including the length. Hence the exact count of unordered detour pairs is
```
sum_(r=1)^m b_r binomial(g(m-r,M-r),2),
```
where g is the ordinary feasible-profile count and g(0,k)=1. This keeps the full named shared prefix, not only the length or number of nonstrong vertices. In particular the exceptional-pair relation is a union of cliques on these prefix blocks; this is a relation of metric detours, NOT the original blue adjacency graph.

## 5. Replay and links

BFS on the exact support given by S314, n=3..15, checked 2,453,771 unordered distinct profile pairs, including 197,532 detours. The diameter sequence is 1,1,3,3,6,6,10,10,15,15,21,21,28. The rounded-center radius was independently scanned through order 19. Detour counts at n=7..15 are 10,15,106,172,1139,2032,12998,24942,156116; the convolution independently reproduces them. The following gives the support/BFS check:
```js
function profiles(m,M){let out=[];function f(a,last,D,good){let r=a.length;if(r===m){out.push({a,good});return}for(let x=0;x<=Math.min(last,D+M-r);x++){let d=D+M-r-x;f([...a,x],x,d,good&&d>0)}}f([],M,0,true);return out}
for(let n=3;n<=15;n++){
 let m=n>>1,M=n%2?m:m-1,P=profiles(m,M),map=new Map(P.map((x,i)=>[x.a.join(","),i])),adj=P.map(()=>[]);
 for(let i=0;i<P.length;i++){let {a,good}=P[i];for(let j=0;j<m;j++)if(a[j]>(a[j+1]??0)){let b=a.slice();b[j]--;let l=map.get(b.join(","));if(l!==undefined&&(good||P[l].good)){adj[i].push(l);adj[l].push(i)}}}
 for(let i=0;i<P.length;i++){let d=Array(P.length).fill(-1),Q=[i];d[i]=0;for(let k=0;k<Q.length;k++)for(let j of adj[Q[k]])if(d[j]<0){d[j]=d[Q[k]]+1;Q.push(j)}
 for(let j=i+1;j<P.length;j++){let a=P[i].a,b=P[j].a,c=a.map((x,k)=>Math.min(x,b[k])),L=a.reduce((s,x,k)=>s+Math.abs(x-b[k]),0);if(d[j]!==L+(P[map.get(c.join(","))].good?0:2))throw Error("metric");}}
}
```
Three archive lenses:
- [S20ad labeled/unlabeled dichotomy](https://github.com/eliottcassidy2000/math/commit/d2bd4b7208da3066dc66a2ea6186048b4fd04f7a) separates scores from individual classes. The exact shortest path here is for the coarser score quotient, not a class-lifting theorem.
- [S254 fixed half-gap sieve](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44439-L44452) keeps the local forbidden row before interpreting a global density. Here the extra two steps are localized to one shared tight prefix, rather than an average correction.
- [S60 frame distribution factorization](https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064) factors on actual gcd classes. The present factorization of the two-card detour count is instead on actual common prefix types. Neither factorization is inferred from the other.
- The peer's [off-diagonal transfer amplitudes](https://github.com/eliottcassidy2000/each-problem/commit/62d0ef939cbe36f8a8632e8b82c64d8b0e9e598c) require both endpoint names. Our exact quotient route is deliberately insufficient to select actual fine-graph ports; that is the Chan–Pak-relevant next lift question.

No universal Hamilton spectrum, full blue class-graph diameter or Collatz proof is implied.
