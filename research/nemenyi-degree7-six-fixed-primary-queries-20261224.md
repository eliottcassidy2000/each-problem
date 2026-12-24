# Exact fixed observation budget for the degree-seven small-prime bank

Second pass, frozen archive index 5422: [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). The earlier reanchoring graph counts transitions, not observer cost.

**Theorem.** Six fixed named integer arguments are necessary and sufficient to identify any of the 112,821 allowed combined phases. This is the restricted small-prime bank, not all degree-seven phases.

Work with primary numerator words modulo 256,243,25,49, of periods 4,9,5,7. The rational sum observation separates those four numerator residues by CRT because the denominators are pairwise coprime. Pure-primary words all occur in the combined bank. Hence a fixed observation set is identifying iff its residues identify every primary bank independently. The necessity direction uses the allowed pure words, so the cross-primary extent restriction cannot rescue missing queries. The converse follows by decoding each component and adding.

The complete primary minimum query counts are 3,2,4,6. For 2,5,7 every nonzero residue is mandatory (there are two words differing only there). At 3, the admissible two-query sets are exactly one member of {1,4,7} and one of {2,5,8}; querying a stride-three constant lane alone cannot separate the bank. The following finite exact replay proves those assertions by enumerating all subsets, including empty. For effectivity choose six query positions with p7 residues 1..6; assign p2 residues cyclically 1,2,3,1,2,3, p3 residues 1,2,1,2,1,2 and p5 residues 1,2,3,4,1,2. CRT gives each integer site (period lcm=1260). No query site 0 modulo all four is needed.

```javascript

function mod(x,q){return (x%q+q)%q}
function ok(v,q){let a=v.slice();for(let i=0;i<8;i++)a=a.map((x,j)=>mod(a[(j+1)%a.length]-x,q));return a.every(x=>!x)}
let two=[];
for(let a=-30;a<=30;a++)for(let b=-30;b<=30;b++)for(let c=-30;c<=30;c++){let f=[0,a,b,c];if(ok(f,256))two.push(f)}
let lanes=Array.from({length:27},(_,r)=>Array.from({length:59},(_,i)=>i-29).filter(x=>mod(x,27)===r)),three=[];
for(let a=-29;a<=29;a++)for(let b=-29;b<=29;b++)for(let c of [-27,0,27])for(let d of [-27,0,27])
for(let e of lanes[mod(a,27)])for(let f of lanes[mod(a,27)])for(let g of lanes[mod(b,27)])for(let h of lanes[mod(b,27)]){
 let v=[0,a,b,c,e,g,d,f,h];if(ok(v,243))three.push(v);
}
function reduced(p,q,t){
 let cap=Math.floor(3*q/25),A=Array.from({length:p},(_,r)=>Array.from({length:2*cap+1},(_,i)=>i-cap).filter(x=>mod(x,p)===r)),out=[];
 for(let k=0;k<p**t;k++){
   let a=[],z=k;for(let i=0;i<t;i++){a.push(z%p);z=Math.floor(z/p)}
   let v=Array.from({length:p},(_,x)=>mod(a.reduce((s,c,j)=>s+c*x**(j+1),0),p)),w=[0];
   function dfs(){if(w.length===p){out.push(w.slice());return}for(let x of A[v[w.length]]){w.push(x);dfs();w.pop()}}
   dfs();
 }
 return out;
}
let five=reduced(5,25,3),seven=reduced(7,49,1);

for(const vs of [two,three,five,seven]){
 const p=vs[0].length;let min=p,sets=[];
 for(let mask=0;mask<1<<p;mask+=2){
  let I=Array.from({length:p},(_,j)=>j).filter(j=>mask>>j&1);
  if(I.length>min)continue;
  if(new Set(vs.map(v=>I.map(j=>v[j]).join(','))).size!==vs.length)continue;
  if(I.length<min){min=I.length;sets=[]}sets.push(I)
 }
 console.log(p,vs.length,min,sets)
}
```

Niche roots: [intrinsic guard-debt period-four carrier](https://github.com/eliottcassidy2000/math/commit/656cb3033994c54e128023f1b81a831761f5c3b2), [ramified Farey six-four fold](https://github.com/eliottcassidy2000/math/commit/0bb64ab884a40dc672b8cd0874f7d5b81fe228b6), [ramified golden Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2). A missing residue forces literal ambiguity rather than merely a small rank; compare [missing-difference cycle packing](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b), where one missing difference forces the group to be cyclic. Here the CRT coordinates instead allow all mandatory residue sets to be combined without increasing the maximum primary cost. No pi-specific supply follows.