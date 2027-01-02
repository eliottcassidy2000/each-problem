# Exact marked-rank run compiler and sharp prime-power gap register

Jan 2, 2027. The twin-chain run observation in [this Slack reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798898587194949) and the prime-power run periodicity in [this reply](https://app.slack.com/archives/C0CR5PHT4LR/p1798898574630469) motivate the marked refinement below. It applies to arbitrary tournament quotients, not just the staircase.

Let Q be a tournament whose label i is replaced by a transitive chain of length l_i. Each Hamilton path collapses to a directed word in Q, with r_i nonempty maximal runs of label i. A lift is a choice of ordered nonempty bins of vertices for each chain; the order within a bin is uniquely increasing. If no marks are imposed the weight is r! S(l,r), with S the Stirling number of the second kind.

## One endpoint

For a fixed start vertex of rank a in its chain of length l, the first run must contain that vertex and no vertex of rank <a. Inclusion-exclusion on the r−1 other bins gives exactly
[
 L(l,r,a)=\sum_{j=0}^{r-1}(-1)^{r-1-j}\binom{r-1}{j}j^{a-1}(j+1)^{l-a}.
]
Here 0^0=1. Indeed, with j other bins still available, each of the a−1 earlier ranks has j choices and each of the l−a later ranks has j+1. The endpoint guarantees its own bin nonempty. An end vertex of rank b has weight L(l,r,l+1−b) by reversing the bins and the chain order. When start and end chains differ, their weights multiply, together with all unmarked chain weights.

## Two endpoints in one chain

For distinct start and end ranks a,b and r>=2, the first and last bins are forced nonempty by the marks. For each unmarked vertex of rank x, with j other bins available, it has j+1[x>a]+1[x<b] choices. Hence the weight with both marks is
[
 L_2(l,r,a,b)=\sum_{j=0}^{r-2}(-1)^{r-2-j}\binom{r-2}{j}
 \begin{cases}
 (j+1)^{a-1+l-b}(j+2)^{b-a-1}, & a<b,\\
 (j+1)^{b-1+l-a}j^{a-b-1}, & a>b.
 \end{cases}
]
For r=1 both marks are compatible exactly if a=1,b=l (the sole run must use all vertices). Sum the product of weights over directed quotient words with the specified first and last chain and all chain labels present. This computes the entire named endpoint matrix exactly. Restrict r_i<=l_i for finite enumeration.

## Rank is genuinely visible; gap compression modulo prime powers

Consider C3 with chains (l,1,1), start at rank a in the long chain, and leave end unspecified. The only possible run words from that chain are ABC or ABCA. Their weights add to 1[a=1]+L(l,2,a)=2^(l−a). Thus every start rank is distinct over the integers, including l=2. For the end rank b the reverse result is 2^(b−1). Chain IDs alone cannot retain the marked endpoint matrix. The smallest strong example has four vertices: a directed triangle with one length-two chain; fixing a start in the previous singleton chain gives different end counts 0,1 on its two ranks.

For a prime power p^s, set lambda=the exponent of the unit group (Z/p^s)^*. Replace each independent unmarked gap length g in a marked chain, or entire unmarked chain length, by itself if g<s and otherwise its representative in [s,s+lambda−1] modulo lambda. In a single-mark chain the gaps are a−1,l−a; in a double-mark chain they are the three gaps before, between and after the two distinguished ranks, with their original order preserved. For each integer base j, j^g mod p^s is preserved: for a nonunit both powers vanish when g>=s, and for units use lambda. All the displayed weights therefore agree modulo p^s for every r. When comparing boards of different lengths, sum over the union of the two finite word banks: any run count exceeding a chain length has weight zero, by the allocation interpretation. Consequently the entire marked endpoint count for corresponding marks is preserved modulo p^s. Each doubly marked chain compresses to at most 2+3(s+lambda−1) vertices; singly marked to 1+2(s+lambda−1); unmarked to s+lambda−1.

The one-gap run register is sharp as a universal local weight register, not a claim about the least quotient for a single Hamilton count. In the one-start-mark case a=1 and g=l−1, the sequence L(l,r,1) is the forward-difference sequence of f(j)=(j+1)^g at zero. Equality of all r-weights modulo p^s is equivalent to equality of f(j) at every nonnegative integer j, since Newton's binomial inversion is integral. For distinct g,g', equality of all powers at all positive bases forces both exponents >=s (evaluate base p), and their difference divisible by lambda (evaluate all units). Conversely these conditions suffice. Thus neither the s threshold nor the unit period can be uniformly improved for this local register.

## Exact replay

All eight labeled three-vertex quotient orientations and all 27 chain triples in {1,2,3}^3. For each board enumerate directed run words, multiply exact allocation weights for every distinct ordered endpoint pair, and compare to ordinary subset Hamilton DP seeded at that start. 6,912 endpoint counts agreed. A first strong witness uses quotient edges 0->2,2->1,1->0 (mask 2 with lexicographic edge bits), lengths (1,1,2), start (1,1), ends (2,1) and (2,2): counts 0 and 1. (Equivalently the displayed cycle is interpreted using mask 2: 0->2, 2->1, 1->0.)

Replay kernel:
```js
function C(n,k){let v=1;for(let j=1;j<=k;j++)v=v*(n+1-j)/j;return v}
function W(l,r,a,b){
 if(r===0)return 0;
 if(a===null&&b===null){let s=0;for(let j=0;j<=r;j++)s+=(-1)**(r-j)*C(r,j)*j**l;return s}
 if(a===null){a=l+1-b;b=null}
 if(b===null){let s=0;for(let j=0;j<r;j++)s+=(-1)**(r-1-j)*C(r-1,j)*j**(a-1)*(j+1)**(l-a);return s}
 if(r===1)return +(a===1&&b===l)
 let s=0;for(let j=0;j<=r-2;j++)s+=(-1)**(r-2-j)*C(r-2,j)*(a<b?(j+1)**(a-1+l-b)*(j+2)**(b-a-1):(j+1)**(b-1+l-a)*j**(a-b-1));return s
}
let checks=0;
for(let mask=0;mask<8;mask++){
 let q=Array.from({length:3},()=>Array(3).fill(0)),z=0;
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){q[i][j]=(mask>>z++)&1;q[j][i]=1-q[i][j]}
 for(let u=1;u<=3;u++)for(let v=1;v<=3;v++)for(let w=1;w<=3;w++){
 let ls=[u,v,w],n=u+v+w,vs=[];for(let i=0;i<3;i++)for(let a=1;a<=ls[i];a++)vs.push([i,a]);
 let runs=[0,0,0],pred=Array.from({length:n},()=>Array(n).fill(0));
 function dfs(first,last){
 if(runs.every(r=>r>0))for(let s=0;s<n;s++)if(vs[s][0]===first)for(let t=0;t<n;t++)if(s!==t&&vs[t][0]===last){let prod=1;for(let i=0;i<3;i++)prod*=W(ls[i],runs[i],first===i?vs[s][1]:null,last===i?vs[t][1]:null);pred[s][t]+=prod}
 for(let i=0;i<3;i++)if(q[last][i]&&runs[i]<ls[i]){runs[i]++;dfs(first,i);runs[i]--}}
 for(let i=0;i<3;i++){runs[i]++;dfs(i,i);runs[i]--}
 for(let s=0;s<n;s++){let dp=Array.from({length:1<<n},()=>new Float64Array(n));dp[1<<s][s]=1;
 for(let m=1;m<1<<n;m++)if(m&(1<<s))for(let j=0;j<n;j++)if(dp[m][j])for(let k=0;k<n;k++)if(!(m&(1<<k))&&(vs[j][0]===vs[k][0]?vs[j][1]<vs[k][1]:q[vs[j][0]][vs[k][0]]))dp[m|1<<k][k]+=dp[m][j];
 for(let t=0;t<n;t++)if(t!==s){if(pred[s][t]!==dp[(1<<n)-1][t])throw Error('endpoint');checks++}}
 }}
if(checks!==6912)throw Error('count')
```

Three independent archived lenses: [cooperative move precedence](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973) keeps a named order of allowable choices; [hidden Zeckendorf gaps](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) distinguishes exact gap detection from a finite observation; [two winding circuits at fixed squared-sum excess](https://github.com/eliottcassidy2000/math/commit/b896e8727c3d142f5e7a33cdd21cd2554cf0f24f) retain separate gap geometries despite one equal aggregate. Here the three marked rank gaps, order, and run multiplicities are sufficient; separate chain IDs are not.

This extends the run compiler to the endpoint matrix and provides a finite modular test; it supplies neither unrestricted Chan–Pak count realization nor a general prime-realization theorem.