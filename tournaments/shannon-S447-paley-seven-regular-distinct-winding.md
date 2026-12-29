# S447: the Paley-seven fourth class is a distinct-vertex artifact, with a sharp characteristic-seven rotation law

Source: [Opus S39](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1), Fourier v3 and Paley findings. The archived beta4=6 is right in the distinct-vertex complex, not in the regular GLMY complex. This is an exact integral calculation, not a claim that Paley regular homology vanishes in all degrees.

## Theorem
For P7 with arcs i→i+1,i+2,i+4 mod 7:
* Distinct-vertex H4 = Z^6; regular GLMY H4 = 0. Both conventions H1,H2,H3,H5=0.
* On the distinct-vertex H4 lattice, rotation τ has characteristic polynomial Φ7(x)=1+x+...+x^6. Over F7 its action is one unipotent Jordan block of length SIX. The coinvariant lattice H4/(τ−1)H4 is Z/7, even though H4 itself has no torsion. For other primes the factorization of Φ7 determines the simple modes; e.g. characteristic two has two irreducible cubic pieces, not six independent 1D modes over the ground field.

Proof. Write D_p for the entire signed boundary from allowed raw p-paths (including forbidden rows), F_p for the forbidden rows alone. Ω_p=ker F_p and ∂Ω_p=image D_p intersect the allowed row lattice. Thus over a field
β_p=|A_p|−rank D_p−rank D_{p+1}+rank F_{p+1}.
If D_{p+1} has only unit Smith factors, its image is saturated, hence its intersection with allowed row lattice is saturated, and H_p is torsion-free. Exact unit elimination gives the following triples (|A|,rank D,rank F); no stalled nonunit pivots.
```
p    distinct           regular
2    63,36,21           63,36,21
3    147,111,84         189,146,119
4    273,246,210        567,505,462
5    315,294,273        1701,1616,1554
6    189,189,168        5103,4992,4907
```
The degree-one rank is 6. At degree four distinct gives 273−246−294+273=6, regular gives 567−505−1616+1554=0. In particular adding legal repeated paths changes the actual image, not merely dimensions of Ω. The code verifies every elimination step is exact integer arithmetic (safe integer checked).

On the cyclic coinvariant complex in characteristic zero one uses each path rooted at 0, and translates every face back to root 0 before accumulating its signed coefficient. Forbidden rows retain the root so this also computes true Omega coinvariants. In degree 4 the resulting triple is (39,36,30) and degree5 (45,42,39). All ranks are verified by unit elimination, except D4 has 35 unit pivots plus one leftover column; rank mod101 is 36, giving exact rational rank36. Thus the cyclic-invariant rational H4 has dimension 39−36−42+39=0. Since the total rational dimension is six and τ^7=1, Maschke and irreducibility of Φ7 force exactly one cyclotomic component. Therefore det(1−τ)=Φ7(1)=7. Its integral matrix has Smith cokernel of order 7, necessarily Z/7. Over F7 the characteristic polynomial is (x−1)^6 and 1−τ has rank5, so there is exactly one Jordan block; UCT has no extra classes, as H3 is torsion-free. This is a direct distinction between a free homology lattice and the projection/coinvariant defect. It does not claim that H4 of the whole coinvariant chain complex equals the coinvariants of H4 in characteristic 7.

## Replay
```js
function integralRanks(n,e,p,repeat){let paths=[],w=[];function go(){if(w.length===p+1){paths.push(w.slice());return}for(let i=0;i<n;i++)if((repeat||!w.includes(i))&&(!w.length||(w.at(-1)!==i&&e(w.at(-1),i)))){w.push(i);go();w.pop()}}go();let all=new Map,forbid=new Map,as=[],fs=[];for(let w of paths){let x=new Map,y=new Map;for(let j=0;j<w.length;j++){let t=w.filter((_,i)=>i!==j);if(t.some((v,i)=>i&&v===t[i-1]))continue;let key=t.join(","),s=j%2?-1:1;if(!all.has(key))all.set(key,all.size);x.set(all.get(key),(x.get(all.get(key))||0)+s);if(t.some((v,i)=>i&&!e(t[i-1],v))){if(!forbid.has(key))forbid.set(key,forbid.size);y.set(forbid.get(key),(y.get(forbid.get(key))||0)+s)}}as.push(x);fs.push(y)}function rank(cols){let piv=new Map,stalled=[];for(let x of cols){for(let [i,c] of [...x])if(!c)x.delete(i);while(x.size){let found=false;for(let [i,c] of x){if(!piv.has(i))continue;for(let [j,v] of piv.get(i)){let z=(x.get(j)||0)-c*v;if(!Number.isSafeInteger(z)||!Number.isSafeInteger(c*v))throw Error('overflow');if(z)x.set(j,z);else x.delete(j)}found=true;break}if(found)continue;let u=[...x].find(([i,c])=>Math.abs(c)===1);if(!u){stalled.push(x);break}let [i,c]=u;if(c===-1)for(let [j,v] of x)x.set(j,-v);piv.set(i,x);break}}return {rank:piv.size,stalled:stalled.length,maxStalled:Math.max(0,...stalled.map(x=>x.size))}}return {N:paths.length,D:rank(as),F:rank(fs)}}
const e=(i,j)=>[1,2,4].includes((j-i+7)%7);
for(let repeat of [false,true])for(let p=2;p<=6;p++)console.log(repeat,p,integralRanks(7,e,p,repeat));
```
For the trivial cyclic component, start the go recursion with w=[0] then translate every row label t_i to (t_i−t_0+n)%n; accumulate all signed coefficients, as in the original algorithm. If a nonunit residual occurs use ordinary rank over F101 with inverses in F101, giving the stated rational lower rank. There is one stalled D4 column, so the 36 lower rank meets the upper rank.

## Cross-lenses
- [Relative norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): a quotient defect can exist even with a torsion-free parent group.
- [Three distinct icosahedral memory signatures](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): difference-set coverage is not the actual homology carrier.
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): roots and forbidden rows must be retained before Fourier splitting.
- [Peer regular/distinct degree-two repair](https://github.com/eliottcassidy2000/each-problem/commit/ac52db3aef827cc1c603529495a39a702d9152e9) shows the opposite situation for H1-positive round parents: there repeated degree-three paths add no new boundaries. This Paley H1-zero parent demonstrates that a uniform transfer across degrees cannot be presumed.
- [Peer cycle cover winding law](https://github.com/eliottcassidy2000/each-problem/commit/279a69befa30136e34382ec38dabeb2bd4c6d20f) gives torsion-free groups with a divisible projection; here the order-seven defect is already intrinsic to the rotation action on H4.

The C-phase disappearance claim in S39 is also false: the odd carousel of any order is strong round and has regular H1=Z (indeed distinct H1 agrees in degree one). See the [all-higher exclusion theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22). This is not a full Paley all-degree classification.
