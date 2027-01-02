# Exact extremal thickness split for q+1 integer offset marks

Independent continuation of [S86f](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) and the peer extensions to arbitrary gap sublevels (Parmenides, Hardy, Hadamard). They correctly note the finite critical-value mechanism works even when the initial sublevel has positive length. The peer examples already show 100% noncore contributions can occur. Here we ask whether the *global maximum thickness* in a fixed-width bank can be dominated by noncore branches.

Fix q>=3, q+1 distinct offsets anchored at zero, width W. G(x) is largest cyclic gap. On each collision cell it is a max of affine gap functions of integral intercept and nonzero integral slope of magnitude <=W. All envelope critical values have denominator <=2W. Thus for eps<1/(2qW) the length of the sublevel G<=1/q+eps is exactly the old length plus eps times the reciprocal slopes of exterior germs, as the peers derive. At each germ's endpoint at level 1/q, label it core if the distinct phases contain a regular q-gon (with arbitrary circular origin). Otherwise label it noncore. This is independent of whether a selected offset may be deleted because two coincident marks can still leave a regular q-gon. If all q+1 phases are distinct, regular core iff deleting some phase leaves q equal gaps, equivalently two neighboring gaps merge to <=1/q at this threshold.

## Finite exact test

For every E⊂[0,14] containing 0 with |E|=q+1, q=3..7, clip each collision cell by all affine inequalities twice, at t=1/q and t+eps with eps=1/(4qW). If first clip empty, no positive-length second clip can appear because the next critical level lies outside this band. If nonempty, classify the two actual outward length additions using the phase set at the corresponding old endpoint. Exact grid denominator 720720·4qW: all differences and radii divide it, so lengths are integer. The slope numerator is the length addition in grid units, over 720720; classify via exact modular arithmetic, not floating endpoints. This counts exterior germs including both sides of isolated points.

9,802 shapes, 459,644 exact cells. Results (global max over each width≤14 bank):
- q=3: total 217/45, noncore 2/9 (10/217 fraction);
- q=4: total 40/9, core only;
- q=5: total 5, core only;
- q=6: total 49/10, noncore 29/10, which is 29/49 of the MAXIMUM. Attained exactly by E={0,1,...,6} and its dilation by 2 in this anchored bank.
- q=7: total 1243/210, noncore 142/105 (284/1243 fraction), AP and its dilation by 2.

Thus the q=6 extremal bank actually has majority noncore thickness; q=4 and 5 extremizers do not. Noncore-only positive thickness also exists at every q tested. These are fixed-width results, not an unbounded extremal classification.

```json
{
  "out": {
    "3": {
      "count": 364,
      "noncoreOnly": 127,
      "coreOnly": 38,
      "both": 193,
      "zero": 6,
      "maximum": 3475472,
      "maxEx": [
        {
          "E": [
            0,
            1,
            5,
            10
          ],
          "core": 3315312,
          "noncore": 160160,
          "base": 2562560,
          "denom": 86486400
        },
        {
          "E": [
            0,
            5,
            9,
            10
          ],
          "core": 3315312,
          "noncore": 160160,
          "base": 2562560,
          "denom": 86486400
        }
      ],
      "maxNoncore": 2292576,
      "maxNoncoreEx": [
        {
          "E": [
            0,
            5,
            9,
            14
          ],
          "core": 0,
          "noncore": 2292576,
          "base": 12492480,
          "denom": 121080960
        }
      ]
    },
    "4": {
      "count": 1001,
      "noncoreOnly": 280,
      "coreOnly": 194,
      "both": 239,
      "zero": 288,
      "maximum": 3203200,
      "maxEx": [
        {
          "E": [
            0,
            1,
            3,
            6,
            9
          ],
          "core": 3203200,
          "noncore": 0,
          "base": 0,
          "denom": 103783680
        },
        {
          "E": [
            0,
            3,
            6,
            8,
            9
          ],
          "core": 3203200,
          "noncore": 0,
          "base": 0,
          "denom": 103783680
        }
      ],
      "maxNoncore": 1884168,
      "maxNoncoreEx": [
        {
          "E": [
            0,
            4,
            7,
            10,
            14
          ],
          "core": 631488,
          "noncore": 1884168,
          "base": 8648640,
          "denom": 161441280
        }
      ]
    },
    "5": {
      "count": 2002,
      "noncoreOnly": 380,
      "coreOnly": 437,
      "both": 49,
      "zero": 1136,
      "maximum": 3603600,
      "maxEx": [
        {
          "E": [
            0,
            2,
            3,
            6,
            9,
            12
          ],
          "core": 3603600,
          "noncore": 0,
          "base": 0,
          "denom": 172972800
        },
        {
          "E": [
            0,
            3,
            6,
            9,
            10,
            12
          ],
          "core": 3603600,
          "noncore": 0,
          "base": 0,
          "denom": 172972800
        }
      ],
      "maxNoncore": 2186808,
      "maxNoncoreEx": [
        {
          "E": [
            0,
            3,
            6,
            8,
            11,
            14
          ],
          "core": 0,
          "noncore": 2186808,
          "base": 6752928,
          "denom": 201801600
        }
      ]
    },
    "6": {
      "count": 3003,
      "noncoreOnly": 141,
      "coreOnly": 355,
      "both": 60,
      "zero": 2447,
      "maximum": 3531528,
      "maxEx": [
        {
          "E": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "core": 1441440,
          "noncore": 2090088,
          "base": 12108096,
          "denom": 103783680
        },
        {
          "E": [
            0,
            2,
            4,
            6,
            8,
            10,
            12
          ],
          "core": 1441440,
          "noncore": 2090088,
          "base": 24216192,
          "denom": 207567360
        }
      ],
      "maxNoncore": 2270268,
      "maxNoncoreEx": [
        {
          "E": [
            0,
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "core": 0,
          "noncore": 2270268,
          "base": 10378368,
          "denom": 138378240
        }
      ]
    },
    "7": {
      "count": 3432,
      "noncoreOnly": 140,
      "coreOnly": 308,
      "both": 12,
      "zero": 2972,
      "maximum": 4265976,
      "maxEx": [
        {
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
          "core": 3291288,
          "noncore": 974688,
          "base": 8456448,
          "denom": 141261120
        },
        {
          "E": [
            0,
            2,
            4,
            6,
            8,
            10,
            12,
            14
          ],
          "core": 3291288,
          "noncore": 974688,
          "base": 16912896,
          "denom": 282522240
        }
      ],
      "maxNoncore": 1439600,
      "maxNoncoreEx": [
        {
          "E": [
            0,
            2,
            4,
            6,
            7,
            9,
            11,
            13
          ],
          "core": 0,
          "noncore": 1439600,
          "base": 6834880,
          "denom": 262342080
        }
      ]
    }
  },
  "cells": 459644,
  "shapes": 9802
}
```

The distinction between all physical gaps and a selected regular subset is analogous to Littlewood's [marked/full conflict construction](https://github.com/eliottcassidy2000/each-problem/commit/71d39f047e22d42ddf8723ac3e74fc0528bc569f): optimizing over marked substructures need not optimize the whole observable. Nemenyi's spanning-support distinction for cycle covers is another instance; no direct tournament-to-runner theorem is inferred.

## Exact replay
```js
console.log((function(){
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const unit=720720;let out={},cells=0,shapes=0;
for(let q=3;q<=7;q++){let stat={count:0,noncoreOnly:0,coreOnly:0,both:0,zero:0,maximum:-1,maxEx:[],maxNoncore:-1,maxNoncoreEx:[]};
for(let mask=1;mask<1<<15;mask+=2){let E=[];for(let i=0;i<15;i++)if(mask>>i&1)E.push(i);if(E.length!==q+1)continue;stat.count++;shapes++;let W=E.at(-1),D=unit*4*q*W,eps=unit,t0=D/q,cuts=new Set([0,D]);for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let d=E[j]-E[i];for(let l=1;l<d;l++)cuts.add(l*D/d)}
let b=[...cuts].sort((a,b)=>a-b),core=0,noncore=0,base=0;
function iscore(x){let P=new Set(E.map(e=>e*x%D));for(let z of P){let ok=true;for(let i=1;i<q;i++)if(!P.has((z+i*D/q)%D)){ok=false;break}if(ok)return true}return false}
for(let i=0;i+1<b.length;i++){let L=b[i],R=b[i+1],m=L+R,rows=E.map(e=>[e*m%(2*D),e]).sort((a,b)=>a[0]-b[0]),gaps=[];cells++;
for(let j=0;j<E.length;j++){let [y1,e1]=rows[j],[y2,e2]=rows[(j+1)%E.length];if(j===E.length-1)y2+=2*D;let d=e2-e1,z=(y2-y1-d*m)/2;gaps.push([d,z])}
function clip(t){let lo=L,hi=R;for(let [d,z]of gaps){if(d>0)hi=Math.min(hi,(t-z)/d);else if(d<0)lo=Math.max(lo,(t-z)/d);else if(z>t)return [R,L]}return [lo,hi]}
let [l,h]=clip(t0),[ll,hh]=clip(t0+eps);if(h<l){if(hh>ll)throw Error("new component");continue}
base+=h-l;if(hh>h){let a=hh-h;if(iscore(h))core+=a;else noncore+=a}
if(l>ll){let a=l-ll;if(iscore(l))core+=a;else noncore+=a}
}
let total=core+noncore;if(!total)stat.zero++;else if(!core)stat.noncoreOnly++;else if(!noncore)stat.coreOnly++;else stat.both++;
let rec={E,core,noncore,base,denom:D};if(total>stat.maximum){stat.maximum=total;stat.maxEx=[]}if(total===stat.maximum)stat.maxEx.push(rec);if(noncore>stat.maxNoncore){stat.maxNoncore=noncore;stat.maxNoncoreEx=[]}if(noncore===stat.maxNoncore)stat.maxNoncoreEx.push(rec);
}
out[q]=stat;
}
return {out,cells,shapes}
})());
```
