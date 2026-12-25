# S20n: the almost-source/sink embedding needs both literal defect ports

Chronological archive pass 69/5413, index 870. Actual 55-line [broadcast and identical inbox source](https://github.com/eliottcassidy2000/math/commit/121613de1f4f864b4d726973edb47cd23fd8fe4e) read. The source gives the score class (1,2,2,3,3,4) and conjectures an embedding rule H(full)=g(inner_H,S_T_direction,T_target), possibly linear-time in the inner scalar. The class support is right; the proposed register fails even on the same fully named inner board.

## All-order exact physical transfer

Let U have m≥2 sites and attach S of outdegree m and T of outdegree one. When T→S, S beats every inner vertex and every inner vertex beats T. This is the ordinary one-return wrap, with H=H(U)+Σ_(A⊂U) H(U[A])H(U\A), including empty parts with H=1. Every full path either starts at S and ends at T, or uses T→S with two ordered inner pieces. When S→T, there is exactly one a∈U with a→S, and one b∈U with T→b. The two ports a,b may coincide.

Keep the marked path-stock P(X;i,j), the number of directed Hamilton paths of U[X] with first i and last j, and P_empty=1 with both endpoint flags absent. For any ordered partition (L,M,R) of U, the following two cases count the full paths exactly by multiplying the numbers of allowed inner paths in each of the three pieces:

* Order L,S,M,T,R: L is empty or ends at a; M is empty (S→T allowed) or begins at a vertex other than a and ends at a vertex other than b; R is empty or begins at b.
* Order L,T,M,S,R: M MUST be nonempty and begin at b, end at a; L is empty or ends at a vertex other than b; R is empty or begins at a vertex other than a.

Summing the two products over ordered partitions gives H, without any cancellation or overcount. Proof: split a literal full Hamilton path at S,T and read its actual three inner runs; their boundary arcs are exactly the listed tests. Conversely concatenate any three allowed paths; disjoint support and all boundary arcs are correct. Empty runs are allowed only as specified. The endpoint-stock transfer is a finite exact algorithm (for instance path DP on each named support and contraction over 3^m ordered partitions), not a claim that H(U) alone computes it in O(m).

## A literal same-inner, same-sink-port collision

On inner labels 0,1,2,3 use arcs 0→3, 1→0, 2→0, 2→1, 3→1, 3→2, so inner scores (1,1,2,2) and H(U)=5. Set S=4,T=5, S→T, b=3. For a=0 the full labeled board mask (lex bit 1 means lower vertex wins) is 18716 and H=29. Change only the S-exception a to 1 (two marked cross-arcs reversed); mask 18836 has H=25. Both full anonymous scores are (1,2,2,3,3,4). Thus even the ENTIRE named inner board plus S→T and b fails to determine full H. The missing mark is the almost-source's exception. Note that this change is two edge reversals, not one score-neutral reversal of S→T (that single reversal changes the unique extreme scores).

## Full exact n=6 census correction

All 8640 boards with these scores:
| direction | inner sorted scores | H(inner) | H(full) | count |
|---|---|---:|---:|---:|
|S→T|1122|5|23|1440|
|S→T|1122|5|25|1440|
|S→T|1122|5|29|2880|
|S→T|0222|3|31|720|
|S→T|1113|3|31|720|
|S→T|0123|1|33|720|
|T→S|1122|5|37|720|

Thus the source's H31 representative missed its converse inner score; the first bullet's S→T set also omitted 31 and33. The complete class distribution agrees with earlier engine, and the 37 maximum does require reversed arc in this class. These counts are exact by enumerating 2^15 orientation masks and standard path DP (or independent permutations of the 720 named orders), grouping by the unique score4/score1 vertices and sorting the inner scores. A reproducible miniature replay of the decisive example:
```js
const es=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)es.push([i,j]);
function board(b){let A=Array.from({length:6},()=>Array(6).fill(0));es.forEach(([i,j],k)=>{if(!(b>>k&1))[i,j]=[j,i];A[i][j]=1});return A}
function H(A){let n=A.length,d=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(d[s*n+i])for(let j=0;j<n;j++)if(A[i][j]&&!(s>>j&1))d[(s|1<<j)*n+j]+=d[s*n+i];let h=0;for(let i=0;i<n;i++)h+=d[((1<<n)-1)*n+i];return h}
for(let b of [18716,18836]){let A=board(b),s=A.map(row=>row.reduce((a,b)=>a+b,0)),U=A.slice(0,4).map(row=>row.slice(0,4));console.log(b,H(A),H(U),s.slice().sort(),A[4][5],[0,1,2,3].find(i=>A[i][4]),[0,1,2,3].find(i=>A[5][i]),U)}
```

Three archive lenses read: [cycle-left source-padding response](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4221-cycle-left-source-padding-no-sink-low-capacity-response-sector.md) uses marked endpoint capacity rather than just H; [actual path transport](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/session40_marked_ports_square_sum_20261023/marked-ports/PATH_TRANSPORT_AND_FOREST_RULE.md) keeps predecessor/successor marks coupled; [quotient-walk endpoint response](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/cursor_cm_phase_20261028/ENDPOINTS.md) identifies the actual retained endpoint pair. The peer's [quinary endpoint stock wrap](https://github.com/eliottcassidy2000/each-problem/commit/fab1347f8baf72c33f3a29afd21faafb2d0c6ca5) fits exactly the T→S case but the two separate exception ports are indispensable in the S→T case. No universal Chan–Pak implication.
