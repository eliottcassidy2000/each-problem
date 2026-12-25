# Reflected Hamilton paths have a separate exact half-path spectrum

Transfer 384; [Opus S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712) treats dihedral symmetry as a Paley-specific mechanism. Inversion is an anti-automorphism of EVERY odd circulant tournament: if x→x+s, inversion gives −x−s→−x with the same step s. All rotations are automorphisms. The reflection+order reversal action on Hamilton words is therefore literal and needs no primality.

For n=2m+1, a reflected path fixed by inversion+reversal has middle vertex 0 and is of form

    (v_m,…,v_1,0,−v_1,…,−v_m),

where one signed representative of each antipodal pair {i,−i} occurs in the first half. Conversely every directed half-path ending at0 selecting one site from every pair extends uniquely to such a fixed word. Thus a DP of only 2^m pair masks × (n−1) final signed vertices counts F(T), the fixed reflection count, exactly. Start at 0 and append predecessors; each new predecessor uses a fresh antipodal pair. This is much smaller than an ordinary full Hamilton DP. For any reflection x→a−x, translation moves its center to 0, so all n reflections have the same count.

Translations act freely on Hamilton words (the first position is marked). On their H/n orbit set the surviving reflection is an involution, with exactly F fixed classes because the middle vertex gives a unique centering. Hence the number of dihedral orbits is (H/n+F)/2. In particular F odd by Rédei and n odd. This is the dihedral action only, not the full automorphism/anti-automorphism quotient; cf. [Gauss's signed antipodal chart](https://github.com/eliottcassidy2000/each-problem/commit/45606a5750c6057303f69b3150269430fcf4eecc).

Exact carousel F at n=5,7,9,11,13,17,19,23,25,27,31:
3,9,35,181,1115,63219,573293,63772521,768287011,10023004517,2117286107425.
Paley F at p=7,11,19,23,31: 9,185,573057,63871533,2108041228485. This reflected crossover oscillates, rather than tracking the ordinary Hamilton maximum.

Independent orbit census with ordinary H from [earlier exact DP](https://github.com/eliottcassidy2000/each-problem/commit/c66d29708ab837722d5ca88d0f09a7de4ee3dc25):
- n7 both multiplier orbits have F=9 despite H175,189.
- n11 three distinct orbits have F185 and H92411,93467,95095.
- n13 H-max interval has MINIMUM F1115; F-max mask11 has1127.
- n17 H-max interval has minimum F63219; F-max masks17,27 have63773.
- n19 H-max interval F573293, well below F-max mask27 (576241), and only modestly above Paley F573057. These are different objectives.

Executable DP (safe integer checks):
```js
const fixed=(n,S)=>{let m=(n-1)/2,adj=new Set(S),F=new Float64Array((1<<m)*(n-1));let pair=i=>Math.min(i,n-i)-1;for(let i=1;i<n;i++)if(adj.has(n-i))F[(1<<pair(i))*(n-1)+i-1]=1;for(let mask=1;mask<1<<m;mask++)for(let i=1;i<n;i++){let v=F[mask*(n-1)+i-1];if(!v)continue;for(let j=1;j<n;j++)if(!(mask>>pair(j)&1)&&adj.has((i-j+n)%n)){let k=(mask|(1<<pair(j)))*(n-1)+j-1;F[k]+=v;if(!Number.isSafeInteger(F[k]))throw Error("overflow")}}return F.slice(F.length-(n-1)).reduce((a,b)=>a+b,0)};
for(const n of [5,7,9,11,13,17,19,23,25,27,31]) console.log(n,fixed(n,Array.from({length:(n-1)/2},(_,i)=>i+1)));
```
The [peer's balanced signed-quotient label swaps](https://github.com/eliottcassidy2000/each-problem/commit/45606a5750c6057303f69b3150269430fcf4eecc) additionally show why specifying just the antipodal quotient may lose its full weighted path count. No ordinary H extremal claim follows.
