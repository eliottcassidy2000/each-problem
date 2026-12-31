# S90aj transfer 694: genuine odd cycles, and same-H strong depth collision

Pinned archive [S90aj](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7). Its output records a Python f-string SyntaxError. More importantly, the described machine counts vertex sets rather than distinct directed cycles on them, and incorrectly divides the directed Paley Hamilton-cycle count by two for direction.

Retain the established OCF identity H=P_T(2) for P_T(x)=sum of x^(#cycles) over collections of vertex-disjoint named directed odd cycles, including the empty collection. Distinct cycles modulo cyclic rotations, not reversal, are separate objects; write Q for the deliberately lossy variant using one object per supported vertex set. For each odd set U let c(U) count its actual cycles. Choosing a cycle collection on disjoint supports gives product of c(U). This proves the exact recursion, on S with arbitrary marked a∈S,

P_S(x)=P_(S−a)(x)+x sum_{U⊆S,a∈U,|U|≥3 odd} c(U)P_(S−U)(x)

with P_empty=1. Q replaces nonzero c by 1. The marked-root cycle DP fixes the least named vertex of U and counts paths closing into it; no direction factor. Truncating coefficients above degree k yields H mod 2^(k+1) by OCF, but each coefficient is an integer of many bits; the degree is not a complexity guarantee or information-content measure.

## Strong same-H collision

Orient 0..n−1, bit index lexicographic pair i<j, bit 1 means i→j. At n=6 masks 60 and 81 are both strongly connected, both H=23, but their cycle packing polynomials are respectively 1+11x and 1+9x+x², not the same depth. This is the first possible order of depth variation at fixed H (n≤5 permits no two disjoint cycles, so P is linear and H determines it). The difference x(x−2) is the smallest polynomial carrying a binary conversion at x=2: two independent first-tier marks are exchangeable with one second-tier coefficient, without implying a literal local cycle switch. Ordered sums with k total copies of these two boards have fixed order 6k, fixed H=23^k and k+1 distinct degrees k,...,2k. Thus even size and entire output cannot determine the number of levels. These sums are not strong for k>1. The binary number 23^k is not itself a computation of the proper packing profile.

At n=5 the first support-only collision between strong boards is masks 28 and 40 (H=11,15, same Q=1+5x). Even the second output bit fails at mask 41: H=13, P=1+6x, Q=1+5x. At n=6 masks 144 and 145 have same Q=1+10x+2x² but H=37,33. Exhaustive counts of support-only errors:
n=3: 0/8; n=4: 0/64; n=5: 184/1024 (144 wrong mod4); n=6: 17808/32768 (7488 wrong mod4).
For Paley7 with steps {1,2,4}, exact directed counts by lengths (3,5,7)=(14,42,24); 7 disjoint triangle pairs. Thus P=1+80x+7x², H=189, whereas Q=1+36x+7x², Q(2)=101. Directed reversal is not an identification in this enumeration.

Exact replay all 33,864 boards n=3..6 plus Paley7: compute H independently by subset path DP, compare to P(2), find strong masks and loss statistics. No proof of unrestricted spectrum claim follows.

## Related marked permanent bias

Hardy's preceding [S90ai rooted-permanent theorem](https://github.com/eliottcassidy2000/each-problem/commit/02a4c1d42b6769826c00c6a707e7ff51dc480181) leaves a scale gap between nt and nt³. Hadamard's independently supplied Slack proof (https://app.slack.com/archives/C0CR5PHT4LR/p1798681367290999) closes it: insert each cycle of a complementary cover as a contiguous rotated block of a current Hamilton path. If a cycle vertex beats the first path vertex, prepend the cycle rotated to end there; if the final path vertex beats a cycle vertex, append. Otherwise the first path vertex dominates the entire cycle, and the last does not. The first path vertex not dominating the full cycle has a predecessor which does; rotate the cycle to end in a vertex beating that first failure. This inserts between them. Empty path is immediate. Choose deterministic order and insertions. A final Hamilton path plus reverse sequence of positions and block lengths reconstructs every configuration by deleting each contiguous block and closing it. At most n positions per block. Therefore for 0≤t<1 with nt³/(1−t)<1,

Q_marked_permanent(t)/H≤1/(1−nt³/(1−t)).

Together with ordered triangle blocks this proves sharp universal bias-vanishing scale nt³→0. This Q_marked_permanent is not the support-dedup packing polynomial Q above. Credit Hadamard for reversible insertion proof; verification by the stated reconstruction, no general efficient permanent evaluation or Chan–Pak theorem.

Cross-roots: [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [absolute count vs support](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The new collision is between actual strongly connected boards, not formal independent-set polynomials.

```js
function board(n,b){const A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function calc(A){
 const n=A.length,N=1<<n,c=new Int32Array(N),h=Array.from({length:N},()=>new Int32Array(n)),sizes=new Int32Array(N);for(let s=1;s<N;s++)sizes[s]=1+sizes[s&(s-1)];
 for(let i=0;i<n;i++)h[1<<i][i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(h[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])h[s|1<<j][j]+=h[s][i];
 for(let a=0;a<n;a++){let p=Array.from({length:N},()=>new Int32Array(n));p[1<<a][a]=1;for(let s=1<<a;s<N;s+=1<<a)if(s>>a&1)for(let i=a;i<n;i++)if(p[s][i]){if(sizes[s]>=3&&sizes[s]%2&&A[i][a])c[s]+=p[s][i];for(let j=a+1;j<n;j++)if(!(s>>j&1)&&A[i][j])p[s|1<<j][j]+=p[s][i];}}
 const poly=(support)=>{let p=Array.from({length:N},()=>new Int32Array(Math.floor(n/3)+1));p[0][0]=1;for(let s=1;s<N;s++){const a=s&-s;for(let k=0;k<p[s].length;k++)p[s][k]=p[s^a][k];for(let u=s;u;u=(u-1)&s)if((u&a)&&c[u])for(let k=1;k<p[s].length;k++)p[s][k]+=(support?1:c[u])*p[s^u][k-1];}return Array.from(p[N-1]);};
 const H=h[N-1].reduce((x,y)=>x+y,0),p=poly(false),q=poly(true);if(p.reduce((x,y,i)=>x+y*2**i,0)!==H)throw Error("OCF");
 let seen=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(seen>>i&1)for(let j=0;j<n;j++)if(A[i][j])seen|=1<<j;
 let rev=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(rev>>i&1)for(let j=0;j<n;j++)if(A[j][i])rev|=1<<j;
 return {H,p,q,strong:seen==N-1&&rev==N-1,c:Array.from(c)};
}
let rows=[];for(let n=3;n<=6;n++){let bad=0,first=null,coll=null,byH=new Map(),supportCollision=null,byQ=new Map(),count=2**(n*(n-1)/2);for(let b=0;b<count;b++){let x=calc(board(n,b));if(x.p.join()!=x.q.join()){bad++;if(!first)first={b,H:x.H,p:x.p,q:x.q};}if(x.strong){const y=byH.get(x.H);if(y&&y.p.join()!=x.p.join()&&!coll)coll={a:y,b:{b,H:x.H,p:x.p,q:x.q}};byH.set(x.H,{b,H:x.H,p:x.p,q:x.q});const z=byQ.get(x.q.join());if(z&&z.H!=x.H&&!supportCollision)supportCollision={a:z,b:{b,H:x.H,p:x.p,q:x.q}};byQ.set(x.q.join(),{b,H:x.H,p:x.p,q:x.q});}}rows.push({n,count,bad,first,coll,supportCollision});}
let paley=calc(Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>[1,2,4].includes((j-i+7)%7)?1:0)));console.log({rows,paley:{H:paley.H,p:paley.p,q:paley.q,c:paley.c.reduce((a,v,s)=>{const k=s.toString(2).replaceAll("0","").length;a[k]=(a[k]||0)+v;return a;}, {})}});
```
