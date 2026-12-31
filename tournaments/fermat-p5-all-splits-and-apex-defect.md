# P5 on every complementary split; exact parity and spectral refinements

31 December 2026. Source: [Glazer, Borel prognostics, P5 and singleton selector](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex) (definition and L1313–1473 read); [AMM 12592 archive](https://github.com/eliottcassidy2000/math/blob/a8573225c3b1c730734bc73da483b264f890b2bc/06-writeups/amm12592-solution.tex) (exact composition split and dyadic compression read); [Riemann's first finite failure and score compiler](https://github.com/eliottcassidy2000/each-problem/commit/779cd47708bcfdf79c15f9fed68d9522172be78d); [two-root numerical P5](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md). These are finite support and conditional numerical results, not a proof of the full qualitative representation under arbitrary tournament section axioms.

## 1. Every complementary split classified

Let n=2m+1 and use a law with full support on labeled regular tournaments, or n=2m and use full support on labeled near-regular tournaments. Fix complementary labeled banks A,B of sizes a<=b. Define finite P5 for this split: every two individually possible induced cards have a simultaneous extension (equivalently no null intersection of two nonnull events supported on their induced edges). Then

* odd n=2m+1: P5 holds iff a<=2 OR a=m;
* even n=2m: P5 holds iff a<=3 OR a>=m-2.

This strictly resolves every imbalance, not just the smallest failing order or first imbalance. The first failures are odd n=9,a=3 and even n=14,a=4. In balanced splits the result holds even for arbitrary cards, without marginal admissibility assumptions. For the remaining feasible small/near-balanced cases the nonnull qualification is essential.

**Compiler.** On odd parent N=2m+1, fixed A,B cards with scores x_i,y_j require a literal A-to-B binary matrix of row sums r_i=m-x_i and column sums c_j=a-m+y_j. All are possible iff the margins are in range and satisfy Gale–Ryser. A single bank is individually feasible iff its score bounds permit these margins: given its margin sequence, cyclically allocate each degree as consecutive slots around the other bank, starting after the previous slot. The other margin sequence differs by at most one, hence corresponds to a regular or near-regular tournament score pattern. Conversely the bounds are necessary. Any even near-regular card has a unique regular extension by one marked apex, with the apex losing to each degree-(m-1) site and beating each degree-m site. Thus even compatibility means regular compatibility after adjoining a suitably oriented apex to the smaller bank.

**Odd positive cases.** For a<=2 every a-card is isomorphic under relabeling, so any compatible larger bank works with every individually possible card on the smaller bank. At a=m,b=m+1, row margins are majorized by (m,m-1,...,1), using the Landau inequalities for the increasing A scores. B column margins are its scores, majorized by (m,m-1,...,0). The staircase matrix realizes the two extremal margin vectors simultaneously. For every k, the sum of largest k actual rows is bounded above by the staircase sum, while the concave sum sum_j min(k,c_j) is minimized by the extreme column vector. Thus every Gale–Ryser inequality holds.

**Odd negative cases.** Suppose 3<=a<=m-1, put t=m-a>=1, b=a+2t+1. Choose B with t+2 lowest scores equal to t and all remaining m-1 scores as equal as possible (floor/ceil) with total binom(b,2). This is a genuine score sequence. In the low run the Landau prefix condition at its endpoint is (t+2)t>=binom(t+2,2), equivalent to t>=1. In the rest, successive score increments are at most one, so prefix surplus over binom(k,2) is concave from that endpoint to b, where it is zero. The high scores are between t and m: subtract t from all entries, and their required total is ab/2, spread over m-1 nonzero slots of capacity a; this fits because b<=2(m-1) iff a>=3. Therefore B is individually admissible. But at least t+2 columns of its cross matrix are zero. Only m-1 columns can carry a win, whereas the sink (internal score zero) of a transitive A needs exactly m. That A is separately admissible since its margin bounds hold. The joint event is impossible.

**Even positive cases.** For a<=2 use relabeling. For a=3 every triple extends to a near-regular four-card by adding the apex, explicit from either score pattern (0,1,2) or (1,1,1). For any individually visible B, the equalized four-card row margins are feasible by the cyclic allocation compiler; relabel to the chosen near-regular extension. For a=m or m-1 use the odd balanced completion: add the free apex to the below-cap side when needed (both banks of size <=m+1).

It remains a=m-2 (imbalance four), for a>=4. Adjoin apex to A, giving k=a+1=m-1, b=k+3. Each individually admissible B has scores in [1,b-2]. The maximal score vector in majorization order is
```
B*=(1,1,1,3,4,...,b-4,b-2,b-2,b-2).
```
Indeed for the three low positions and the three high positions the bounds give the claimed extreme partial sums, and for the intervening positions ordinary Landau (or the complementary upper inequality) gives the transitive sums. Its c-vector is (0,0,0,2,3,...,k-2,k,k,k). The decreasing conjugate row margins are (k,k,k-1,...,3,3), corresponding to the increasing score vector of the small parent card
```
S*=(1,1,2,...,k-2,k-2).
```
Every strong k-card is majorized in scores by S*: all proper Landau prefix inequalities are strict, i.e. at least binom(j,2)+1, exactly the corresponding prefix of S*. Any a-card has a strong one-vertex extension: for several SCCs let the apex beat one vertex in the highest source SCC and lose to one vertex in the lowest sink SCC, producing paths both ways to every site; for a strongly connected card use mixed apex contacts. Choose this extension. Its row margins are majorized by the displayed conjugate row vector, and the actual B margins are majorized by the extreme c-vector. Again every Gale–Ryser cut passes. Delete apex. This proves imbalance four without enumerating individual apex possibilities or assuming B itself is strong.

**Even negative cases.** Let 4<=a<=m-3, put t=m-a>=3, b=a+2t. Choose B with t+2 lowest scores t-1 and all remaining m-2 scores nearly equal, with total binom(b,2). Its low endpoint Landau condition is t-1>=(t+1)/2, exactly t>=3. The high part is concave in prefix surplus as before. In the odd parent with apex on the small bank, subtract t-1 from B scores: remaining columns have total (a+1)b/2 and capacity a+1 over m-2 slots, which fits iff a>=4. Thus all B scores lie in [t-1,m], so B is individually admissible in the even board (regular parent compiler and deletion of apex). In the original even board the low B vertices must beat *all* a outside vertices to have degree at least m-1; hence only m-2 columns can carry an A-to-B win. Transitive A's sink needs at least m-1 such wins. It is individually admissible, for instance extend it in a balanced split of the odd parent and delete an external apex. Contradiction.

**Replay.** 107,446 individually admissible score pairs over 63 complementary splits at n=3..16. Enumerate Landau vectors, use exact Gale–Ryser, and for even extend A by all possible apex contacts; every classification bit agrees. This is a support test, not counts of isomorphism classes. Even within a successful split the completion law need not factorize: at n=7, fixed 3-card row vectors (3,2,1) and (2,2,2), fixed 4-card columns (0,1,2,3) and (1,1,2,2) have completion counts [[1,8],[3,15]], nonzero determinant -9. Thus uniform regular probability does not imply product independence just because P5 holds.

```js
const cache=new Map();
function scores(n){if(cache.has(n))return cache.get(n);let S=n*(n-1)/2,r=[];
 function dfs(a,s,last){let k=a.length;if(k===n){if(s===S)r.push(a.slice());return}
 for(let d=last;d<n;d++){let t=s+d;if(t<(k+1)*k/2||t+(n-k-1)*d>S||t+(n-k-1)*(n-1)<S)continue;a.push(d);dfs(a,t,d);a.pop()}}
 dfs([],0,0);cache.set(n,r);return r;
}
function odd(a,b,m){let r=a.map(x=>m-x).sort((a,b)=>b-a),c=b.map(x=>a.length-m+x);
 if(r.some(x=>x<0||x>b.length)||c.some(x=>x<0||x>a.length)||r.reduce((x,y)=>x+y,0)!==c.reduce((x,y)=>x+y,0))return false;
 let s=0;for(let i=0;i<r.length;i++){s+=r[i];if(s>c.reduce((t,x)=>t+Math.min(x,i+1),0))return false}return true;
}
function options(a){let seen=new Set,out=[];for(let mask=0;mask<(1<<a.length);mask++){
 let b=a.map((d,i)=>d+(mask>>i&1));let t=a.length-b.reduce((n,x,i)=>n+x-a[i],0);
 b.push(t);b.sort((x,y)=>x-y);let k=b.join(",");if(!seen.has(k)){seen.add(k);out.push(b)}}return out;}
let checks=0,splits=0;
for(let n=3;n<=16;n++)for(let a=1;a<=n/2;a++){
 let b=n-a,m=n>>1,as=scores(a),bs=scores(b),ao=n%2?as.map(x=>[x]):as.map(options);
 let mat=ao.map(OS=>bs.map(B=>OS.some(A=>odd(A,B,m))));
 let av=mat.map(row=>row.some(Boolean)),bv=bs.map((_,j)=>mat.some(row=>row[j])),bad=false;
 for(let i=0;i<as.length;i++)if(av[i])for(let j=0;j<bs.length;j++)if(bv[j]){checks++;if(!mat[i][j])bad=true}
 const predicted=n%2?a>=3&&a<m:a>=4&&a<=m-3;
 if(predicted!==bad)throw Error("classification");splits++;
}
if(checks!==107446||splits!==63)throw Error("count");
```

## 2. The exact minimum score defect on odd two-bank completions

For individually feasible cards, let R=sum r_i=sum c_j, and sort r decreasing. Put
```
D=max_{0<=k<=a}(sum_{i<=k}r_i-sum_j min(k,c_j)).
```
Then D is exactly half the minimum total absolute full-score error relative to regularity while both internal cards remain FIXED. Indeed the ordinary row-to-column capacity flow has maximum value R-D (unit edges, marginals as upper bounds). Its resulting partial row/column sums have total deficits D each; treating its zero positions as B-to-A arcs yields a full tournament of total absolute score defect 2D. Conversely take any completion with T cross ones, row excess E_r/deficit D_r, column excess E_c/deficit D_c. Removing at most E_r+E_c ones from excessive rows and columns gives a feasible partial flow of size at least T-E_r-E_c. Thus R-(T-E_r-E_c)=D_r+E_c>=D; the total absolute score error is 2(D_r+E_c) because T-R=E_r-D_r=E_c-D_c. This is the exact two-shore deficit register. It agrees with Hadamard's more general partial-board mincut result, and does not count edits of fixed arcs.

## 3. Even near-regular spectral seam: exact quantitative apex defect

Let A be a skew sign matrix on n even sites, s=A1 in {+1,-1}^n, P=I-J/n. The regularizing apex gives B=[[A,-s],[s^T,0]]. Let 
```
G=tr(A^4)-[2+(n-2)(n+1)^2],
E=||As+1||^2,
Delta=||BB^T-((n+1)I-J_(n+1))||_F^2.
```
For n>=4, exactly
```
Delta = G+4E,       G<=Delta<=(n+1)G.
```
Proof: B1=0, tr(BB^T)=n(n+1), hence Delta=tr(B^4)-n(n+1)^2. From the two-block multiplication, tr(B^4)=tr(A^4)+4||As||^2+2n^2. Also 1^T As=-n, so ||As||^2=n+E. Substitution gives the identity. For the bound use the constant/centered splitting T=A/n=[0,-v^T;v,C], v=s/(n sqrt(n)), C=PAP/n. Then tr T^4=2||v||^4+4||Cv||^2+||C^2||_F^2. Rank(C)<=n-2 (skew on odd dimension); by Cauchy, ||C^2||_F^2 >=[(n-1)/n-2/n^2]^2/(n-2). Moreover ||Cv||^2=E/n^5. Thus G>=4E/n, as asserted. This strengthens the shared equality theorem into an exact integer-valued comparison: G=0 iff B is doubly regular, and every incorrect equal-score-marked common-neighbor pair on the completed board charges at least 32 to Delta when n+1=3 mod4. No DRT existence at all admissible orders is inferred. The exact replay over every near-regular board at orders 4 and 6 gives 2,664 boards, 240 equalities (all at 6); identity and both inequalities hold throughout.

## 4. Two branches of the even equality arithmetic: sharp at reverse-defect r=2 and r=3

This independently checks the emerging intermediate spectral family and distinguishes the half-Singer shell from the ordinary Singer shell. If an even nonconference equality board has constant score magnitude d, its two sign shores are internally regular of odd order m=n/2. Put d=m-2r>0. As shown by splitting the two constant modes, all zero-sum squared singular values equal L=[n(n-1)-2d^2]/(n-2)=m+4r-4r(r-1)/(m-1). The same-shore off-diagonal Gram entry is
```
g=(d^2-2m+1)/(m-1)=m-1-4r+4r(r-1)/(m-1).
```
For two equal-score skew rows its value is 2 mod4: the number of disagreements outside their two named positions is odd. Hence the exact necessary arithmetic alternatives are
```
m=3 mod4:  r(r-1)=0 mod(m-1);
m=1 mod4:  r(r-1)=(m-1)/2 mod(m-1).
```
Do not drop the second branch. In particular r=2 has no genuinely intermediate d>1: the only positive-d possible m in either congruence is 5, giving d=1. For r=3, the only genuine intermediate possibility is m=13,d=7 (m=7 gives d=1). That possibility is realized by a genuinely non-DRT shore, independently found in a finite cyclic search. On Z/13 choose skew U with positive steps {1,3,7,8,9,11} and reverse-arc incidence D from {0,1,4}. Let X=J-2D, and put A=[[U,X],[-X^T,-U]]. All blocks commute in the mixed equation because the matrices are circulant. Direct U autocorrelation equals -3 for h in +/-{1,3,4} and 1 at other nonzero shifts; such h are exactly the differences in D. Consequently diagonal Gram block=23I+2J, cross Gram zero. Score magnitude 7, constant eigenvalues 49 twice, centered eigenvalues 23 repeated 24. This reaches the r=3 half-Singer parameter m=2r(r-1)+1, unlike a symmetric design which cannot have parameters (13,3,1/2). It is a complementary autocorrelation pair rather than a DRT-shore construction.

Independent exact cyclic checks also agree with the peer's r=1 permutation-complement family and the r=6 Singer example: on m=31 use Paley U and D={0,1,3,8,12,18}, all nonzero differences once, giving n=62,d=19, centered L=51. We do not claim either of those as an exclusive new discovery. For any r, the two congruences show that the possible m are finite (r>=2), with m<=2r(r-1)+1, and no intermediate solutions below the first respective shells. Existence/classification for larger r remains open. This is an actual spectral equality theorem within finite numerical tournaments; it does not imply P5 for infinite laws.

## 5. Context and boundaries

The original source P5 is a nullity implication, not product independence; its singleton selection proof uses exact tail bias fibers and requires the full Borel domain. Our classification is restricted to complementary induced vertex banks and balanced-board numerical full-support laws. It neither contradicts the peer two-shared-anchor fairness criterion nor derives numerical representation from qualitative axioms. The exact first odd/even failure and finite regularization ideas connect the [odd/even landscape correction](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [named outdegree inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), and [global score correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832). They show exactly which finite score obstruction survives the odd/even apex seam; the separate open questions of actual Collatz, Chan–Pak, and unrestricted qualitative representation remain open.
