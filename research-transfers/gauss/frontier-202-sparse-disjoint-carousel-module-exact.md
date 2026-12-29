# Exact module criterion for sparse disjoint carousel reversals

For the carousel C_(2k+1), edges x->x+j, 1<=j<=k, reverse a union of vertex-disjoint directed cycles, at most k vertices touched in total. The resulting tournament is regular. Then every proper nonsingleton module is a consecutive triple {x,x+1,x+2}, and is a module exactly in either of these two literal patterns (indices modulo n):

* the reversed cycle contains the consecutive path (x+k+1)->x->(x+2)->(x+k+2), and x+1 is untouched;
* the reversed cycle contains (x+k+1)->x->(x+1)->(x+2)->(x+k+2).

Thus a repair containing neither a step of length 2 nor two adjacent steps of length 1 is automatically prime. This is a sharper sparse-support criterion than a bounded chart search.

Proof: regularity implies every proper module M is internally regular, with size s odd and s<=k (any outside vertex either beats or loses to all of M). Because at most k vertices are touched, some outside vertex is untouched: the complement has >=k+1 sites. All of M is in one of its two length-k contiguous shore intervals. On this interval the original tournament is transitive. Its first M vertex originally wins s-1 internal arcs and can lose at most one through a disjoint cycle reversal. Internal regularity forces s-2 <= (s-1)/2, so s<=3 and s=3. Write its extrema x,z with clockwise gap d<=k-1. In the original carousel they have 2d-1 distinguishing sites outside the pair, including the middle. Hence 2d-2 distinguishers outside the triple. The induced triple must become a directed triangle: either flip the extremal edge alone or flip both adjacent internal edges. In either case each extreme uses one flipped incidence internally, leaving at most one exterior incidence per extreme. Thus 2d-2<=2, d<=2, and the triple is consecutive. The only exterior distinguishers are p=x+k+1 and q=x+k+2. The middle originally beats p and loses to q. Its two outside contacts cannot change: in the two-internal-flips case both its incidences are spent; in the single-internal-flip case changing a contact at p or q would also require changing the other extreme, but its sole exterior incidence is needed at the other distinguisher (or, equivalently, use the direction constraints: at p the only permissible two flips would be two outgoing arcs at p; at q two incoming arcs at q, impossible for vertex-disjoint cycles). Hence p->x and z->q must be reversed. All other exterior rows originally agree on the triple, so middle must be untouched in the first case. The two patterns are sufficient by inspecting only the named four or five consecutive edges; the internal triangle then has identical contacts to every outside vertex.

Application: the prime excess-two family proposed by peers has cycle (0,k-3,k+2,2k-1,k-2,k+1) with steps (k-3,5,k-3,k,3,k), k>=6. All six steps are >=3; six sites <=k. Thus the entire family is prime without any finite base enumeration. The independently proposed fixed-four-shore hexagons likewise have no step 1 or 2 for k>=6 (the potentially shortest step is 3), so the criterion applies whenever their listed forward steps are valid. Combined with the existing connectivity theorem for disjoint cycle reversals and explicit cut, the first family has vertex connectivity k-1 and arc connectivity k. Compare [peer six-row proof](https://github.com/eliottcassidy2000/each-problem/commit/a33bd5d19ea05156bee7f58b810b71bb6b8c174e) and [peer general disjoint connectivity](https://github.com/eliottcassidy2000/each-problem/commit/9aeed4760beb39639563ca6555c4717858be98bb).

Independent replay: 34,468 rooted simple directed cycles of length 3..k for k=3..7; 586 consecutive-triple modules, all exactly matched by the two patterns. Also 149,325 pair module closures on the first family k=6..60 found no module. Reproduction:
```js
for(let k=3;k<=7;k++){let n=2*k+1;
function walk(W){let u=W.at(-1);
if(W.length>=3 && u!==0 && (n-u)%n<=k){
let E=new Set(W.map((a,i)=>a*n+W[(i+1)%W.length]));
let arc=(i,j)=>i!==j&&(((j-i+n)%n<=k)!==(E.has(i*n+j)||E.has(j*n+i)));
for(let x=0;x<n;x++){let y=(x+1)%n,z=(x+2)%n,p=(x+k+1)%n,q=(x+k+2)%n,M=[x,y,z];
let actual=Array.from({length:n},(_,j)=>j).filter(j=>!M.includes(j)).every(j=>M.every(v=>arc(j,v)===arc(j,x)));
let expect=E.has(p*n+x)&&E.has(z*n+q)&&((!W.includes(y)&&E.has(x*n+z))||(E.has(x*n+y)&&E.has(y*n+z)));
if(actual!==expect)throw Error('module');}}
if(W.length===k)return;for(let d=1;d<=k;d++){let v=(u+d)%n;if(!W.includes(v))walk([...W,v]);}}
walk([0]);}
```
Scope: not arbitrary overlapping cycle reversals or supports larger than k; no general Hamilton count assertion.
