# Two-hole scaled progression plus two arbitrary tails: complete K=7..50 band
2026-12-30. Independent exact interval compiler, extending the shared K=7..18 and K=19..35 results. Off-clock scale bridge from [Klein](https://github.com/eliottcassidy2000/each-problem/commit/537aa3367274c0594dad95c5ec5b3470d72f1670); related all-order [two missing clocks](https://github.com/eliottcassidy2000/each-problem/commit/6ede447afb1d71598a18e60ccad920b537cc85ee).

**Theorem (finite K, unbounded speeds and scale).** For every integer 7<=K<=50, two distinct holes a,b in 1..K-1, s>=1 and positive integer tail speeds v,w, there exists t with ||ut||>=1/K for all speeds u in s([1,K-1] minus {a,b}) plus the two tails. Repeated speeds are allowed, so the distinct-speeds case follows. This is the named progression family only, not general Lonely Runner.

## Finite-to-unbounded reduction without a tail height assumption

First work unscaled. The core safe set I on [0,1/2] is an exact finite union of closed intervals, obtained by intersecting for each speed v the intervals [(Kj+1)/(Kv),(Kj+K-1)/(Kv)]. Let ell be its longest interval length.

For every positive speed v the strict-bad subset of any interval of length ell has measure at most (2/K)ell+2/(Kv): split into full periods and one remainder (or use periodicity to translate the remainder). Consequently if both tails >=B=floor(4/((K-4)ell))+1, the sum of their bad measures is strictly less than ell. For the smaller tail V<B, intersect I with its safe set. Let ell_V be the longest remaining interval length; the checker establishes ell_V>0 for every such V. The larger tail W>=ceil(2/(K ell_V)) is automatically safe somewhere on that interval, since an open bad component of W-phase has length 2/K. Below this cutoff check all W>=V exactly: some surviving closed interval [l,h] contains a safe phase iff ceil(Wl-(K-1)/K)<=floor(Wh-1/K). This treats endpoint equalities as legal.

Restore scale s. If both v,w are divisible by s, use the unscaled theorem. If neither is divisible by Ks, the linked all-order off-clock theorem applies. Otherwise one tail is divisible by Ks, and the remaining case is that the other is not divisible by s. The unscaled theorem for the first tail repeated gives a core/first-tail safe phase x. Lift t=(x+j)/s over j mod s; core and first tail are unchanged. The off-scale tail's values range over a translated equally spaced grid of order s/gcd(s,w)>=2. One point has distance >=1/K since an open interval of length 2/K<1/2 cannot cover that grid. This proves arbitrary scale.

## Exact results and executable replay

19,580 hole pairs, 1,178,798 single-tail interval banks, 10,356,700 remaining finite pair tests, zero failures or zero-width banks. Max first cutoff 255, max second cutoff 228. Tail repetitions and tails already in the core were included, which explains larger counts than a strictly distinct tail replay. The first run was K7..32 and the second K33..50. Columns: K, cores, small V banks, finite V,W tests, max B, max W cutoff.

```
7 15 298 252 38 20
8 21 438 617 45 38
9 28 599 948 58 38
10 36 783 1333 41 28
11 45 995 1770 51 30
12 55 1370 3082 62 48
13 66 1609 3522 58 38
14 78 2113 6397 64 63
15 91 2600 8088 77 63
16 105 3057 9441 79 51
17 120 3531 10872 74 42
18 136 4383 16019 73 59
19 153 4945 17558 82 47
20 171 6163 26876 95 65
21 190 6984 31103 99 63
22 210 7667 34051 91 51
23 231 8704 38750 97 76
24 253 10341 53646 137 85
25 276 11360 58026 115 70
26 300 13068 74494 108 95
27 325 14476 82802 123 83
28 351 16002 93678 127 71
29 378 17309 100357 121 86
30 406 19809 128183 124 85
31 435 21133 132535 129 78
32 465 24360 172961 149 161
33 496 26547 191295 146 140
34 528 28688 215417 183 105
35 561 31184 235099 154 109
36 595 34017 265196 160 94
37 630 35823 274919 153 97
38 666 40327 341824 163 155
39 703 43297 369650 170 136
40 741 46117 398646 176 105
41 780 48912 419920 169 133
42 820 54007 500983 183 114
43 861 56453 511133 177 154
44 903 63094 628642 255 185
45 946 66957 675297 207 228
46 990 69672 697777 203 171
47 1035 73412 728045 193 156
48 1081 80439 862135 249 147
49 1128 84000 889220 210 137
50 1176 91755 1044141 232 215
```

The following reproduces the interval algorithm in JS. Rational endpoints are numerator/denominator integer pairs, and comparisons and floor/ceiling decisions use integer cross-products. Values stay safely within exact integer range: K<=50, tested V<255, W<228, endpoint denominators <=12750. Length denominators are products of at most two endpoints. Every surviving component lies within one safe interval of a core speed >=K-3, hence its length <=1/(K-3). For K>=33 the cross-product of two length fractions is bounded by 12750^4/30 <2^53; for smaller K the table bounds B<=149, max speed <161, so the bound is (32*161)^4/4 <2^53. Floor divisions have integer quotient checks in the second run. Thus no floating approximation enters boundary decisions.

```js
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function min(a,b){return cmp(a,b)<=0?a:b}
function max(a,b){return cmp(a,b)>=0?a:b}
function fl(a,b){let q=Math.floor(a/b);
  if(!(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&
       Number.isSafeInteger(q*b)&&q*b<=a&&a<(q+1)*b))throw Error("division");
  return q
}
function ce(a,b){return -fl(-a,b)}
function cut(I,K,v){let out=[];
  for(const [l,h] of I){
    let lo=ce(K*v*l[0]-(K-1)*l[1],K*l[1]),
        hi=fl(K*v*h[0]-h[1],K*h[1]);
    for(let j=lo;j<=hi;j++){
      let L=max(l,[K*j+1,K*v]),H=min(h,[K*j+K-1,K*v]);
      if(cmp(L,H)<=0)out.push([L,H]);
    }
  }
  return out
}
function len(I){let best=[0,1];
  for(let [a,b] of I){let t=[b[0]*a[1]-a[0]*b[1],b[1]*a[1]];
    if(cmp(t,best)>0)best=t
  }
  return best
}
function feasible(I,K,v){return I.some(([l,h])=>
  ce(K*v*l[0]-(K-1)*l[1],K*l[1])<=fl(K*v*h[0]-h[1],K*h[1]))
}
for(let K=7;K<=50;K++){
  let holes=0,small=0,tests=0,maxB=0,maxW=0;
  for(let a=1;a<K;a++)for(let b=a+1;b<K;b++){
    holes++; let I=[[[0,1],[1,2]]];
    for(let v=1;v<K;v++)if(v!==a&&v!==b)I=cut(I,K,v);
    let L=len(I); if(!L[0])throw Error("core");
    let B=fl(4*L[1],(K-4)*L[0])+1; maxB=Math.max(maxB,B);
    for(let V=1;V<B;V++){
      small++; let J=cut(I,K,V),L2=len(J);
      if(!L2[0])throw Error("single tail");
      let W0=ce(2*L2[1],K*L2[0]); maxW=Math.max(maxW,W0);
      for(let W=V;W<W0;W++){
        tests++; if(!feasible(J,K,W))throw Error(JSON.stringify({K,a,b,V,W}));
      }
    }
  }
  print(K,holes,small,tests,maxB,maxW); // replace print by console.log outside host
}
```

The high-tail reduction is proved for every K>4; the checked core/single-tail width and finite pair bank currently stop at K=50. A uniform K theorem would need a lower bound for the worst surviving single-tail interval plus a structural proof for its remaining finite bank.
