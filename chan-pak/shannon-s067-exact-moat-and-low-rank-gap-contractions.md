# S67: exact finite moat, and low-rank aggregate feedback-gap contractions

Historical [S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) asserts permanent moat {7,21} from source padding and bounded sampling. The monotonicity is exact but the extrapolation is not. [S65](https://github.com/eliottcassidy2000/each-problem/commit/5e32f4b90224157ad5fdde64ae9cf496c6798332) and [S66b](https://github.com/eliottcassidy2000/each-problem/commit/5f301993684c6a4d7cd01f22f3836dc908e5a81b) close the actual low-order permanent exclusions.

## 1. Exact finite census, no extrapolation

Replayed all 6880 order-eight isomorphism classes by canonical score-group augmentation, endpoint DP, and all smaller orders. The first other hole is 611, not just a statement about values below 600. Exact finite results:

|order|classes|distinct H|max H|odd gaps through maximum|
|--:|--:|--:|--:|--|
|2|1|1|1|none|
|3|2|2|3|none|
|4|4|3|5|none|
|5|12|7|15|7|
|6|56|19|45|7, 21, 35, 39|
|7|456|77|189|7, 21, 63, 107, 119, 149, 161, 163, 165, 167, 169, 173, 177, 179, 181, 183, 185, 187|
|8|6880|320|661|7, 21, 611, 615, 617, 619, 623, 625, 635, 647, 655|

Source insertion preserves H because the new source must begin every Hamilton path, so every attained value remains at all larger orders. Thus all admissible odds through 609 are genuinely attained, and the proposed [arithmetic atom reduction](https://github.com/eliottcassidy2000/each-problem/commit/e0b1276345ca5beb77ce7a9031eb2ea545aa39fc) has all 7p atoms through p=83 discharged at size<=8, plus 49,63,343. The first 7p atom missing at eight is p=89, H=623; no claim it is globally absent. At these atoms the unique ordered SCC factorization and the known missing counts 7 and21 imply the nontrivial component must be strong (any factorization into nontrivial odd factors would need a missing factor). Explicit masks for several archived numbers (bit j of row i is i→j):
- 35: [7,[64,1,99,71,79,27,34]]
- 49: [7,[96,1,3,7,79,30,46]]
- 63: [8,[128,1,3,135,143,31,63,102]]
- 77: [7,[32,65,67,7,79,30,41]]
- 91: [7,[32,65,3,71,15,30,53]]
- 119: [8,[64,1,3,135,143,31,62,103]]
- 343: [8,[224,1,67,135,143,30,58,102]]
- 581: [8,[96,225,67,135,15,28,184,53]]
- 609: [8,[96,225,131,71,15,156,180,25]]

Replay:
```js
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function canon(A,n){let g={};for(let i=0;i<n;i++)(g[pop(A[i])]??=[]).push(i);let order=Object.keys(g).sort((a,b)=>a-b).flatMap(k=>g[k]),best=Infinity;function rec(i){if(i==n){let t=0;for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)t=t*2+((A[order[j]]>>order[k])&1);best=Math.min(best,t);return}for(let j=i;j<n&&pop(A[order[i]])==pop(A[order[j]]);j++){[order[i],order[j]]=[order[j],order[i]];rec(i+1);[order[i],order[j]]=[order[j],order[i]]}}rec(0);return best}

function H(A,n){let N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let j=0;j<n;j++){let d=dp[m*n+j];if(!d)continue;let out=A[j]&~m;while(out){let bit=out&-out,k=31-Math.clz32(bit);dp[(m|bit)*n+k]+=d;out-=bit}}return dp.slice((N-1)*n).reduce((s,x)=>s+x,0)}
let curr=[[0]],first={},results=[];for(let n=2;n<=8;n++){let map=new Map(),spec=new Map();for(let A of curr)for(let b=0;b<(1<<(n-1));b++){let B=A.map((a,i)=>a|((b>>i&1)<<(n-1)));B.push(((1<<(n-1))-1)^b);let k=canon(B,n);if(!map.has(k)){map.set(k,B);let h=H(B,n);if(!first[h])first[h]=[n,B];spec.set(h,(spec.get(h)||0)+1)}}curr=[...map.values()];let max=Math.max(...spec.keys()),gaps=[];for(let h=1;h<=max;h+=2)if(!spec.has(h))gaps.push(h);results.push({n,classes:curr.length,distinct:spec.size,max,gaps});}return {results,first};

```

## 2. A rank-sensitive weighted composition algorithm

Continue [the marked path-cover identity](https://github.com/eliottcassidy2000/each-problem/commit/ef271b3901d1a503c9abe6d3ae40ba0ecf091360), Ramanujan's bounded-feedback histogram and Hadamard's determinant ratio. Let N be total vertices of the uniform substitution, F a supplied coarse feedback vertex set of size f, and the remaining blocks form a transitive chain of length m. The supplied P_i(r) counts ordered path covers of each entire block by r nonempty paths; P_i(0)=0 for nonempty block.

Let L_a(j)=1[a→j] for feedback letter a and exterior index j. Let the common **rational vector-space** W be the span of the all-one vector and the f rows L_a in Q^m, t=dim W. Right incidence is R_b(j)=1−L_b(j). The start left and final right vectors are all ones. Choose a basis b_1,...,b_t of W, and write L_a=Σ_l ℓ_al b_l and R_b=Σ_r ρ_br b_r (sentinels included). Define abstract commuting variables X_lr, 1<=l,r<=t, representing the **nonempty** gap polynomials

    X_lr(x) = Σ_{∅≠I⊂[m]} b_l(min I) b_r(max I) ∏_{i∈I} x_i.

Then every gap a→b, including the two sentinel ends, is exactly E_ab + Σ_lr ℓ_al ρ_br X_lr(x), where E_ab=1 for an allowed empty gap and zero otherwise. At internal gaps E_ab=A_F(a,b), including E_aa=0; sentinel gaps always allow empty. This follows because a transitive gap is exactly one increasing exterior subsequence, and its endpoints are the only interaction with the feedback letters.

**First aggregate stage.** Sum all feedback words by DP on the last letter, vector c of feedback occurrence counts (each at most n_a), and exponent matrix e of the t² formal X variables; initialize from start sentinel, multiply the gap linear polynomial when appending a feedback letter, and multiply terminal gap to finish. Repeated identical consecutive letters are allowed as a provisional word, but their intervening gap has zero constant term, thus is forced nonempty. For each finished word with all c_a>=1 multiply ∏ P_a(c_a). Aggregate before any exterior weight is applied. The polynomial has at most (N+1)^(t²) monomials; this DP uses N^{O(f+t²)} arithmetic operations, or more precisely N^{f+O(t²)} up to polynomial in f,t,N. No named f² endpoint counts are retained.

**Second contraction stage.** For each surviving exponent matrix e, view its e_lr copies of X_lr as labeled and exchangeable slots of type (l,r). Independently scan the exterior blocks in transitive order. Each slot needs a nonempty subsequence. At step j a slot is unstarted, open, or closed. A chosen block can (i) start and remain open, weight b_l(j), (ii) start and close immediately, weight b_l(j)b_r(j), (iii) extend an open slot, weight 1, or (iv) close an open slot, weight b_r(j). Unchosen slots stay in place, and closed slots cannot select any more. For each type choose the counts of moves among its unstarted/open slots, multiplying exact multinomial coefficients for the named slots and the products of weights. If the total number selected over all types is h, multiply P_j(h). The terminal state accepts precisely when all slots closed. This counts every labeled choice of a nonempty increasing gap exactly once, including singleton start+close. Rational signs/cancellations in basis coefficients are harmless; the final result is the original integer H. There are only O(t²) state coordinates and transition-count coordinates each bounded by N, so all contractions cost N^{O(t²)} per aggregate monomial. Total arithmetic bound N^{f+O(t²)}, polynomial when f,t fixed, and linear rather than quadratic exponent in f when t fixed. If F is empty the answer is just ∏H(block). The algorithm uses the supplied path-cover registers, not a claim they are computable in polynomial time for arbitrary internal tournaments.

This is stronger than merging identical incidence profiles: any low-dimensional row span (with constants) suffices even with many distinct signed profiles. It also explains why the worst case is not settled: if t≈f, the exponent is still quadratic, and the peer matrix-unit construction actually attains full port span. No scalar H-only composition or Chan–Pak proof follows.

Exact finite replay: signed rank-two basis (1,u), four row types 0,1,u,1−u, feedback sizes 2,3 and chains 2..4, transitive fibers of sizes 1 or2. Compare actual expanded Hamilton path endpoint DP with the aggregated polynomial and direct literal contraction of abstract gap slots. 180 small boards verified. The replay uses explicit subset contraction rather than count-state contraction, to check the polynomial identity independently.
```js

const pc=(n,r)=>n===1?+(r===1):r===1?1:r===2?2:0;
let tests=0;
function test(F,M,nf,nt,prof,orient,u){
 let N=F+M,coef=[[0,0],[1,0],[0,1],[1,-1]],B=[Array(M).fill(1),u],L=prof.map(i=>coef[i]),R=L.map(([x,y])=>[1-x,-y]),s=[1,0];
 let A=Array.from({length:N},()=>Array(N).fill(0));for(let i=0,k=0;i<F;i++)for(let j=i+1;j<F;j++,k++){A[i][j]=(orient>>k)&1;A[j][i]=1-A[i][j]}for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)A[F+i][F+j]=1;
 for(let i=0;i<F;i++)for(let q=0;q<M;q++){A[i][F+q]=L[i][0]+L[i][1]*u[q];A[F+q][i]=1-A[i][F+q]}
 let sizes=nf.concat(nt),phys=[];for(let i=0;i<N;i++)for(let j=0;j<sizes[i];j++)phys.push([i,j]);let n=phys.length,D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(D[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)){let [a,b]=phys[i],[c,d]=phys[j];if(a===c?b<d:A[a][c])D[m|1<<j][j]+=D[m][i]}let expected=D[(1<<n)-1].reduce((s,x)=>s+x,0);
 let P=new Map();function rec(cnt,last,exp,val){if(!val)return;if(cnt.every(x=>x>0)&&last>=0)gap(last,-1,exp,val,(E,v)=>{let k=E.join(",");let w=cnt.reduce((p,x,i)=>p*pc(nf[i],x),v);P.set(k,(P.get(k)||0)+w)}) ;for(let i=0;i<F;i++)if(cnt[i]<nf[i])gap(last,i,exp,val,(E,v)=>{let C=cnt.slice();C[i]++;rec(C,i,E,v)})}
 function gap(a,b,e,v,cb){if(a<0||b<0||A[a][b])cb(e,v);let l=a<0?s:L[a],r=b<0?s:R[b];for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(l[i]*r[j]){let k=e.slice();k[2*i+j]++;cb(k,v*l[i]*r[j])}}
 rec(Array(F).fill(0),-1,[0,0,0,0],1);
 function contract(e){let types=[];for(let i=0;i<4;i++)for(let j=0;j<e[i];j++)types.push(i);let tot=0;function go(h,c,w){if(h===types.length){tot+=c.reduce((p,x,i)=>p*pc(nt[i],x),w);return}let t=types[h];for(let mask=1;mask<1<<M;mask++){let ba=[];for(let j=0;j<M;j++)if(mask>>j&1)ba.push(j);let c1=c.slice();for(let j of ba)c1[j]++;if(c1.some((x,i)=>x>nt[i]))continue;let v=B[t>>1][ba[0]]*B[t&1][ba.at(-1)];if(v)go(h+1,c1,w*v)}}go(0,Array(M).fill(0),1);return tot}
 let actual=0;for(let [k,v]of P)if(v)actual+=v*contract(k.split(",").map(Number));if(actual!==expected)throw Error([F,M,nf,nt,prof,orient,u,actual,expected]);tests++;
}
let seed=314159;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let k=0;k<180;k++){let f=2+(k%2),m=2+(k%3),nf=Array.from({length:f},()=>1+rng(2)),nt=Array.from({length:m},()=>1+rng(2));if(nf.concat(nt).reduce((a,b)=>a+b,0)>10){k--;continue}test(f,m,nf,nt,Array.from({length:f},()=>rng(4)),rng(1<<(f*(f-1)/2)),Array.from({length:m},(_,i)=>i%2))}
return tests

```

Archive lenses: [complement support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) and [joint projection defect](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) suggest retaining a genuine joint register before changing basis. The algorithm is a literal algebraic sum and not just a similarity of numbers.
