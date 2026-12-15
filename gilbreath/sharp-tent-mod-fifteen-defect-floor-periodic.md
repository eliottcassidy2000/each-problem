# The mod-15 sharp-tent defect floor is exactly periodic

Assume scale s is coprime to 15 and all labels exceed 5. On the mod-15 wheel a width-q sharp tent (including both tied endpoint flanks) has the following **exact minimum number of wheel-nonunit labels** for every q≥51:
```
two at q mod 15 in {1,2,5,13};
one at q mod 15 in {9,12};
zero otherwise.
```
In particular for an all-prime tent at those six width residues, at least one of 3 and 5 divides s. This is a necessary condition in the real prime array, not a sufficiency statement. For q≤50 only 46 and 47 require one miss; all others have a clean wheel witness.

Proof and reproducibility: use the [exact tied-flank transfer](https://github.com/eliottcassidy2000/math/blob/b6111c4426829e5c03fb40068ada025113b80745/research/weil_gilbreath_seven_prime_wheel_two_three_misses.md) on ps=[3,5] with three exact cost layers 0,1,2. At rising times 69 and 84 its *entire* 45-entry frontier is identical. The next moves also agree because the height increment is reduced modulo 15, hence the future frontiers and glued minima repeat with period 15; direct comparisons move the onset back to 51 and show the discrepancy at 50. The reduction scales all labels by s⁻¹ mod 15, preserving the nonunit decisions. Every path with a global budget of at most two has both truncated half-costs at most two, so any witness found is exact after subtracting the shared labels only once. The following independent compact replay uses individual states rather than rotating bitsets.

```js
const P=15, wrap=t=>(t%P+P)%P, bad=t=>+(t%3===0||t%5===0);
let F=new Uint8Array(P*P), hits=[],snap;
F.fill(3);
for(let v=0;v<P;v++)for(let t=0;t<P;t++)
 F[P*v+t]=Math.min(3,bad(t)+bad(wrap(t-2*v))+bad(wrap(t-4*v)));
for(let h=1;h<=84;h++){
 let G=new Uint8Array(P*P),best=3;
 for(let v=0;v<P;v++)for(let t=0;t<P;t++){
  const z=wrap(t-2*v);
  G[P*v+t]=Math.min(3,bad(t)+Math.min(F[P*wrap(v-h)+z],F[P*wrap(v+h)+z]));
 }
 for(let v=0;v<P;v++)for(let t=0;t<P;t++){
  const a=G[P*v+t],b=G[P*v+wrap(2*v-t)];
  if(a<3 && b<3)best=Math.min(best,a+b-bad(t)-bad(wrap(t-2*v)));
 }
 hits[h]=best;
 if(h===69)snap=G.slice();
 if(h===84 && G.some((v,i)=>v!==snap[i]))throw Error("state");
 F=G;
}
for(let q=1;q<=84;q++){
 const wanted=q<51?+[46,47].includes(q):[1,2,5,13].includes(q%15)?2:+[9,12].includes(q%15);
 if(hits[q]!==wanted)throw Error([q,hits[q],wanted]);
}
```
