# Singer two-mirror circuit gas: exact repair distance and short-cycle law

Source [S5926 Singer pencil mirrors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/singer_pencil_mirrors_chanpak_20261208/README.md). Its field bijection identifies inversion pairs in PG(2,q) minus the marked center with ordinary edges on q+1 pencil lines, and for q even an independent within-line perfect matching produces an actual transition system on K_(q+1). The source gives the q=2 and q=4 census. Below all q=2^a are handled uniformly in the **named** pairing measure, not after quotienting by cycle type or tournament class.

Related actual constructions: [Petersen ten hexagons and perfect matching ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_pollock_chanpak_20261208/POLLOCK-PORTS.md), [S5911 outer-six pentads](https://github.com/eliottcassidy2000/each-problem/commit/8b85594dc808de944ce3b73b0ed0d06c1188e4e8), and the following chronological [six-site Čech marked frame](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/six_site_functors_f1_shtuka_20261208/README.md). The latter keeps named comparison arrows rather than endpoint pairs. Peer [Hardy S250's switching-packet CLT](https://github.com/eliottcassidy2000/each-problem/commit/1ce73f7e673164df02fbd9eb1287235b01f6bb16) prices uniform presentations, while [Euclid S308](https://github.com/eliottcassidy2000/each-problem/commit/1d032c0fa94a5f498620cad2b5bf24c233b9f525) keeps the endpoint register in native-move drift. The random law here concerns a completely different native move.

## 1. Exact cost of one connected mirror

Put n=q+1 odd. At every vertex independently pair its n−1 incident edges uniformly. The resulting partition of the edges into undirected closed trails is unique. A trail never repeats an edge but may visit a vertex twice. An elementary local switch takes two distinct matched pairs at one vertex and replaces them by a cross pairing. The minimum number of such switches to make one Euler circuit is **C−1**, where C is the number of trails.

Indeed a switch alters C by at most one: cutting the two local connections affects either two distinct circuits, which can be joined, or one circuit, which may split or stay one. Whenever C>1, the graph of circuits joined at shared vertices is connected because K_n is connected and every edge belongs to a circuit. Thus there are two distinct circuits incident at one vertex and a cross switch merges them. Repeat. Every switch is a literal change of within-line matching on the Singer pencil; inversion is held fixed. Unlike a scalar circuit count, this certificate gives the physical move and a strictly decreasing potential.

## 2. Exact low-order moments including the first collision

Let C_l count circuits of length l. A specified simple l-cycle occurs if its two edges at each vertex are paired, independently, with probability (n−2)^(-l). Consequently for l=3,4,5 (where repeated-vertex closed edge trails cannot exist),
```
E C_l = (n)_l/[2l (n−2)^l].
```
Here (n)_l is the falling factorial. The first non-simple possibility is length 6: two triangles through one common vertex. Choose the center, four other vertices, one of three partitions into two pairs of neighbors, and either of the two cross connections at the center. The two matches at that center cost 1/[(n−2)(n−4)], and the four remaining vertices cost (n−2)^(-4). Thus for odd n>=5,
```
E C_6 = (n)_6/[12 (n−2)^6]
        + 6n binom(n−1,4)/[(n−2)^5(n−4)].
```
The non-simple correction is asymptotic to 1/(4n); it is the whole 6-circuit mass at n=5. In the 243-chart census there are precisely 30 such six-circuits. The 3-circuit total is 90, as the exact formula predicts.

## 3. Poisson law of every fixed short-circuit bank

For each fixed L, as q=2^a→∞,
```
(C_3,...,C_L)  =>  independent Poisson(1/6,1/8,...,1/(2L)).
```

Proof by joint factorial moments. For specified counts k_l let s=sum l k_l, fixed. The contribution from circuits with all s distinct vertices is exactly (n)_s product (2l)^(-k_l) (n−2)^(-s), because each ordered list of unrooted undirected cycles has 2l representations per component. It tends to product (2l)^(-k_l). For any other contributing tuple, its circuits are edge-disjoint (distinct circuits of the partition cannot overlap an edge), and some vertex is repeated among the s positions. This leaves O_s(n^(s−1)) possible words. If a vertex v has d_v requested pairs, the probability is the product over v of [(n−2)(n−4)...(n−2d_v)]^(-1)=O_s(n^-s), since sum d_v=s. Hence repeated vertices contribute O_s(1/n). Joint factorial moments converge to those of the independent Poisson variables; the Poisson vector is moment determinate, giving the result. In particular the limiting chance of having no circuit of lengths 3,...,L is exp(−sum_{l=3}^L1/(2l)). It is not a statement about all cycles of a random pairing at once.

## 4. Growing bank: logarithmic repair is necessary with high probability

For L growing with n but L=o(sqrt(n)), put Z_L=sum_{l=3}^L C_l and u_L=sum_{l=3}^L1/(2l). Then
```
E Z_L = u_L (1+O(L²/n)),
E Z_L(Z_L−1) = u_L² (1+O(L²/n)).
```
Uniform proof: for length l, the all-distinct-vertex lower bound is (n)_l/[2l(n−2)^l]. An upper bound counts all n^l vertex words, divides by 2l (every edge-distinct closed trail has exactly 2l rooted oriented descriptions), discards invalid words, and uses probability at most (n−2l)^(-l). Their two ratios to 1/(2l) are 1+O(L²/n). For an ordered pair of distinct circuits of lengths l,h, use (n)_(l+h) and n^(l+h) as lower and upper word counts, divide by 4lh and use probability bounds (n−2)^(-(l+h)) for the disjoint-vertex lower contribution and (n−2(l+h))^(-(l+h)) for the upper. The same uniform error follows. Summing all l,h proves the factorial estimate, including equal lengths where the ordered-pair count is C_l(C_l−1).

Thus Var Z_L <= O(u_L)+O(L²u_L²/n), and Z_L/u_L→1 in probability whenever L→∞ and L=o(sqrt n). Taking L=floor(sqrt(n)/log n) gives u_L=(1/4+o(1))log n. Since the global circuit count C>=Z_L, the exact physical repair distance from section 1 is **at least (1/4−o(1))log n with probability tending to one**. In particular the proportion of uniformly chosen Singer local matching banks already consisting of one Euler circuit tends to zero. This is a lower bound, not a claim the global number of circuits is asymptotic to a quarter-log. The large circuit lengths require a separate model.

This isolates a strong asymmetry between the q=2 single triangle, q=4 frequently single circuit (132/243), and the higher-dimensional increasingly tangled mirror. The independent line switches are a genuine fractal bank of possibilities; quotienting by cycle length loses the move geometry, and neither distribution nor repair lower bound counts Hamiltonian paths on the Singer circulant. Chan–Pak stays open.

## Replay: exact small banks and native repair on each chart

```js
function pairings(xs){if(!xs.length)return [[]];let a=xs[0],out=[];for(let j=1;j<xs.length;j++)for(let p of pairings(xs.filter((_,i)=>i&&i!==j)))out.push([[a,xs[j]],...p]);return out}
function circ(P){let n=P.length, seen=new Set(), lengths=[];const mark=(i,j)=>Math.min(i,j)*n+Math.max(i,j);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!seen.has(mark(i,j))){let a=i,b=j,len=0;do{let k=mark(a,b);if(seen.has(k))throw Error('duplicate edge');seen.add(k);len++;[a,b]=[b,P[b][a]]}while(a!==i||b!==j);lengths.push(len)}
 return lengths.sort((a,b)=>a-b)}
// A switch at a vertex on two different circuits joins them; repeat and count.
function merge(P){let n=P.length,old=circ(P).length,moves=0;for(;;){let found=false;
 for(let v=0;v<n&&!found;v++){let p=[];for(let a=0;a<n;a++)if(a!==v&&a<P[v][a])p.push([a,P[v][a]]);
 for(let i=0;i<p.length&&!found;i++)for(let j=0;j<i&&!found;j++){let [a,b]=p[i],[c,d]=p[j];P[v][a]=c;P[v][c]=a;P[v][b]=d;P[v][d]=b;
 if(circ(P).length===old-moves-1){moves++;found=true}else{P[v][a]=b;P[v][b]=a;P[v][c]=d;P[v][d]=c}}}
 if(!found)break}
 if(circ(P).length!==1||moves!==old-1)throw Error('repair');return moves}
for(let n of [3,5]){let hist={},P=Array.from({length:n},()=>Array(n).fill(-1)),count=0,tri=0;
 function visit(v){if(v===n){let z=circ(P);hist[z.join('+')]=(hist[z.join('+')]||0)+1;tri+=z.filter(x=>x===3).length;merge(P.map(x=>x.slice()));count++;return}
 for(let m of pairings(Array.from({length:n},(_,i)=>i).filter(i=>i!==v))){for(let [a,b] of m){P[v][a]=b;P[v][b]=a}visit(v+1)}}
 visit(0);if(tri*(n-2)**3!==count*n*(n-1)*(n-2)/6)throw Error('triangle expectation');console.log({n,count,hist,tri})}

```
