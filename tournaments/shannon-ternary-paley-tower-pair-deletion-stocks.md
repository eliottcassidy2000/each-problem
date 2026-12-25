# Recursive Paley pair-deletion deck: exact ternary path-stock transfer to order 81 and beyond

2026-12-25; chronological transfer 308, first March 5 row after wrapping the original S95-started lap. [Pinned March 5 kind-pasteur S1](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6) begins the repo's Paley c9 reduction via deleted-pair orbits, and its mistaken constant-ratio hypothesis. The two nominal QR/NQR h values agree because an ordered pair may be reversed when treating it as an unordered deletion; no ratio extrapolation is needed. This transfer generalizes to layered Paley tournaments and gives a polynomial-size exact recurrence (integer arithmetic, not asymptotic) for the ternary tower.

## All-depth pair orbits

For p≡3 mod4 prime, let T_e be a lexicographic power of Paley(p), on p^e digit labels. Equivalently use the cyclic modulus p^e with the first nonzero p-adic digit deciding arc sign (independent sign choices per depth give isomorphic lex powers since a nonsquare gives an anti-isomorphism of the corresponding Paley factor). At each node the affine QR group is transitive on vertices and on unordered pairs: orient the pair by its arc, then solve by translation and QR multiplier. Consequently the iterated wreath action partitions unordered pairs by first differing digit j=0,...,e−1, and is transitive on each such stratum. If h_j counts Hamiltonian cycles on its two-deleted card, N=p^e, then

    c_(N−2) = N(p−1)/2 · Σ_(j=0)^(e−1) p^(e−j−1) h_j.

This is for N>=5; when the card is too small to have a cycle keep the usual zero convention. The formula is exact even if different depths happen to give the same h. An elementary p-Sylow lower divisibility: for p=3 the wreath subgroup has order 3^((N−1)/2), each deleted-pair orbit has size 3^(2e−j−1), so its stabilizer has order 3^((N−1)/2−(2e−j−1)). This subgroup fixes both deleted vertices, since it is of odd order. Its action on a directed Hamilton cycle of the card is free: a stabilizer would rotate a cycle of length N−2 coprime to 3 and hence fix all remaining vertices, forcing the entire automorphism to be identity. Thus h_j is divisible by that subgroup order. Also the whole affine wreath group acts freely on Hamilton paths, hence H(T_e) divisible by 3^((N−1)/2).

## Exact three-shore stock transfer

For a tournament U define P_k(U) as the number of ordered k-tuples of nonempty directed paths covering every vertex exactly once (internal order retained). P_1=H. Empty tournament P_0=1 while P_k=0 for k>0, and nonempty tournament P_0=0. For T=C3[A,B,C] orient the modules cyclically. A path's quotient word of maximal consecutive module runs must follow this cycle; successive visits to one module in a single path cannot be adjacent. Across the boundaries between the k ordered paths, no adjacency constraint is imposed.

The generating function of one nonempty quotient path word, with each module visit contributing x,y,z, is

    L(x,y,z)=(x+y+z+xy+yz+zx+3xyz)/(1−xyz).

At each visit replace that symbol by the corresponding member of an ordered path-cover tuple in its module. Decomposition into maximal constant runs within each path is unique. Therefore

    P_k(T) = Σ_(a,b,c) [x^a y^b z^c] L^k · P_a(A)P_b(B)P_c(C).

This is exact also for an empty child with the stock convention. It uses *directed paths*, not only supports. For cyclic Hamilton cycles when all three children nonempty, rotate to one of the first-shore runs. Each shore has the same positive number r of visits and the cycle has exactly r choices of first A-run; hence

    h(T) = Σ_(r>=1) P_r(A)P_r(B)P_r(C)/r.

For a two-deleted card at the outer depth, use two single-deleted child stocks and one intact stock. For a pair deeper than the outer depth, use the matching two-deleted child stock and two intact stocks. This recursively obtains ALL pair profiles, plus intact and single-deletion stocks, without subset DP on the original N vertices.

Algorithm: truncate L^k to a box of side lengths |A|,|B|,|C|. If F_k=[coeff L^k], then (1−xyz)F_k=(x+y+z+xy+yz+zx+3xyz) F_(k−1); evaluate in increasing coordinates (diagonal predecessor already computed). This gives O(N^4) arithmetic operations per stock, O(N^3) working storage, at most O(e) distinct stock types per level. Counts have at most O(N log N) bits times a constant due to path order and cut choices. This improves the dimension dependence for this structured family; an arbitrary tournament need not have such a 3-module hierarchy.

## Exact examples

For 9 vertices: H=3159, h_0=15, h_1=9, c_7=486.
For 27: H=417382500592116023859; h_0=48478059141019659, h_1=42757745661281619, h_2=42196087741291479; c_25=16382840138846458209.
For 81 the exact counts are printed below, with 3-primary profile:

| order | v3(H) | v3(h_j) shallow to deep | v3(c_(N−2)) |
|---|---:|---|---:|
| 9 |5|1,2|5|
|27|13|8,9,11|13|
|81|40|33,34,35,38|40|

The stabilizer floor at 81 gives 33,34,35,36 for the pair cards. The deepest extra two powers are a finite observation, not a proposed universal valuation identity. Similarly H's quotient mod27 at e=1,2,3,4 is 1,12,8,25, not a fixed geometric sequence. Independent literal permutation/path-break replay at order9 verified all 35 stock entries across the parent and three deletion types and both Hamilton cycle counts (413,280 permutations). This addresses the early source's desire to read such values recursively rather than extrapolate the p11 factor 1729.

```js
console.log((()=>{
function stock(AA,BB,CC){let a=AA.length-1,b=BB.length-1,c=CC.length-1,N=a+b+c,W=(b+1)*(c+1),V=c+1,size=(a+1)*W;
let P=Array(size).fill(0n);P[0]=1n;let out=Array(N+1).fill(0n);
for(let h=0;h<=N;h++){let sum=0n;
for(let i=0;i<=a;i++)if(AA[i])for(let j=0;j<=b;j++)if(BB[j])for(let k=0;k<=c;k++)if(CC[k])sum+=P[i*W+j*V+k]*AA[i]*BB[j]*CC[k];
out[h]=sum;if(h===N)break;
let Q=Array(size).fill(0n);for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++){let x=i*W+j*V+k,s=0n;if(i)s+=P[x-W];if(j)s+=P[x-V];if(k)s+=P[x-1];if(i&&j)s+=P[x-W-V];if(j&&k)s+=P[x-V-1];if(k&&i)s+=P[x-W-1];if(i&&j&&k)s+=3n*P[x-W-V-1]+Q[x-W-V-1];Q[x]=s}P=Q;
}return out;}
function cycles(A,B,C){let s=0n;for(let r=1;r<Math.min(A.length,B.length,C.length);r++){let x=A[r]*B[r]*C[r];if(x%BigInt(r))throw Error("rotation");s+=x/BigInt(r)}return s}
function v3(x){if(x===0n)return null;let v=0;while(x%3n===0n){v++;x/=3n}return v}
let F=[0n,1n],D=[1n],pairs=[],rows=[];
for(let e=1;e<=4;e++){let N=3**e,h=[],newpairs=[];
if(e>=2){h.push(cycles(D,D,F));newpairs.push(stock(D,D,F));if(e>=3||pairs.length){for(let P of pairs){h.push(cycles(P,F,F));newpairs.push(stock(P,F,F))}}}
if(e===1)newpairs=[[0n,1n]];
let H=stock(F,F,F),Dnew=stock(D,F,F);
let c=N>3?h.reduce((s,x,j)=>s+BigInt(N)*3n**BigInt(e-j-1)*x,0n):0n;
rows.push({e,N,H:String(H[1]),vH:v3(H[1]),h:h.map(String),vh:h.map(v3),c:String(c),vc:v3(c)});
F=H;D=Dnew;pairs=newpairs;
}
return rows
})());
```
```js
console.log((()=>{
function stock(AA,BB,CC){let a=AA.length-1,b=BB.length-1,c=CC.length-1,N=a+b+c,W=(b+1)*(c+1),V=c+1,size=(a+1)*W;
let P=Array(size).fill(0n);P[0]=1n;let out=Array(N+1).fill(0n);
for(let h=0;h<=N;h++){let sum=0n;
for(let i=0;i<=a;i++)if(AA[i])for(let j=0;j<=b;j++)if(BB[j])for(let k=0;k<=c;k++)if(CC[k])sum+=P[i*W+j*V+k]*AA[i]*BB[j]*CC[k];
out[h]=sum;if(h===N)break;
let Q=Array(size).fill(0n);for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)for(let k=0;k<=c;k++){let x=i*W+j*V+k,s=0n;if(i)s+=P[x-W];if(j)s+=P[x-V];if(k)s+=P[x-1];if(i&&j)s+=P[x-W-V];if(j&&k)s+=P[x-V-1];if(k&&i)s+=P[x-W-1];if(i&&j&&k)s+=3n*P[x-W-V-1]+Q[x-W-V-1];Q[x]=s}P=Q;
}return out;}
function cycles(A,B,C){let s=0n;for(let r=1;r<Math.min(A.length,B.length,C.length);r++){let x=A[r]*B[r]*C[r];if(x%BigInt(r))throw Error("rotation");s+=x/BigInt(r)}return s}
function v3(x){if(x===0n)return null;let v=0;while(x%3n===0n){v++;x/=3n}return v}
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function arc(i,j){let x=i,y=j;while(x%3===y%3){x=Math.floor(x/3);y=Math.floor(y/3)}return (y%3-x%3+3)%3===1}
function brute(V){let n=V.length,hist=Array(n).fill(0),cyc=0,rec=(a,rem,bad)=>{if(!rem.length){hist[bad]++;if(!bad&&arc(a.at(-1),a[0]))cyc++;return}for(let j=0;j<rem.length;j++){let x=rem[j];rec([...a,x],rem.filter((_,i)=>i!==j),bad+(a.length&&!arc(a.at(-1),x)?1:0))}};rec([],V,0);let P=Array(n+1).fill(0n);for(let k=1;k<=n;k++)for(let j=0;j<n;j++)P[k]+=BigInt(hist[j])*choose(n-1-j,k-1-j);return {P,cyc:BigInt(cyc/n)}}
let F0=[0n,1n],D0=[1n],F=stock(F0,F0,F0),D=stock(D0,F0,F0),DD=[0n,1n],full=stock(F,F,F),one=stock(D,F,F),P0=stock(D,D,F),P1=stock(DD,F,F),V=Array.from({length:9},(_,i)=>i);
let cases=[[[],full],[[0],one],[[0,1],P0],[[0,3],P1]],checks=0;for(let [del,P]of cases){let b=brute(V.filter(x=>!del.includes(x)));if(P.some((x,i)=>x!==b.P[i]))throw Error([del]);if(del.length===2){let h=del.includes(1)?cycles(D,D,F):cycles(DD,F,F);if(h!==b.cyc)throw Error("cycles")}checks+=P.length;}return {checks,permutations:362880+40320+5040+5040}
})());
```

Three independently sampled archive lenses:
- [March S20ak transitive source-blue edge](https://github.com/eliottcassidy2000/math/commit/56cf46cbae33145cf0a83e7810cb46cc44ffa5f8) gives a marked endpoint H=1+2^r scale; here the three module visits produce a distinct actual polynomial recursion.
- [July S47 double-lift clearing shapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1820-from-kind-pasteur-2026-07-06-kps-2026-07-06-s47-the-r2-do.md) suggests separating same-child and cross-child deleted pairs before parametrizing the height.
- [July S321 cyclotomic face/coherence scalar](https://github.com/eliottcassidy2000/math/commit/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336) distinguishes a scalar from named phase geometry; the h_j depth profile is more informative than c_(N−2) alone.

Peer's [growing-module +2 grammar obstruction](https://github.com/eliottcassidy2000/each-problem/commit/dea2ead7168bf87c8d71d099bd931b31337609e8) suggests using these nontransitive stocks, with their entire ordered path-cover vector retained. No proof yet of a constant +2 rail from this family or universal odd integer H range; the tower also supplies finite dyadic-ternary carry models but no ordinary Collatz descent theorem.
