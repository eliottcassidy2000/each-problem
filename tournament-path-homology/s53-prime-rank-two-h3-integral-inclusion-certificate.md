# S53: the eight-site rank-two H3 counterexample is prime, integral and field-independent

[S53](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9) documented the exceptional Paley7 deletion profile and sought extension to degree-three rank≤1 and relative rank≤1. The archive's [rank-two witness recovered in transfer 393](https://github.com/eliottcassidy2000/each-problem/commit/adc2a0323f805c14ecf3b761fc5059fede7eade2) already disproved both universal bounds over Q; this new transfer strengthens that specific witness to **prime strong, integral, all fields, primitive joint inclusion image**, in the distinct-vertex path convention. This supersedes any suggestion that the universal degree-three rank bound is still open. No general maximum bound for prime/regular tournaments follows.

Use the exact adjacency rows 00111100,10000001,01010010,01001100,01100110,01100001,11010100,10111010 (lex forward mask 80556062 as in the source). A direct enumeration of all nontrivial proper subsets finds no module, so this is prime. Source verified strong reachability; primeness at order≥3 also implies strong since SCCs are modules and a transitive tournament of order≥3 has a consecutive two-site module.

## Primitive unit-pivot certificates
For every allowed degree and each of the eight vertex cards, build full raw boundary and forbidden submatrix. Eliminate by any signed unit pivot, using only integer elementary column operations and deleting the cleared pivot row from the remaining columns. Every matrix reduces to zero with only ±1 pivots: the maximum intermediate coefficient was 7207, not a floating or modular tolerance. Thus every raw image and forbidden image is saturated in its row lattice, rank is identical over every field, and the allowed kernels reduce correctly. Since actual boundary image is the intersection of raw image with allowed row space, it is saturated there, hence in cycles. All resulting integral homology groups are free.

Exact results:
```json
{
  "parent": {
    "A": [
      8,
      28,
      92,
      250,
      552,
      916,
      1016,
      561
    ],
    "R": [
      0,
      7,
      49,
      189,
      499,
      885,
      1006,
      561
    ],
    "J": [
      0,
      0,
      28,
      146,
      440,
      832,
      975,
      551
    ],
    "beta": [
      1,
      0,
      0,
      2,
      0,
      0,
      0,
      0
    ],
    "rem": 0,
    "max": 7207
  },
  "children": [
    {
      "A": [
        7,
        21,
        57,
        123,
        203,
        223,
        123
      ],
      "R": [
        0,
        6,
        35,
        104,
        195,
        221,
        123
      ],
      "J": [
        0,
        0,
        20,
        82,
        176,
        213,
        121
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 10
    },
    {
      "A": [
        7,
        21,
        55,
        115,
        183,
        199,
        113
      ],
      "R": [
        0,
        6,
        34,
        99,
        176,
        197,
        113
      ],
      "J": [
        0,
        0,
        19,
        78,
        160,
        190,
        111
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 14
    },
    {
      "A": [
        7,
        21,
        59,
        131,
        221,
        247,
        137
      ],
      "R": [
        0,
        6,
        36,
        105,
        204,
        242,
        137
      ],
      "J": [
        0,
        0,
        21,
        82,
        178,
        225,
        132
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 29
    },
    {
      "A": [
        7,
        21,
        59,
        131,
        221,
        247,
        135
      ],
      "R": [
        0,
        6,
        35,
        106,
        208,
        244,
        135
      ],
      "J": [
        0,
        0,
        20,
        82,
        184,
        231,
        132
      ],
      "beta": [
        1,
        0,
        0,
        1,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 14
    },
    {
      "A": [
        7,
        21,
        59,
        131,
        221,
        247,
        135
      ],
      "R": [
        0,
        6,
        35,
        106,
        208,
        244,
        135
      ],
      "J": [
        0,
        0,
        20,
        82,
        184,
        231,
        132
      ],
      "beta": [
        1,
        0,
        0,
        1,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 39
    },
    {
      "A": [
        7,
        21,
        57,
        123,
        203,
        223,
        123
      ],
      "R": [
        0,
        6,
        35,
        104,
        195,
        221,
        123
      ],
      "J": [
        0,
        0,
        20,
        82,
        176,
        213,
        121
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 25
    },
    {
      "A": [
        7,
        21,
        59,
        131,
        221,
        247,
        137
      ],
      "R": [
        0,
        6,
        36,
        105,
        204,
        242,
        137
      ],
      "J": [
        0,
        0,
        21,
        82,
        178,
        225,
        132
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 58
    },
    {
      "A": [
        7,
        21,
        55,
        115,
        183,
        199,
        113
      ],
      "R": [
        0,
        6,
        34,
        99,
        176,
        197,
        113
      ],
      "J": [
        0,
        0,
        19,
        78,
        160,
        190,
        111
      ],
      "beta": [
        1,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "rem": 0,
      "max": 24
    }
  ],
  "stacks": [
    {
      "r": 606,
      "rem": 0,
      "max": 21,
      "image": 1
    },
    {
      "r": 606,
      "rem": 0,
      "max": 19,
      "image": 1
    },
    {
      "r": 712,
      "rem": 0,
      "max": 32,
      "image": 1
    }
  ],
  "modules": []
}
```
In particular H3(T)=Z²; H3(T−3)=H3(T−4)=Z and all other positive child degrees vanish. These groups and the surviving named maps do not depend on characteristic.

## Primitive marked images, not just ranks
Form stacked integer matrices for marks {3}, {4}, and {3,4} using parent A4 columns and child allowed A3 columns. Top rows are parent forbidden boundary constraints and each child's full degree-three boundary constraints. Last block is the common parent degree-three boundary output plus embedded child chains. The rank of the output restricted to the constraint kernel equals total rank minus the constraint ranks. The induced image in homology then subtracts rank of the parent boundary, giving inclusion image rank = total stack rank − parent R4 − sum child R3. The unit-elimination totals are 606,606,712 respectively, all zero residual, giving rank1,1,1. Saturation of each stacked image implies saturation of its intersection with output-only coordinates; that intersection is precisely the sum of actual parent boundaries and the child cycles. Since parent boundaries are saturated, the corresponding image in H3 is a primitive rank-one summand. Thus the two inclusions each hit exactly the same primitive line, not a nontrivial multiple thereof. The quotient by the sum of *all* vertex deletions is Z, a genuine integral full-support class. By LES relative H3 has rank2 for the six zero-child cards and rank1 for the other two, with no torsion.

## Exact replay
Every intermediate integer is explicitly checked for safe integer arithmetic. The proof uses unit pivots only, so the same transcript is valid over all fields.
```js
function compute(){
let rows=["00111100","10000001","01010010","01001100","01100110","01100001","11010100","10111010"];let A=rows.map(s=>[...s].map(Number)),n=8,V=Array.from({length:n},(_,i)=>i);
function paths(V){let P=Array.from({length:V.length},()=>[]);for(let i of V)P[0].push([i]);for(let k=1;k<V.length;k++)for(let p of P[k-1])for(let j of V)if(!p.includes(j)&&A[p.at(-1)][j])P[k].push([...p,j]);return P}
function unitRank(cols){let r=0,max=0;while(true){let ix=-1,k=-1;for(let i=0;i<cols.length&&ix<0;i++)for(let [j,x] of cols[i])if(Math.abs(x)===1){ix=i;k=j;break}if(ix<0)break;let p=cols[ix],s=p.get(k);cols.splice(ix,1);r++;for(let c of cols){let t=(c.get(k)??0)*s;if(!t)continue;for(let [j,x] of p){let z=(c.get(j)??0)-t*x;if(z){if(!Number.isSafeInteger(z))throw Error("overflow");c.set(j,z);max=Math.max(max,Math.abs(z))}else c.delete(j)}}}return {r,rem:cols.reduce((s,c)=>s+c.size,0),max}}
function matrices(P){let R=[0],J=[0],rem=0,max=0;for(let d=1;d<P.length;d++){let map=new Map,jmap=new Map,cols=[],jcols=[];for(let p of P[d]){let c=new Map,z=new Map;for(let j=0;j<=d;j++){let q=p.filter((x,i)=>i!==j),key=q.join(""),sgn=j%2?-1:1;if(!map.has(key))map.set(key,map.size);c.set(map.get(key),sgn);if(q.some((x,i)=>i>0&&!A[q[i-1]][x])){if(!jmap.has(key))jmap.set(key,jmap.size);z.set(jmap.get(key),sgn)}}cols.push(c);jcols.push(z)}let a=unitRank(cols),b=unitRank(jcols);R.push(a.r);J.push(b.r);rem+=a.rem+b.rem;max=Math.max(max,a.max,b.max)}let beta=P.map((p,d)=>d===0?p.length-(R[1]??0):p.length-R[d]-(R[d+1]??0)+(J[d+1]??0));return{A:P.map(p=>p.length),R,J,beta,rem,max}}
let P=paths(V),parent=matrices(P),children=V.map(v=>matrices(paths(V.filter(w=>w!==v))));
function stack(marks){let d=3,map=new Map,cols=[];function row(k){if(!map.has(k))map.set(k,map.size);return map.get(k)}
for(let p of P[d+1]){let c=new Map;for(let j=0;j<=d+1;j++){let q=p.filter((x,i)=>i!==j),key=q.join(""),sgn=j%2?-1:1;c.set(row("B"+key),sgn);if(q.some((x,i)=>i>0&&!A[q[i-1]][x]))c.set(row("J"+key),sgn)}cols.push(c)}
for(let v of marks)for(let p of P[d].filter(p=>!p.includes(v))){let c=new Map;c.set(row("B"+p.join("")),1);for(let j=0;j<=d;j++){let q=p.filter((x,i)=>i!==j);c.set(row("C"+v+":"+q.join("")),j%2?-1:1)}cols.push(c)}
let x=unitRank(cols);return{...x,image:x.r-parent.R[d+1]-marks.reduce((s,v)=>s+children[v].R[d],0)}}
let modules=[];for(let mask=1;mask<255;mask++){let S=V.filter(i=>mask>>i&1);if(S.length>=2&&V.filter(i=>!(mask>>i&1)).every(i=>S.every(j=>A[i][j]===A[i][S[0]])))modules.push(S)}
return{parent,children,stacks:[[3],[4],[3,4]].map(stack),modules}
}
const r=compute();if(r.modules.length||r.parent.rem||r.children.some(x=>x.rem)||r.stacks.some(x=>x.rem||x.image!==1)||r.parent.beta[3]!==2)throw Error(JSON.stringify(r));
```

This is a new integral/prime strengthening of the earlier rational witness, not a duplicate claim of discovering the rank-two counterexample. It also shows why the [all-card ambient fusion frame](https://github.com/eliottcassidy2000/each-problem/commit/b326524fb24cf7ac503f5542e4897559dad5d395) has no automatic reconstruction analogue after quotienting by path boundaries.
