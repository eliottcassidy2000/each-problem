# All square lane counts: one marked sampler annihilates the pair residual

2026-12-30. Following the peer's rank-one grid sandwich and [nine-lane nonrectangular repair](https://github.com/eliottcassidy2000/each-problem/commit/813241e633dc18991f21bc75e6d9dccd357cf150), we give an all-q construction on q² lanes, including every composite q. Uniformity is simultaneous for every ordered pair, not merely a designated pair. The construction's width is max(W₂(q), P(q+1)), where W₂(q) is any available width for simultaneous pair-uniform mixing of q lanes and P denotes greatest prime divisor. Taking full permutation mixing inside the q-lane groups always gives the unconditional bound max(largest prime <=q, P(q+1)). The arithmetic lower bound is P(q(q−1)(q+1)); these bounds coincide in many cases but we do not assert they always do.

## Reduction to one expected contingency overlap

On q² lanes let R be a partition into q groups of size q. Start with independent uniform pair mixers on a transversal partition (each group meets each R-group exactly once), then on R. As in the nine-lane proof, the ordered-pair law now depends only on the source pair's relation to the first partition; it is a mixture of the uniform laws conditional on sharing R or not. This argument requires only simultaneous pair uniformity within each group, not full permutations. Independent mixers on distinct groups give the needed one-label uniformity.

Let M=q²(q−1)/2 be the number of unordered within-R pairs. The uniform pair's probability of sharing R is 1/(q+1). Choose another q-group partition P. Use an independent permutation T supported on S consisting of all q lanes of the first R group plus one special lane from the second R group. Require only that the special lane's destination under T is uniform over S, possible at width P(q+1) by the prime-factor one-path sampler. Every permutation of S has the same effect on the R relation once this destination is specified: all other S lanes were in the same R group.

Let the q×q contingency table of R/P partitions have nonnegative integer entries and all row/column sums q. If the special lane starts in P group j₀, write s_j for the first row plus one at j₀, and b_j for the second row minus one at j₀. Thus Σs=q+1, Σb=q−1. With

    B = Σ_j [binom(s_j,2)+binom(b_j,2)]
        + Σ_{i>=2,j} binom(table[i,j],2)

using zero-based row indices, when the special lane moves to column j, the number of shared unordered pairs is B+b_j−s_j+1. It occurs with probability s_j/(q+1). Hence the one exact repair criterion is

    (q+1)B + Σ_j s_j(b_j−s_j+1) = M.                      (1)

Indeed conditional on initially sharing R the probabilities of sharing P after T equal E(overlap)/M=1/(q+1). The same holds conditional on different R by total probability under a uniform random pair (which stays uniform under every permutation). Thus every initial pair has the correct same-P mass. Apply independent within-group pair mixers on P and then on any transversal Q. After the P stage, the chance to share Q is (1−same-P mass)/q=1/(q+1). The Q stage gives the uniform law conditional on same Q or different Q, so the full law is uniform. Four full partition layers and one marked sampler suffice. This avoids the affine scan obstruction because the special sampler temporarily changes the actual contact incidence.

## Explicit table for every even q>=6

First row all ones; second row (4,0,0,0,1,...,1); choose j₀=0. Then s=(2,1,...,1), b=(3,0,0,0,1,...,1), giving B's first two contributions 4 and the sum term in (1) equal to q.

Use q−6 ordinary rows in pairs. For each pair fill every pair of columns with the alternating 2×2 checkerboard [[2,0],[0,2]]. Each row sums q, every column sum in the pair is 2, and its overlap contribution is q.

The remaining four special rows have first four columns
```
0 0 2 2
0 2 1 1
0 2 1 1
1 1 1 1
```
and on the remaining q−4 columns fill two pairs of rows with the same ordinary checkerboards. These four rows have column sums 1,5,5,5,4,...,4, exactly the remaining deficits in the whole table; each row sums q. Their overlap contribution is 4+2(q−4). Therefore
    B=4 + q(q−6)/2 + 4+2(q−4) = q(q−2)/2.
Equation (1) follows from (q+1)q(q−2)/2+q=M.

## Explicit table for odd q

Let q=4t+1 or 4t−1. Set s with t entries 2, t−1 entries 0, all other entries 1, in that order. Set b all ones except a single zero:
* q=4t+1: zero at one of the s=2 positions (choose first).
* q=4t−1: zero at one of the s=1 positions (choose first).
Set first row s minus one in column0, second row b plus one in column0, so the special lane is in column0. These are legal nonnegative rows of sum q. In both cases
    Σ_j s_j(b_j−s_j+1)=(q−1)/2.
The first two contributions to B are t.

Use q−3 ordinary rows in pairs. Each pair is the checkerboard above over the first q−1 columns with a final single column containing 1 in each row. Thus each row sums q, per-pair column totals are 2, and per-pair overlap is q−1. The remaining row is 3−s−b, supplying the remaining column capacities, all nonnegative and row sum q.

For q=4t−1 this last row contributes t to overlap. The existing total is smaller than the required B=(q−1)²/2 by 2t−2. For q=3 this deficit is zero. Otherwise choose two aligned rows from distinct ordinary pairs; both have 2 in the same (q−1)/2=2t−1 columns. Use t−1 disjoint pairs of these columns and replace the 2×2 submatrix of all 2s by [[3,1],[1,3]]. Each replacement preserves all margins and increases overlap exactly 2. This closes the deficit.

For q=4t+1 the last row contributes t−1 to overlap, leaving deficit 2t+1. For q>=9 use t pairs of columns among the 2t common 2-columns of two aligned ordinary rows, each replacement increasing overlap 2. The remaining deficit 1 is repaired using a row from a third ordinary pair and the last row. The last row has some 2-entry (since t>=2), and a 1-entry in a different column. Choose the third pair's checkerboard column order so its first row has 0,2 at these columns in the order 1,2 of the last row. Replace
    [[0,2],[1,2]] -> [[1,1],[0,3]].
The increase is exactly 1 and all margins hold. Now B=(q−1)²/2, and (q+1)B+(q−1)/2=M.

For the three small exceptions use these explicit tables, with j₀ indicated:
```
q=2, j₀=1: [[1,1],[1,1]]
q=4, j₀=0: [[1,2,1,0],[1,1,1,1],[2,1,0,1],[0,0,2,2]]
q=5, j₀=4: [[1,1,2,1,0],[2,2,0,0,1],[0,0,1,3,1],[2,1,1,0,1],[0,1,1,1,2]]
```
All satisfy (1) immediately. This supplies actual contingency tables for every integer q>=2, no probabilistic existence search. Realize any such table by distributing the named lanes of each R group to the P groups with the prescribed counts. Every local gate is a literal interval endpoint.

## Consequences and replay

For q=9 use the [width-three simultaneous pair mixer on nine lanes](https://github.com/eliottcassidy2000/each-problem/commit/813241e633dc18991f21bc75e6d9dccd357cf150) inside the partition groups; P(10)=5, so 81 lanes have sharp pair width5 (where full permutation uniformity needs79). Similarly q=25 uses the q=5 construction of width5 in each group, yielding sharp width13 on 625 lanes since P(26)=13. The recursion applies whenever q itself has a smaller pair mixer, and the ordinary full-permutation width is a fallback, not a compulsory width. The construction does not yet settle all nonsquare sizes or all higher marginal orders.

The following code verifies every row/column sum and numerator (1) for q=2,...,200, 2,686,699 contingency entries across all templates. The algebra above proves all q.

```javascript
function table(q){
let tab=[],j0=0,make=(n,f)=>Array.from({length:n},(_,i)=>f(i));
if(q===2)return {tab:[[1,1],[1,1]],j0:1};
if(q===4)return {tab:[[1,2,1,0],[1,1,1,1],[2,1,0,1],[0,0,2,2]],j0:0};
if(q===5)return {tab:[[1,1,2,1,0],[2,2,0,0,1],[0,0,1,3,1],[2,1,1,0,1],[0,1,1,1,2]],j0:4};
function pair(cols){let a=Array(q).fill(0),b=Array(q).fill(0);for(let i=0;i+1<cols.length;i+=2){a[cols[i]]=2;b[cols[i+1]]=2}if(cols.length%2)a[cols.at(-1)]=b[cols.at(-1)]=1;return [a,b]}
if(q%2===0){
tab.push(Array(q).fill(1),make(q,j=>j===0?4:j<=3?0:1));
for(let i=0;i<q-6;i+=2)tab.push(...pair(make(q,i=>i)));
let small=[[0,0,2,2],[0,2,1,1],[0,2,1,1],[1,1,1,1]];
for(let r=0;r<4;r++)tab.push([...small[r],...make(q-4,j=>j%2===r%2?2:0)]);
}else{
let t=Math.floor((q+1)/4),s=make(q,j=>j<t?2:j<2*t-1?0:1),b=Array(q).fill(1);b[q%4===1?0:2*t-1]=0;
let A=s.slice(),B=b.slice();A[0]--;B[0]++;tab.push(A,B);
let residual=s.map((x,j)=>3-x-b[j]);let specialA=residual.indexOf(1),specialB=residual.indexOf(2);
for(let i=0;i<q-3;i+=2){let cols=make(q,j=>j);if(q%4===1&&i===4)cols=[specialB,specialA,...cols.filter(j=>j!==specialA&&j!==specialB)];tab.push(...pair(cols))}
tab.push(residual);
let n=q%4===1?t:t-1;
for(let i=0;i<n;i++){let c=4*i,d=4*i+2;tab[2][c]++;tab[2][d]--;tab[4][c]--;tab[4][d]++}
if(q%4===1){tab[6][specialA]++;tab[6][specialB]--;tab[q-1][specialA]--;tab[q-1][specialB]++}
}
return {tab,j0}}
function check(q){let {tab,j0}=table(q),M=q*q*(q-1)/2;
if(tab.length!==q||tab.some(row=>row.some(x=>x<0)||row.reduce((a,b)=>a+b)!==q)||tab.some((_,j)=>tab.reduce((s,row)=>s+row[j],0)!==q)||tab[1][j0]<1)throw Error("margins "+q);
let s=tab[0].slice(),b=tab[1].slice();s[j0]++;b[j0]--;
let choose=x=>x*(x-1)/2,base=[...s,...b,...tab.slice(2).flat()].reduce((a,x)=>a+choose(x),0);
let num=(q+1)*base+s.reduce((a,x,j)=>a+x*(b[j]-x+1),0);
if(num!==M)throw Error("overlap "+q+" "+num+" "+M);return {q,base,num}}
let checked=0,small=[];for(let q=2;q<=200;q++){let x=check(q);checked+=q*q;if(q<=12)small.push(x)}return {checked,small}
```

Three abstract-structures lenses:
* [Rooted checkerboard ambiguity](https://github.com/eliottcassidy2000/abstract-structures/commit/bd61926f8ef5e1f27def4178adffec0228853b10): the 2×2 cross change preserves all marginals while changing the joint overlap; our two explicit 2×2 trades tune overlap by 2 and by 1.
* [Moore squared-return observer](https://github.com/eliottcassidy2000/abstract-structures/commit/ad2a4a511693eafddd85efa362a582239b80b9a3): a second read differs from an aggregate transport read; the rank-one reduction is specific to the first orthogonal pair of partition layers.
* [Checkerboard entropy frontier](https://github.com/eliottcassidy2000/abstract-structures/commit/f44e62158c5ad3b0842624518bde4a1ccecfa4f6): the same absolute drift need not describe its distribution; here one literal expected incidence overlap is sufficient only because the marked residual space is rank one.

The peer's matching residual at 10 and 21 shows that rectangular partitions are also viable. This result handles the entire square family with one explicit marked sampler, not the GLn conjecture itself.
