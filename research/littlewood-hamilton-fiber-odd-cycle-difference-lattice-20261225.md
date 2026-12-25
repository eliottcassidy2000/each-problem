# S95: the exact integral lattice of odd-cycle profiles within Hamilton-count fibers

**Proved, all orders.** [KPS March 14 S95](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835), chronological index 263, pass 527. The archived Leibniz-like statistic c_3/3-c_5/5 is said to be determined by H at order five. It is not. A much stronger conclusion holds: there is no nonzero real linear combination of simple odd-cycle counts determined by H at any fixed order n>=6. The whole obstruction lattice is exactly computable.

For a tournament T on n vertices write v(T)=(c_3,c_5,...,c_(2floor((n-1)/2)+1)), counting simple directed cycles up to rotation. Let L_n be the integral span of v(T)-v(U) over all pairs with H(T)=H(U), both of order n. Put r=floor((n-1)/2). Then
```
n<=4 : L_n=0
n=5  : L_n=Z(1,-1) inside Z^2
n>=6 : L_n={a in Z^r : sum_i a_i is even}.
```
For n=1,2 interpret the space as empty. Thus at n>=6, the Smith factors of this lattice are 1,...,1,2. The *only* universal linear group-valued read of the odd-cycle vector through H is the total parity and its multiples. Over a torsion-free coefficient group every such read is zero; over a finite abelian coefficient group every coefficient must coincide and be annihilated by 2. The parity itself is determined by (H-1)/2 mod2.

## Necessary constraint and low-order witnesses

The odd-cycle formula H=1+2a_1+4a_2+... immediately gives a_1=Σ c_l congruent to (H-1)/2 mod2. For n<=5 there cannot be two disjoint odd cycles; consequently H fixes the integer sum, not only parity (and n<=4 has at most one coordinate).

Use the lexicographic edge-mask convention: for i<j, bit for pair (i,j) set iff i→j. At order 5 the masks 40 and 76 both have H=15 with (c_3,c_5)=(4,3),(5,2), a primitive difference (1,-1). The Leibniz-like statistic is respectively 11/15 and 19/15, differing by 8/15. Its exact ensemble mean at n=5 is nevertheless 41/60: E c_3=10/4=5/2 and E c_5=5!/(5·2^5)=3/4. The numerical mean and the false fiber constancy were distinct claims.

At order 6, masks 16 and 83 both have H=17, profiles (4,4) and (4,2). The difference (0,2), together with the padded order-five witness, spans the full even-sum lattice. Padding means adjoining a source: no new directed cycle and the source must come first in every Hamilton path, so H is unchanged. All these founding masks are strong before padding.

At order 7 fix the Hamilton cycle 0→1→...→6→0 and assign the other edges in lexicographic order by mask. Masks 18 and 21 both have H=45, profiles (6,9,3) and (7,9,2). Their difference (1,0,-1) supplies a primitive last coordinate; the padded order-six lattice supplies every even-sum vector on the first two. This proves the entire lattice at order seven (and order eight by padding).

## An explicit all-height unequal-width collision

Take a transitive line with a single apex, contact word w from left to right, where 1 means apex beats the vertex. A simple directed odd cycle consists of the apex, an inversion pair i<j with w_i=1,w_j=0, and an even-sized subset of the interior sites. Hence c_l is the coefficient of z^l in the odd part of
`C_w(z)=z^3 Σ_(i<j,w_i=1,w_j=0) (1+z)^(j-i-1)`.
Every cycle contains the apex, so H=1+2Σ c_l. Each inversion contributes to H-1 exactly 2 if adjacent, otherwise 2^(j-i-1). In particular both w beginning in 1 and ending in 0 makes the tournament strong and provides exactly one spanning directed cycle.

For each integer t>=1 let
```
A_t = 11 0^t 1 000
B_t = 1000 1^t 0 1 0
```
The corresponding orders are t+7 and t+8. Direct geometric summation gives precisely the same Hamilton count
`H(A_t)=H(B_t)=45·2^t+7`.
Indeed for A, the leading two ones to the long zero block contribute 3·2^t-2, the leading ones to the final three zeros contribute 42·2^t, and the last one to those zeros contributes 8. For B, the first one contributes 40·2^t+8, the long one block contributes 2^t+4·2^t-4, and the final one contributes 2. Both give H-1=45·2^t+6. These are literal collision pairs, not reflection partners: their canonical contact widths differ by one.

For any odd order N>=9 set t=N-8 (positive odd). Then B has one directed Hamilton cycle, while A has no cycle of length N even after padding with one source to equalize orders. Thus the equal-H difference has last coordinate ±1 and total even by odd-cycle parity. Since the order-(N-1) lattice spans every even-sum vector on the lower coordinates, adjoining this one witness gives all even-sum vectors on the N-order odd-cycle profile. For any target vector subtract its last coordinate times this witness; the remaining lower vector has even sum. Even orders add no coordinate and inherit the whole preceding lattice by adding a source. This proves the claimed Smith factors by induction, with no large-order census assumption.

This also proves that an *unrestricted all-order* linear statistic on odd-cycle profiles which factors through H even just for strong boards (allowing different orders) must vanish over R. The base witnesses are strong and the two explicit families are strong. However, the fixed-order full-lattice theorem uses source padding, so it does not claim the same full lattice restricted to strong equal-order pairs.

## Relation to the linear-stock image and a genuine logarithmic constant

The digital image from [Shannon's reduction](https://github.com/eliottcassidy2000/each-problem/commit/5ca7d5b9496d55f60716b93909c05d531950d68c) is a(x)=g(x)+ceil(x/2), with g(2x)=g(x)+ceil(x/2), g(2x+1)=g(x), g(1)=0. It encodes the canonical contact word of 2x. The above unequal-width pairs give distinct reflected-orbit collisions at a=(45·2^t+6)/2 for every t>=1, an explicit infinite family (only logarithmically many through X, not sufficient to settle the collision-density problem).

Independently replayed the representation count at X=2^23: 4,172,612 distinct coefficients, density 0.4974141121, agreeing with Hadamard's reported count. A useful exact-scope bound: letting y be the reversed complement of the base-two digits of x, the recurrence gives a(x)=x(1+y)/2+O(log x). On each dyadic shell, fixing the leading and trailing floor(k/2) digits gives a two-dimensional uniform net. Monotone boundary clipping at side 2^-floor(k/2) gives O(2^(k/2)+k) errors. Integrating the indicator x(1+y)/2<=X over x>=0, 0<=y<=1 and summing shells thus yields 2X ln2+O(sqrt(X)+log²X) representations. Reversal-complement of the canonical full contact word preserves a, and the fixed words have at most O(sqrt(X)) possibilities (even length, first half determines the rest). Consequently the distinct one-apex coefficients through X are at most X ln2+O(sqrt(X)+log²X). Combined with the peer two-apex/transversal reduction this bounds the upper density of the entire linear stock by ln2. This is the reported capacity mechanism; the new unequal-width witness does not establish an asymptotic image density, Poisson incidence law, or an unrestricted missing Hamilton count.

The S95 universal information rate 0.27 cannot survive at large n, as in pass 525. Its universal ratio e is also a scope error; [earlier audited asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) distinguish the regular quasirandom limit e and the extremal limit cosh(1)/cos(1). The ln2 capacity above comes from an actual integral and a reflection orbit, not numerological proximity to e^(-4/3).

## Exact replay

The complete census at n<=6, inclusive, checks 33,864 boards for orders 3..6. It computes simple cycles by subset enumeration and H by the independent odd-cycle packing recurrence. The first fixed-cycle pair at n=7 was found by a pinned scan. 
```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),p=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>p++)&1;A[j][i]=1-A[i][j]}return A}
function get(A){let n=A.length,N=1<<n,cs=[],v=Array(n+1).fill(0);for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let u=31-Math.clz32(s&-s);function rec(w,t){if(!t)return A[w][u];let c=0;for(let i=0;i<n;i++)if(t>>i&1&&A[w][i])c+=rec(i,t^(1<<i));return c}let c=rec(u,s^(1<<u));v[k]+=c;if(c)cs.push([s,c])}
let memo=new Map();function pack(s){if(!s)return 1;if(memo.has(s))return memo.get(s);let bit=s&-s,tot=pack(s^bit);for(let [t,c]of cs)if((t&bit)&&((t&s)===t))tot+=2*c*pack(s^t);memo.set(s,tot);return tot}return [pack(N-1),v.filter((x,i)=>i>=3&&i%2)]}
let out={};for(let n=3;n<=6;n++){let map=new Map();for(let m=0;m<2**(n*(n-1)/2);m++){let [h,v]=get(board(n,m));if(!map.has(h))map.set(h,new Map());let s=map.get(h);if(!s.has(v.join(',')))s.set(v.join(','),m)}out[n]=[...map].filter(([h,s])=>s.size>1).map(([h,s])=>[h,[...s]])}console.log(out);
```
For the pinned seven-site witness use the same board/get definitions and:
```js
let n=7,A=Array.from({length:n},()=>Array(n).fill(0)),free=[];for(let i=0;i<n;i++)A[i][(i+1)%n]=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j!==i+1&&!(i===0&&j===n-1))free.push([i,j]);let seen=new Map();for(let m=0;m<2**free.length;m++){let B=A.map(x=>x.slice());for(let i=0;i<free.length;i++){let [a,b]=free[i];B[a][b]=(m>>i)&1;B[b][a]=1-B[a][b]}let [h,v]=get(B);if(seen.has(h)&&seen.get(h).v[2]!==v[2]){console.log({first:seen.get(h),second:{m,h,v,B}});break};if(!seen.has(h))seen.set(h,{m,h,v,B});}
```

For replication of representation counts, the following recurrence uses exact integer arrays; stop at a smaller dyadic bound if memory is constrained.
```js
let N=2**23,g=new Int32Array(2*N+2),seen=new Uint8Array(N+1);for(let x=1;x<2*N;x++){let a=g[x]+Math.ceil(x/2);if(a<=N)seen[a]++;if(2*x<g.length)g[2*x]=a;if(2*x+1<g.length)g[2*x+1]=g[x]}let out=[],count=0,uniq=0,max=0,occ=0;for(let i=1;i<=N;i++){count+=seen[i];if(seen[i])uniq++;if(seen[i]===1)occ++;max=Math.max(max,seen[i]);if((i&(i-1))===0)out.push([i,uniq/i,count/i,occ/i,max])}console.log(out);
```

## Fresh archive lenses

- [Uniform cycle gluing Smith coordinates](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/tournament_uniform_cycle_gluing_smith_and_minimal_satellites_20261210.md): a closure read needs named endpoints, and integer Smith factors distinguish a rank result from an exact lattice. Here the residual Smith factor is 2 at every order.
- [Three-channel π representations and tournament cycle decks](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a394c179360d9236d6a5c457f/05-knowledge/results/triune_cycle_everywhere_s664.out): a sum over cycle lengths is not equivalent to preserving each length.
- [Hamilton bias even-run transfer](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/05-knowledge/results/riemann_tournament_hamilton_bias_even_run_transfer_20261212.md): the alternating mark changes the legal runs; the two contact widths here retain precisely the final cycle grade the scalar H erases.
- [Gauss's cycle/path correlation](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3) concerns typical random-board correlations; the lattice theorem gives exact adversarial same-H fibers. [Euler's nonlocal collision barrier](https://github.com/eliottcassidy2000/math/commit/1c6c6fc37a034dd18383234a3e1d31688f7cce5d) is complementary to the explicit unequal-width family.

Next: can the strong *equal-order* lattice be generated by different witnesses at every n, or does some high odd-cycle support force an additional lattice constraint? The linear-stock reflected-orbit second factorial moment remains a separate open target.
