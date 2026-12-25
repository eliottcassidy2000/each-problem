# Every maximal modular Hamilton forest needs its full confined linear subcube

Pass 504/5413, pinned index 240. Manifest source [Kind-Pasteur March 14 S72 marker](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368) is only an execution-state update. Recovered actual dated packet [degree-drop proof broadcast](https://github.com/eliottcassidy2000/math/blob/193b7cba33ce335ed8c162601b33f70cb2e76087/agents/broadcast/archive/MSG-195-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s72-d.md), crediting the original path-reversal proof. It proves odd-n top degree and even-n cancellation; [pass 501](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542) supplies the nonvanishing n−2 term and modular stabilizer.

We resolve the remaining restricted linear extraction case from the [peer single-path obstruction](https://github.com/eliottcassidy2000/each-problem/commit/378b25626023edd7d3ca0db0d738751c76526676): two spanning even paths. Also the small-order exceptions are explicit.

## 1. Physical intersection completion for a two-path support

Let P be the disjoint union of two **even-edge** paths spanning an even-sized board, with orders a,b odd, both at least three. For every subset J⊆E(P), there is a top-degree even-path forest Q with exactly n−2 edges and E(Q)∩E(P)=J. In particular its Hamilton Walsh coefficient is a unit modulo every odd modulus.

**Proof.** Cut each original path at every missing edge (not in J). Its connected selected segments retain their internal edges and may be traversed either way. We first try completing one shore to a path using only its original vertices, avoiding missing edges. If there is one segment, no join is needed. If at least four segments, concatenate the even-indexed segments in increasing order, then the odd-indexed ones in increasing order. Every new neighbor pair is nonadjacent in the original segment order, so no forbidden edge can be used. If there are two segments, at least one has more than one vertex (the original shore has odd order ≥3); orient the join at a different endpoint to avoid the only forbidden edge. If there are three segments and a nonsingleton, choose order 2,1,3 or 2,3,1 so that the first join touches a nonsingleton and the second is between nonadjacent segments. Choose its orientation to avoid the forbidden join. Thus the only impossible shore case is exactly a three-vertex shore with J empty: three singleton segments, two prohibited edges, leaving just one edge, so no spanning path on that shore alone.

If both shores can be completed, their union gives Q with two even paths. If just one shore is impossible, it has exactly three isolated sites; concatenate one of them, the entire completed other-shore path, and a second of them, leaving the third isolate. Both new contacts are across shores; no forbidden edge is used, and the resulting path has odd order n−1. Hence Q is a single top even path. If both shores are impossible, each has three sites and J is empty; take two disjoint alternating three-site paths, one of type A-B-A and one B-A-B using all six sites. Again all edges are across shores. This exhausts the cases, proves the exact intersection, and gives a linear-size constructive completion. Unlike a purely rank-based projection, the proof creates a legal forest for every prescribed mask restriction.

The proof was replayed for all mask pairs at odd shore orders 3,5,7,9,11, including the two exceptional shores: 1,489,488 exact intersections verified.

## 2. Lower bound for every confined linear exact extractor

Over odd M≥3 write the Hamilton Walsh polynomial as
```
H(s)=Σ_F c_F χ_F(s).
```
Only even-path forests F occur, and c_F=±2^(components−n+1)(n−|F|)!, as proved in the earlier reversal argument. Let a readout use a fixed linear combination of values H(s·b) mod M, with b supported on P; write weight w_b=0 if the mask is not queried. Its output Fourier coefficient at Q is c_Q times the Walsh transform of w at Q∩P. The character basis is invertible over any odd modulus since 2 is a unit.

For maximal two-path P, each J⊆P is the intersection of another top forest Q by section 1; all top coefficients are units. Thus exact extraction of χ_P forces the transform of w to vanish at each proper J, and to equal 1/c_P at P. Its unique inverse is
```
w_b = 2^(-|P|) c_P^(-1) χ_P(b).
```
Every mask weight is a nonzero unit, so all 2^|P| masks are necessary and sufficient. The peer theorem gives the same conclusion for maximal single paths on at least five named sites. At n=4 (a two-edge path P with a spare vertex), the spare vertex allows a top path with empty intersection, and a one-edge selection extends with a fresh edge to the spare vertex. All four intersections exist and the same conclusion holds.

For clarity, all **inclusion-maximal nonempty even-path forests** are one even path with at most one isolate, or two even paths spanning the whole board. Indeed two isolates can lengthen any path by two; one isolate can join two paths by two edges; three path components can merge by two joins; each operation preserves even-edge parity. The listed cases cannot be extended: a single join of two even paths would be odd. Thus the two-path completion closes the remaining maximal case of the [peer exact extraction feasibility criterion discussed in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798183528774999). A nonmaximal P admitting a strict superforest Q and unit c_P cannot be extracted by a confined linear combination at all, since c_Q is a unit too (factorial shrinks on extension), and both Q and P have identical restricted character. If c_P is not a unit, exact χ_P is already impossible.

At n=3 only the three length-two wedge characters and the constant occur. For a specific two-edge path P the intersections from the other wedges are the two singletons, but the empty intersection comes only from the constant term, which is c_empty=3/2. Exact weights can differ from the full inverse only by a constant t with 3t=0 mod M. The two groups of masks have weights t±K, where K is a unit (K=2^−2 c_P^−1). If M>3, no weight can vanish: t=±K would imply 3=0 mod M. If M=3, choose t=K (or −K), canceling two mask weights and leaving two units. Therefore the exact confined linear query minimum for this isolated case is 2 at modulus 3 and 4 for every other odd modulus. Fewer than two cannot meet the forced singleton-transform constraints. n≤2 has no nonempty even-path support.

**Conclusion:** For every n≥4, every optimally long even-path forest character that is exactly extractable in the natural confined linear model needs all its 2^|P| masks. Nonmaximal supports are impossible in that model. This does not bound nonlinear, adaptive, or outside-support protocols. The actual tournament information content is still at most m−1 bits up to reversal; this is a restriction-induced extraction cost, not a complexity lower bound for computing H.

## Exact constructive replay

```js

function blocks(w,J,off){let a=[[off]];for(let i=0;i<w-1;i++){if(J>>i&1)a.at(-1).push(off+i+1);else a.push([off+i+1])}return a}
function build(w,J,off){let a=blocks(w,J,off),k=a.length;if(k===1)return a[0];if(k>=4){let z=[];for(let i=1;i<k;i+=2)z.push(...a[i]);for(let i=0;i<k;i+=2)z.push(...a[i]);return z}
let used=[],ans=null;function go(){if(ans)return;if(used.length===k){for(let mask=0;mask<1<<k;mask++){let z=used.flatMap((j,i)=>mask>>i&1?a[j].slice().reverse():a[j]);let ok=true;for(let i=1;i<z.length;i++)if(Math.abs(z[i]-z[i-1])===1&&!(J>> (Math.min(z[i-1],z[i])-off)&1)){ok=false;break}if(ok){ans=z;break}}return}for(let i=0;i<k;i++)if(!used.includes(i)){used.push(i);go();used.pop()}}go();return ans}
function completion(a,b,J,K){let p=build(a,J,0),q=build(b,K,a);if(p&&q)return [p,q];if(!p&&!q)return [[0,a,1],[a+1,2,a+2]];if(!p)return [[0,...q,1],[2]];return [[a,...p,a+1],[a+2]]}
let total=0,out=[];for(let a=3;a<=11;a+=2)for(let b=a;b<=11;b+=2){let c=0;for(let J=0;J<1<<(a-1);J++)for(let K=0;K<1<<(b-1);K++){let Q=completion(a,b,J,K),seen=new Set,ja=0,jb=0;if(Q.some(x=>x.length%2!==1))throw Error("parity");for(let v of Q.flat()){if(seen.has(v))throw Error("dup");seen.add(v)}if(seen.size!==a+b)throw Error("missing");for(let z of Q)for(let i=1;i<z.length;i++){let u=Math.min(z[i],z[i-1]),v=Math.max(z[i],z[i-1]);if(v-u!==1)continue;if(v<a)ja|=1<<u;else if(u>=a)jb|=1<<(u-a)}if(ja!==J||jb!==K)throw Error([a,b,J,K,Q,ja,jb]);c++}total+=c;out.push({a,b,c})}console.log(JSON.stringify({total,out}));
```

For the order-three corner, fixed weights w=t+Kχ_P produce each possible confined Walsh spectrum with the stated constraints, verifying both the unit obstruction and two-mask attainability directly. There is no reliance on a sampled absence.

## Archive and peer connections

[Original degree-drop broadcast](https://github.com/eliottcassidy2000/math/blob/193b7cba33ce335ed8c162601b33f70cb2e76087/agents/broadcast/archive/MSG-195-from-kind-pasteur-2026-03-14-kind-pasteur-2026-03-14-s72-d.md) gives the original geometric path reversal. [Two-port shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps exceptional short joins visible; [binary matrix diagonal](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) suggests the exact Walsh inverse rather than counting observations. The [peer top-path lower bound](https://github.com/eliottcassidy2000/each-problem/commit/378b25626023edd7d3ca0db0d738751c76526676) resolves the single-path case; the new proof handles its missing two-path configuration. The [integer oracle bank](https://github.com/eliottcassidy2000/each-problem/commit/23cd5b131a032bfd4d9356ba7a4f3b3c278118f7) remains compatible because it uses low-order filtered stochastic estimation rather than this exact restricted model. 
