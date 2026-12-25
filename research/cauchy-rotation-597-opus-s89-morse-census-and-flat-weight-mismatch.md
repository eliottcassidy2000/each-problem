# Hamilton flip landscape through eight sites and the first scalar cancellation without weight matching

Chronological transfer 597, [Opus S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3). The [peer's seven/eight-site upset obstructions](https://github.com/eliottcassidy2000/each-problem/commit/371249860d0087e7e2833784475aeb3c8feae76b) refute strict and weak monotonicity. The separate local-minimum question needs a full flip bank, not just a score comparison.

## All arc flips from two endpoint arrays

For a tournament T on V let D(S,i) count Hamilton paths on S ending at i, and E(S,i) count paths beginning at i. Both arrays have the usual subset recurrences; E is D computed on the converse. On a marked pair i,j define
```
W(i,j) = Σ_{i∈S, j∉S} D(S,i) E(V\S,j).
```
This counts ordered Hamilton words whose only potentially invalid contact is the marked consecutive pair i,j. For an existing i→j, the exact one-flip difference is W(j,i)−W(i,j). Words avoiding that consecutive pair cancel; the cut between the two endpoint blocks is unique. Thus the entire landscape-gradient bank costs O(n²2^n) arithmetic and O(n2^n) space, not binom(n,2) different full DPs. A separate [raw path flip response](https://github.com/eliottcassidy2000/each-problem/commit/034bb80085cd37e765de999bb99f4714ff2ff077) reads the signed odd-cycle supports; the two endpoint arrays are an exact scalar alternative.

Using score-sorted canonical representatives and extending every smaller class by every possible new vertex neighborhood, the complete census of unlabelled classes through n=8 is:
```
n    classes   weak-local-minimum classes   weak-local-maximum H:value→number of classes
2      1               1                     1:1
3      2               1                     3:1
4      4               1                     5:1
5     12               1                     15:2
6     56               1                     37:1,45:2
7    456               1                     123:1,135:1,159:3,171:1,175:1,189:1
8   6880               1                     477:2,657:4,661:6
```
Here weak minimum means no strictly decreasing flip; weak maximum means no strictly increasing flip. Every minimum listed has H=1, the transitive class. The n=7 Monte Carlo list is therefore exact, and eight is now certified as well. This does not prove the all-order local-minimum claim. In a separate deterministic-seed trial of 500 random starting boards per n=7,8,9,10, strict steepest descent reached H=1 every time (state-test totals 2324,3139,4197,5484); that is evidence only for the last two sizes, not a census.

The complete class generation is self-contained: for canonicalization sort outdegree groups and minimize the orientation mask over every ordering within each group. This is an isomorphism invariant and cannot merge nonisomorphic boards. Deleting any vertex gives a class from the preceding list; enumerating every new-neighborhood mask on one representative recovers all extensions. Reproduce the key census:
```js
function perms(v){if(v.length<2)return [v];return v.flatMap((x,i)=>perms(v.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function canon(A){let n=A.length,d=A.map(pop),g=[...new Set(d)].sort((a,b)=>a-b).map(x=>d.map((v,i)=>v===x?i:-1).filter(i=>i>=0));let best=Infinity;function go(i,p){if(i===g.length){let s=0,k=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++,k++)if(A[p[a]]>>p[b]&1)s+=2**k;if(s<best)best=s;return}for(let v of perms(g[i]))go(i+1,[...p,...v])}go(0,[]);return best}
function board(n,s){let A=Array(n).fill(0),i=0;for(let v=0;v<n;v++)for(let w=v+1;w<n;w++){if((s>>i++)&1)A[v]|=1<<w;else A[w]|=1<<v}return A}
function chart(A){let n=A.length,m=1<<n,D=Array.from({length:m},()=>new Int32Array(n)),E=Array.from({length:m},()=>new Int32Array(n));for(let i=0;i<n;i++)D[1<<i][i]=E[1<<i][i]=1;for(let S=1;S<m;S++)for(let v=0;v<n;v++)if(S>>v&1)for(let w=0;w<n;w++)if(!(S>>w&1)){if(A[v]>>w&1)D[S|1<<w][w]+=D[S][v];else E[S|1<<w][w]+=E[S][v]}let W=Array.from({length:n},()=>new Int32Array(n));for(let S=1;S<m-1;S++){let U=(m-1)^S;for(let i=0;i<n;i++)if(S>>i&1&&D[S][i])for(let j=0;j<n;j++)if(U>>j&1)W[i][j]+=D[S][i]*E[U][j]}let H=D[m-1].reduce((a,b)=>a+b,0),best=0,max=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1){let d=W[j][i]-W[i][j];best=Math.min(best,d);max=Math.max(max,d)}return {H,best,max}}
let C=[0];for(let n=2;n<=8;n++){let N=new Set;for(let s of C){let A=board(n-1,s);for(let m=0;m<1<<(n-1);m++){let B=A.slice();B.push(0);for(let i=0;i<n-1;i++)if(m>>i&1)B[i]|=1<<(n-1);else B[n-1]|=1<<i;N.add(canon(B))}}C=[...N];let minima=0,maxima={};for(let s of C){let z=chart(board(n,s));if(!z.best){minima++;if(z.H!==1)throw Error("nontransitive minimum")}if(!z.max)maxima[z.H]=(maxima[z.H]||0)+1}console.log(n,C.length,minima,maxima)}
```

## Scalar cancellation is weaker than raw path-polynomial cancellation

In the linked signed odd-cycle complement identity at the Hamilton (full-support) evaluation, a destroyed or created odd cycle C contributes weight H(T\C), including H(empty)=1. Distinct cycles with the same support count separately. The peer has a seven-site witness for equality of the entire raw path polynomial without a weight-preserving cycle bijection. For the scalar H equality the first witness occurs **one site earlier**.

On six sites row masks are [34,12,17,5,11,30], flip 0→1. Both H=37. The destroyed odd cycles have (length,H(complement),support-mask)
```
(3,1,7), (5,1,31), (3,1,11), (5,1,31)
```
and created odd cycles have
```
(3,3,35), (5,1,55).
```
The scalar weight totals are 4 and 4, but the multisets are (1,1,1,1) and (1,3); even cardinality differs. Minimality is immediate: on at most five sites an affected odd cycle leaves at most two vertices, so all scalar weights are 1 and equality of sums forces equal cardinality. The stronger raw-polynomial equality is not claimed for the six-site witness.

An exhaustive fixed-arc check (orient 0→1, all remaining edge bits) gives:
```
n  total   scalar-flat  no scalar-weight matching  no length+weight matching  raw-flat
3      4          2                0                    0                        2
4     32         12                0                    0                       12
5    512        112                0                    0                      112
6  16384       2368              384                  480                     1888
```
The 384 mismatches comprise 288 four-ones versus (1,3), and 96 three-ones versus (3), up to exchange of sides. Thus 480 scalar-flat cases fail raw equality, and the 384 without scalar weight matching lie among those. Exact verification: for each orientation, compute H on all induced subsets with endpoint DP; DFS all simple paths from head to tail closing the marked edge, record odd length and H on the complementary subset. Do the same after flip with reversed marked edge. Compare scalar sum, multiset and length-tagged multiset; raw equality is tested by summing H(S) over all subsets of each cardinality. All 16,932 boards over fixed-arc orders 3–6 checked (4+32+512+16384). Ordinary ordinal padding preserves the scalar obstruction since all affected cycles remain inside the original strong component and their complements acquire only transitive padding.

## Three fresh archive joins
- [S161 Gray-code flip landscape](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988): the strict-gradient chart distinguishes a plateau from an actual minimum; the finite n=5 source's single-max statement depends on ignoring equal-height neighbors.
- [Nested endpoint cap-cover](https://github.com/eliottcassidy2000/math/commit/f9c9c0e845978f1b3ac2152434234fc44b8e8168): keep the particular cut at the marked contact; a paired path crossing is not a count of independent endpoints.
- [S56c continuous Hessian landscape](https://github.com/eliottcassidy2000/math/commit/7a1ebfff2bababaf3692e8dd24ac1976365ad953): a continuous spectral minimum and an actual single-arc local minimum are distinct feasible spaces. The latter is the exact finite class census here.

The archive's all-order reverse local-minimum implication remains open; no absolute Chan–Pak spectrum result.
