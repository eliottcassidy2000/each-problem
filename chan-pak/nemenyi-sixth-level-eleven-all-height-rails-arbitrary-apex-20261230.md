# Eleven all-height sixth-level Chan–Pak signed-doubling rails and the arbitrary shared-pin apex theorem

The peer's [complete fifth-depth proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/ba480d430cfffc594d13a2b748a17e0e5d5a9a88) closes all 32 fifth-level rails with marked-core and shared-pin witnesses. The next family has 64 odd intercepts 513..639, each target a+21*2^(k+6), k>=1. Here are **11 certified rails for every k>=1**, with all seven small-spacer exceptions repaired by literal tournaments. This is a partial sixth-level result, not a claim that the other 53 fail or that these are the only current constructions.

We searched every one- and two-arc flip of the 30 [earlier marked-core seeds](https://github.com/eliottcassidy2000/each-problem/commit/eb9d3f44f51b689b29c67b1c440a781472dd4c1d), 12,960 candidate core boards, and every mark on each. We kept profiles H-D=a and R=21*2^j. For s=k+6-j>=1 the [archived ordered partition identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_children_42_four_levels_20261207/README.md) proves H(expanded)=a+21*2^(k+6). For s<1 we repaired the seven explicit exceptions by local search and exact independent DP. Search history is not a nonattainment certificate.

## Marked-core bank

| a | j | mark mask | outgoing rows | H | D | R |
|---:|---:|---:|---|---:|---:|---:|
| 515 | 8 | 72 | 184,153,171,112,4,338,407,56,159 | 1291 | 776 | 5376 |
| 517 | 5 | 32 | 234,212,89,210,161,14,48,100 | 517 | 0 | 672 |
| 519 | 5 | 32 | 40,149,169,50,69,146,47,89 | 519 | 0 | 672 |
| 523 | 5 | 16 | 170,84,17,214,161,14,53,102 | 523 | 0 | 672 |
| 543 | 8 | 272 | 312,145,171,82,4,346,407,57,158 | 1573 | 1030 | 5376 |
| 545 | 5 | 8 | 164,165,216,3,107,140,43,88 | 545 | 0 | 672 |
| 551 | 7 | 34 | 20,265,186,385,42,11,191,51,245 | 993 | 442 | 2688 |
| 571 | 5 | 128 | 170,164,121,210,131,88,147,36 | 571 | 0 | 672 |
| 585 | 5 | 128 | 162,228,89,147,131,92,153,36 | 585 | 0 | 672 |
| 605 | 7 | 132 | 56,153,171,208,4,90,407,49,191 | 871 | 266 | 2688 |
| 629 | 7 | 12 | 4,265,186,401,35,11,191,51,245 | 841 | 212 | 2688 |

## Direct finite exceptions

| Hamilton count | outgoing rows |
|---:|---|
| 3203 | 688,665,683,113,516,850,919,568,671,8 |
| 3231 | 568,657,683,530,4,858,927,569,159,272 |
| 3239 | 516,777,186,385,555,523,703,819,629,12 |
| 3293 | 4,777,186,401,547,523,703,819,629,13 |
| 3317 | 662,72,642,917,742,15,941,34,695,162 |
| 5891 | 568,721,747,114,516,594,401,825,575,72 |
| 5919 | 662,796,608,565,516,979,667,30,221,384 |

All 62 independent expanded/direct checks pass, including k=1..5 for every rail and the seven direct boards checked again. The profiles determine all later k by the identity, not by interpolation.

## New construction: arbitrary common-pin apex block

The [shared-pin theorem](https://github.com/eliottcassidy2000/each-problem/commit/b9c90181b6ca3b3dc457679524bb156b2bdf86a1) extends to an **arbitrary** apex tournament A rather than only a transitive apex line. Put h_A=H(A), Z_A=sum_(B subset A)H(A[B])H(A[A-B]), with H(empty)=1. Core C has one pin v, H=H(C), h=H(C-v), R the marked suffix-start partition count. Add s>=1 transitive spacers, then A; every cross arc follows block order except that every vertex of A points to v. Then
    H_expanded = h_A H + (Z_A-h_A) R 2^s - (Z_A-2h_A) h.

Proof. A no-return path stays in the three ordered blocks, contributing h_A H. A return from A to C must enter v, so it occurs at most once. The apex block before v is a nonempty subset B, with H(A[B]) possible directed internal paths; the final block has H(A[A-B]) paths. Sum of these products is Z_A-h_A. The core split and its two paths contribute R; each spacer independently lies before the first apex block or after the core suffix, with forced order within each spacer set. When B is a proper nonempty subset, the suffix consisting of v alone cannot enter the final apex block if no spacer remains after it. There are exactly h such core splits. Summing their losses gives (Z_A-2h_A)h. There is no other possible interblock return. QED.

**Complete selector classification for the 21-clock.** Put Q=Z_A-h_A. It is odd: Z_A is even by complementary subset swaps and tournament Hamilton path count is odd. To get slope Q R=21*2^j, necessarily Q divides 21. Since every induced tournament has a Hamilton path,
    Q >= h_A + 2^|A| - 2 >= 2^|A|-1.
Therefore |A|<=4. The complete small unmarked graph bank has triples (|A|,h_A,Q):
    (1,1,1), (2,1,3), (3,1,7), (3,3,9),
    (4,1,15), (4,3,21), (4,5,27).
Hence besides the three transitive block sizes the *only* possible selector has a directed triangle and one ordered extreme vertex (either side), h_A=3, Z_A=24, Q=21. One example is [4,1,2,7] in outgoing-mask convention. Its physical rule is
    3(H-6h)+21 R 2^s;
the core must have R a power of two. This exact all-width classification furnishes a new grammar for intercepts divisible by three; the 14,731 local candidates we tested did not supply a sixth-layer witness with this new type, so the 11 positive rails above use ordinary single apices.

## Reproducible exact certificate

```js
function calc(rows){let n=rows.length,F=(1<<n)-1;const E=new Int32Array((F+1)*n),S=new Int32Array(E.length),H=new Int32Array(F+1),R=new Int32Array(n),L=new Int32Array(n),D=new Int32Array(n*n);H[0]=1;for(let a=1;a<=F;a++)for(let x=a;x;x&=x-1){let z=x&-x,i=31-Math.clz32(z),b=a^z,e=0,s=0;if(!b){e=s=1;}else for(let y=b;y;y&=y-1){let w=y&-y,j=31-Math.clz32(w);if(rows[i]&w)s+=S[b*n+j];else e+=E[b*n+j];}E[a*n+i]=e;S[a*n+i]=s;H[a]+=e;}let Z=0;for(let a=0;a<=F;a++){let b=F^a;Z+=H[a]*H[b];for(let x=a;x;x&=x-1){let i=31-Math.clz32(x&-x);R[i]+=S[a*n+i]*H[b];L[i]+=E[a*n+i]*H[b];if(E[a*n+i])for(let y=b;y;y&=y-1){let j=31-Math.clz32(y&-y);D[i*n+j]+=E[a*n+i]*S[b*n+j];}}}
let ret=[];for(let m=0;m<=F;m++){let r=0,l=0,d=0,e=0,s=0;for(let x=m;x;x&=x-1){let i=31-Math.clz32(x&-x);r+=R[i];l+=L[i];e+=E[F*n+i];s+=S[F*n+i];for(let y=m;y;y&=y-1){let j=31-Math.clz32(y&-y);d+=D[i*n+j];}}ret.push({v:[H[F],Z,r,l,d,e,s],m,rows})}return ret}
function H(r){const n=r.length,F=(1<<n)-1,dp=new Int32Array((F+1)*n);for(let a=1;a<=F;a++)for(let x=a;x;x&=x-1){let i=31-Math.clz32(x&-x),b=a^(1<<i),e=0;if(!b)e=1;else for(let y=b;y;y&=y-1){let j=31-Math.clz32(y&-y);if(r[j]>>i&1)e+=dp[b*n+j]}dp[a*n+i]=e}let h=0;for(let i=0;i<n;i++)h+=dp[F*n+i];return h}
function expand(rows,m,k){let n=rows.length,z=n+k;return [...rows.map((r,i)=>r+(((1<<(k+1))-1)<<n)-((m>>i&1)<<z)),...Array.from({length:k},(_,i)=>((1<<z+1)-1)^((1<<n+i+1)-1)),m]}
const bank=[{"a":515,"j":8,"m":72,"rows":[184,153,171,112,4,338,407,56,159],"H":1291,"D":776,"R":5376},{"a":517,"j":5,"m":32,"rows":[234,212,89,210,161,14,48,100],"H":517,"D":0,"R":672},{"a":519,"j":5,"m":32,"rows":[40,149,169,50,69,146,47,89],"H":519,"D":0,"R":672},{"a":523,"j":5,"m":16,"rows":[170,84,17,214,161,14,53,102],"H":523,"D":0,"R":672},{"a":543,"j":8,"m":272,"rows":[312,145,171,82,4,346,407,57,158],"H":1573,"D":1030,"R":5376},{"a":545,"j":5,"m":8,"rows":[164,165,216,3,107,140,43,88],"H":545,"D":0,"R":672},{"a":551,"j":7,"m":34,"rows":[20,265,186,385,42,11,191,51,245],"H":993,"D":442,"R":2688},{"a":571,"j":5,"m":128,"rows":[170,164,121,210,131,88,147,36],"H":571,"D":0,"R":672},{"a":585,"j":5,"m":128,"rows":[162,228,89,147,131,92,153,36],"H":585,"D":0,"R":672},{"a":605,"j":7,"m":132,"rows":[56,153,171,208,4,90,407,49,191],"H":871,"D":266,"R":2688},{"a":629,"j":7,"m":12,"rows":[4,265,186,401,35,11,191,51,245],"H":841,"D":212,"R":2688}];
const direct={"3203":[688,665,683,113,516,850,919,568,671,8],"3231":[568,657,683,530,4,858,927,569,159,272],"3239":[516,777,186,385,555,523,703,819,629,12],"3293":[4,777,186,401,547,523,703,819,629,13],"3317":[662,72,642,917,742,15,941,34,695,162],"5891":[568,721,747,114,516,594,401,825,575,72],"5919":[662,796,608,565,516,979,667,30,221,384]};
function valid(r){return r.every((a,i)=>!(a>>i&1)&&r.every((b,j)=>i===j||((a>>j^b>>i)&1)===1))}
let checks=0;for(let x of bank){
 let y=calc(x.rows)[x.m];
 if(!valid(x.rows)||y.v[0]-y.v[4]!==x.a||y.v[2]!==21*2**x.j)throw Error("profile");
 for(let k=1;k<=5;k++){
  let s=k+6-x.j,row=s>=1?expand(x.rows,x.m,s):direct[x.a+21*2**(k+6)];
  if(!valid(row)||H(row)!==x.a+21*2**(k+6))throw Error("replay");checks++;
 }
}
for(let [h,rows] of Object.entries(direct)){if(!valid(rows)||H(rows)!==+h)throw Error("direct");checks++}
console.log(checks);
```

Historical bridges:
- [Rooted perspective Burnside counts](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3): fixing a vertex retains an extra register, not merely a count of all unmarked boards.
- [Oriented block shuffle fibers](https://github.com/eliottcassidy2000/math/commit/d1060649fc18cde951d480c5a8f62e1e398fdda3): actual block splits are legal ordered patterns, not arbitrary independent edge choices; this apex partition identity similarly preserves both paths.
- [T7 named cycle versus support correction](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a): named path multiplicities, not just subsets, now weight the arbitrary apex block.

The scoped all-height 11-rail claim and arbitrary-apex identity are proved; unrestricted Chan–Pak and full sixth-level coverage remain open.