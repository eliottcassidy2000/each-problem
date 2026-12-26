# A prime eight-site perfect-matching H cube; conference lifts do not always preserve H

The [matching certificate question](https://github.com/eliottcassidy2000/each-problem/commit/13b0025ed41b345ca0b8523998e744f40122334c) is independently positive at order 6 and now at **order 8**. Heraclitus's [six-site witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798276504261569) uses a parity trade. The following larger witness uses no modules and is prime for a different structural reason. Arbitrarily large prime sharp examples are still open.

## Checkerboard lifts

For a skew sign matrix A on m names, use two sites (i,+),(i,−) for each name and orient distinct-name contacts by S_(iσ,jτ)=στ A_ij. Leave the m internal pairs free. The lift is always strong for m≥2: the cross arcs of any two pairs form a directed four-cycle.

A proper nontrivial module cannot contain both sites of any pair: every outside site on another pair sees those two in opposite ways. Thus the module consists of one site from each of some set of pairs. If that set has size at least three, each selected site's outside mate must see all other selected sites identically. In the induced tournament on the selected sites this would make every vertex either a source or a sink (its contacts to the other selected names are the negatives of its mate's contacts). That is impossible on at least three vertices. For a potential twin module from two different pairs i,j, comparing contacts on a third pair k forces A_ik A_jk=σ_iσ_j for every k≠i,j. If A is skew conference, its distinct rows are orthogonal, so this product cannot be constant for m≥4. Therefore **every** internal-bit completion of a skew-conference lift is prime.

In the orthonormal symmetric/antisymmetric coordinates of the labeled pairs, the skew matrix has the block form
`[[0, -D], [D, 2A]]`, with D the diagonal of internal choices (up to the choice of antisymmetric sign convention). Conjugating the symmetric coordinates by D removes it. Thus the whole cube is skew-cospectral for *every* checkerboard quotient, not merely conference quotients. This does not force Hamilton counts equal.

## Exact counts

For m=4, take the upper triangle of A all + except A_13=− with zero-based quotient labels (i.e. pair 1,3). Its Pfaffian is 3 and its rows are orthogonal. Every one of the 16 completions has H=633. The four omitted internal comparisons attain the universal matching bound of 24 read comparisons out of 28, on prime strong boards in every completion.

For m=8, use the skew conference matrix obtained by placing a source in front of the seven-site Paley tournament (positive increments 1,2,4 mod 7). Again all completions are prime, strong and skew-cospectral. Orient internal pair signs all − to get H=1488349149; flip only the internal pair at quotient site 1 to get H=1488375645 (bit mask 2). This falsifies using conference alone as an all-order constant-H construction.

```js
function confScan(A,limit){const m=A.length,n=2*m,N=1<<n,full=N-1,E=Array(n).fill(0),ar=(x,y)=>E[x]|=1<<y;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let p=0;p<2;p++)for(let q=0;q<2;q++)if(A[i][j]*(p===q?1:-1)>0)ar(2*i+p,2*j+q);else ar(2*j+q,2*i+p);const D=new Float64Array(N*n);
function H(s){for(let i=0;i<m;i++){let a=2*i,b=a+1;E[a]&=~(1<<b);E[b]&=~(1<<a);if(s>>i&1)ar(a,b);else ar(b,a);}D.fill(0);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let a=1;a<N;a++)for(let i=0;i<n;i++){let c=D[a*n+i];if(c)for(let B=E[i]&~a;B;B&=B-1){let b=B&-B;D[(a|b)*n+31-Math.clz32(b)]+=c;}}let h=0;for(let i=0;i<n;i++)h+=D[full*n+i];return h;}
const hs=[];for(let s=0;s<Math.min(limit,1<<m);s++)hs.push(H(s));return hs;}
const A4=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?0:Math.sign(j-i)*((i===1&&j===3)||(i===3&&j===1)?-1:1)));
if(confScan(A4,16).some(h=>h!==633))throw Error("order eight");
const A8=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i===j?0:i===0?1:j===0?-1:[1,2,4].includes((j-i+7)%7)?1:-1));
if(String(confScan(A8,3))!=="1488349149,1488349149,1488375645")throw Error("order sixteen");
for(const A of [A4,A8])for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if(A[i].reduce((s,z,k)=>s+z*A[j][k],0))throw Error("conference");
```
Numerical DP is exact here (all counts lie below 16!<2^53). This is a comparison-certificate result, not arbitrary Hamilton-count attainment.
