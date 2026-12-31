# Transfer S57: two-sheet 26/52 half-value clock
Status: exact finite theorem and standalone replay; not a full real-valued spectral gap proof.
Source: [mac-mini S57](https://github.com/eliottcassidy2000/math/commit/46f5149fa829be01217757fcb4c4e83414681e58). The archived half-value rule at 26 and 34 is the one-bin case. For 38 and 46 odd marks have TWO bad classes (±1,±3); one inverse class alone is insufficient. Below use h=2/25 and p=13.

## Literal two-sheet gear
A reduced time at q=26 or 52 is represented up to sign by the odd integer 1<=a<q/2 not divisible by 13. Call it blocked if any speed has 25 min(av mod q, q-av mod q)<2q. For a fixed residue v mod26 there are two choices v,v+26 modulo52. Each base numerator pair has two children at 52 (a and 26-a up to sign). Multiplication by an odd runner exchanges the two signed output sheets on switching numerator child, as does switching its speed lift. Multiplication by an even runner is unchanged by switching numerator child. Because the bad output at 52 has absolute signed size 1,2,3,4, the odd runner acts on two base pairs, the pairs [v^-1] and [3v^-1] in U(13)/±; on each it marks just one child, flipped by the lift bit. These are edges on the multiplication-by-3 clock. An even runner v=2w mod26 can mark BOTH children at exactly one of two base pairs: [w^-1] if its lift has valuation one, [2w^-1] if divisible by 4. These are edges on the doubling clock. Here [x] means {x,-x} modulo13; all speed residues are units mod13. No choice of sign representative affects a mask. In the folded group, 2 has order six, 3=2^4, so the odd edges sit in two 3-cycles; the even edges form the six-cycle.

## Exact finite theorem
For labeled complete residues r=1,...,12 modulo13, take v_r=r+13 k_r, 0<=k_r<4. There are 4^12 possibilities. No time of reduced denominator 13 can clear this bank at h, since the residues run through all nonzero values. Among 2^12 first-bit profiles (reduced mod26), 2702 block every reduced time of denominator26. Of their 11,067,392 second-bit refinements, precisely 2,903,986 block denominator52 as well. Thus 8,163,406 acquire a reduced 52-witness, and the conditional cover proportion is 2,903,986/11,067,392. These are statements about a specified rational clock, not arbitrary times.

The maximum number of blocking refinements of a fixed 26-blocking profile is 2702 of 4096, uniquely for all even speeds (first-bit mask 1365 with bit r-1 set for odd r). The all-odd profile (mask 2730) has 2116. More surprisingly, 144 blocking first-bit profiles have NO blocking refinements at all. Precisely these profiles contain one locally impossible base pair: no even edge can cover it, and fewer than two odd edges touch it. All others have a simultaneous full cover. The iff and uniqueness are finite certified claims at p=13, not a general graph lemma. This local defect rule says zero-load on one actual sheet is forced independently of the lift bits. It gives a proof-sized next gear beyond just the half-value load histogram.

## Exact count method
For each first-bit profile, each runner has two explicit 12-bit masks M_0,M_1. Starting with D[0]=1, update D'[s|M_b]+=D[s] for both b=0,1. Induction on the runner index counts every refinement once, including equal masks (distinct lift choices). The number of full covers is D[4095]. This table simultaneously computes the complete joint witness histogram by summing D over equal popcounts. The local defect condition is necessary immediately from the graph; sufficiency on the specified finite bank is the exact recursion check. Counts fit unsigned 32-bit integers (each D sum<=4096). The two rows of shifts never identify numerator labels across different base pairs; those labels are essential.

Joint histogram rows = number of unblocked 26 times 0..6, columns = unblocked 52 times 0..12:
```
2903986 4757952 2845110 521328 38142 624 250 0 0 0 0 0 0
967548 1947096 1618272 514080 84156 4488 744 0 0 0 0 0 0
134328 118404 198960 89148 22716 1200 492 0 0 0 0 0 0
3060 360 3216 264 1116 48 128 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0
0 0 0 0 0 0 0 0 0 0 0 0 0
```
Conditional 26-blocking counts by # odd speeds: [profiles, total covers, zero-cover profiles, max covers, min covers]
```
1 2702 0 2702 2702
12 27408 0 2284 2284
60 111120 0 1994 1672
172 247568 0 2120 988
336 372096 0 1568 612
492 458880 12 1232 0
556 499696 48 1600 0
492 477504 60 1424 0
336 376704 24 1524 0
172 220672 0 1548 864
60 86784 0 1672 1304
12 20736 0 1728 1728
1 2116 0 2116 2116
```

## Connections and next test
* [S53 folded doubling enumeration](https://github.com/eliottcassidy2000/each-problem/commit/0975aaf26cf3d9d1deb9b910b5c04aaab9e02fec): 2702 is recovered conditionally on the all-even profile; the new edge type uses 3 instead of 2.
* [S55 frozen shell](https://github.com/eliottcassidy2000/each-problem/commit/fb4062250e1a9cae64316822fdc7d0faff8058ee): the lift bank cannot be replaced with independent marginal loads, since an odd bit marks two pairs simultaneously.
* [Euler's six-lift clause proof](https://github.com/eliottcassidy2000/each-problem/commit/2bcfc275c20841353c32462d18a31888a574f09a): a local impossibility predicate could be propagated before the full height-domain search. Littlewood's arbitrary-height two-replacement theorem separately handles a sparse unbounded branch.

Next: determine whether the local defect sufficiency survives at 104, where odd speed bits touch more pairs and new compatibility cycles can arise. The finite denominator approach cannot by itself close all real times.

## Replay (Node.js, exact integer arithmetic)
```js
const p=13,h=2,q0=26,q1=52;
const A=q=>Array.from({length:q/2},(_,a)=>a).filter(a=>a%2&&a%p);
function mask(v,q){return A(q).reduce((s,a,i)=>{let x=v*a%q;return s|((25*Math.min(x,q-x)<2*q?1:0)<<i)},0)}
const masks=Array.from({length:52},(_,v)=>[mask(v,26),mask(v,52)]);
const pairs=A(26).map(a=>A(52).map((b,j)=>[b,j]).filter(([b])=>b%26===a||b%26===26-a).reduce((s,[b,j])=>s|(1<<j),0));
let hist=Array.from({length:7},()=>Array(13).fill(0)), byOdd=Array.from({length:13},()=>[0,0,0,0,4096]),zeros=0,max=0,maxParity=-1,maxTies=0;
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
for(let b=0;b<4096;b++){
 let m=0,odd=0,opts=[];
 for(let r=1;r<=12;r++){let v=r+13*((b>>(r-1))&1);m|=masks[v][0];odd+=v%2;opts.push([masks[v][1],masks[v+26][1]])}
 let d=new Uint32Array(4096);d[0]=1;
 for(let [a,b] of opts){let e=new Uint32Array(4096);for(let x=0;x<4096;x++)if(d[x]){e[x|a]+=d[x];e[x|b]+=d[x]}d=e}
 for(let x=0;x<4096;x++)hist[6-pop(m)][12-pop(x)]+=d[x];
 if(m!==63)continue;
 let count=d[4095],t=byOdd[odd];t[0]++;t[1]+=count;t[2]+=Number(count===0);t[3]=Math.max(t[3],count);t[4]=Math.min(t[4],count);
 let defects=pairs.filter(P=>!opts.some(([a,b])=>(a&P)===P||(b&P)===P)&&opts.filter(([a,b])=>((a|b)&P)!==0).length<2).length;
 if((count===0)!==(defects===1)||defects>1)throw Error("local obstruction bound");
 if(!count)zeros++;
 if(count>max){max=count;maxParity=b;maxTies=1}else if(count===max)maxTies++;
}
if(hist.flat().reduce((a,b)=>a+b,0)!==4**12||hist[0][0]!==2903986||zeros!==144||max!==2702||maxParity!==1365||maxTies!==1)throw Error("regression");
console.log(hist,byOdd,zeros,max,maxParity);

```
