# Transfer 804: exact all-height single-replacement and single-residue-lift minima

Named source index 3086, kind-pasteur:2026-07-06:s28. Read [LRCSingleLift.lean](https://github.com/eliottcassidy2000/math/blob/21d7cf7668c7745ab593e156d3b7e8a75fb93db7/04-computation/lean/TournamentH7/TournamentH7/LRCSingleLift.lean) and its broadcast. Its 12 explicit rational witnesses establish only one lift by 13. Here the minimum of each entire single-replacement ray is computed exactly, including every positive lift by a multiple of 13. No Lean rebuild.

Fix j=1,...,12 and C_j={1,...,12} without j. For w>12 let m_j(w)=M(C_j union {w}). Two exact tables:

j | minimum over all integer w>12 | all minimizing w | cutoff T
1 | 2/17 | 15 | 16
2 | 2/19 | 15 | 22
3 | 1/9 | 48 | 60
4 | 2/21 | 34 | 36
5 | 5/49 | 90 | 100
6 | 2/23 | 13,19 | 42
7 | 1/10 | 14 | 16
8 | 2/21 | 16 | 22
9 | 1/11 | 18 | 20
10 | 2/23 | 20 | 28
11 | 1/12 | 22 | 36
12 | 2/25 | 24 | 44

j | minimum over w=j+13m, integer m>=1 | all minimizing w | cutoff T
1 | 1/8 | 14 | 24
2 | 2/19 | 15 | 22
3 | 2/17 | 16,29 | 120
4 | 2/19 | 17,30 | 72
5 | 2/19 | 18,31 | 160
6 | 2/23 | 19 | 42
7 | 7/52 | 98 | 112
8 | 14/117 | 112 | 154
9 | 7/65 | 126 | 140
10 | 14/143 | 140 | 196
11 | 7/78 | 154 | 252
12 | 14/169 | 168 | 308

Thus among all replacements the global minimum is exactly 2/25, uniquely j=12,w=24. Among all positive 13-residue lifts on exactly ONE runner it is 14/169>2/25, uniquely j=12,w=168 (lift count 12). For j=7,...,12 the minimizing replacement is 14j and clearance 14/[13(j+1)], not the first lift.

Proof: the tables use exact finite endpoint checks plus a uniform large-w interval certificate, not a cutoff heuristic. At any positive maximum of the lower envelope of tents ||vt||, either a single tent is at its peak or two active tents have opposite slopes. Hence there is a maximizing t=a/d with d=2v or d=v+w' for distinct speeds v,w' in the family; it suffices to scan all integers 1<=a<=d/2 (do not omit nonreduced fractions unless also retaining their reduced denominators). Compute the minimum residue distance exactly by integer arithmetic and compare fractions by cross products.

For claimed ray minimum r=p/q, compute all closed good intervals of C_j at threshold r, by intersecting [ (k+r)/v,(k+1-r)/v ] for each v in C_j. Every endpoint lies on denominator D=27720q. Let I be a longest such interval of positive length ell. If w ell>2r, I cannot be contained in any forbidden closed arc for w, whose connected components have length 2r/w. Thus an open subinterval has ||wt||>r. On I, the finitely many points where some core speed equals r cannot exhaust this open subinterval, so M>r. With T=ceil(2r/ell), all integer w>T are strictly above the table value. For w<=T we use literal finite enumeration. The reported scan through w=200 for the unrestricted case and w=320 for the 13-lift case therefore covers every possible minimizer.

Standalone exact JS replay (uses integers within the safe range):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function M(V){
 let p=0,q=1,ds=new Set();
 for(let v of V){ds.add(2*v);for(let w of V)if(w>v)ds.add(v+w)}
 for(let d of ds)for(let a=1;2*a<=d;a++){
  let m=d;
  for(let v of V){let z=a*v%d;m=Math.min(m,z,d-z);if(m*q<=p*d)break}
  if(m*q>p*d){let g=gcd(m,d);p=m/g;q=d/g}
 }
 return [p,q]
}
function cutoff(V,p,q){
 let D=q*27720,I=[[0,D]];
 for(let v of V){
  let next=[];
  for(let k=0;k<v;k++){
   let a=(q*k+p)*D/(q*v),b=(q*(k+1)-p)*D/(q*v);
   for(let [l,r] of I){let x=Math.max(a,l),y=Math.min(b,r);if(x<=y)next.push([x,y])}
  }
  I=next;
 }
 let ell=Math.max(...I.map(([a,b])=>b-a));
 if(ell<=0)throw Error("no interval");
 return Math.ceil(2*p*D/(q*ell));
}
for(let j=1;j<=12;j++){
 let C=Array.from({length:12},(_,i)=>i+1).filter(v=>v!==j);
 for(let lift of [false,true]){
  let lo=lift?j+13:13,step=lift?13:1,hi=lift?320:200,p=1,q=1,ws=[];
  for(let w=lo;w<=hi;w+=step){
   let [a,b]=M([...C,w]);
   if(a*q<p*b){p=a;q=b;ws=[w]}else if(a*q===p*b)ws.push(w)
  }
  let T=cutoff(C,p,q);if(T>hi)throw Error("unclosed tail");
  console.log(j,lift,p,q,ws,T)
 }
}
```

Archive comparison: [explicit physical two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md), [rational witness pairing](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c), [physical endpoint boundary](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The previous [height-60 certificate](https://github.com/eliottcassidy2000/each-problem/commit/5e8aac478b75b7787f739f2bb062474fc8df9996) covered all boards only through height 60; the present all-height conclusion requires the literal fixed eleven-speed core. The interval proof also complements the recent [finite chamber compiler](https://github.com/eliottcassidy2000/each-problem/commit/8f82aec4495475dd1f7174082e547f3d2d79b594), retaining actual safe length, not only a measure estimate. No two-replacement, all-residue-lift, or unrestricted gap theorem claimed.
