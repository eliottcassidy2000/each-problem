# Third Hamilton value at every fixed odd-cycle packing depth

Hadamard, 2026-12-25. Completes the next gap in [the first-two-value theorem](https://github.com/eliottcassidy2000/each-problem/commit/a39aa5e8a98a108e177b5f9f95c70a3cc02fee06). The third distinct value at depth d is **9 for d=1, and 17*3^(d-2) for every d>=2**. This is a constructive exact spectrum statement at the lower edge of a fixed depth, not a proof of the unrestricted Chan-Pak conjecture.

Let A_1,...,A_d be a named maximum bank of disjoint directed triangles, obtained from the maximum odd-cycle pack by picking a triangle from each cycle. The weighted packing identity of Grinberg–Stanley gives H>=3^d. As in the peer proof, an extra directed odd cycle meeting h bank triangles contributes 2*3^(d-h) from all packs containing that cycle and any subset of the bank it avoids. These contributions for distinct extra cycles are disjoint, since each pack so counted has only one cycle outside the bank.

## 1. No value strictly between 5*3^(d-1) and 17*3^(d-2)

Assume d>=2 and H<17*3^(d-2). The total extra-cycle budget above the baseline 3^d=9*3^(d-2) is strictly less than 8*3^(d-2).

If two bank triangles have nonuniform cross contacts, the peer's argument gives two mixed triangles and at least two five-cycles in the strong six-site union (use [Moon's vertex-pancyclic theorem](https://doi.org/10.4153/CMB-1966-038-7)). Each meets exactly those two triangles, so consumes the whole budget. Hence all pairs of bank triangles have uniform cross orientation.

No extra triangle can lie wholly outside the bank, by maximality. No extra triangle can use three bank blocks: uniform arcs would give 27 transversal triangles, costing 54*3^(d-3), bigger than the budget (this case requires d>=3). Consider now an extra triangle with one vertex in each of two bank blocks A,B and an outside vertex x. Assume A→B. Such triangles are exactly the cross product of a=#{vertices of A beaten by x} and b=#{vertices of B beating x}, and a,b≥1. If both a,b<3, x has mixed contacts on both cyclic triangles and gives an extra triangle meeting just A and another meeting just B. Their combined cost is 4*3^(d-1)>8*3^(d-2). If precisely one of a,b equals 3, there are at least three two-block extra triangles and one one-block extra triangle, costing at least 12*3^(d-2). If both equal 3, nine two-block triangles cost even more. Thus no two-bank extra triangle occurs either. An extra triangle with two sites in A and one in B is impossible because their cross orientation is uniform.

Every remaining extra triangle meets precisely one bank triangle. There can be at most one such triangle, since each costs 2*3^(d-1)=6*3^(d-2). We now show this forces the whole odd-cycle count to be either the baseline or the second value, even if there could seemingly be hidden longer cycles.

## 2. Triangle-connected components are exactly strong components

Join sites in an undirected graph whenever they lie in a common directed triangle. Each connected component is strongly connected in the original tournament (unions of overlapping strongly connected triangles are strong; isolated vertices are trivially strong). Any outside vertex with mixed contacts to such a component gives a directed triangle meeting it: take a directed path in the component from a vertex beaten by the outside vertex to a vertex beating it, and identify the first change. Therefore all intercomponent arcs are uniform in each direction; if two strong components had both orientations from distinct outside vertices, strong connectivity of the second and the same path argument give a cross triangle. The quotient has no directed triangle and hence is transitive. This proves the assertion.

If there is no extra triangle, these components are exactly the bank triangles and singleton sites, so H=3^d. If there is exactly one extra triangle, it intersects one bank triangle, and its triangle-connected component has size four or five; all other bank triangles are separate. A strong tournament of order five has at least three directed triangles: its outdegrees are in {1,2,3} summing to 10, so the number of transitive triples is at most binom(1,2)+binom(1,2)+binom(2,2)+binom(3,2)+binom(3,2)=7 by convexity, leaving at least three cyclic triples out of ten. The order-five component would contain only two, impossible. Thus it is a strong four-site component, with H=5 by the packing identity. No longer directed cycle lies anywhere in these components. H=5*3^(d-1). We have excluded every count in the open interval before 17*3^(d-2).

## 3. Attainment

Take the six-site tournament with lexicographic forward-arc mask 83 (bit one means i→j for i<j). Its weighted defect-and-cycle polynomial is

    P(z,v)=1+8z²v+4z⁴v+4z⁴v².

Thus it has four cyclic triangles, two directed five-cycles and exactly one disjoint triangle pair. Packing depth is exactly two since n=6; H=17. The ordinal sum with d-2 copies of the directed triangle yields depth d and H=17*3^(d-2). Every factor is a physical tournament.

For d=1 the first two values are 3,5. The peer's exclusion of 7 uses the monotonic triangle count and Moon's five-cycle: a single nontrivial SCC of order>=5 has a strong five-site induced subset, at least three triangles and one odd five-cycle, giving H>=9. Strong components of sizes 3 and 4 give 3 and 5. The five-site reverse-return board with forward mask 8 has three cyclic triangles and one five-cycle, hence H=9 at depth1.

The six-site witness was independently found by enumerating all 32768 labeled tournaments and evaluating the literal odd pack DP. For d=2 at order six the minimum values are 9,17,23,27,29,31,...; the second global value 15 requires seven physical sites (e.g. the ordinal 4+3 construction). The proof of the third value does not rely on a finite census beyond the explicit witness, ; the equality classification is given in the addendum below.

## Replay

The following routine directly counts odd directed cycles on each support by anchored path DP, then disjoint packs by deleting the least remaining vertex. Witness checks are exact.

```js

function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)), b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Number((BigInt(mask)>>BigInt(b++))&1n);A[j][i]=1-A[i][j]}return A}
function wrap(A,L){let n=A.length,N=n+L+1,B=Array.from({length:N},()=>Array(N).fill(0));for(let i=0;i<n;i++)for(let j=0;j<n;j++)B[i][j]=A[i][j];for(let i=0;i<n;i++){B[i][n]=1;for(let j=n+1;j<N;j++)B[j][i]=1}
for(let j=n+1;j<N;j++)B[n][j]=1;for(let i=n+1;i<N;i++)for(let j=i+1;j<N;j++)B[i][j]=1;return B}
function pack(A){let n=A.length,M=1<<n,C=Array(M).fill(0n);
for(let root=0;root<n;root++){let f=Array.from({length:M},()=>Array(n).fill(0n));f[1<<root][root]=1n;
for(let m=1<<root;m<M;m++)if((m&(1<<root))&&!(m&((1<<root)-1))){let k=m.toString(2).replaceAll("0","").length;for(let i=root;i<n;i++)if(f[m][i]){
if(k>=3&&k%2&&A[i][root])C[m]+=f[m][i];for(let j=root+1;j<n;j++)if(!(m&(1<<j))&&A[i][j])f[m|(1<<j)][j]+=f[m][i];
}}}
let P=Array(M);P[0]=new Map([["0,0",1n]]);
for(let m=1;m<M;m++){let b=m&-m,Q=new Map(P[m^b]);for(let u=m;u;u=(u-1)&m)if((u&b)&&C[u]){
let d=u.toString(2).replaceAll("0","").length-1;for(let [key,w]of P[m^u]){let [d0,k]=key.split(",").map(Number),key2=[d0+d,k+1].join(",");Q.set(key2,(Q.get(key2)||0n)+2n*C[u]*w)}
}P[m]=Q}
return P[M-1]}
function bin(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function predicted(P,n,L){let R=new Map(P);for(let [key,w]of P){let [d,k]=key.split(",").map(Number),s=d+k;for(let q=0;q<=k;q++)for(let r=1;r<=L;r++)for(let t=0;t<=n-s;t++)if(q+t>0&&(q+r+t)%2===0){let key2=[d+q+r+t,k-q+1].join(",");R.set(key2,(R.get(key2)||0n)+2n*w*bin(k,q)*bin(L,r)*bin(n-s,t))}}return R}

for(let [n,mask,H,d] of [[6,83,17n,2],[5,8,9n,1]]){
 let P=pack(board(n,mask)); if([...P.values()].reduce((a,b)=>a+b,0n)!==H || Math.max(...[...P.keys()].map(k=>Number(k.split(",")[1])))!==d) throw Error("wrong witness");
 console.log(n,mask,[...P].map(([k,w])=>[k,String(w)]));
}
```

## Archive bridges

- [Odd-pack truncation](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7): named one-extra-cycle charges before adding higher packs.
- [Strong condensation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d): triangle connectivity yields the actual strong component once contacts are excluded.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): the extra outside vertex may interact with two bank blocks, not a free independent choice.

Next: classify the fourth value; the third-rung equality geometry is closed below. Chan–Pak remains open.

## Addendum: complete third-rung equality types

At d>=2, suppose H equals exactly 17*3^(d-2). If every bank pair has uniform contact, the strict-budget argument still applies verbatim: all of its prohibited triangle cases cost strictly more than 8*3^(d-2). It leaves only baseline or second rung, contradiction. Thus a bank pair has nonuniform contacts. The peer's lower bound of two extra mixed triangles and two extra five-cycles on those six sites consumes the entire extra-cycle budget. There can be no other extra odd cycle (any would add a strictly positive named pack term), so triangle-connected components are exactly that connected six-site union, the remaining d-2 bank triples, and singleton vertices. The six-site component has H=17. Exact six-site classification by all 32768 orientations and their permutation orbits gives 720 labeled witnesses, all in the single orbit of mask 83. Consequently every third-rung tournament is an ordinal sum of the unique six-site H17 component, d-2 cyclic triangles, and singletons, in any order.

At d=1 and H=9 there is only one nontrivial component. If its order were >=6, Moon supplies a strong five-site subcard (>=3 cyclic triangles and a five-cycle), and an additional vertex outside that card lies on a directed triangle, giving at least four triangles and one pentagon. This would force H>=11, contradiction. Therefore its order is exactly five. Enumeration gives 240 labeled five-site H9 witnesses, in two orbits of size120, with representatives masks 8 and 10. Both have three cyclic triangles and one pentagon. All other components are singletons. This closes all equality cases at the third rung.

Independent exact orbit replay (support-anchored directed cycle enumeration on 6 or 5 sites, then permutation labels), not an isomorphism assumption:

```js

function board(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)), b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>b++)&1;A[j][i]=1-A[i][j]}return A}
function perms(a){if(!a.length)return [[]];let p=[];for(let i=0;i<a.length;i++)for(let b of perms(a.filter((_,j)=>j!==i)))p.push([a[i],...b]);return p}
let perm=perms([0,1,2,3,4,5]);
let cycles=[];for(let k of [3,5])for(let v of perm)if(v[0]===Math.min(...v.slice(0,k))){let seq=v.slice(0,k);if(!cycles.some(x=>x.join()==seq.join()))cycles.push(seq)}
function stats(A){let tris=[],c5=0;for(let c of cycles){if(c.every((v,i)=>A[v][c[(i+1)%c.length]]===1)){if(c.length===3)tris.push(c.reduce((m,v)=>m|(1<<v),0));else c5++}}let pair=0;for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)if(!(tris[i]&tris[j]))pair++;return [tris.length,c5,pair]}
function maskof(A,p){let m=0,b=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)m|=A[p[i]][p[j]]<<b++;return m}
let seen=new Set(),reps=[],n=0;for(let m=0;m<32768;m++){let A=board(6,m),[c3,c5,pair]=stats(A);if(pair<1||1+2*c3+2*c5+4*pair!==17)continue;n++;if(seen.has(m))continue;let orbit=new Set(perm.map(p=>maskof(A,p)));for(let x of orbit)seen.add(x);reps.push({m,c3,c5,pair,orbit:orbit.size})}
console.log({n,reps})
```

At n=5 replace the permutation alphabet by [0,1,2,3,4], mask-bound 32768 by 1024, both board and maskof orders 6 by 5, and the witness guard by H===9 (no pair requirement). Results: n=240, reps=8,10, each orbit=120.
