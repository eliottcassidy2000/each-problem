# S86g2: exact last-zero finite ruler and sharp bounded witness cutoffs

Actual [S86g2 continuations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49997), [LRCWitnessPartA](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessPartA.lean) and [LRCP0Concrete](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCP0Concrete.lean) read. Their conditional positive finite-ruler handoff consumes the actual witness mass and arc-count error budget. Here we solve the positivity-only question exactly for a rational slow-time carrier (not the unproved physical finite-Part-A implication).

Let B⊂[0,1) have a finite disjoint decomposition into open intervals (a_i/D,b_i/D), integers a_i<b_i, and separately included points c_j/D lying outside the open intervals. The last interval may end at 1; the point 1 is identified with 0. For positive integer V let N_V count j/V∈B, 0<=j<V. Then
N_V = sum_i(ceil(Vb_i/D)-floor(Va_i/D)-1) + sum_j 1[D divides Vc_j].
All interval terms are nonnegative for V>0. Hence
N_(V+D)=N_V+ D μ(B).
If μ(B)>0, every zero occurs at V<=D; more precisely a zero in residue r∈{1,…,D} can occur only at its first representative r. This is exact including isolated points and strict boundary exclusions. The arc-count estimate gives N_V>=Vμ(B)-K with K the number of open components. For positivity alone a smaller certified ceiling is floor(1/ellmax), ellmax the longest open interval (Vellmax>1 guarantees a point). Thus checking V only up to min(D,floor(K/μ),floor(1/ellmax)) returns the exact largest zero ruler. If no such V use 0. All larger V work, and the threshold is sharp by the literal witness at the last zero. If μ=0 the periodic law still holds, but zero rulers need not be bounded.

## Exact bounded physical test

For each primitive E containing 0, E⊂[0,14], size k=8..13, set the named small-part speeds P={1,…,13-k}. These are one fixed P bank per k, not all P of that size (nor all E). B=GOOD(E) intersect safeSet(P), largest distinct circular phase gap>1/7 and each ||p x||>=1/14. Partition using all relevant j/(7d) and j/(14p), evaluate both cuts and open interiors, merge only when included cut permits. Exact grid D=10090080, 449 distinct breakpoints (including 1); all 9,892 primitive shapes have positive measure. First full K/μ scan: 154,289 ruler checks. Longest-open-component scan: 78,284, identical last-zero histograms. Independent direct literal phases for all V<=20: 185,222 phase-probe checks, same histograms.

The exact worst last zero for k=8,9,10,11,12,13 respectively is **15,14,14,14,11,0** (so every ruler >=16,15,15,15,12,1 respectively succeeds in this bounded bank). The worst arc/measure ceilings were 40,34,35,36,39,39; longest interval ceilings 19,17,16,19,15,16. A k=8 consecutive E witness has last zero 15; 8 shapes attain this. Crucially P nonempty means the point zero fails its safe test; when P empty zero itself is GOOD for every E and ruler.

```json
{
  "arcBound": {
    "stats": {
      "8": {
        "count": 3431,
        "maxZ": 15,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "P": [
            1,
            2,
            3,
            4,
            5
          ],
          "K": 18,
          "len": 4489056,
          "D": 10090080,
          "B": 40,
          "arcs": 18,
          "points": 20
        },
        "all0": 0,
        "largestBound": 40,
        "zeroCounts": {
          "5": 3049,
          "7": 303,
          "8": 63,
          "14": 8,
          "15": 8
        }
      },
      "9": {
        "count": 3003,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            6,
            8,
            10,
            12
          ],
          "P": [
            1,
            2,
            3,
            4
          ],
          "K": 14,
          "len": 6246240,
          "D": 10090080,
          "B": 22,
          "arcs": 14,
          "points": 8
        },
        "all0": 0,
        "largestBound": 34,
        "zeroCounts": {
          "4": 2059,
          "7": 624,
          "8": 255,
          "9": 30,
          "14": 35
        }
      },
      "10": {
        "count": 2002,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "P": [
            1,
            2,
            3
          ],
          "K": 12,
          "len": 6966960,
          "D": 10090080,
          "B": 17,
          "arcs": 12,
          "points": 4
        },
        "all0": 0,
        "largestBound": 35,
        "zeroCounts": {
          "3": 1092,
          "7": 733,
          "9": 100,
          "14": 77
        }
      },
      "11": {
        "count": 1001,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            10,
            12
          ],
          "P": [
            1,
            2
          ],
          "K": 14,
          "len": 6314880,
          "D": 10090080,
          "B": 22,
          "arcs": 14,
          "points": 2
        },
        "all0": 0,
        "largestBound": 36,
        "zeroCounts": {
          "2": 381,
          "7": 509,
          "11": 6,
          "14": 105
        }
      },
      "12": {
        "count": 364,
        "maxZ": 11,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11
          ],
          "P": [
            1
          ],
          "K": 13,
          "len": 4308928,
          "D": 10090080,
          "B": 30,
          "arcs": 13,
          "points": 2
        },
        "all0": 0,
        "largestBound": 39,
        "zeroCounts": {
          "1": 72,
          "7": 272,
          "11": 20
        }
      },
      "13": {
        "count": 91,
        "maxZ": 0,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ],
          "P": [],
          "K": 13,
          "len": 4464720,
          "D": 10090080,
          "B": 29,
          "arcs": 13,
          "points": 1
        },
        "all0": 91,
        "largestBound": 39,
        "zeroCounts": {
          "0": 91
        }
      }
    },
    "checks": 5517010,
    "rulers": 154289,
    "cuts": 449
  },
  "longest": {
    "stats": {
      "8": {
        "count": 3431,
        "maxZ": 15,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          "P": [
            1,
            2,
            3,
            4,
            5
          ],
          "K": 18,
          "len": 4489056,
          "D": 10090080,
          "B": 19,
          "arcs": 18,
          "points": 20
        },
        "all0": 0,
        "largestBound": 19,
        "zeroCounts": {
          "5": 3049,
          "7": 303,
          "8": 63,
          "14": 8,
          "15": 8
        }
      },
      "9": {
        "count": 3003,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            6,
            8,
            10,
            12
          ],
          "P": [
            1,
            2,
            3,
            4
          ],
          "K": 14,
          "len": 6246240,
          "D": 10090080,
          "B": 14,
          "arcs": 14,
          "points": 8
        },
        "all0": 0,
        "largestBound": 17,
        "zeroCounts": {
          "4": 2059,
          "7": 624,
          "8": 255,
          "9": 30,
          "14": 35
        }
      },
      "10": {
        "count": 2002,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "P": [
            1,
            2,
            3
          ],
          "K": 12,
          "len": 6966960,
          "D": 10090080,
          "B": 14,
          "arcs": 12,
          "points": 4
        },
        "all0": 0,
        "largestBound": 16,
        "zeroCounts": {
          "3": 1092,
          "7": 733,
          "9": 100,
          "14": 77
        }
      },
      "11": {
        "count": 1001,
        "maxZ": 14,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            10,
            12
          ],
          "P": [
            1,
            2
          ],
          "K": 14,
          "len": 6314880,
          "D": 10090080,
          "B": 14,
          "arcs": 14,
          "points": 2
        },
        "all0": 0,
        "largestBound": 19,
        "zeroCounts": {
          "2": 381,
          "7": 509,
          "11": 6,
          "14": 105
        }
      },
      "12": {
        "count": 364,
        "maxZ": 11,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11
          ],
          "P": [
            1
          ],
          "K": 13,
          "len": 4308928,
          "D": 10090080,
          "B": 12,
          "arcs": 13,
          "points": 2
        },
        "all0": 0,
        "largestBound": 15,
        "zeroCounts": {
          "1": 72,
          "7": 272,
          "11": 20
        }
      },
      "13": {
        "count": 91,
        "maxZ": 0,
        "ex": {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12
          ],
          "P": [],
          "K": 13,
          "len": 4464720,
          "D": 10090080,
          "B": 14,
          "arcs": 13,
          "points": 1
        },
        "all0": 91,
        "largestBound": 16,
        "zeroCounts": {
          "0": 91
        }
      }
    },
    "checks": 5517010,
    "rulers": 78284,
    "cuts": 449
  },
  "direct": {
    "out": {
      "8": {
        "5": 3049,
        "7": 303,
        "8": 63,
        "14": 8,
        "15": 8
      },
      "9": {
        "4": 2059,
        "7": 624,
        "8": 255,
        "9": 30,
        "14": 35
      },
      "10": {
        "3": 1092,
        "7": 733,
        "9": 100,
        "14": 77
      },
      "11": {
        "2": 381,
        "7": 509,
        "11": 6,
        "14": 105
      },
      "12": {
        "1": 72,
        "7": 272,
        "11": 20
      },
      "13": {
        "0": 91
      }
    },
    "direct": 185222
  }
}
```

Archive lenses: [Route 1 density-vs-reach audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25112) keeps the real physical bridge separate; [lacunary carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46817) distinguishes full safe mass from component width; [staircase path invariant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61287) suggests a sharp discrete cutoff. [Radial band filter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) likewise retains band rather than every root. This is an all-ruler theorem for a given rational event, and a bounded-family exact result, not general LRC14 or a Lean replay.

## Exact JS replays
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const D=14*720720,M=2*D,cuts=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=0;j<=7*d;j++)cuts.add(j*D/(7*d));for(let p=1;p<=5;p++)for(let j=0;j<=14*p;j++)cuts.add(j*D/(14*p));let b=[...cuts].sort((a,b)=>a-b);
let probes=[];for(let i=0;i+1<b.length;i++)probes.push(2*b[i],b[i]+b[i+1]);let sorted=probes.map(t=>Array.from({length:15},(_,e)=>[e*t%M,e]).sort((a,b)=>a[0]-b[0]));
let stats={},checks=0,rulers=0;
for(let k=8;k<=13;k++){let P=Array.from({length:13-k},(_,i)=>i+1),psafe=probes.map(t=>P.every(p=>{let z=p*t%M;return 14*z>=M&&14*z<=13*M})),count=0,mzero=-1,maxZ=-1,ex=null,all0=0,largestBound=-1,zeroCounts={};for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let e=0;e<15;e++)if(mask>>e&1)E.push(e);if(E.length!==k||E.reduce(gcd)!==1)continue;count++;let good=[];
for(let j=0;j<probes.length;j++){if(!psafe[j]){good.push(false);continue}let s=sorted[j].filter(v=>mask>>v[1]&1),gap=M-s.at(-1)[0]+s[0][0];for(let i=1;i<s.length;i++)gap=Math.max(gap,s[i][0]-s[i-1][0]);good.push(7*gap>M);checks++}
let arcs=[],points=[],len=0;for(let j=0;j+1<b.length;j++){if(good[2*j+1]){if(arcs.length&&arcs.at(-1)[1]===b[j]&&good[2*j])arcs.at(-1)[1]=b[j+1];else arcs.push([b[j],b[j+1]]);len+=b[j+1]-b[j]}if(good[2*j])points.push(b[j])}if(!len)continue; // positive measure case
// boundary points in merged open arcs are already counted by the interval.
points=points.filter(x=>!arcs.some(([a,z])=>a<x&&x<z));
let K=arcs.length,B=Math.floor(K*D/len),z=0;largestBound=Math.max(largestBound,B);
for(let v=1;v<=B;v++){let hit=arcs.some(([a,z])=>Math.ceil(v*z/D)-Math.floor(v*a/D)-1>0)||points.some(x=>v*x%D===0);rulers++;if(!hit)z=v}
zeroCounts[z]=(zeroCounts[z]||0)+1;if(!z)all0++;
if(z>maxZ){maxZ=z;ex={E,P,K,len,D,B,arcs:arcs.length,points:points.length}}}
stats[k]={count,maxZ,ex,all0,largestBound,zeroCounts};
}
return {stats,checks,rulers,cuts:b.length}
})());
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const D=14*720720,M=2*D,cuts=new Set([0,D]);for(let d=1;d<=14;d++)for(let j=0;j<=7*d;j++)cuts.add(j*D/(7*d));for(let p=1;p<=5;p++)for(let j=0;j<=14*p;j++)cuts.add(j*D/(14*p));let b=[...cuts].sort((a,b)=>a-b);
let probes=[];for(let i=0;i+1<b.length;i++)probes.push(2*b[i],b[i]+b[i+1]);let sorted=probes.map(t=>Array.from({length:15},(_,e)=>[e*t%M,e]).sort((a,b)=>a[0]-b[0]));
let stats={},checks=0,rulers=0;
for(let k=8;k<=13;k++){let P=Array.from({length:13-k},(_,i)=>i+1),psafe=probes.map(t=>P.every(p=>{let z=p*t%M;return 14*z>=M&&14*z<=13*M})),count=0,mzero=-1,maxZ=-1,ex=null,all0=0,largestBound=-1,zeroCounts={};for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let e=0;e<15;e++)if(mask>>e&1)E.push(e);if(E.length!==k||E.reduce(gcd)!==1)continue;count++;let good=[];
for(let j=0;j<probes.length;j++){if(!psafe[j]){good.push(false);continue}let s=sorted[j].filter(v=>mask>>v[1]&1),gap=M-s.at(-1)[0]+s[0][0];for(let i=1;i<s.length;i++)gap=Math.max(gap,s[i][0]-s[i-1][0]);good.push(7*gap>M);checks++}
let arcs=[],points=[],len=0;for(let j=0;j+1<b.length;j++){if(good[2*j+1]){if(arcs.length&&arcs.at(-1)[1]===b[j]&&good[2*j])arcs.at(-1)[1]=b[j+1];else arcs.push([b[j],b[j+1]]);len+=b[j+1]-b[j]}if(good[2*j])points.push(b[j])}if(!len)continue; // positive measure case
// boundary points in merged open arcs are already counted by the interval.
points=points.filter(x=>!arcs.some(([a,z])=>a<x&&x<z));
let K=arcs.length,B=Math.floor(D/Math.max(...arcs.map(([a,z])=>z-a))),z=0;largestBound=Math.max(largestBound,B);
for(let v=1;v<=B;v++){let hit=arcs.some(([a,z])=>Math.ceil(v*z/D)-Math.floor(v*a/D)-1>0)||points.some(x=>v*x%D===0);rulers++;if(!hit)z=v}
zeroCounts[z]=(zeroCounts[z]||0)+1;if(!z)all0++;
if(z>maxZ){maxZ=z;ex={E,P,K,len,D,B,arcs:arcs.length,points:points.length}}}
stats[k]={count,maxZ,ex,all0,largestBound,zeroCounts};
}
return {stats,checks,rulers,cuts:b.length}
})());
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}let out={},direct=0;for(let k=8;k<=13;k++){let P=Array.from({length:13-k},(_,i)=>i+1),hist={};for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let e=0;e<15;e++)if(mask>>e&1)E.push(e);if(E.length!==k||E.reduce(gcd)!==1)continue;let z=0;for(let v=1;v<=20;v++){let found=false;for(let j=0;j<v;j++){if(!P.every(p=>{let r=p*j%v;return 14*r>=v&&14*r<=13*v}))continue;let a=E.map(e=>e*j%v).sort((x,y)=>x-y),gap=v-a.at(-1)+a[0];for(let i=1;i<a.length;i++)gap=Math.max(gap,a[i]-a[i-1]);direct++;if(gap*7>v){found=true;break}}if(!found)z=v}hist[z]=(hist[z]||0)+1}out[k]=hist}
return {out,direct}
})());
```
