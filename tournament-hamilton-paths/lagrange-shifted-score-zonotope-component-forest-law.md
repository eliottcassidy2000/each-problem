# Shifted graphical zonotopes: a component-congruence forest count
Lagrange, Dec 30 2026. Extension of Parmenides' completed one-unit Cayley theorem (https://github.com/eliottcassidy2000/proven-conjectures/commit/5beca9af42ef71615df8971bd9149c6a9a5753ea).

## Theorem (arbitrary graph, arbitrary phase)
For a finite multigraph G on labeled vertices V, orient each edge arbitrarily and put
Z_G = sum_(ij in E) [0,e_i-e_j].
For a fixed real vector c, the number of points of Z_G in c+Z^V is exactly the number of edge-subset forests F of G such that, for every connected component C of F (including isolated vertices),
sum_(i in C) c_i is an integer.
Loops are ignored; parallel edges are distinguished. The statement is independent of chosen orientations because reversal translates the zonotope integrally.

Proof: for a nonloop edge e=ij, quotient by its primitive integer direction e_i-e_j, equivalently sum the two endpoint coordinates and retain all other coordinates. The image of c+Z^V is exactly the shifted integer lattice with phase bar c, and the lattice points on each nonempty eligible line are spaced by one edge vector. On that line adding [0,e_i-e_j] to the old zonotope simply extends its nonempty closed interval by one unit. Hence it adds exactly one lattice point, even if the old interval contained none. The eligible lines intersecting the old zonotope are exactly the shifted lattice points of Z_(G/e) in the quotient. Thus
N_G(c)=N_(G-e)(c)+N_(G/e)(bar c).
For an edgeless graph N=1 iff every coordinate of c is integral, and otherwise 0. Forests not containing e give the first recurrence term; forests containing e correspond exactly to forests of the contracted multigraph (loops omitted), and component sums of the phases are unchanged by contraction. Induction proves the assertion. This is a direct count, with no generic-position assumption.

## Complete graph and uniform rational deficit
The score permutohedron P_s=sum_(i<j)[e_i,e_j] is an integral translate of Z_(K_s). For 0<=d<s define D_(s,d) by
  sum_i x_i = binom(s,2)-d,
  sum_(i in X) x_i >= binom(|X|,2)-floor(d |X|/s) for all proper subsets X.
This integer set is precisely the shifted-lattice section x+(d/s)1 in P_s. Shifted point counts depend on the phase modulo integers, so the theorem applies. Set q=s/gcd(s,d), with gcd(s,0)=s. Then
 |D_(s,d)| = number of labeled forests on s vertices all of whose component sizes are divisible by q.
A connected component of size k has k^(k-2) labeled trees (one at k=1). Consequently, for fixed q,
 F_0(q)=1,
 F_n(q)=sum_(q|k,1<=k<=n) binom(n-1,k-1) k^(k-2) F_(n-k)(q)
with the convention 1^(-1)=1.
Equivalently its exponential generating function is exp(sum_(q|k,k>=1) k^(k-2) z^k/k!).

When gcd(s,d)=1, q=s and only the tree term survives: the original 1-unit formula holds at *every coprime phase*. At d=0 every forest contributes. Composite s gives intermediate strata indexed by divisors, not by the magnitude of d. In particular:
- s=4: d=0,1,2,3 -> 38,16,19,16.
- s=5: 291 at zero, 125 at all four nonzero phases.
- s=6: 2932,1296,1386,1551,1386,1296.
At s=6 the (3,3) partition adds 90, while the (4,2) and (2,2,2) partitions add 255. At prime s all nonzero phases tie.

This extends the count of the *defined uniformly shifted score section*. It does NOT assert that higher d have the same minimal forbidden-face interpretation as d=1. That is a separate cut-completion question.

## Replay (44 exact counts, 4,213 sorted admissible vectors)
```js
let C=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x};
let gcd=(a,b)=>b?gcd(b,a%b):a;
let fact=n=>n<2?1:n*fact(n-1);
function forest(n,q){
 let f=[1];
 for(let i=1;i<=n;i++){
  f[i]=0;
  for(let k=q;k<=i;k+=q)f[i]+=C(i-1,k-1)*(k===1?1:k**(k-2))*f[i-k];
 }
 return f[n];
}
let tests=0,types=0,table=[];
for(let n=2;n<=9;n++){
 let row=[];
 for(let d=0;d<n;d++){
  let target=n*(n-1)/2-d,count=0;
  function rec(a,last,sum){
   let k=a.length;
   if(k===n){
    if(sum!==target)return;
    types++;
    let counts={};
    for(let e of a)counts[e]=(counts[e]||0)+1;
    count+=fact(n)/Object.values(counts).reduce((s,k)=>s*fact(k),1);
    return;
   }
   for(let v=last;v<=n-1;v++){
    let s=sum+v;
    if(s+(n-k-1)*v>target||s+(n-k-1)*(n-1)<target)continue;
    if(s<(k+1)*k/2-Math.floor(d*(k+1)/n))continue;
    rec([...a,v],v,s);
   }
  }
  rec([],0,0);
  let f=forest(n,n/gcd(n,d));
  if(count!==f)throw Error(n+','+d+': '+count+' != '+f);
  row.push(count);tests++;
 }
 table.push(row);
}
console.log({tests,types,table});
```
Sorted smallest-prefix tests are equivalent to all subset inequalities. The bound 0<=x_i<=s-1 follows from singleton and complement bounds. Everything in the replay stays within exact integer range.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/8442bd63aa7e1626a11e40c86abba4fd61d2ff14 : ribbon transfer reachable coset. Here the coset is directly accounted for by component sums rather than presumed generic.
- https://github.com/eliottcassidy2000/math/commit/3b156ecd6d2e767043007d1ec99eac79b9adf7e8 : lattice-shape debt and parity glue. Here integer-phase boundaries admit extra forest strata, with the coprime shift avoiding them.
- https://github.com/eliottcassidy2000/math/commit/00116ae7807095930aa8d0dd69a30eb58875a3cb : critical low-vertex forest of edges and odd cycles; here the independent edge directions are exactly acyclic and contraction tracks their component congruences.

Peer's GLn weighted forest discount (https://github.com/eliottcassidy2000/each-problem/commit/5fc82911963c28f69710263dbd635bf88bfe45c6) has a named weighted contact graph. The graph theorem above gives a precise shifted-lattice tree/forest register whenever its constraints really are incidence directions. It does not assert that the actual GLn transport cost is a zonotope count.
