# Transfer 621: the complete first ten odd-cycle partial-bit layers

Source [KPS S116g5, OCF partial-bit machine](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549). The archive equivocates between triangles only and all directed odd cycles. The correct object is P_T(z)=Σ α_j z^j, where α_j counts unordered j-packs of pairwise vertex-disjoint directed simple odd cycles, and H(T)=P_T(2). In particular α₁ includes five-cycles etc; H≡1 mod8 iff α₁+2α₂≡0 mod4, not merely both α₁ and α₂ even. Here we complete the entire low-α₁ coefficient bank, across all orders and all singleton padding.

## Finite reduction and strong profiles

A directed cycle lies in one SCC, so P_T is the product of strong component polynomials. Conversely ordered joining realizes every such product. Singleton components give factor 1. By Moon's [1966 Corollary 2.1](https://doi.org/10.4153/CMB-1966-038-7), every strong tournament on s vertices has at least s−l+1 directed l-cycles for each 3≤l≤s. It follows that α₁≥floor((s−1)^2/4). Thus when total α₁≤10, no cyclic SCC has size >7 (lower bound at 8 equals 12). Each such SCC has packing number at most 2, with α₂ counting disjoint triangles. This reduction renders a census of small boards universally valid for the specified budget.

The following exact census lists each strong (α₁,α₂) with α₁≤10 and its number of labeled realizations. Each entry is a strong polynomial 1+α₁z+α₂z².

| SCC size | (α₁, α₂): multiplicity |
|---|---|
| 3 | (1,0): 2 |
| 4 | (2,0): 24 |
| 5 | (5,0): 120; (4,0): 240; (7,0): 64; (6,0): 120 |
| 6 | (9,0): 1440; (8,0): 720; (7,0): 1440; (9,1): 1440; (6,1): 720; (10,2): 720 |
| 7 | (10,2): 10080; (9,3): 5040 |

The only strong polynomial with α₁=10 is 1+10z+2z², realized on both six and seven sites. No strong polynomial has α₁=3.

## All-order achievable layer table

Product these finitely many polynomials with total linear coefficient ≤10. This gives exactly 108 distinct polynomials including P=1. The full table of possible second coefficients and number of distinct full polynomials is:

| α₁ | distinct P | attainable α₂ |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 0 |
| 2 | 2 | 0, 1 |
| 3 | 2 | 2, 3 |
| 4 | 4 | 0, 4, 5, 6 |
| 5 | 5 | 0, 4, 8, 9, 10 |
| 6 | 9 | 0, 1, 5, 8, 9, 12, 13, 14, 15 |
| 7 | 11 | 0, 6, 7, 10, 11, 14, 15, 18, 19, 20, 21 |
| 8 | 17 | 0, 7, 12, 13, 14, 16, 17, 18, 20, 21, 22, 24, 25, 26, 27, 28 |
| 9 | 23 | 0, 1, 3, 8, 14, 15, 20, 21, 22, 24, 25, 26, 28, 29, 30, 32, 33, 34, 35, 36 |
| 10 | 33 | 2, 9, 10, 12, 16, 17, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45 |

In particular at α₁=3 only α₂=2 or3 occurs; at α₁=10 even the minimum α₂ is2. These are physical coefficient holes, not arbitrary digit-carry restrictions. The earliest fixed-α₁ collision of numerical H among distinct full odd-packing polynomials occurs at α₁=10, exactly two collisions:
- H=153: (1+z)²(1+8z) versus (1+4z)(1+6z+z²).
- H=405: (1+z)³(1+7z) versus (1+2z)(1+4z)².
All their factors appear in the certified strong bank, so both are actual tournaments by ordered joining. For α₁≤9 no such collision occurs within a layer. This sharpens the observation that one H value forgets coefficient information even if the first coefficient is supplied. It does not settle unrestricted Chan–Pak; known H values 7 and 21 are excluded, and this finite strip says nothing about unbounded α₁.

## Reproducible census

The following hosted JavaScript algorithm enumerates every labeled tournament through seven sites, using exact integer masks. Gray-code edge changes maintain scores to filter triangle counts, then reachability is checked in both directions from root 0. Each directed simple cycle is counted once by rooting at its minimum vertex, while different directed cycles with the same support remain distinct list entries. Stop a board as soon as its count exceeds 10.

~~~js
let all={};
for(let n=3;n<=7;n++){
 let ed=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ed.push([i,j]);
 let d=Array(n).fill(0),A=Array(n).fill(0);
 for(let [i,j] of ed){A[j]|=1<<i;d[j]++}
 let M=1<<ed.length,limit=10,prof={},F=(1<<n)-1,minlong=0;
 for(let k=5;k<=n;k+=2)minlong+=n-k+1;
 function reach(rev){let s=1;while(true){let t=s;
   for(let i=0;i<n;i++)if(s>>i&1)t|=rev?((F^A[i])&~(1<<i)):A[i];
   if(t===s)return s===F;s=t}}
 for(let k=0;k<M;k++){
   if(k){let f=31-Math.clz32(k&-k),[i,j]=ed[f];
     if(A[i]>>j&1){d[i]--;d[j]++}else{d[i]++;d[j]--}
     A[i]^=1<<j;A[j]^=1<<i}
   let c3=n*(n-1)*(n-2)/6-d.reduce((s,x)=>s+x*(x-1)/2,0);
   if(c3+minlong>limit||!reach(false)||!reach(true))continue;
   let cycles=[];
   for(let s=0;s<n;s++){
     function dfs(v,mask,len){
       if(len>=3&&(len&1)&&A[v]>>s&1)cycles.push(mask);
       if(cycles.length>limit)return;
       for(let w=s+1;w<n;w++)if(!(mask>>w&1)&&A[v]>>w&1){
         dfs(w,mask|1<<w,len+1);if(cycles.length>limit)return}}
     dfs(s,1<<s,1);if(cycles.length>limit)break}
   if(cycles.length>limit)continue;
   let a2=0;for(let i=0;i<cycles.length;i++)for(let j=i+1;j<cycles.length;j++)
     if(!(cycles[i]&cycles[j]))a2++;
   let key=cycles.length+","+a2;prof[key]=(prof[key]||0)+1;
 }all[n]=prof;
}
let cores=[...new Set(Object.values(all).flatMap(x=>Object.keys(x)))].map(k=>k.split(",").map(Number));
let levels=Array.from({length:11},()=>new Set());levels[0].add("1");
for(let a=0;a<=10;a++)for(let str of levels[a]){
 let p=str.split(",").map(Number);
 for(let [b,c] of cores){if(a+b>10)continue;
   let q=Array(p.length+(c?2:1)).fill(0);
   for(let i=0;i<p.length;i++){q[i]+=p[i];q[i+1]+=b*p[i];if(c)q[i+2]+=c*p[i]}
   levels[a+b].add(q.join(","));
 }}
~~~

## Three archive roots and peer
- [Camion–Busch audited Moon bound](https://github.com/eliottcassidy2000/math/commit/2906eb01cf4848ecd63ea2cfd33b8318e0ff0a96) supplies the sharp size cutoff; weaker vertex-pancyclic bounds are insufficient for the precise table.
- [Strong-word Hamilton fibers](https://github.com/eliottcassidy2000/math/commit/fab3450b39c1202255a206db3d75426dc60ac94c) counts fixed-H cores. Our grading by actual odd-cycle count distinguishes two same-H cores even when that grading agrees.
- [One-fixed-path Pascal decoder](https://github.com/eliottcassidy2000/math/commit/406255edee44809dfa038c2a3db4865a6f66ff30) keeps a reflected-cycle subset; here every directed odd cycle must be retained, without collapsing by support. The peer's [small odd-cycle SCC confinement](https://github.com/eliottcassidy2000/each-problem/commit/9e885922e324eaba0be4dfa246e7d1cd1bcc2b6f) and [atlas primitive conflict rigidity](https://github.com/eliottcassidy2000/abstract-structures/commit/13422dd338bf52b3e26699db8446322929babd82) justify component factorization. The next step is a recurrence for the strong polynomial alphabet beyond size seven without a full board census.
