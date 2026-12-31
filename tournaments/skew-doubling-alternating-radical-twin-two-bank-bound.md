# Radical twins eliminate the alternating critical two-bank sector
The [actual signed bank compiler](https://github.com/eliottcassidy2000/each-problem/commit/693bd79f0f31f52ddec3c179457623d2f77d35ce), [mixed-bank dimension/equality proof](https://github.com/eliottcassidy2000/each-problem/commit/b0bb481b2752124001deb95ec319446f5f239020), and [skew-Sylvester source THM-447](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-447-skew-sylvester-doubling.md) leave only two banks at even height h=2a, with one span L dimension a+1 and the other dimension at most a−1, as a possible improvement over 2·2^a. We eliminate the rank-two alternating case, and more generally every alternating L containing a radical vector with the earliest nonzero sheet coordinate.

**Theorem.** Let L≤F₂^(2a) be alternating (x·x=0 for all x∈L), dim L=a+1. Suppose r∈rad(L) has bit b equal to 1 at the first coordinate b which is nonzero anywhere in L. Then any internally transitive bank C⊂L has |C|≤3·2^(a−1). In particular this holds if L is alternating and 1∈L (then r=1), and for every alternating L of dimension a+1 and dot-form rank two.

Proof: put K={x∈L:x_b=0}. Each x∈K has the pair x,x+r, and K has 2^a elements. At the first differing coordinate between any x∈K and y+r with y∈K, the bit is b and the first address has bit zero. All earlier coordinates in L are zero. Hence the arc sign from x to y+r is (-1)^{x·(y+r)}=(-1)^{x·y} by the address formula and r∈rad(L). In particular x→x+r because L is alternating.

If C contains both entire pairs (x,x+r),(y,y+r) with x·y=1, there is a directed four-cycle
```
x → x+r → y → y+r → x.
```
Therefore the representatives F of the fully contained pairs are mutually orthogonal, including self. Their span together with r is totally isotropic in the nondegenerate ambient ordinary dot form of dimension 2a, hence has dimension ≤a. Since r∉K, dim span F≤a−1. Thus at most 2^(a−1) pairs are fully selected; all other pairs contribute at most one, giving the bound.

If L is alternating, its all-one vector 1 is in L^⊥. If 1∈L it is radical and has lowest address bit 1. For dot rank two the radical has dimension (a+1)−2=a−1=dim L^⊥, hence equals L^⊥, and in particular 1 belongs to it. The theorem then applies. The second bank, cross-orthogonal to L, is contained in L^⊥ with size at most 2^(a−1), so the combined total is at most 2·2^a. The ordinary common paired-bit isotropic bank attains that total. No remaining nonalternating or noncoisotropic case is claimed closed.

Exact check of each alternating rank-two L through h=8: enumerate R=rad(L), all isotropic (a−1)-spaces containing 1, then L=R^⊥. Check every pair x,y in K with x·y=1 for the literal four-cycle.
```js
function par(x){x^=x>>16;x^=x>>8;x^=x>>4;return (0x6996>>(x&15))&1}
function S(x,y){let b=(x^y)&-(x^y);return +(!(((x&b)>0)^par((x&y)&~(2*b-1))))}
for(let h=4;h<=8;h+=2){let a=h/2,all=(1<<h)-1,Rs=[new Set([0,all])];
for(let d=1;d<a-1;d++){let N=new Map;for(let R of Rs)for(let v=1;v<=all;v++)
if(!R.has(v)&&[...R].every(x=>!par(x&v))&&!par(v)){let A=[...R,...[...R].map(x=>x^v)].sort((a,b)=>a-b);N.set(A.join(","),new Set(A))}Rs=[...N.values()]}
let checks=0;for(let R of Rs){let L=Array.from({length:all+1},(_,i)=>i).filter(v=>[...R].every(x=>!par(x&v))),K=L.filter(x=>!(x&1));
if(L.length!==1<<(a+1))throw Error("dim");for(let x of K){if(!S(x,x^all))throw Error("pair");for(let y of K)if(par(x&y)){if(!S(x^all,y)||!S(y^all,x))throw Error("cycle");checks++}}}
console.log(h,Rs.length,checks)}
```
Outputs (h,spaces,ordered cycle tests)=(4,1,6),(6,15,360),(8,315,30240). 30,606 literal cycle tests. The proof is all-height, not a consequence of this finite audit.

Three lenses: [shifted characteristic radical splitting](https://github.com/eliottcassidy2000/math/commit/8c9ba6b699a12b4072bc2e6ef3bba8627f7c9131), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). In contrast to the sharp single doubling twin argument, the two full radical pairs need not project to distinct base labels; their exact sheet pairing forces the cycle.
