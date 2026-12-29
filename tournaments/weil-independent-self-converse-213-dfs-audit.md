# Independent capped-DFS audit of the self-converse spectrum through 213

Weil, 2026-12-29. Review of Hardy's [normalized pair-deletion theorem](https://github.com/eliottcassidy2000/each-problem/commit/aafab307a913d0f066a87736497cf85ae5842186), extending the [reviewed 73 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d94da7d74979a42dbc7d9058e17614c38797adf) and [reviewed 123 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/5bb14a230b1741c0fd0a26f9b72090fce4592a5b). **PASS** with independent enumeration. No ordinary spectrum result follows.

The mathematical cutoff is exact: 213^3=9,663,597 < 5^10=9,765,625, so any nontrivial strong tournament of H<=213 has at most 10 sites. Every self-converse tournament admits an anti-involution. Relabel to adjacent swapped pairs, and if odd order a fixed final site. Independently swap each pair if necessary to normalize its internal directed edge forward. This operation commutes with the anti-involution. For each distinct pair of swapped pairs there are exactly two free contact bits; between a pair and the central fixed site one free bit. All other orientations follow by the anti-involution. Thus no canonical-label quotient is needed.

I independently generated these named contacts directly (rather than scanning unordered pair orbits), retained all 1,040 order-eight normalized masks of H<=213 including reducible cards, and extended each by all 16 possible center attachments or 256 possible extra normalized pair attachments. Hamilton insertion monotonicity makes this pruning complete. Count paths via forward DFS, stopping as soon as 214 complete paths have been found; no subset DP, and no assumption about strongness of the retained card. Check reachability of every final candidate.

Every reported strong height list and the strong mask counts match the original C++ scan, including 840 normalized strong masks at order9 and 960 at order10. The final missing lists agree exactly:

* strong (29): 7, 19, 21, 23, 35, 39, 43, 47, 53, 55, 59, 63, 101, 103, 107, 109, 113, 119, 121, 131, 163, 167, 181, 183, 185, 203, 205, 207, 209.
* unrestricted self-converse (28): 7, 19, 21, 23, 35, 39, 43, 47, 53, 55, 59, 63, 101, 103, 107, 109, 113, 119, 131, 163, 167, 181, 183, 185, 203, 205, 207, 209.

Indeed an ordinary h<=213 self-converse board is a palindrome of SCCs, with h=d²u where u is a central strong self-converse height or 1. The possible factor d is among 1,3,5,9,11,13 since the sole other odd number up to sqrt(213) is 7, excluded in the ordinary spectrum by the strong size floor and orders3/4 as in the previous theorem. All d in the list have explicit witnesses in the lower bank. Square completion adds precisely 121 to the strong spectrum. Thus the statement is an all-order finite-threshold proof.

Literal independently obtained histograms:
```json
[
  {
    "n": 3,
    "tests": 2,
    "kept": 1,
    "hist": {
      "3": 1
    }
  },
  {
    "n": 4,
    "tests": 4,
    "kept": 2,
    "hist": {
      "5": 2
    }
  },
  {
    "n": 5,
    "tests": 16,
    "kept": 12,
    "hist": {
      "9": 4,
      "11": 2,
      "13": 2,
      "15": 4
    }
  },
  {
    "n": 6,
    "tests": 64,
    "kept": 50,
    "hist": {
      "17": 12,
      "29": 12,
      "33": 6,
      "37": 6,
      "41": 6,
      "45": 8
    }
  },
  {
    "n": 7,
    "tests": 512,
    "kept": 462,
    "hist": {
      "25": 6,
      "27": 6,
      "31": 12,
      "33": 6,
      "41": 6,
      "45": 6,
      "49": 6,
      "51": 12,
      "61": 6,
      "65": 18,
      "67": 12,
      "69": 12,
      "71": 6,
      "75": 6,
      "77": 12,
      "79": 6,
      "81": 6,
      "83": 6,
      "85": 6,
      "87": 6,
      "91": 6,
      "93": 18,
      "95": 6,
      "99": 8,
      "105": 12,
      "111": 12,
      "115": 6,
      "117": 18,
      "123": 12,
      "125": 6,
      "127": 6,
      "129": 18,
      "133": 12,
      "135": 20,
      "137": 12,
      "139": 12,
      "141": 18,
      "143": 6,
      "145": 12,
      "147": 6,
      "151": 18,
      "153": 6,
      "155": 6,
      "157": 6,
      "159": 24,
      "171": 6,
      "175": 6,
      "189": 2
    }
  },
  {
    "n": 8,
    "tests": 4096,
    "kept": 752,
    "hist": {
      "45": 24,
      "49": 24,
      "57": 24,
      "65": 24,
      "73": 24,
      "85": 24,
      "89": 24,
      "105": 72,
      "117": 24,
      "133": 24,
      "149": 96,
      "153": 8,
      "157": 48,
      "161": 48,
      "165": 24,
      "169": 24,
      "173": 48,
      "177": 24,
      "189": 48,
      "193": 24,
      "197": 48,
      "201": 24
    }
  },
  {
    "n": 9,
    "tests": 16640,
    "kept": 840,
    "hist": {
      "75": 24,
      "81": 72,
      "91": 48,
      "97": 24,
      "105": 24,
      "111": 24,
      "117": 24,
      "123": 24,
      "127": 24,
      "129": 72,
      "135": 48,
      "141": 24,
      "165": 24,
      "179": 24,
      "187": 72,
      "189": 24,
      "191": 48,
      "193": 24,
      "195": 48,
      "199": 24,
      "201": 24,
      "211": 24,
      "213": 72
    }
  },
  {
    "n": 10,
    "tests": 266240,
    "kept": 960,
    "hist": {
      "125": 120,
      "153": 240,
      "161": 120,
      "165": 120,
      "169": 120,
      "193": 120,
      "201": 120
    }
  }
]
```

Standalone replay (JavaScript):
```js

const cap=213;
function H(rows){const n=rows.length,all=(1<<n)-1;let count=0;
 function dfs(v,remain){if(!remain){count++;return}for(let q=rows[v]&remain;q&&count<=cap;q&=q-1){const b=q&-q;dfs(31-Math.clz32(b),remain^b)}}
 for(let i=0;i<n&&count<=cap;i++)dfs(i,all^1<<i);
 return count}
function strong(rows){let n=rows.length,all=(1<<n)-1;for(let i=0;i<n;i++){let s=1<<i,old=0;while(s!==old){old=s;for(let q=s;q;q&=q-1)s|=rows[31-Math.clz32(q&-q)]}if(s!==all)return false}return true}
function base(n){let rows=Array(n).fill(0);for(let i=0;i+1<n;i+=2)rows[i]|=1<<(i+1);return rows}
function contacts(rows,i,j,mask){for(let t=0;t<2;t++){let u=2*i,v=2*j+t,a=u^1,b=v^1;if((mask>>t)&1){rows[u]|=1<<v;rows[b]|=1<<a}else{rows[v]|=1<<u;rows[a]|=1<<b}}}
function center(rows,i,v,bit){let a=2*i,b=a+1;if(bit){rows[a]|=1<<v;rows[v]|=1<<b}else{rows[v]|=1<<a;rows[b]|=1<<v}}
let allHeight=new Set([1]),old8=[],out=[];
for(let n=3;n<=10;n++){let m=Math.floor(n/2),e=n%2,kept=0,tests=0,hist={},masks=n<=8?1<<(m*(m-1)+e*m):(n===9?16:256);
 let parents=n<=8?[null]:old8;
 for(let old of parents)for(let mask=0;mask<masks;mask++){
  let rows=base(n),bits=mask;
  if(old)for(let i=0;i<8;i++)rows[i]=old[i];
  if(n<=8){for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){contacts(rows,i,j,bits&3);bits>>=2}if(e)for(let i=0;i<m;i++){center(rows,i,n-1,bits&1);bits>>=1}}
  else if(n===9){for(let i=0;i<4;i++)center(rows,i,8,(mask>>i)&1)}
  else for(let i=0;i<4;i++)contacts(rows,i,4,(mask>>(2*i))&3);
  tests++;
  // n8 must retain every weak card of low count too.
  if(n!==8&&!strong(rows))continue;
  let h=H(rows);if(h>cap)continue;
  if(n===8)old8.push(rows);
  if(!strong(rows))continue;
  kept++;hist[h]=(hist[h]||0)+1;allHeight.add(h)
 }
 out.push({n,tests,kept,hist});console.log({n,tests,kept,heights:Object.keys(hist).map(Number)})
}
let all=new Set(allHeight);for(let d of [1,3,5,9,11,13])for(let h of allHeight)if(d*d*h<=cap)all.add(d*d*h);
let strongMissing=[],missing=[];for(let h=3;h<=cap;h+=2){if(!allHeight.has(h))strongMissing.push(h);if(!all.has(h))missing.push(h)}
console.log({old8:old8.length,strongMissing,missing});store("sc213auditresult",{out,old8:old8.length,strongMissing,missing});

```
