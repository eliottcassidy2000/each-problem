# S89 transfer: upset monotonicity fails, but its star-conditioned mean is exact

Pinned [archive S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3) reports finite checks through six vertices and conjectures that correcting any upset (i→j with lower outdegree at i than at j) strictly decreases Hamilton path count H. Distinguish deterministic local sign, mean sign, and actual Morse minima.

## 1. Minimal counterexamples from complete class enumeration

Let masks A_i encode out-neighbors as bit sums 2^j. At n=7 take
 A=[96,33,19,7,11,28,62], scores=[2,2,3,3,3,3,5].
Arc 0→5 is an upset, yet H=123 before and after reversal. At n=8 take
 A=[136,9,3,52,7,23,63,126], scores=[2,2,2,3,3,4,6,6].
Arc 0→3 is an upset. The count is H=173 before and H=177 after reversal, a genuine increase. Another independent random witness at n8 is [114,232,123,129,138,24,184,37], arc 7→0, H=353→355. Thus strict monotonicity already fails at seven and even weak monotonicity fails at eight. An ordinal source or sink padding vertex preserves H exactly (all paths start at the source/end at the sink), and shifts both endpoint scores equally or neither, so both counterexample families persist through every larger n.

The exact census generates all isomorphism classes by vertex extension: starting at the singleton, append each possible out-neighbor mask to every canonical tournament. Canonicalize by sorting outdegrees and minimizing the whole adjacency bit string over every permutation inside tied score groups. Isomorphism preserves scores; this procedure misses no possible identification. For each class count every named upset in that representative, not automorphism edge orbits or labeled board weights. With delta=H(before)−H(after), counts are:

| n | classes | upset arcs (one representative ea.) | delta=0 | delta<0 | weak local minima | weak local maxima |
|---:|---:|---:|---:|---:|---:|---:|
|2|1|0|0|0|1|1|
|3|2|0|0|0|1|1|
|4|4|1|0|0|1|1|
|5|12|10|0|0|1|2|
|6|56|108|0|0|1|3|
|7|456|1568|2|0|1|8|
|8|6880|36836|22|40|1|12|

Every weak local minimum through eight is transitive, even though the proposed proof via upset monotonicity fails. No all-order local-minimum theorem is proved here. Strict local minima are empty for 2≤n≤8 (a transitive board has adjacent flips to another transitive board, and there are no other weak minima in the checked range). At seven the true weak maxima have eight classes and at eight twelve; this is a different statistic from the archive's sampled attraction frequencies.

### Exact path derivative without re-running the flipped board

Let E_i(U) count Hamilton paths on U ending at i, S_i(U) count paths on U starting at i. For arc i→j and W=V minus {i,j}, paths lost and gained under reversal are exactly those containing the marked consecutive arc in the corresponding direction. Thus
 delta = sum_(U subset W) [E_i(U+i) S_j((W\U)+j) − E_j(U+j) S_i((W\U)+i)].
Both path banks avoid the other endpoint; the marked arc is never used prematurely. A pair of standard subset DPs supplies all derivatives. This is an exact physical read rather than a score approximation.

## 2. Why the heuristic has the right sign on average

Fix all arcs incident to i or j, including i→j. Let m=n−2, a=#outside vertices beaten by i, b=#outside vertices beaten by j (so scores are a+1 and b). Orient all arcs among the m outside vertices independently and fairly. Then

 E[delta | the two marked stars] = m! 2^(2−m) (b−a),  n≥3.

In particular a strict upset requires b−a≥2 and gives a strictly positive conditional mean, even though individual boards can reverse the sign. This means the score heuristic preserves its leading *expectation* on a literal marked chart.

Proof: treat consecutive i,j as a single block in a Hamilton ordering. If the block is first there are b choices of following neighbor, if last m−a choices of preceding neighbor; compare reversed block b↔a and i↔j. Each choice admits (m−1)! external orderings, probability 2^−(m−1). Their difference contributes 2(b−a)(m−1)!2^−(m−1).
For each of the m−1 interior positions, require distinct predecessor x with x→i, successor y with j→y. Their number is (m−a)b−c_{ji}, where c_{ji}=#{x:j→x→i}. The reverse count is (m−b)a−c_{ij}. The overlap correction difference c_{ji}−c_{ij}=b−a, so the difference is (m−1)(b−a). Each such pair admits (m−2)! external orders at a fixed interior position, probability 2^−(m−2). All m−1 positions together give (m−1)(m−1)!2^−(m−2)(b−a). Adding the endpoint contribution gives the stated formula. At m=1 the interior term is absent and the same formula follows directly. Exact check: 340 two-star banks over n=3..6, all 16,932 outside orientations, no discrepancy.

## 3. A separate exact sorting potential and the one-flip transitive formula

The number of directed triangles is binom(n,3)−sum_i binom(s_i,2). Reversing i→j with s_i≤s_j decreases this number by s_j−s_i+1, exactly. Any nontransitive tournament has a directed triangle, which contains an arc with nondecreasing scores. Hence there is always a triangle-decreasing flip and a finite greedy route to transitivity. These flips need not decrease H. This proves a different potential termination law, not the archived Morse conjecture.

A single reversed edge from i to j in a transitive order, with d=j−i−1 intervening vertices, gives 2^d+1 Hamilton paths for d≥1. All pre-interval vertices must come first, all post-interval last, in their forced order. Within the interval, any Hamilton path either uses the original increasing order (when d≥1) or uses the only descending edge j→i. For the latter choose independently the subset of intervening sites placed before j; their order and the order after i are both forced. At d=0 the increasing path is unavailable and H=1, not 2. This corrects the distance convention.

## Replay code for the complete class census

```javascript
function canon(A){let n=A.length,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c},s=A.map(pc),groups=[];for(let d=0;d<n;d++){let g=[];for(let i=0;i<n;i++)if(s[i]===d)g.push(i);if(g.length)groups.push(g)}let best=Infinity;function rec(g,p,rest){if(g===groups.length){let z=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]>>p[j]&1)z+=2**k;if(z<best)best=z;return}if(!rest.length){rec(g+1,p,g+1<groups.length?groups[g+1]:[]);return}for(let i=0;i<rest.length;i++)rec(g,[...p,rest[i]],rest.filter((_,k)=>k!==i))}rec(0,[],groups[0]);return best}
function decode(n,z){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(Math.floor(z/2**k)%2)A[i]|=1<<j;else A[j]|=1<<i;return A}
function gen(n,prev){let set=new Set;for(let z of prev){let a=decode(n-1,z);for(let s=0;s<1<<(n-1);s++){let A=a.map((x,i)=>x|((s>>i&1)===0?1<<(n-1):0));A.push(s);set.add(canon(A))}}return [...set]}
function reads(A){let n=A.length,F=1<<n,T=F-1,P=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1)P[j]|=1<<i;function dp(B){let D=new Int32Array(F*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let s=1;s<F;s++)for(let i=0;i<n;i++){let v=D[s*n+i];if(v)for(let b=B[i]&~s;b;b&=b-1){let k=b&-b,j=31-Math.clz32(k);D[(s|k)*n+j]+=v}}return D}let D=dp(A),E=dp(P),H=D.slice(T*n).reduce((a,b)=>a+b,0),pc=x=>{let c=0;for(;x;x&=x-1)c++;return c},scores=A.map(pc),diff=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1){let X=T^(1<<i)^(1<<j),v=0;for(let S=X;;S=(S-1)&X){let R=X^S;v+=D[(S|1<<i)*n+i]*E[(R|1<<j)*n+j]-D[(S|1<<j)*n+j]*E[(R|1<<i)*n+i];if(!S)break}diff.push({i,j,v,up:scores[i]<scores[j]})}return {H,diff,scores}}
let classes=[0];for(let n=2;n<=8;n++){classes=gen(n,classes);let u=0,z=0,b=0,mi=0,ma=0;
for(let c of classes){let {diff}=reads(decode(n,c));for(let e of diff)if(e.up){u++;if(e.v===0)z++;if(e.v<0)b++}if(diff.every(e=>e.v<=0))mi++;if(diff.every(e=>e.v>=0))ma++}
console.log(n,classes.length,u,z,b,mi,ma)}
```

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [theta-band separation](https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943), [reverse-Markov rare gaps](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). Cauchy's [score/H Markov collision](https://github.com/eliottcassidy2000/each-problem/commit/fcb140936f99ad3494c1c88a24329b02307e18fd) is precisely the complementary phenomenon: a score read is not a closed transition state. The conditional mean identity restores one useful exact property even when deterministic monotonicity fails. Next: characterize the variance conditional on the two stars, or find a nontransitive local minimum beyond eight.
