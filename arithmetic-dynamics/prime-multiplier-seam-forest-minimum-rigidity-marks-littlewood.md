# Exact prime-multiplier seam forest and minimum unit-leaf rigidity marks (S590)

Source: [HYP-2127, S590](https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a). This upgrades its even n doubling boundary to a complete directed functional-graph and pointwise stabilizer theorem.

Let p be prime, n=p^s m, gcd(p,m)=1, s≥0. On Z/n use the map f(x)=p x. Let Y be the subset gcd(x,m)=1, which contains all unit-clock witnesses. For m=1 use phi(m)=ord_m(p)=1.

## 1. Complete cycle forest

For each divisor d|m, the sector where the CRT m-coordinate has additive order d contains phi(d) periodic vertices, on phi(d)/ord_d(p) cycles of length ord_d(p). Every cycle vertex has the same attached rooted tree. If s=0 it is trivial; if s≥1 it has p−1 children (the periodic predecessor is NOT counted), each a complete p-ary tree of height s−1. At depth h≥1 it has (p−1)p^(h−1) vertices, through h=s.

Indeed CRT conjugates f to (a,b)↦(pa,pb). Multiplication p on Z/m is a permutation. On Z/p^s, a nonzero a with valuation s−h has exact first-hit lag h, and its preimages are p points of valuation s−h−1 if h<s, none otherwise. At a=0 it has p predecessors, exactly one periodic. Over each given terminal m-coordinate the earlier m-coordinates are uniquely determined by p inverse powers. On the m-sector additive order d, b corresponds to a unit mod d, hence the periodic length is ord_d(p).

Thus for s≥1, the AP unit clocks (gcd(x,n)=1) are the leaves in Y (d=m). Their t-step images for t<s are exactly gcd(x,n)=p^t, with multiplicity p^t. At t≥s the image is gcd(x,n)=p^s and multiplicity phi(p^s). At n=14, s=1, p=2, each cycle vertex has exactly one unit leaf and one periodic predecessor. At n=28, s=2, there are two unit leaves per cycle vertex; their merger is an actual two-choice branching, not just a relabeling. At p=3 there are two stems, each ternary after the stem.

## 2. Full automorphism group of the directed graph

Write R_{p,s} for the automorphism group of the attached rooted tree (root fixed). For s=0 it is trivial, and for s≥1 it is the wreath product of S_{p−1} with p−1 copies of the rooted complete p-ary tree group of height s−1. Its order is
    |R_{p,s}|=(p−1)! (p!)^(p^(s−1)−1).
Reason: independently permute p−1 root children, then p children at each nonterminal tree vertex. The latter number is (p−1)(1+p+...+p^(s−2))=p^(s−1)−1, including zero for s=1.

Let c_L=sum_{d|m, ord_d(p)=L} phi(d)/L. Since graph isomorphism between components is determined by the cycle length and a choice of rooted tree identifications, the full automorphism group is the direct product over L of
    (R_{p,s}^L ⋊ C_L) wreath S_{c_L}.
C_L acts by rotation of the ordered cycle, not reflection unless L≤2. This follows from commuting with f, which preserves the exact lag and directed cycle successor. Conversely all these local actions and component permutations commute with f. Coincident multiplicative orders merge arithmetic sectors in the unmarked graph; the order-d mark is not generally intrinsic. For Y alone there is just L=ord_m(p), c=phi(m)/L.

## 3. Sharp minimum pointwise marks in Y, using only AP unit sites

The minimum number B of individually named unit vertices whose pointwise stabilizer in Aut(Y,f) is trivial is

    s≥2:       B=phi(m)(p−1)^2 p^(s−2)
    s=1,p≥3:   B=phi(m)(p−2)
    otherwise: B=c if L≥2, or c−1 if L=1.

For s≥2 each deepest internal tree vertex has p leaf children, and independently permuting these children is an automorphism. All but one must be marked, necessitating p−1 marks per parent. There are (p−1)p^(s−2) parents per periodic vertex, yielding the bound. Mark any p−1 children per parent. Every deepest parent is fixed (ancestor of a mark), all internal ancestors and periodic vertices are fixed, and the one remaining child per parent is forced fixed. This also kills cycle rotations and component permutations. For s=1, p≥3, exactly p−2 of the p−1 leaf children per periodic vertex are required and sufficient, by the same symmetric-group argument. For s=0 or (s,p)=(1,2) the rooted trees have no automorphism. One mark per length-L≥2 cycle is necessary and sufficient to remove its own rotation and the component permutations. For L=1 all components are identical rigid singletons or rooted pairs, and c−1 distinct components must be marked to eliminate S_c, which is sufficient. Each mark is a unit site (periodic if s=0, leaf otherwise).

Consequences: for a high dyadic seam exactly one half of the unit clock witnesses must be retained as named sites. For a high ternary seam exactly two thirds must be retained. These fractions are universal for s≥2; they are the ratio (p−1)/p of marks to leaves, not the fraction of the total ambient Z/n. This is an actual information/rigidity budget, not a global lonely-runner property or Collatz contraction.

For n=14 the marked unit fiber is two disjoint 3-cycles with single leaves; B=2 of six unit sites. For n=28, B=6 of 12 units. For n=63 with p=3, B=24 of 36 units (four marks per periodic vertex). The user’s degree-2 versus degree-3 graph branching transition thus receives a precise finite functional-graph counterpart.

## 4. Replay

The following independently constructs the physical residue graph, and verifies cycle/lag counts for n≤500, p=2,3,5,7. It then exhausts all automorphisms and unit mark banks for n≤8, verifying the optimal base size in 28 cases.

```js
let checks=0,small=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function phi(m){return Array.from({length:m},(_,i)=>i).filter(i=>gcd(i,m)===1).length}
function ord(p,m){if(m===1)return 1;let x=p%m,k=1;while(x!==1){x=x*p%m;k++;}return k}
for(const p of [2,3,5,7])for(let n=2;n<=500;n++){
 let m=n,s=0;while(m%p===0){m/=p;s++}
 const L=ord(p,m),C=phi(m)/L;
 let f=Array.from({length:n},(_,i)=>p*i%n),ids=f.map((_,i)=>i).filter(i=>gcd(i,m)===1);
 let hist=Array(s+1).fill(0),cycles=new Set();
 for(const x of ids){
  let y=x,depth=0;while(y%(p**s)!==0){y=f[y];depth++}
  hist[depth]++;let cy=[y];for(let u=f[y];u!==y;u=f[u])cy.push(u);
  if(cy.length!=L)throw Error("cycle");cycles.add(Math.min(...cy));checks++;
 }
 if(cycles.size!==C||hist[0]!==phi(m)||hist.some((v,h)=>h&&v!==phi(m)*(p-1)*p**(h-1)))throw Error("hist");
}
function perms(a){if(a.length===0)return [[]];return a.flatMap((v,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(t=>[v,...t]))}
for(let n=2;n<=8;n++)for(const p of [2,3,5,7]){
 let m=n,s=0;while(m%p===0){m/=p;s++}
 const L=ord(p,m),C=phi(m)/L;
 let ids=Array.from({length:n},(_,i)=>i).filter(i=>gcd(i,m)===1),k=ids.length,idx=new Map(ids.map((x,i)=>[x,i])),f=ids.map(x=>idx.get(p*x%n)),leaves=ids.map((x,i)=>gcd(x,n)===1?i:-1).filter(i=>i>=0);
 let aut=perms(Array.from({length:k},(_,i)=>i)).filter(q=>q.every((v,i)=>q[f[i]]===f[v]));let min=Infinity;
 for(let mask=0;mask<(1<<leaves.length);mask++){let l=leaves.filter((_,j)=>mask>>j&1);if(l.length>=min)continue;if(aut.every(q=>q.every((v,i)=>v===i)||l.some(i=>q[i]!==i)))min=l.length;}
 let expected=s>=2?phi(m)*(p-1)**2*p**(s-2):s===1&&p>2?phi(m)*(p-2):L>1?C:C-1;
 if(min!==expected)throw Error(JSON.stringify({p,n,min,expected}));small++;
}
console.log({checks,small}); // 344102,28
```

## Proof boundary

This describes prime-multiplication functional graphs and their arithmetic marks, not the actual Collatz forward graph. Collatz has valuation-dependent denominators, interior affine carries and positivity restrictions; those cannot be deleted to make this uniform tree. It also supplies no argument that every general n=14 boundary witness survives additional runners. Its role is exact orbit-sheaf structural calibration, including the size of a certificate's lost named-leaf payload.
