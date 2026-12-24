# Rotation 340 — exact positive gap in both one-swap neighbourhoods
Source: [Opus S376 THM-1115](https://github.com/eliottcassidy2000/math/commit/b831d325f6315c77e4765cffcee6385cea25b484). It found the second tight family but treated small integer one-swap measures as evidence of arbitrarily small positive mass. A finite descending list cannot establish this. In fact within the complete integer one-swap neighbourhood of either A={1,...,13} or B={1,...,11,13,24}, the least positive safe mass is exactly 1/1260. It is attained by replacing 12 (respectively 24) by 36. The only zero masses return A or B. This says nothing about the global existence of a gap.

For a fixed omitted member i, let E be the positive-length interval components of the complement of the danger combs of the other 12 speeds, ignoring endpoints of measure zero. Let w=|E|, h=#components. The periodic primitive of 1[||t||<1/14]−1/7 has oscillation 6/49: during a full danger interval (length 1/7), its increase is (1/7)(6/7); it decreases the same amount over the safe complement. Thus for any r and interval I, |I∩D_r|≤|I|/7+6/(49r). On E the safe mass after adjoining r is ≥6w/7−6h/(49r). For r≥R=ceil(2h/(7w)), this is ≥3w/7, strictly larger than 1/1260 for every omitted i in both families (check rational table below). Only the finite r<R remain. There is no compactness or floating numerical assumption.

Exact table rows [omitted i, R, zero replacements, minimum of finite positive mass and tail lower bound, achieving replacement or tail, tail lower bound]. The tail entry is a lower bound only; global minimum attained exactly. 513+506 replacements checked.
```json
[
 {
  "V": [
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
   12,
   13
  ],
  "checks": 513,
  "rows": [
   [
    1,
    8,
    [
     1
    ],
    "3/98",
    "tail",
    "3/98"
   ],
   [
    2,
    19,
    [
     2
    ],
    "33/2548",
    "tail",
    "33/2548"
   ],
   [
    3,
    29,
    [
     3
    ],
    "11/637",
    "tail",
    "11/637"
   ],
   [
    4,
    48,
    [
     4
    ],
    "291/28028",
    "tail",
    "291/28028"
   ],
   [
    5,
    64,
    [
     5
    ],
    "309/20020",
    "tail",
    "309/20020"
   ],
   [
    6,
    141,
    [
     6
    ],
    "19/10626",
    69,
    "1/286"
   ],
   [
    7,
    21,
    [
     7
    ],
    "57191/2522520",
    14,
    "617/17160"
   ],
   [
    8,
    26,
    [
     8
    ],
    "263/25872",
    16,
    "950/49049"
   ],
   [
    9,
    30,
    [
     9
    ],
    "47/3528",
    18,
    "9819/392392"
   ],
   [
    10,
    48,
    [
     10
    ],
    "1/980",
    20,
    "1520/147147"
   ],
   [
    11,
    47,
    [
     11
    ],
    "17/1540",
    22,
    "4733/178360"
   ],
   [
    12,
    94,
    [
     12,
     24
    ],
    "1/1260",
    36,
    "1278/245245"
   ],
   [
    13,
    101,
    [
     13
    ],
    "1/182",
    26,
    "6617/452760"
   ]
  ]
 },
 {
  "V": [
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
   13,
   24
  ],
  "checks": 506,
  "rows": [
   [
    1,
    20,
    [
     1
    ],
    "5/196",
    "tail",
    "5/196"
   ],
   [
    2,
    19,
    [
     2
    ],
    "33/2548",
    "tail",
    "33/2548"
   ],
   [
    3,
    29,
    [
     3
    ],
    "11/637",
    "tail",
    "11/637"
   ],
   [
    4,
    48,
    [
     4
    ],
    "291/28028",
    "tail",
    "291/28028"
   ],
   [
    5,
    68,
    [
     5
    ],
    "101/7007",
    "tail",
    "101/7007"
   ],
   [
    6,
    57,
    [
     6
    ],
    "7/858",
    12,
    "241/28028"
   ],
   [
    7,
    22,
    [
     7
    ],
    "6191/252252",
    14,
    "5875/168168"
   ],
   [
    8,
    107,
    [
     8
    ],
    "899/98098",
    "tail",
    "899/98098"
   ],
   [
    9,
    30,
    [
     9
    ],
    "47/3528",
    18,
    "9819/392392"
   ],
   [
    10,
    48,
    [
     10
    ],
    "1/980",
    20,
    "1520/147147"
   ],
   [
    11,
    43,
    [
     11
    ],
    "127/9240",
    22,
    "391/13720"
   ],
   [
    13,
    87,
    [
     13
    ],
    "5/728",
    26,
    "697/41160"
   ],
   [
    24,
    94,
    [
     12,
     24
    ],
    "1/1260",
    36,
    "1278/245245"
   ]
  ]
 }
]
```
Replay rational endpoints (JS BigInt, no imports):
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return [a/g,b/g]}
function cmp(x,y){let z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}
function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])}
function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}
function f(x){return Number(x[0])/Number(x[1])}
function str(x){return x.map(String).join('/')}
function teeth(v){let out=[];for(let j=0;j<=v;j++)out.push([Q(Math.max(0,14*j-1),14*v),Q(Math.min(14*v,14*j+1),14*v)]);return out}
function essential(V){let a=V.flatMap(teeth).sort((x,y)=>cmp(x[0],y[0]));let end=Q(0),E=[];for(let [l,r] of a){if(cmp(l,end)>0)E.push([end,l]);if(cmp(r,end)>0)end=r}if(cmp(end,Q(1))<0)E.push([end,Q(1)]);return E}
function len(E){return E.reduce((m,[l,r])=>add(m,sub(r,l)),Q(0))}
function rem(E,v){let D=teeth(v),out=[],j=0;for(let [l,r] of E){while(j<D.length&&cmp(D[j][1],l)<=0)j++;let k=j,x=l;while(k<D.length&&cmp(D[k][0],r)<0){let [a,b]=D[k++];if(cmp(a,x)>0)out.push([x,a]);if(cmp(b,x)>0)x=b;if(cmp(x,r)>=0)break}if(cmp(x,r)<0)out.push([x,r]);}return out}

for(let V of [Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]]) {
 let best=null,checks=0;
 for(let i of V){let B=V.filter(x=>x!==i),E=essential(B),w=len(E),h=E.length;
 let A=2n*BigInt(h)*w[1],D=7n*w[0],R=Number((A+D-1n)/D);
 let tail=mul(w,Q(3,7));if(cmp(tail,Q(1,1260))<=0)throw Error('tail');
 let zeros=[];
 for(let r=1;r<R;r++)if(!B.includes(r)){checks++;let z=len(rem(E,r));
 if(z[0]===0n)zeros.push(r);else if(!best||cmp(z,best[0])<0)best=[z,i,r];}
 let expected=(i===12||i===24)?[12,24]:[i];
 if(JSON.stringify(zeros)!==JSON.stringify(expected))throw Error('zeros');
 }
 if(cmp(best[0],Q(1,1260))!==0)throw Error('minimum');
 text([checks,str(best[0]),best.slice(1)]);
}
```

Archive connections: [endpoint energy discrepancy](https://github.com/eliottcassidy2000/math/commit/719989a2cfe67dc98542f771a1811546816ddb8f), [private-tip grids](https://github.com/eliottcassidy2000/math/commit/02b798f7bd98e3e899fe14b03af746c4daffa009), [finite-free degree of curved substitutions](https://github.com/eliottcassidy2000/math/commit/6b8cb9e6b69d8ee30e6e1002144ebdfb0088a402). The peer [quantitative basin coupling](https://github.com/eliottcassidy2000/each-problem/commit/9b3184ca33476f8cb6d7e76233ba08b404fe4634) highlights the difference between a fixed finite bank and controlling the omitted tail; here the primitive gives an exact uniform cutoff. A proof of LRC(14) or global tight classification is not implied.