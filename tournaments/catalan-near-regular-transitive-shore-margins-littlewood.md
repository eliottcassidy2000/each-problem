# Catalan classification of two-transitive-shore score margins and exact regular dichromatic rigidity (S592)

Source [S592 historical session](https://github.com/eliottcassidy2000/math/commit/c8925a91395f69058dec55cf068a049dfe953950) proves the half-turn comparator has dichromatic number ≤2 and enumerates regular tournaments up to order nine. Here is an all-order structural closure for that regular dichromatic assertion, followed by a new even-order marked score-margin count.

## 1. All-order regular dichromatic rigidity

Let T be regular of order 2m+1, m≥1. If it admits a partition into two transitive vertex sets, each set has size at most m+1 because its first vertex beats its other vertices. Thus the sizes are m and m+1. Let their ordered vertices be A_i (1≤i≤m), B_j (1≤j≤m+1), increasing from source to sink. The cross-incidence matrix M_ij=1[A_i→B_j] must have row sums i and column sums m+1−j. The only such binary matrix is M_ij=1[j≤i]. One proof: the last column has sum0, the first sum m, so remove both, leaving the same descending staircase after dropping the now-empty first row; induction. Equivalently the row and column margins are conjugate Ferrers diagrams.

The displayed arcs form the carousel C_(2m+1). To see this, use the projective-chart representation with two transitive shores: each B_j is in the gap immediately before A_j in the projective order B1,A1,...,Bm,Am,B_(m+1), and lift B sites antipodally. In that chart A_i beats B_j precisely when B_j occurs earlier (j≤i); both shores retain their own order. Since this is a regular half-turn tournament, it is the carousel. Conversely the carousel has a partition into its two complementary arcs of lengths m and m+1. So for odd regular tournaments, dichromatic number 2 is equivalent to carousel (and also to local transitivity). The finite source census is not needed. There are exactly 2m+1 unordered transitive bipartitions of the carousel: a transitive shore of size m+1 has a unique source, and therefore equals its source plus its entire out-neighborhood, and each such shore gives a transitive complement.

## 2. Even near-regular case: a Catalan margin language

Let T have order 2m, with every outdegree either m−1 or m (exactly m of each). A marked transitive bipartition has shore sizes either m,m or m+1,m−1, since each size ≤m+1. In either case order each shore by its internal arcs.

For balanced shores define a_i=1[deg^+(A_i)=m] and b_j=1[deg^+(B_j)=m−1]. The cross matrix has row sums
    r_i=i−1+a_i
and column sums
    c_j=m−j+b_j.
These are respectively nondecreasing and nonincreasing regardless of the bits. The basic necessary equal sums means Σa=Σb.

Claim: a marked binary margin-word pair (a,b) is realized by at least one cross matrix iff
    Σ_{i=m−k+1}^m a_i ≤ Σ_{j=m−k+1}^m b_j  for all 1≤k≤m
with equality at k=m.
Proof: use the classical binary-margin criterion (Gale–Ryser): for nonincreasing row sums, existence is equivalent to total equality and the sum of the k largest row sums ≤ Σ_j min(k,c_j). For baseline r_i=i−1 and c_j=m−j both sides equal k m−k(k+1)/2. On the left the extra bit contribution is the last k a_i's; on the right b_j contributes exactly when j>m−k. This proves necessity and sufficiency.

Reading pairs from right to left, a height increment b−a is +1 for (0,1), −1 for (1,0), and zero in two distinguishable colors (0,0),(1,1). The suffix inequalities are exactly the nonnegative returns of this two-colored Motzkin walk. Their count is the Catalan number C_(m+1). Explicit bijection: begin U, replace up by UU, down by DD, the two level colors by UD or DU, end D. The result is a Dyck path of semilength m+1, invertible by the pairs between the initial U and final D. In particular the count is not the product of independent row/column word counts, and is about *marked margin profiles*, not unmarked tournament isomorphism counts.

Uniqueness theorem: a feasible pair has a unique cross matrix iff a=b. Indeed if a=b, the matrix is lower strict triangular with optional diagonal a_i and its margins are exactly the specified ones. More generally a binary matrix is uniquely determined by margins iff its row supports are nested: incomparable rows produce a 2×2 switch preserving margins, so uniqueness necessitates nesting; conversely with sorted row and column margins, nested supports give the Ferrers matrix up to equal identical rows and columns, so guarantee uniqueness. Here the sorted nested matrix with row sums i−1+a_i has column sums m−j+a_j, as direct counting shows. Therefore b=a is necessary and sufficient. Exactly 2^m of the C_(m+1) feasible marked profiles have unique lifts.

## 3. One-apex completion without changing the chosen partition

The unique regular completion to 2m+1 vertices pads by one new vertex x, which beats the m original high-score vertices and loses to the m low-score vertices. It preserves the existing partition as a transitive bipartition iff x fits in one shore's transitive order. In A that means a is nondecreasing (zeros then ones); in B it means b is nonincreasing (ones then zeros). A nondecreasing a maximizes every suffix sum among words of its weight, hence feasibility forces b=a. A nonincreasing b minimizes every suffix sum, likewise forces a=b. Conversely among the equal-word profiles any common monotone word admits x in the relevant shore. There are exactly 2m such profiles (the two monotone families of m+1 words each, with overlap the two constants). All these cross matrices are unique. This only asks whether the *given* marked partition extends; a failing profile may have a different partition that extends.

If the two shore sizes are m+1,m−1, use the same high word on A and low word on B. The first A vertex is forced high (its m internal wins exhaust its budget), the last A vertex is forced low (it can beat at most m−1 cross vertices). Their rows are all-zero and all-one, respectively, so removing both reduces the cross-margin problem exactly to the balanced (m−1)×(m−1) problem, with a the interior A bit word. Thus there are C_m feasible profiles and 2^(m−1) with unique cross matrix, including m=1 with an empty shore. Only B can accept the apex (A would have size m+2, impossible in an odd regular tournament). Its word b must be nonincreasing, so a=b as above. There are m such profiles. These are exact marked Catalan and monotone boundaries.

## 4. Replay on actual matrices

```js
let out=[];
function cat(k){let c=1;for(let i=1;i<=k;i++)c=c*2*(2*i-1)/(i+1);return c}
for(let m=1;m<=4;m++){
 let hist=new Map;
 for(let z=0;z<2**(m*m);z++){
  let r=Array(m).fill(0),c=Array(m).fill(0);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)if(z>>>(i*m+j)&1){r[i]++;c[j]++;}
  let a=r.map((x,i)=>x-i),b=c.map((x,j)=>x-(m-j-1));
  if([...a,...b].some(x=>x!==0&&x!==1))continue;
  let k=a.join("")+":"+b.join("");hist.set(k,(hist.get(k)||0)+1);
 }
 let unique=0,extend=0;
 for(let [k,v] of hist){
  let [a,b]=k.split(":");if((v===1)!==(a===b))throw Error("unique");
  if(v===1)unique++;if(/^0*1*$/.test(a)||/^1*0*$/.test(b))extend++;
 }
 if(hist.size!==cat(m+1)||unique!==2**m||extend!==2*m)throw Error("totals");
 out.push([m,hist.size,unique,extend,[...hist.values()].reduce((a,b)=>a+b,0)]);
}
console.log(out);
// [1,2,2,2,2],[2,5,4,4,6],[3,14,8,6,26],[4,42,16,8,158]
```

## Scope

The odd regular dichromatic uniqueness extends S592 unconditionally; the even near-regular Catalan language is for marked transitive bipartitions and their score words. It neither counts all almost-regular isomorphism types nor proves the Lonely Runner conjecture or its tight-set classification.
