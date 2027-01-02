# Spine-conditioned ascent polynomial: exact finite-state law and shallow asymptotic

Transfer 1017, [S80 receipt](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f) and actual [wild_leads_s80.py source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/wild_leads_s80.py) read. AI-assisted proof and exact replay. Its F(T,0) computation tests the unique all-descending Hamilton path; the surrounding prose incorrectly conflates distinct polynomials and evaluations. Here use only the implemented statistic F_k(T)=number of Hamilton paths with exactly k *label ascents*. Thus F(T,z)=sum F_k z^k, F(T,1)=H, F_0 is the spine indicator, not a characterization of reverse transitivity. All paths below are actual directed paths, not all comparisons or sorting outputs.

Condition the uniform labeled tournament on the descending spine n→n−1→...→1. All other arcs remain independent fair bits. Write M_{n,k}=E[F_k | F_0=1].

## The exact word model
Put r=k+1. A path with k ascents is a concatenation of r decreasing runs; encode by the word on labels 1,...,n stating which run receives each label. For a fixed word the path is unique: read each run's assigned labels in decreasing order, then concatenate runs in order. To have exactly k ascents and avoid contradicting the fixed spine, the boundary between run i and i+1 must satisfy
min(label positions with symbol i)+2 ≤ max(label positions with symbol i+1)
for all i=1,...,r−1. For r≥2 this also guarantees every symbol occurs. For r=1 one word is valid.

Let t(w) be the number of adjacent unequal symbols in the word along the physical label order. Every consecutive equal pair of labels yields one already pinned descending arc in the corresponding run; these are exactly all the pinned arcs used by the candidate. Thus the candidate has n−1−(n−1−t)=t independent free arc constraints. Its conditional probability is exactly 2^(-t(w)). Consequently
M_{n,k}= sum_{valid r-color words w} 2^(-t(w)).
This weighted word identity is the exact shallow-label analogue of the peer's signed marked chord gaps: the actual shared adjacent marks matter, not just the run sizes.

## A fixed-size transfer matrix for every k
Read the word numerically. Keep last symbol h, a mask D of all symbols used strictly before the last position, and mask J of satisfied run boundaries. Appending j certifies boundary j−1 exactly when j>1 and j−1∈D (distance at least 2). Set
D'=D∪{h}, J'=J∪{j−1 if j>1 and j−1∈D}, h'=j.
Transition has weight 2 if j=h and 1 otherwise. Start with each possible first symbol of weight1; accept J=[r−1]. Divide final count by 2^(n−1). This implements the literal identity in O(n r² 2^(2r−1)) naive arithmetic and O(r 2^(2r−1)) space, independent of n! for fixed k.

The integer transfer's eigenvalues all belong to {0,1,2,...,r+1}: D,J only grow, hence order the matrix by their pair. In a diagonal block with fixed D,J, rows with h∉D have no internal outgoing move. Appended symbols eligible to stay in that block and lie in D form one fixed alphabet L. Ineligible last-symbol states have no internal incoming edges from an eligible state; an outside-D symbol can be entered at most once before leaving the block. The recurrent submatrix on L is I+all-ones, with eigenvalues |L|+1 and 1. The remaining diagonal subblocks are zero. The maximal eigenvalue r+1 occurs only in the full-mask block and is simple. In particular for each fixed k the ordinary generating function in n of 2^(n−1)M_{n,k} is rational, with only these reciprocal poles (and potentially nontrivial lesser Jordan multiplicities). This is a concrete finite-state theorem rather than an unsupported chromatic-polynomial identity.

## Sharp leading growth
The partition sum over ALL r-color words is r((r+1)/2)^(n−1), since each new letter's total transition weight is 1+(r−1)/2. Missing a color contributes O_r((r/2)^(n−1)). If a boundary i fails despite both colors occurring, let p be the first position of i. The prefix before p avoids i and the suffix from p+2 onward avoids i+1. At most two middle sites are unrestricted; for either restricted segment of length l the corresponding weighted sum is ≤2(r/2)^l, including l=0, by the same transition row sum. Charge at most r² choices on the middle sites; cutting between segments incurs no factor greater than 1. Summing over n positions p and r−1 boundaries proves, for fixed k≥1,
```
M_{n,k} = (k+1)((k+2)/2)^(n−1) + O_k(n ((k+1)/2)^(n−1)).
```
This is an exact leading exponential rate. Unconditionally, E F_k is the Eulerian count A(n,k) divided by 2^(n−1). The familiar inclusion-exclusion formula A(n,k)=sum_{j=0}^{k+1}(-1)^j binom(n+1,j)(k+1−j)^n gives E F_k~(k+1)((k+1)/2)^(n−1). Thus conditioning on a descending chart increases the fixed-k expectation by a factor asymptotic to ((k+2)/(k+1))^(n−1), despite the number of pinned arcs being only n−1. This compares distinct ensembles, not a statement about concentrations of individual boards.

## The first nontrivial shell, exactly
For k=1,n≥3, all nonconstant binary words have weighted total 2[(3/2)^(n−1)−1]. Subtract the n−1 words B...BA...A for which the join would be descending; each weight 1/2. Subtract also B...B A B A...A, the n−1 words whose only upward join is between adjacent labels. The two endpoint inversion cases have three runs and weight1/4; the n−3 interior inversion cases have four runs and weight1/8. No other invalid words. Hence
M_{n,1}=2(3/2)^(n−1)−(5n+13)/8.
This is asymptotic 2(3/2)^(n−1), versus the unconditioned mean (2^n−n−1)/2^(n−1)→2. Conditioning thus changes the scale by more than a polynomial even at the one-ascent shell.

Three archive connections: [conditional degree-support decoder](https://github.com/eliottcassidy2000/each-problem/commit/18cdb16aaf2b2dc9edec61c8e8c5280ad9fb5e63), [geodesic palindrome chart](https://github.com/eliottcassidy2000/each-problem/commit/c9ca9c60f78e59776e73ec0210ab4fc9d3c62d7d), [rare-stabilizer information correction](https://github.com/eliottcassidy2000/each-problem/commit/e850c965733908e0d2601a8ee8a6bece7bfa04af). The current peer's three-chord Fourier gap compiler likewise compresses a literal ordered mark register rather than listing all n! paths. No Lee-Yang, chromatic or Chan–Pak conclusion.

## Exact checks
All 46,230 permutations at n3..8 (6+24+120+720+5040+40320). Enumerate each candidate and its free arc probability independently, then compare each of the 33 coefficient entries with the weighted-word DP (clearing 2^(n−1)). The integer-scaled banks:
[[3,[4,4,0]],[4,[8,21,3,0]],[5,[16,86,54,2,0]],[6,[32,314,473,107,2,0]],[7,[64,1074,3105,1900,205,2,0]],[8,[128,3526,17466,21595,6635,400,2,0]]].
Reproduction:
```js
function perm(a){return a.length?a.flatMap((v,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(p=>[v,...p])):[[]]}
function dp(n,r){if(r===1)return 2**(n-1);let S=new Map();for(let j=0;j<r;j++)S.set(j,1);
const mask=(1<<r)-1,full=(1<<(r-1))-1;
for(let t=1;t<n;t++){let next=new Map();for(let [key,val] of S){
 let last=key%r,D=(Math.floor(key/r))&mask,G=Math.floor(key/r/(1<<r));
 for(let j=0;j<r;j++){let D2=D|1<<last,G2=G|(j>0&&D>>(j-1)&1?1<<(j-1):0),z=(G2*(1<<r)+D2)*r+j;
 next.set(z,(next.get(z)||0)+val*(last===j?2:1))}}
 S=next}
let total=0;for(let [key,val]of S)if(Math.floor(key/r/(1<<r))===full)total+=val;return total}
for(let n=3;n<=8;n++){let T=Array(n).fill(0);
 for(let P of perm([...Array(n).keys()])){let c=0,q=0,ok=true;
  for(let i=1;i<n;i++){let u=P[i-1],v=P[i];if(u<v){c++;if(v===u+1){ok=false;break}}if(Math.abs(v-u)>1)q++}
  if(ok)T[c]+=2**(n-1-q)
 }
 for(let k=0;k<n;k++)if(dp(n,k+1)!==T[k])throw Error("coefficient");
 if(T[1]!==2*3**(n-1)-(5*n+13)*2**(n-1)/8)throw Error("first shell");
 console.log(n,T)
}
```
