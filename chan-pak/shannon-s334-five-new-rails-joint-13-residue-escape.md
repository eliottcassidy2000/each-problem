# S334: all five new smooth rails have a joint 13-boundary trap and an exact +2 escape

**Theorem.** For each of the five new two-hub words below, let a,m be positive multiples of 24. Let H be its exact unmarked Hamilton count and N=H+2. No single-spine-letter insertion/deletion/substitution, adjacent transposition, isolated hub reversal, or full fixed-spine switching compass (allowing either hub direction) reaches N. In fact no such word attains the residue N modulo 3744=32·9·13. Nevertheless N is an actual Hamilton count by replacing one ternary repetition with an ordinal triangle. This extends [S334's original smooth macro trap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/target/LOCAL_RESIDUE_TRAP.md) to all of [S333's five new absolute rails](https://github.com/eliottcassidy2000/each-problem/commit/a8a885d93d0248f094d0de1d0c1d66925d22fc7f), with an additional odd-prime register required on several families.

| word (superscripts are repeated letters) | H |
|---|---|
| 2^a 3^m 11322 | 1+120·2^(a−1)3^m |
| 2^a 3^m 131322 | 1+312·2^(a−1)3^m |
| 2^a 33 2^m 002 | 1+200·2^(a−1)3^m |
| 2^a 33 2^m 0202 | 1+520·2^(a−1)3^m |
| 2^a 323 2^m 0202 | 1+1352·2^(a−1)3^m |

The input graphs are strong. The escape graphs are not asserted strong. The claim is only about the named spine/hubs and these operations, not arbitrary arc edits or compositions of edits and switches.

## Why the finite bank covers the infinite parameters
The 36-state transfer of the two hub orders is exact; each homogeneous letter transfer T_d^l for l≥1 is an entrywise integer linear combination of 1,2^l,3^l by counting surjections onto the nonempty occupied run set. Modulo 3744, both powers have period dividing 24 for l≥5: valuations have stabilized at 2^5 and 3², while ord_9(2)=6, ord_32(3)=8, ord_13(2)=12 and ord_13(3)=3. Keep zero lengths and lengths <5 explicitly.

Any operation at a run boundary or outside it keeps the high exponent (or at worst removes one letter before an adjacent swap). Replacing its original length by 24 supplies the same remaining high power. An operation inside a repeated block splits its remaining copies into two parts with total equal to the old length (insertion or cut) or the old length minus one (substitution or deletion). Reduce each part to {0,...,28}, preserving its residue mod24 and the high-exponent regime; at least one is high because a,m≥24. Their total is 24 or48 for an intact split, 23 or47 for a consumed-letter split. Thus testing complete literal words with a,m∈{24,48} covers *every* edit template and every fixed-spine cut. Fixed shell letters are left exactly as written. No bound on the physical order is inferred.

The fixed-spine compass is precisely the normalized word made by moving a prefix to the end while complementing it, with optional global complement of the word and optional XOR-1 plus reversal of the hub direction. This follows because a switch preserving the specified transitive spine cannot have an alternating three membership bits; therefore its marked cut has at most one change. This is S334's compass identity, not an assumption about all possible choices of new hub pair.

## Exact joint residue bank
The direct 36-state replay gives:

| c | target mod3744 | compass residues | compass hits mod288 | compass hits mod13 | joint hits | edit residues | edit hits mod288 | edit hits mod13 | joint hits |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|5|1155|122|4|80|0|218|0|172|0|
|13|3|119|0|12|0|190|0|56|0|
|25|3171|107|0|12|0|191|0|268|0|
|65|3|113|4|80|0|205|4|140|0|
|169|3|120|12|76|0|194|0|164|0|

Hits count the literal representative operations (including repetitions), not distinct boards. Thus mod288 alone cannot settle the 5,65,169 compasses or the 65 edit bank. Mod13 alone never suffices either. This is the exact modular coupling requested, analogous to [peer fixed-hub repeated-word obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8af5d80954e4504806f66b5d0291665562610cc4): even a family capable of arbitrary 2/3 enlargement need not be able to make a two-unit correction by local contact changes.

Hamilton counts are odd by Rédei, so |H−N|=2 is a local minimum: a strictly better odd count would have to equal N.

## Physical escape in each rail
Each displayed H has form 1+D·2^(a−1)3^m. Replace m by m−1≥1 and ordinally join a directed triangle. Ordinal multiplicativity gives 3[1+D·2^(a−1)3^(m−1)]=N exactly. The +2 correction is provided independently of the forbidden compass and the extra prime factors in the slope. This argument actually applies to any constructed baseline-one rail closed under removing a ternary repeat. More generally multiplying by 3^r after lowering m by r gives baseline increment 3^r−1, for 1≤r<m. This is positive absolute realization, not an approximation or a universal target inverse.

Three archive lenses:
- [harmonic phase and partition function](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054) prompts retaining actual contact phases rather than a one-dimensional aggregate;
- [Q0 residue-invariance correction](https://github.com/eliottcassidy2000/math/commit/c52cf6fd60614374e0771a93d10d0457d6cf6c51) warns that a successful local residue may fail the combined physical condition;
- [Riesz resummation obstruction](https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394) separates a provable finite bound from the remaining unbounded inverse.

## Standalone replay
```js

let maps=[];
for(let d=0;d<4;d++){let M=[];for(let order=0;order<2;order++){let u=d>>1,v=d&1;if(order)[u,v]=[v,u];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<2;c++){let f=(a,b,c)=>order*18+(a*3+b)*2+c;let t=[f(u+1,b,c)];if(b||u)t.push(f(a,v+1,c));if(c||v)t.push(f(a,b,1));M.push(t)}}maps.push(M)}
function fw(s,d){let t=new Float64Array(36);for(let i=0;i<36;i++)if(s[i])for(let j of maps[d][i])t[j]+=s[i];return t}
function bw(s,d){let t=new Float64Array(36);for(let i=0;i<36;i++)for(let j of maps[d][i])t[i]+=s[j];return t}
let st=new Float64Array(36);st[0]=st[18]=1;
let en=new Float64Array(36);for(let o=0;o<2;o++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)if(!o||b)en[o*18+(a*3+b)*2+c]=1;
function dot(a,b){let z=0;for(let i=0;i<36;i++)z+=a[i]*b[i];return z}
function H(w){let s=st;for(let d of w)s=fw(s,+d);return dot(s,en)}

function Hm(w,rev,M){let s=st;for(let d of w){s=fw(s,+d);for(let i=0;i<36;i++)s[i]%=M}let h=0;for(let o=0;o<2;o++)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)if(o===rev||b)h+=s[o*18+(a*3+b)*2+c];return h%M}
function comp(w){return [...w].map(d=>3-(+d)).join("")}
function word(i,a,m){return ["2".repeat(a)+"3".repeat(m)+"11322","2".repeat(a)+"3".repeat(m)+"131322","2".repeat(a)+"33"+"2".repeat(m)+"002","2".repeat(a)+"33"+"2".repeat(m)+"0202","2".repeat(a)+"323"+"2".repeat(m)+"0202"][i]}
for(let i=0;i<5;i++){
 let target=(Hm(word(i,24,24),0,3744)+2)%3744;
 let C=new Set(),E=new Set(),cc=[0,0,0],ee=[0,0,0];
 function add(w,r,S,v){let h=Hm(w,r,3744);S.add(h);if(h%288===target%288)v[0]++;if(h%13===target%13)v[1]++;if(h===target)v[2]++}
 for(let a of [24,48])for(let m of [24,48]){
 let w=word(i,a,m);if((Hm(w,0,3744)+2)%3744!==target)throw Error("phase");
 for(let p=0;p<w.length;p++){let q=w.slice(p)+comp(w.slice(0,p));for(let z=0;z<4;z++){let v=z&2?comp(q):q;if(z&1)v=[...v].map(d=>(+d)^1).join("");add(v,z&1,C,cc)}}
 add(w,1,E,ee);
 for(let p=0;p<=w.length;p++){for(let d=0;d<4;d++)add(w.slice(0,p)+d+w.slice(p),0,E,ee);if(p===w.length)continue;add(w.slice(0,p)+w.slice(p+1),0,E,ee);for(let d=0;d<4;d++)if(d!==+w[p])add(w.slice(0,p)+d+w.slice(p+1),0,E,ee);if(p+1<w.length)add(w.slice(0,p)+w[p+1]+w[p]+w.slice(p+2),0,E,ee)}
 }
 if(cc[2]||ee[2])throw Error("hit");console.log(i,target,C.size,cc,E.size,ee)
}
```

Next: construct a strong rather than ordinal baseline-changing escape, or a reconfigurable spine whose hub count can grow and whose physical contact state returns. None of the present local operations can supply that correction uniformly on these five explicit infinite families.
