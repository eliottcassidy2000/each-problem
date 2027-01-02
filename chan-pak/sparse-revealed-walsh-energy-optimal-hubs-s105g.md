# Sparse revealed-edge Fourier energy: exact asymptotic optimal number of hubs at every fixed level

AI-assisted independent derivation, 2027-01-02. Source S105g https://github.com/eliottcassidy2000/math/commit/66df849d3b95ef5a2374d06224950b43f4ca8bbb. Personally read e4_formula_search.py (236 lines), var_ratio_n7.py (107 lines), and actual e4_formula_search.out (116 lines). The source's 60 order-five level-four supports and magnitude 1/8 are correct. They are all four-edge paths at that n. At n=6 there are also disjoint two-wedge supports with twice the coefficient magnitude, so the uniform formula is not generally correct. The n7 script is a proposed exhaustive computation; no n7 completed output is included in this commit. Use the exact forest formula from https://github.com/eliottcassidy2000/each-problem/commit/ad8e6d74976e89ce042b58f02256eed23ee766ff instead.

## Observation model and theorem

For a uniform n-tournament, let G be an arbitrary undirected graph of m observed named arcs with n vertices. Observe their directions. Conditional expectation of normalized Hamilton count retains exactly Walsh supports contained in G. The level-2j variance contribution of that projection is W_j(G)/(n)_{2j}^2, where W_j is the sum over undirected forests of positive even-length path components of total edge count 2j contained in G, weighting a forest of c components by 4^c. This is unconditional over random observed signs on the fixed G; no statement about adaptive choices depending on the signs.

For every FIXED integer j>=1, define
C_j = max_{r>=j} binom(r,j)/r^(2j),
r_j = the unique maximizing integer.

Then, uniformly over all graphs of m edges,
W_j(G) <= 2^j C_j m^(2j) + O_j(m^(2j-1/3)).
There are graphs attaining 2^j C_j m^(2j)+O_j(m^(2j-1)) whenever n>=r_j+ceil(m/r_j): choose r_j hubs and distribute the m incident edges as evenly as possible over a common pool of ceil(m/r_j) leaves (or use disjoint stars if more vertices are available). Thus the sharp leading maximum is achieved by a bounded number of balanced hubs, not a clique. For j=2 the answer is W_2=4*P5+16*d_{33} <= m^4/4+O(m^(11/3)), where P5 counts undirected simple length-four path supports and d_{33} counts unordered vertex-disjoint wedges. Equivalently the reduced support weight P5+4*d_{33} is asymptotic to at most m^4/16. Two balanced hubs attain these constants.

## Why only disjoint wedges matter

A positive path component of length 2l can be specified by l oriented alternating edges followed by its last vertex, which is among at most 2m nonisolated vertices. It has O_l(m^(l+1)) possible supports. A forest of j pairs of edges in c components therefore has O_j(m^(j+c)) supports, with bounded weights. All c<j are O_j(m^(2j-1)). The c=j case consists of j disjoint wedges.

The number of unordered disjoint wedges with distinct centers is bounded by
sum_{u_1<...<u_j} prod binom(d_{u_i},2) <= 2^(-j) e_j(d_u^2).
Multiplying by 4^j gives the upper bound 2^j e_j(d_u^2) for the dominant support weight.

To price degrees with the correct edge budget m rather than 2m, take high vertices H={u:d_u>=m^(2/3)}. There are at most 2m^(1/3); hence internal edges of H number O(m^(2/3)), and sum_{H} d_u<=m+O(m^(2/3)). Low vertices have sum d_u^2<=2m^(5/3). Since sum d_u^2<=4m^2, deleting all low terms from e_j costs at most O_j(m^(2j-1/3)). After normalizing high degrees by their total, the remaining polynomial is optimized over a probability simplex.

## Exact polynomial maximum

For fixed j>=2 and sum p_i=1, maximize e_j(p_i^2). In a finite simplex a maximum exists. Its value is positive, so its support has size at least j. Fix two positive coordinates a,b with sum t. If u=ab, the objective becomes
A+B(t^2-2u)+D u^2,
where D=e_{j-2}(remaining squares)>0. It is strictly convex in u on [0,t^2/4]. Therefore unequal positive a,b cannot occur at a maximizer: replace them either by (t,0) or (t/2,t/2). Thus every maximum is uniform on some r>=j coordinates and has value binom(r,j)/r^(2j). For j=1 put all mass at one coordinate. The same bound on countable sequences follows by truncation. The maximum over all r is attained because the expression tends to zero.

The ratio at consecutive r is
f(r+1)/f(r)=(r+1)/(r+1-j)*(r/(r+1))^(2j).
For j>=2, its log as a function of x=1/(r+1) is -log(1-jx)+2j log(1-x). Its derivative changes sign once at 1/(2j-1); it is negative near x=0, and the function diverges as x approaches 1/j. Thus the ratio crosses 1 exactly once as r increases. There is no integer tie: equality would imply (r+1)^(2j-1)(r+1-j)=r^(2j), impossible by coprimality. So r_j is unique. For large j, r_j/j -> 1/x_*, where x_* in (0,1) is the unique nonzero solution -log(1-x)=2x (x_* approximately .7968), by substituting x=j/(r+1) in the ratio. First r_j values are 1,2,3,4,5,7,8,9,10,12. Thus the first extra hub occurs precisely at j=6 (Walsh degree twelve).

## Attainment and stability

Balanced hubs of degrees m/r_j+O(1) with a common leaf pool have product wedge counts approaching 2^(-j)*binom(r_j,j)(m/r_j)^(2j). Excluding any repeated leaf costs only O_j(m^(2j-1)), because an equality among two of the 2j chosen leaves removes one free choice. This yields the stated lower bound. In particular the underlying observation graph is a hub-and-leaf bipartite graph with shared leaves permitted, not j independent cloned tournaments.

Moreover any sequence of graphs whose leading weight attains the optimum has, after sorting, exactly r_j degrees each m/r_j+o(m), and every other degree o(m). To see this, retain the high coordinates in units of m; their sum <=1+o(1). Sorted coordinates have uniformly small square-sum tails, because the i-th is O(1/i), so extract a pointwise convergent subsequence and pass to e_j by its square-sum continuity. Its sum is <=1. Equality forces sum=1 by homogeneity, and its positive coordinates must all be equal by the same strict-convex pair replacement. It is then finite uniform, of size exactly r_j. Every subsequential limit is the same, proving the degree claim. These r_j hubs touch m-o(m) edges since their sum of degrees is m+o(m) and there are only O_j(1) possible edges among them.

## Exact finite checks

All 47,046 integer simplex tests (partitions of total up to 24, j<=8) satisfy the sharp polynomial bound. Compute optimal hub counts through j32 using exact integer ratios.

```js
function C(n,k){let y=1n;if(k<0||k>n)return 0n;for(let i=1;i<=k;i++)y=y*BigInt(n-i+1)/BigInt(i);return y}
function pow(r,j){return BigInt(r)**BigInt(2*j)}
function best(j){let r=j;while(C(r+1,j)*pow(r,j)>C(r,j)*pow(r+1,j))r++;return r}
function ej2(parts,j){let f=Array(j+1).fill(0n);f[0]=1n;for(let a of parts)for(let k=j;k>=1;k--)f[k]+=BigInt(a*a)*f[k-1];return f[j]}
let cases=0;function part(n,b,p=[],cb){if(n==0){cb(p);return}for(let x=Math.min(n,b);x>=1;x--)part(n-x,x,p.concat(x),cb)}
for(let m=1;m<=24;m++)part(m,m,[],P=>{for(let j=1;j<=Math.min(8,P.length);j++){let r=best(j);let a=ej2(P,j);if(a*pow(r,j)>C(r,j)*pow(m,j))throw Error('fail');cases++}})
console.log({cases,optimalHubs:Array.from({length:32},(_,i)=>[i+1,best(i+1)])})
```

Archive lenses: https://github.com/eliottcassidy2000/math/commit/52a1992c21d436e91876779795e235fe45b51724 (allocation ANOVA), https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (named complementary support), https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a (shape completion). This is a fixed-degree sparse-visibility theorem, not a result about deterministic tournament maximizers, adaptive sign-dependent queries, the full variance at all simultaneous degrees, or exact Chan-Pak realization.
