# S25e: full Frobenius-21 signed pair census, and the nonnormal/self-converse correction
Historical source [March 6 S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e). The source found one non-self-converse VT counterexample, and reported 22 noncirculant VT classes, 88 circulant classes. It also claimed that nonnormality of the Cayley connection set implies non-self-converse, and that ordinary Aut union Anti transitivity characterizes the scalar M. Neither latter statement follows: Aut alone is transitive on every VT example, and a nonnormal connection set can present an abelian Cayley tournament.

Here we exhaust ALL 1,024 skew connection sets of the nonabelian Frobenius group of order 21, and prove the exact signed boundary in this family: **27 graph classes, 5 circulant/self-converse and 22 non-self-converse; every offdiagonal entry of M is nonzero in every one of the 22.** The five circulants have full pair-split reciprocity and scalar M. This strengthens the historical single-pair test; no claim that this characterization extends to arbitrary VT orders.

## Exact class census
Label (a,b) by 3a+b, multiplication (a+2^b c mod7,b+d mod3). The ten inverse pairs in label order are
[[1,2],[3,18],[4,11],[5,16],[6,15],[7,20],[8,10],[9,12],[13,17],[14,19]].
Choose the second in a pair iff that bit of the mask is 1. The 42 group automorphisms are (a,b)→(u a+v(2^b−1),b), u nonzero mod7, v arbitrary. They are exhaustive: the unique Sylow 7 cyclic subgroup is characteristic, and the quotient generator must retain its conjugation multiplier 2, not 4. Every mask belongs to one of 32 group-automorphism orbits. Exact graph isomorphism merges only these five pairs of orbit representatives:
[[18,19],[31,86],[55,90],[293,584],[311,602]].
All remaining 22 representatives are distinct graph classes. Because all boards are vertex-transitive, graph comparisons may fix vertex 0. We backtrack all rooted maps, retaining candidate images only if arcs to assigned sites and common out-neighbor counts match; this is an exhaustive search, not a hash test. 464 representative-pair comparisons, plus all 32 converse tests. The 22 non-self-converse classes each have automorphism group exactly F_21 (regular; the rooted automorphism count is one). The five self-converse classes have explicit circulant presentations below. Thus the scalar conclusion for these five is exact, not modular evidence.

There are 100 self-converse connection sets (ten group-automorphism orbits), of which only four are normal. Explicitly a nonnormal self-converse example is S={(1,0),(2,0),(3,0)} union {(a,1):a in F_7}. The inner interval tournament and outer directed 3-cycle form a lexicographic product; independent shifts of the inner and outer cyclic coordinates give a regular abelian action. S is not closed under conjugation by (0,1), which multiplies the kernel coordinate by 2. Normality is a sufficient inversion criterion in named group coordinates, not necessary for a graph to be self-converse or even circulant.

Five explicit circulant certificates (permutation p maps F_21 labels to Z/21 labels so a→b iff p(b)-p(a) belongs to S):
```json
[
 {
  "mask": 18,
  "S": [
   5,
   7,
   9,
   10,
   13,
   15,
   17,
   18,
   19,
   20
  ],
  "p": [
   0,
   7,
   14,
   3,
   10,
   17,
   6,
   13,
   20,
   9,
   16,
   2,
   12,
   19,
   5,
   15,
   1,
   8,
   18,
   4,
   11
  ]
 },
 {
  "mask": 31,
  "S": [
   3,
   5,
   6,
   7,
   10,
   12,
   13,
   17,
   19,
   20
  ],
  "p": [
   0,
   1,
   3,
   8,
   2,
   4,
   9,
   10,
   5,
   17,
   11,
   6,
   18,
   12,
   7,
   19,
   13,
   15,
   20,
   14,
   16
  ]
 },
 {
  "mask": 55,
  "S": [
   1,
   4,
   9,
   10,
   13,
   14,
   15,
   16,
   18,
   19
  ],
  "p": [
   0,
   2,
   13,
   3,
   5,
   16,
   6,
   8,
   19,
   9,
   11,
   1,
   12,
   14,
   4,
   15,
   17,
   7,
   18,
   20,
   10
  ]
 },
 {
  "mask": 293,
  "S": [
   1,
   3,
   4,
   6,
   7,
   9,
   10,
   13,
   16,
   19
  ],
  "p": [
   0,
   2,
   1,
   3,
   14,
   7,
   6,
   5,
   13,
   9,
   17,
   19,
   12,
   8,
   4,
   15,
   20,
   10,
   18,
   11,
   16
  ]
 },
 {
  "mask": 311,
  "S": [
   1,
   4,
   7,
   9,
   10,
   13,
   15,
   16,
   18,
   19
  ],
  "p": [
   0,
   2,
   1,
   3,
   5,
   4,
   6,
   8,
   7,
   9,
   11,
   10,
   12,
   14,
   13,
   15,
   17,
   16,
   18,
   20,
   19
  ]
 }
]
```

## Full signed Hamilton census
Work mod P=1000003. For every rooted subset mask S excluding 0 compute B_0(S) = # paths beginning at 0 on {0}∪S, and E_0(S) ending there. If v is next/previous vertex, translate S-minus-v by v^{-1}, omitting the root; this gives an exact recurrence in the same two arrays with subset size decreasing by one. Unlike generic subset DP this uses two 2^20 arrays, not 21 arrays per mask. Since the parent is Cayley, H=21 B_0(all nonzero). For every directed connection step b the signed split entry is
 M_0b=Σ_{S⊆U} (-1)^|S| E_0(S) B_0(b^{-1}(U\S)), with U=G minus {0,b}.
No junction is tested by this expression; the sign argument gives M symmetric at odd order, so one directed step represents the corresponding inverse step as well. Every row translates the row at 0. All **220** directed step entries across the 22 non-SC classes are nonzero mod P; therefore all 22×210 unordered entries are genuinely nonzero over Z. Conversely all five explicit circulants have zero offdiagonal entries by reciprocity. The ten residues sum to 0 mod P in every one of the 27 classes, as the previously proved circulation requires. H and M also independently match the archived witness: historical mask 288 maps under a group automorphism to representative 21, its named 0→1 (old b-major indexing) maps to pair 0→15. H mod P=672184, M_0,15 mod P=478274, in agreement with 123522430238361 and 45478409 respectively. The earlier Shannon witness is representative 72, step 14 residue 317534 agreeing with 1317537.

| mask | SC | Aut order | H mod P | ten directed steps b:M_0b mod P |
|---:|:---:|---:|---:|---|
| 0 | no | 21 | 767372 | 1:281808 3:622210 4:734300 5:750229 6:294975 7:725825 8:203432 9:694201 13:732122 14:960916 |
| 1 | no | 21 | 767372 | 2:718195 3:377793 4:39087 5:274178 6:705028 7:249774 8:267881 9:305802 13:796571 14:265703 |
| 2 | no | 21 | 628327 | 1:302755 4:294003 5:120052 6:598320 7:87478 8:554736 9:644280 13:148266 14:836461 18:413661 |
| 3 | no | 21 | 628327 | 2:697248 4:163542 5:912525 6:401683 7:879951 8:851737 9:355723 13:445267 14:706000 18:586342 |
| 4 | no | 21 | 471196 | 1:28387 3:299761 5:966511 6:540268 7:267034 8:294925 9:565156 11:895497 13:78553 14:63920 |
| 5 | no | 21 | 757353 | 2:113722 3:850987 5:685806 6:154045 7:877561 8:804553 9:529183 11:822206 13:214638 14:947317 |
| 6 | no | 21 | 278186 | 1:983007 5:791836 6:166390 7:713422 8:548088 9:582331 11:482402 13:934400 14:234449 18:563693 |
| 7 | no | 21 | 79828 | 2:414502 5:631195 6:406358 7:261002 8:437872 9:1567 11:151497 13:293547 14:798390 18:604082 |
| 8 | no | 21 | 79828 | 1:201613 3:998436 4:562131 6:395921 7:585501 8:706456 9:593645 13:848506 14:739001 16:368808 |
| 9 | no | 21 | 278186 | 2:65603 3:417672 4:517601 6:436310 7:208167 8:286581 9:833613 13:765554 14:16996 16:451915 |
| 10 | no | 21 | 672184 | 1:357649 4:164234 6:625780 7:827261 8:605935 9:521729 13:849227 14:597625 16:18732 18:431843 |
| 11 | no | 21 | 16371 | 2:251267 4:234926 6:4947 7:517215 8:29951 9:973099 13:601565 14:392174 16:940762 18:54106 |
| 12 | no | 21 | 471196 | 1:705078 3:700242 6:459735 7:104506 8:971616 9:434847 11:732969 13:936083 14:921450 16:33492 |
| 18 | yes | 63 | 861580 | 1:0 4:0 5:0 7:0 8:0 9:0 13:0 14:0 15:0 18:0 |
| 20 | no | 21 | 16371 | 1:748736 3:995056 5:398438 7:970052 8:765077 9:945897 11:59241 13:607829 14:482788 15:26904 |
| 21 | no | 21 | 672184 | 2:642354 3:374223 5:150776 7:394068 8:835769 9:568160 11:981271 13:402378 14:172742 15:478274 |
| 22 | no | 21 | 266973 | 1:742203 5:732667 7:387633 8:71063 9:889979 11:927742 13:306962 14:315864 15:676853 18:949052 |
| 23 | no | 21 | 699367 | 2:997348 5:366416 7:76834 8:261205 9:558767 11:934839 13:99186 14:299317 15:466186 18:939917 |
| 24 | no | 21 | 757353 | 1:52686 3:470820 4:195450 7:886281 8:785365 9:845958 13:177797 14:122442 15:149016 16:314197 |
| 26 | no | 21 | 699367 | 1:2655 4:738798 7:700686 8:923169 9:533817 13:633587 14:900817 15:60086 16:65164 18:441236 |
| 27 | no | 21 | 266973 | 2:257800 4:928940 7:684139 8:612370 9:323150 13:267336 14:693041 15:50951 16:72261 18:110024 |
| 31 | yes | 45927 | 477940 | 2:0 7:0 8:0 9:0 11:0 13:0 14:0 15:0 16:0 18:0 |
| 37 | no | 21 | 391727 | 2:718975 3:627909 5:789371 6:593318 8:949735 9:126724 11:976491 13:682469 14:780739 20:754290 |
| 55 | yes | 63 | 6837 | 2:0 5:0 8:0 9:0 11:0 13:0 14:0 15:0 18:0 20:0 |
| 72 | no | 21 | 391727 | 1:50268 3:372094 4:245713 6:406685 7:23512 9:873279 10:281028 13:219264 14:317534 16:210632 |
| 293 | yes | 1029 | 533790 | 2:0 3:0 5:0 6:0 8:0 9:0 11:0 14:0 17:0 20:0 |
| 311 | yes | 27783 | 438638 | 2:0 5:0 8:0 9:0 11:0 14:0 15:0 17:0 18:0 20:0 |

## Standalone exact replay (JS)
The following uses the reference straightforward recurrences (optimized run used 10/11-bit lookup for translation masks, with the same table). To reproduce class search, use the supplied inverse pairs, enumerate masks, identify via 42 automorphism maps, then use the rooted search below among representatives. For a fast run, memoize the translated mask or split into two lookup tables.
```js
const n=21, ALL=(1<<n)-1,P=1000003;
const mul=(i,j)=>3*(((i/3|0)+[1,2,4][i%3]*(j/3|0))%7)+(i%3+j%3)%3;
const inv=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).find(j=>mul(i,j)===0));
const pairs=[[1,2],[3,18],[4,11],[5,16],[6,15],[7,20],[8,10],[9,12],[13,17],[14,19]];
const S=m=>pairs.reduce((a,p,i)=>a|1<<p[m>>i&1],0);
function adj(s){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).reduce((m,j)=>m|((s>>mul(inv[i],j)&1)<<j),0))}
function pop(x){let k=0;while(x){x&=x-1;k++}return k}
function iso(A,B,full=false){
 const C=A.map(x=>A.map(y=>pop(x&y))),D=B.map(x=>B.map(y=>pop(x&y)));
 const sig=(X,Y,i)=>[0,1].map(b=>Array.from({length:n},(_,j)=>j).filter(j=>i!==j&&(X[i]>>j&1)===b).map(j=>Y[i][j]).sort((a,b)=>a-b).join(',')).join('|');
 const sa=A.map((_,i)=>sig(A,C,i)),sb=B.map((_,i)=>sig(B,D,i)),p=Array(n).fill(-1);p[0]=0;let count=0;
 function rec(k,used){if(k===n){count++;return !full}let v=-1,bank=null;for(let i=1;i<n;i++)if(p[i]<0){let z=[];for(let j=1;j<n;j++)if(!(used>>j&1)&&sa[i]===sb[j]&&p.every((bj,a)=>bj<0||((A[i]>>a&1)===(B[j]>>bj&1)&&C[i][a]===D[j][bj])))z.push(j);if(!z.length)return false;if(bank===null||z.length<bank.length){v=i;bank=z;if(z.length===1)break}}for(let j of bank){p[v]=j;if(rec(k+1,used|1<<j))return true;p[v]=-1}return false}
 rec(1,1);return count;
}
let seen=new Set(),reps=[],classes=[];
for(let m=0;m<1024;m++){let s=S(m);if(seen.has(s))continue;
 for(let u=1;u<7;u++)for(let v=0;v<7;v++){let t=0;for(let i=1;i<n;i++)if(s>>i&1)t|=1<<(3*((u*(i/3|0)+v*([1,2,4][i%3]-1))%7)+i%3);seen.add(t)}
 let a=adj(s);reps.push(m);if(!classes.some(c=>iso(c.a,a)))classes.push({m,s,a});
}
if(reps.length!==32||classes.length!==27)throw Error('class census');
const K=1<<20, pc=new Uint8Array(K), buckets=Array.from({length:21},()=>[]);
for(let s=0;s<K;s++){if(s)pc[s]=pc[s>>1]+(s&1);buckets[pc[s]].push(s)}
const low=[],high=[];
for(let v=0;v<n;v++){let a=new Uint32Array(1<<10),b=new Uint32Array(1<<11);for(let s=1;s<a.length;s++){let bit=s&-s,j=31-Math.clz32(bit);a[s]=a[s-bit]|1<<mul(inv[v],j)}for(let s=1;s<b.length;s++){let bit=s&-s,j=31-Math.clz32(bit)+10;b[s]=b[s-bit]|1<<mul(inv[v],j)}low.push(a);high.push(b)}
const tr=(v,s)=>low[v][s&1023]|high[v][s>>>10];
for(let {m,s,a} of classes){
 const sc=!!iso(a,a.map((x,i)=>ALL^x^(1<<i))),aut=21*iso(a,a,true);
 const B=new Int32Array(K),E=new Int32Array(K);B[0]=E[0]=1;
 for(let d=1;d<=20;d++)for(let mask of buckets[d]){let full=mask<<1,x=full&s,y=full&(ALL^1^s),b=0,e=0;while(x){let bit=x&-x;x-=bit;b+=B[tr(31-Math.clz32(bit),full^bit)>>>1]}while(y){let bit=y&-y;y-=bit;e+=E[tr(31-Math.clz32(bit),full^bit)>>>1]}B[mask]=b%P;E[mask]=e%P}
 let values=[];
 for(let b=1;b<n;b++)if(s>>b&1){let U=(ALL^1^(1<<b))>>>1,t=0;for(let z=U;;z=(z-1)&U){let u=E[z]*B[tr(b,(U^z)<<1)>>>1]%P;t+=(pc[z]&1)?-u:u;if(!z)break}values.push([b,(t%P+P)%P])}
 console.log(m,sc,aut,21*B[K-1]%P,values);
}
```

## Connections
Three archive roots: [S52 relative inclusion](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) asks to retain actual maps rather than just Betti numbers (its purported general good-vertex statement has later counterexamples); [S700 two negation fixed points](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1001-from-monad-explorer-2026-06-06-monad-explorer-s700-the-secon.md) keeps the literal involution rather than relying on oddness alone; [S417 fiber/deck involution](https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0b8f863f210e85f6e5514964937c58) distinguishes the full carrier from its chosen coordinates (no Jacobian conjecture claim). The [prime circulant dictionary](https://github.com/eliottcassidy2000/each-problem/commit/aaa45094358e1e9cf83db38e2e6314fef9d98f1b) and Eular's [order-15 extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798222584910859) highlight the prime versus nonabelian boundary. These pair-split constraints concern exact Hamilton structure, not proof of unrestricted Chan–Pak.
