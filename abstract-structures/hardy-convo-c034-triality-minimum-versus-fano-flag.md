# C034: triality defect versus geometric flag, and the stabilizer cost of a minimal marked repair

Derived from the owner-supplied source segment C034 (lines 16501–17000 of the verified corpus, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The source distinguishes fifteen nonzero states of F4² with scalar triality and color sizes (7,4,4) for one arithmetic partition and (5,6,4) for another. This note only uses the specified finite color-count model; it does not assume arithmetic labels are equivariant.

Let V=F4², let omega be a primitive cube root of unity in F4, and write L for each of the five projective lines, each with three nonzero points. For a labeled three-coloring C, define D(C)=#{v≠0:C(v)≠C(omega v)}.

## A. Full defect polynomial and stabilizers
A monochromatic triple contributes zero, a two-one triple contributes two, a rainbow triple contributes three. Thus the exact enumerator for prescribed color counts a,b,c is
 [x^a y^b z^c](x³+y³+z³+3t²(x²y+x²z+y²x+y²z+z²x+z²y)+6t³xyz)^5.
For (7,4,4), minimizers have precisely one rainbow and four monochrome lines in distribution (2,1,1). Count 5·6·12=360. For (5,6,4), minimizers have exactly one mixed line of colors (2,0,1) and remaining monochrome distribution (1,2,1); count 5·3·12=180.

**Every one of these minimizers has trivial stabilizer in SL₂(F4)≅A5.** Any stabilizer must preserve the unique mixed line. It fixes its unique singleton-color point (or every point for a rainbow), and by F4-linearity fixes the whole line pointwise. The coloring also singles out at least one distinct monochromatic projective line: for the first multiplicities use the second color, for the second use the first. Fixing that line setwise and the first pointwise forces the determinant-one action to act as identity on the second line too. The two lines span V. Hence the 360 and 180 minimal-defect colorings form exactly 6 and 3 A5-orbits, respectively. The least color-change repair does not preserve any nonidentity A5 symmetry.

The complete coefficient lists (defect:count):
- (7,4,4): 3:360,4:2160,6:8100,7:16200,8:46170,9:45360,10:111780,11:116640,12:64800,13:38880.
- (5,6,4): 2:180,4:1350,5:2160,6:13770,7:9720,8:51030,9:77760,10:111780,11:158760,12:145800,13:38880,14:19440.

## B. The geometric Fano flag is not the minimum-repair chart
Choose a binary hyperplane H≤V, and color H\{0} by A; color omega H\H and omega²H\H by B,C in either order. The three scalar-conjugate hyperplanes have common projective line L (dimension two over F2), and their wings partition the other twelve points. The unique L is monochromatic A, and all four remaining projective lines are rainbow. This follows by restricting the binary defining linear functional to each F4 line: it is zero on L, and on each other line its kernel has one nonzero point, cycling under scalar multiplication.

There are 15 hyperplanes and two choices of ordered wing colors, hence 30 flags. Their triality defect is exactly 12, not 3. Their SL₂(F4) stabilizer has order four: fixing the hyperplane fixes the corresponding nonzero binary linear functional (the field-trace identifies nonzero binary functionals with nonzero F4-linear duals), and the action on all fifteen such functionals is transitive. An element preserving H commutes with omega and preserves each wing separately. Thus there are two flag orbits of size 15.

**Sharp Hamming-distance separation from the flags.** Each (7,4,4) minimizer has distance exactly six from the closest ordered flag. If the flag's distinguished monochromatic line is among the minimizer's mono-A lines, the three remaining monochrome lines must become rainbow, costing at least 2 each. If it is any other line the cost cannot be lower: if another monochrome color, pay 3 there plus 6 for the remaining mono lines; if the rainbow, pay 2 there and 8 on the other four lines. Achieve six by selecting either mono-A line and choosing the hyperplane intersection and wing order on the minimizer's rainbow line, matching its permutation exactly. For fixed L and another projective line R, all six rainbow permutations on R are realized by the three hyperplanes containing L and the two choices of wing order.

Each (5,6,4) minimizer has distance exactly seven from the nearest same family of (7,4,4) flags, despite the distinct multiplicities. Its one mono-A line can be the distinguished flag line; the remaining three mono lines cost six and the mixed line costs at least one. Align two positions of the mixed line by choosing the hyperplane and wing order. Choosing the flag line to be a different mono line instead costs at least 3+6+1=10, or the mixed line costs 1+8=9. This is a literal slot-repair statement with given color names, not an identification of arithmetic partitions.

Consequently the minimal changes under scalar triality (3 and 2), the distance to the geometric carrier (6 and 7), and the stabilizer size (1 versus 4) are three distinct exact invariants. Equal total cardinality or equal scalar order is insufficient for a symmetry-preserving identification.

## C. Reproducible exact checks
```js
function mul(a,b){let q=0;while(b){if(b&1)q^=a;b>>=1;a<<=1;if(a&4)a^=7}return q}
const sc=(v,s)=>mul(v>>2,s)*4+mul(v&3,s);
let group=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)
 if((mul(a,d)^mul(b,c))===1)group.push(Array.from({length:16},(_,v)=>(mul(a,v>>2)^mul(b,v&3))*4+(mul(c,v>>2)^mul(d,v&3))));
function dot(x,y){let z=x&y;return (((z>>3)^(z>>2)^(z>>1)^z)&1)}
let flags=[];for(let h=1;h<16;h++)for(let swap=0;swap<2;swap++){
 let f=Array(16).fill(-1);for(let v=1;v<16;v++){if(dot(v,h)===0)f[v]=0;else f[v]=dot(sc(v,2),h)===0?1+swap:2-swap}flags.push(f)
}
const defect=f=>f.reduce((s,c,v)=>s+(v!==0&&c!==f[sc(v,2)]),0);
const stab=f=>group.filter(g=>f.every((c,v)=>v===0||c===f[g[v]])).length;
const dist=(f,g)=>f.reduce((s,c,v)=>s+(v!==0&&c!==g[v]),0);
if(group.length!==60||flags.length!==30||flags.some(f=>defect(f)!==12||stab(f)!==4))throw Error("flag");
for(let [counts,md,nn,dd] of [[[7,4,4],3,360,6],[[5,6,4],2,180,7]]){
 let f=Array(16).fill(-1),hist={},min=Infinity,mins=[];
 function rec(v){if(v===16){let d=defect(f);hist[d]=(hist[d]||0)+1;if(d<min){min=d;mins=[]}if(d===min)mins.push(f.slice());return}
  for(let z=0;z<3;z++)if(counts[z]){counts[z]--;f[v]=z;rec(v+1);counts[z]++}}
 rec(1);
 if(min!==md||mins.length!==nn||mins.some(f=>stab(f)!==1||Math.min(...flags.map(g=>dist(f,g)))!==dd))throw Error("min");
 console.log(counts,hist,min,mins.length);
}
```
Enumerated 450450 + 630630 = 1,081,080 colorings, 540 stabilizer/nearest-flag checks, and 30 flags. These are independent exact finite controls of the above count arguments.

Historical lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md). They separate named binary coordinates, scalar clock orientation, and the failure of one invariant to recover another. The [heptagon coherent Fourier/Smith product](https://github.com/eliottcassidy2000/each-problem/commit/138dbe7538bc717a9a405e432f93574408e680a9) similarly distinguishes chirality that squared spectra miss. Here an actual subgroup stabilizer detects the difference. No Moore57, Collatz, or Chan–Pak resolution follows.
