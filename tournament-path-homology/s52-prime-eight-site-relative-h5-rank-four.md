# S52: strong prime eight-site counterexample to the odd relative Boolean bound

[S52](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) conjectures that every odd relative path homology rank is at most one. [Paley joins](https://github.com/eliottcassidy2000/each-problem/commit/94e44af5697e5be6108c48d5b9b1e7484f6420d2) refute this at degree nine on nonstrong boards. Here there is a **prime strong 8-vertex example with dim H5(T,T−v)=4**, over Q and F2. This is in the archived distinct-vertex path convention; it does not settle the special degree-three bound.

Take the Paley seven tournament P on 0..6 with steps {1,2,4}, and add vertex 7 beating only vertex 0, losing to all six others. The base is strong and the apex has arcs in both directions, so T is strong. The base P is prime: a module M of a regular tournament must itself have constant internal score, hence odd size; any proper nontrivial module of P has odd size≥3 and fits wholly in a single out- or in-shore of any outsider, each of size 3. Thus it would be that whole shore, a directed triangle. The out-shore of vertex0 = {1,2,4} is distinguished by vertex3 (verify steps), and its converse in-shore is similarly distinguished; rotation gives all others. So no nontrivial module exists. A module avoiding vertex7 would be a base module, while full P is distinguished by 7. A proper module including 7 must meet P in a singleton, hence be a twin pair. The almost-sink apex has ≤1 out-neighbor outside that pair, whereas a base site has ≥2 out-neighbors outside it; impossible. Thus T is prime.

## Exact ranks and inclusion
Let A_d count allowed distinct paths of length d, R_d be the rank over the indicated field of their raw alternating boundary (including forbidden rows), J_d the rank of just its forbidden rows. Then Ω_d has dimension A_d−J_d, and the image of ∂_d restricted to Ω_d has rank R_d−J_d. Hence β_d=A_d−R_d−R_(d+1)+J_(d+1) for d≥1. Exact integer fraction-free elimination over Q, and independent mod-2 bitset elimination, give precisely these arrays:
```json
{
  "P": {
    "mask": 0,
    "A": [
      7,
      21,
      63,
      147,
      273,
      315,
      189
    ],
    "R": [
      0,
      6,
      36,
      111,
      246,
      294,
      189
    ],
    "J": [
      0,
      0,
      21,
      84,
      210,
      273,
      168
    ],
    "b": [
      1,
      0,
      0,
      0,
      6,
      0,
      0
    ],
    "max": [
      [
        "1",
        "0"
      ],
      [
        "1",
        "1"
      ],
      [
        "1",
        "1"
      ],
      [
        "2",
        "1"
      ],
      [
        "1",
        "1"
      ],
      [
        "1",
        "1"
      ]
    ]
  },
  "T": {
    "mask": 1,
    "A": [
      8,
      28,
      90,
      240,
      522,
      822,
      846,
      423
    ],
    "R": [
      0,
      7,
      46,
      173,
      457,
      780,
      828,
      423
    ],
    "J": [
      0,
      0,
      25,
      129,
      390,
      717,
      786,
      405
    ],
    "b": [
      1,
      0,
      0,
      0,
      2,
      0,
      0,
      0
    ],
    "max": [
      [
        "1",
        "0"
      ],
      [
        "1",
        "1"
      ],
      [
        "1",
        "1"
      ],
      [
        "2",
        "1"
      ],
      [
        "2",
        "1"
      ],
      [
        "1",
        "1"
      ],
      [
        "1",
        "1"
      ]
    ]
  }
}
```
Thus H4(P)=6, H4(T)=2, and H5(T)=0. The inclusion H4(P)→H4(T) has rank exactly 2, checked without arbitrary nullspace representatives. Stack a single matrix on columns A5(T)⊕A4(P): its three row blocks are the forbidden boundary J5(T) on the first column block, the raw boundary R4(P) on the second, and the common raw degree-4 edge/path coordinate ∂5(T) plus inclusion of A4(P). Its rank is 1028 in both fields. Restricting the last row block to the kernel of the first two row blocks reduces rank by J5(T)+R4(P); modding out the parent allowed boundary image then subtracts R5(T)−J5(T). Therefore inclusion rank equals 1028−246−780=2. By exactness, because H5(T)=0, relative H5 is isomorphic to the 4-dimensional kernel of H4(P)→H4(T). No assumption on torsion or all characteristics is made.

## Replay (exact rational rank)
The code uses sparse integer columns and primitive normalization after each cross-multiplication; it makes no floating rank decisions. To reproduce Q arrays and inclusion rank:
```js
function check(mask){
 const n=8,A=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)A[i][j]=[1,2,4].includes((j-i+7)%7);
 for(let i=0;i<7;i++){A[7][i]=!!(mask>>i&1);A[i][7]=!A[7][i]}
 let paths=Array.from({length:8},()=>[]);for(let i=0;i<n;i++)paths[0].push([i]);for(let d=1;d<n;d++)for(let p of paths[d-1])for(let j=0;j<n;j++)if(!p.includes(j)&&A[p[p.length-1]][j])paths[d].push([...p,j]);
 let abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
 function rank(cols){let piv=new Map,max=0n;for(let c of cols)while(c.size){let k=0;for(let i of c.keys())if(i>k)k=i;let v=c.get(k);if(piv.has(k)){let p=piv.get(k),w=p.get(k),g=gcd(v,w),s=w/g,t=v/g;if(s!==1n)for(let [i,x] of c)c.set(i,s*x);for(let [i,x] of p){let z=(c.get(i)??0n)-t*x;if(z)c.set(i,z);else c.delete(i)}
 if(c.size){let g=0n;for(let x of c.values()){g=gcd(g,x);if(g===1n)break;}if(g>1n)for(let [i,x] of c)c.set(i,x/g)}
 }else{for(let x of c.values())if(abs(x)>max)max=abs(x);piv.set(k,c);break}}return [piv.size,String(max)]}
 let R=[0],J=[0],max=[];
 for(let d=1;d<n;d++){let map=new Map,jmap=new Map,cols=[],jcols=[];for(let p of paths[d]){let c=new Map,z=new Map;for(let j=0;j<=d;j++){let q=p.filter((x,i)=>i!==j),key=q.join(""),sgn=j%2?-1n:1n;if(!map.has(key))map.set(key,map.size);c.set(map.get(key),sgn);if(q.some((x,i)=>i>0&&!A[q[i-1]][x])){if(!jmap.has(key))jmap.set(key,jmap.size);z.set(jmap.get(key),sgn)}}cols.push(c);jcols.push(z)}let a=rank(cols),b=rank(jcols);R.push(a[0]);J.push(b[0]);max.push([a[1],b[1]])}let b=paths.map((p,d)=>d===0?p.length-(R[1]??0):p.length-R[d]-(R[d+1]??0)+(J[d+1]??0));return {mask,A:paths.map(p=>p.length),R,J,b,max}}
console.log(check(1));
```
For the base rerun with n=7, omit apex initialization, and size the paths array to 7. For the marked inclusion repeat the same exact elimination in the following stacked bank:
```js
function check(mask){
 const n=8,A=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<7;i++)for(let j=0;j<7;j++)A[i][j]=[1,2,4].includes((j-i+7)%7);
 for(let i=0;i<7;i++){A[7][i]=!!(mask>>i&1);A[i][7]=!A[7][i]}
 let paths=Array.from({length:8},()=>[]);for(let i=0;i<n;i++)paths[0].push([i]);for(let d=1;d<n;d++)for(let p of paths[d-1])for(let j=0;j<n;j++)if(!p.includes(j)&&A[p[p.length-1]][j])paths[d].push([...p,j]);
 let abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
 function rank(cols){let piv=new Map,max=0n;for(let c of cols)while(c.size){let k=0;for(let i of c.keys())if(i>k)k=i;let v=c.get(k);if(piv.has(k)){let p=piv.get(k),w=p.get(k),g=gcd(v,w),s=w/g,t=v/g;if(s!==1n)for(let [i,x] of c)c.set(i,s*x);for(let [i,x] of p){let z=(c.get(i)??0n)-t*x;if(z)c.set(i,z);else c.delete(i)}
 if(c.size){let g=0n;for(let x of c.values()){g=gcd(g,x);if(g===1n)break;}if(g>1n)for(let [i,x] of c)c.set(i,x/g)}
 }else{for(let x of c.values())if(abs(x)>max)max=abs(x);piv.set(k,c);break}}return [piv.size,String(max)]}
 
let d=4, MapRow=new Map,cols=[];function row(key){if(!MapRow.has(key))MapRow.set(key,MapRow.size);return MapRow.get(key)}
for(let p of paths[5]){let c=new Map;for(let j=0;j<6;j++){let q=p.filter((x,i)=>i!==j),key=q.join(""),sgn=j%2?-1n:1n;c.set(row("B"+key),sgn);if(q.some((x,i)=>i>0&&!A[q[i-1]][x]))c.set(row("J"+key),sgn)}cols.push(c)}
for(let p of paths[4].filter(p=>!p.includes(7))){let c=new Map;c.set(row("B"+p.join("")),1n);for(let j=0;j<5;j++){let q=p.filter((x,i)=>i!==j);c.set(row("C"+q.join("")),j%2?-1n:1n)}cols.push(c)}
return {stack:rank(cols),cols:cols.length,rows:MapRow.size}
}
console.log(check(1));
```
For F2 one may replace rank(cols) by eliminating sparse support columns as BigInt XOR bitsets, ignoring signs; it reproduces all ranks and stacked rank 1028. This example excludes a universal odd relative bound even within prime strong boards at lower degree than the ordinal-join example. The exact LES rank correction is essential; simply assuming injection from equal positive Betti numbers would give a wrong answer.
