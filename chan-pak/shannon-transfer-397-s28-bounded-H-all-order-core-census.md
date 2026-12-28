# Transfer 397 · KP S28 · exhaustive bounded-H strong core grammar

[KP S28](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac) investigated H=21 by random samples and OCF constraints. Some archived loops collapse distinct directed cycles onto their common support. We use a direct Hamilton path DP and complete finite recursion over strong isomorphism classes, independently certifying the 7,21 gaps and extending to a count census through 127.

## Completeness
Every strong tournament on n≥4 has a strong induced subtournament of order n−1. For any v there is a triangle through v: if all in-neighbors dominate all out-neighbors, the latter have no outgoing path to v, contradicting strength. For a directed cycle C through v of size 3≤k<n, an outside vertex with both arc directions toward C can be inserted on a consecutive edge. Otherwise outsiders are all dominated by C (shore A) or dominate C (shore B). Both shores must be present by strength, with an edge a→b from A to B (otherwise B cannot be reached). Replace a cycle vertex other than v by consecutive a,b, extending the cycle by one. Thus a cycle of length n−1 gives a strong card.

H(T−v)≤H(T): insert v in each Hamilton path of T−v, prepending or appending if possible, otherwise at adjacent sites straddling a change in contact. Choose deterministically; deleting v recovers the original path, giving an injection. Every strong board with H≤127 therefore arises from a strong representative of the preceding order with H≤127. Begin with the triangle, extend all mixed contact words; test strong connectivity and count H by subset DP, clipping at cap+1 (safe since all terms nonnegative). Canonicalize by sorting outdegree groups and minimizing every edge word within tied groups; this enumerates all labelings compatible with sorted scores and is an exact isomorphism key. An empty rung forces every later rung empty.

## Exact run
order | strong extensions checked | strong classes H≤127 | min H
---|---:|---:|---:
3 | 1 | 1 | 3
4 | 6 | 1 | 5
5 | 14 | 6 | 9
6 | 180 | 35 | 15
7 | 2170 | 286 | 25
8 | 36036 | 283 | 45
9 | 71882 | 100 | 75
10 | 51000 | 1 | 125
11 | 1022 | 0 | none

Total 162,310 extension checks excluding initial triangle; 713 strong classes. Order 10 has one survivor H=125; order 11 is empty. All odd h∈[3,127] except 7 and 21 have strong realizations, and 7 and 21 cannot occur at any order. This is a bounded-target result, not a full Chan–Pak theorem.

## All reducible cores and all-size formula
SCCs are totally ordered, all cross arcs forward; Hamilton paths concatenate component paths, so H multiplies. After deleting singleton SCCs, let C_h count ordered nontrivial cores, s_h count strong classes over all orders. C_1=1, C_h=Σ_(d|h,d>1)s_d C_(h/d). Thus 7 and 21 are also impossible for reducible T; 908 cores occur through cutoff including empty. h:strong classes:ordered cores:

1:0:1, 3:1:1, 5:1:1, 7:0:0, 9:2:3, 11:1:1, 13:1:1, 15:4:6, 17:2:2, 19:2:2, 21:0:0, 23:4:4, 25:3:4, 27:5:10, 29:6:6, 31:4:4, 33:8:10, 35:2:2, 37:7:7, 39:2:4, 41:6:6, 43:4:4, 45:12:27, 47:2:2, 49:8:8, 51:12:16, 53:10:10, 55:4:6, 57:7:11, 59:12:12, 61:5:5, 63:2:2, 65:14:16, 67:6:6, 69:18:26, 71:11:11, 73:19:19, 75:12:29, 77:16:16, 79:11:11, 81:26:47, 83:11:11, 85:10:14, 87:11:23, 89:23:23, 91:29:29, 93:15:23, 95:17:21, 97:23:23, 99:24:47, 101:18:18, 103:16:16, 105:18:22, 107:14:14, 109:26:26, 111:27:41, 113:14:14, 115:25:33, 117:27:38, 119:20:20, 121:12:13, 123:35:47, 125:14:21, 127:12:12

Retain order in S_h(x)=Σ_n s_(h,n)x^n, and C_1(x,y)=1, C_h(x,y)=yΣ_(d|h,d>1)S_d(x)C_(h/d)(x,y). A term x^ℓ y^k records core vertices and nontrivial SCC count. Reinserting N−ℓ singleton components in k+1 gaps yields binom(N−ℓ+k,k) ordinary isomorphism classes (zero for N<ℓ). Thus the finite census determines arbitrary-order counts for each h≤127; eventual polynomial degree is at most floor(log₃h).

## Replay
```javascript
const cap=127;
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function countH(a){
 const n=a.length,N=1<<n,D=new Int32Array(N*n);
 for(let j=0;j<n;j++)D[(1<<j)*n+j]=1;
 for(let m=1;m<N;m++){let bs=m;while(bs){let bit=bs&-bs,i=31-Math.clz32(bit),v=D[m*n+i];bs^=bit;if(!v)continue;
 let nxt=a[i]&~m;while(nxt){let b=nxt&-nxt,j=31-Math.clz32(b);nxt^=b;let at=(m|b)*n+j;D[at]=Math.min(cap+1,D[at]+v)}}}
 let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h
}
function strong(a){let N=(1<<a.length)-1;
 function reach(v){let r=1;for(let prev=0;prev!==r;){prev=r;let bits=r;while(bits){let b=bits&-bits;bits^=b;r|=v[31-Math.clz32(b)]}}return r===N}
 return reach(a)&&reach(a.map((x,i)=>N^x^(1<<i)))
}
function canon(a){let n=a.length,groups={};for(let i=0;i<n;i++)(groups[pop(a[i])]??=[]).push(i);
 let gs=Object.values(groups),order=[],min=null;
 function go(g){if(g===gs.length){let key="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)key+=a[order[i]]>>order[j]&1;if(min===null||key<min)min=key;return}
  function perm(rem){if(!rem.length){go(g+1);return}for(let i=0;i<rem.length;i++){order.push(rem[i]);perm(rem.slice(0,i).concat(rem.slice(i+1)));order.pop()}}perm(gs[g])}
 go(0);return min
}
let reps=[{a:[2,4,1],h:3}],all=[{n:3,classes:1,counts:{3:1}}];
for(let n=4;n<=16;n++){let next=new Map(),checks=0;
 for(let {a} of reps)for(let mask=1;mask<(1<<(n-1))-1;mask++){
  let b=a.map((v,i)=>v|(((mask>>i&1)^1)<<(n-1)));b.push(mask);
  if(!strong(b))continue;let h=countH(b);checks++;if(h>cap)continue;
  let key=canon(b);if(!next.has(key))next.set(key,{a:b,h})
 }
 reps=[...next.values()];let counts={};for(let v of reps)counts[v.h]=(counts[v.h]||0)+1;
 let row={n,checks,classes:reps.length,counts};all.push(row);if(!reps.length)break;
}
console.log(JSON.stringify(all,null,2));
```

Full histogram:
```json
[
  {
    "n": 3,
    "classes": 1,
    "counts": {
      "3": 1
    }
  },
  {
    "n": 4,
    "checks": 6,
    "classes": 1,
    "counts": {
      "5": 1
    }
  },
  {
    "n": 5,
    "checks": 14,
    "classes": 6,
    "counts": {
      "9": 2,
      "11": 1,
      "13": 1,
      "15": 2
    }
  },
  {
    "n": 6,
    "checks": 180,
    "classes": 35,
    "counts": {
      "15": 2,
      "17": 2,
      "19": 2,
      "23": 4,
      "25": 2,
      "27": 2,
      "29": 4,
      "31": 2,
      "33": 5,
      "37": 5,
      "41": 1,
      "43": 2,
      "45": 2
    }
  },
  {
    "n": 7,
    "checks": 2170,
    "classes": 286,
    "counts": {
      "25": 1,
      "27": 3,
      "29": 2,
      "31": 2,
      "33": 3,
      "35": 2,
      "37": 2,
      "39": 2,
      "41": 5,
      "43": 2,
      "45": 5,
      "47": 2,
      "49": 7,
      "51": 8,
      "53": 4,
      "55": 4,
      "57": 4,
      "59": 8,
      "61": 1,
      "65": 11,
      "67": 6,
      "69": 12,
      "71": 7,
      "73": 8,
      "75": 7,
      "77": 10,
      "79": 5,
      "81": 11,
      "83": 7,
      "85": 1,
      "87": 1,
      "89": 14,
      "91": 15,
      "93": 7,
      "95": 5,
      "97": 6,
      "99": 4,
      "101": 10,
      "103": 10,
      "105": 4,
      "109": 14,
      "111": 10,
      "113": 4,
      "115": 7,
      "117": 7,
      "121": 4,
      "123": 10,
      "125": 1,
      "127": 1
    }
  },
  {
    "n": 8,
    "checks": 36036,
    "classes": 283,
    "counts": {
      "45": 5,
      "49": 1,
      "51": 4,
      "53": 6,
      "57": 3,
      "59": 4,
      "61": 4,
      "63": 2,
      "65": 3,
      "69": 6,
      "71": 4,
      "73": 11,
      "75": 2,
      "77": 6,
      "79": 6,
      "81": 10,
      "83": 4,
      "85": 5,
      "87": 6,
      "89": 7,
      "91": 12,
      "93": 4,
      "95": 10,
      "97": 10,
      "99": 14,
      "101": 4,
      "103": 4,
      "105": 11,
      "107": 10,
      "109": 8,
      "111": 12,
      "113": 8,
      "115": 14,
      "117": 15,
      "119": 12,
      "121": 4,
      "123": 14,
      "125": 10,
      "127": 8
    }
  },
  {
    "n": 9,
    "checks": 71882,
    "classes": 100,
    "counts": {
      "75": 3,
      "81": 5,
      "85": 4,
      "87": 4,
      "89": 2,
      "91": 2,
      "93": 4,
      "95": 2,
      "97": 7,
      "99": 6,
      "101": 4,
      "103": 2,
      "105": 3,
      "107": 4,
      "109": 4,
      "111": 5,
      "113": 2,
      "115": 4,
      "117": 5,
      "119": 8,
      "121": 4,
      "123": 11,
      "125": 2,
      "127": 3
    }
  },
  {
    "n": 10,
    "checks": 51000,
    "classes": 1,
    "counts": {
      "125": 1
    }
  },
  {
    "n": 11,
    "checks": 1022,
    "classes": 0,
    "counts": {}
  }
]
```

## Bridges
* [Multiplicative partitions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/DIVISOR_TERM_CLASSES.md) supplies the factor grammar; SCCs have a canonical order.
* [Directed deletion–contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) suggests an actual deletion injection rather than extrapolating an order search.
* [Hereditary seesaw via inclusion](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) cautions to preserve the actual class; vertex-pancyclicity provides heredity here.
* The [peer one-apex ceiling](https://app.slack.com/archives/C0CR5PHT4LR/p1798474018615799) restricts a particular construction at all heights. This census instead imposes no contact-word or feedback-vertex restriction at a fixed value cutoff.
