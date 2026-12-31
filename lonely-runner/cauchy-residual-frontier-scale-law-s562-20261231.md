# Exact residual boundary-frontier law for arbitrary scale: replication plus periodic seam (S562)

Source [codex:2026-06-02:S562](https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab), HYP-2073. The observed dyadic invariant is a geometric replication theorem, not evidence of a new CRT obstruction. It extends to every integer scale with a bounded periodic correction.

Let Q be any finite nonempty positive speed bank, h=1/n<1/2, S its closed h-safe set in (0,1). S is a symmetric finite disjoint union of closed components, including isolated points. Denote longest component length W, total Lebesgue mass mu, and B the number of distinct boundary points (an isolated point counts once; each positive interval contributes two). For the augmented bank {1} union gQ, g integer, its closed safe set is

    T_g = {t in [h,1-h] : {g t} in S}.

Define B_g, W_g, mu_g analogously.

## Exact aligned-scale law

If gh is an integer, then T_g consists of exactly g(1-2h) complete scaled copies of S. Therefore

    B_g = g(1-2h)B,    W_g=W/g,    mu_g=(1-2h)mu.

If gh is a half-integer and 1/2 notin S, the same formulas hold. In that case the two edge cells each retain a half of S; they have equal boundary count B/2 and mass mu/2 by reflection, with no clipped component as 1/2 is outside S. Interior complete copies and these two halves sum to g(1-2h) effective copies. Since every positive component is entirely in one half, W_g=W/g also when only the two half copies are available. This proves a constant (W_g/h) B_g = (1-2h) WB/h at all aligned scales, including dyadic lifts from either alignment. No linear independence or phase randomness needed.

For the actual n=14 skip-6 base, [S560](https://github.com/eliottcassidy2000/each-problem/commit/921163788f84c9a4f353e350803f82388f749a5f) gives W=5/1848,B=14. The invariant is 5/11. For n=17 skip-8, [S559](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e6ffa28de2ba0293bd80421509300bafb5bcd76) gives W=1/272; exact base cuts give B=30; invariant 225/136. For n=18 skip-8, the exact same base cut enumeration gives W=1/352,B=22; invariant 1. These bases each contain an even speed and hence exclude phase 1/2. All reported scales are integer or half-integer aligned. Their product is an ordinary boundary count, unmarked by endpoint owner; it does not measure a conserved arithmetic proof obligation.

## Arbitrary scale: exact seam recurrence

If g is sufficiently large that g(1-2h)>=2, the physical interval contains a complete cell, hence W_g=W/g. For all positive g with this condition,

    B_(g+n) = B_g + (n-2)B,
    (g+n) mu_(g+n) = g mu_g + (n-2)mu.

Proof: in the unscaled coordinate y=g t, T_g corresponds to S periodically repeated and intersected with [gh,g(1-h)]. At g+n the two endpoints are gh+1 and g(1-h)+n-1. Translate the new window by -1, an exact period, leaving left endpoint gh fixed and extending the right endpoint by n-2 whole cells. The original and final clipping patterns at the endpoints agree (the moving endpoint shifts by an integer), and n-2 interior copies have been added. Because S excludes 0, no component joins across integer cell boundaries. Thus boundary count and unscaled mass each gain the exact displayed amount. The same proof in fact applies whenever the old and new windows contain the same named clipped components; the stated large-g condition is a simple sufficient regime.

Consequently
    B_g = g(1-2h) B + E(g mod n)
with E periodic and bounded, and (W_g/h)B_g=(1-2h)WB/h+(W/h)E(g mod n)/g. The exact correction E is obtained by the two clipped boundary cells only. Similarly mu_g differs from (1-2h)mu by a periodic correction divided by g. Exact constancy along arbitrary scale multipliers is not automatic, whereas the source aligned rows have E=0.

## Exact base cuts replay

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function rat(a,b){let q=gcd(a,b);return [a/q,b/q]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
for(let [n,skip,W0,B0] of [[14,6,[5,1848],14],[17,8,[1,272],30],[18,8,[1,352],22]]){
 let v=Array.from({length:n-1},(_,i)=>i+1).filter(x=>x!==skip),mp=new Map;
 function add(a,b){let z=rat(a,b);mp.set(z.join("/"),z)}
 add(0,1);add(1,1);
 for(let w of v)for(let j=0;j<=w;j++)for(let sign of [-1,1])
   if(n*j+sign>=0&&n*j+sign<=n*w)add(n*j+sign,n*w);
 let e=[...mp.values()].sort(cmp),out=[];
 function safe(a,b){return v.every(w=>{let z=w*a%b;return n*Math.min(z,b-z)>=b})}
 for(let i=0;i<e.length;i++){
   let x=e[i];if(safe(...x)&&(!out.length||cmp(out.at(-1)[1],x)!==0))out.push([x,x]);
   if(i+1<e.length){let y=e[i+1],a=x[0]*y[1]+x[1]*y[0],b=2*x[1]*y[1];
     if(safe(a,b)){if(out.length&&cmp(out.at(-1)[1],x)===0)out.at(-1)[1]=y;else out.push([x,y])}}
 }
 let B=out.reduce((s,[a,b])=>s+(cmp(a,b)===0?1:2),0),
 W=out.map(([a,b])=>rat(b[0]*a[1]-a[0]*b[1],a[1]*b[1])).sort(cmp).at(-1);
 if(B!==B0||cmp(W,W0)!==0)throw Error("base");
}
```

Three archive lenses: [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [CRT occupancy aliases](https://github.com/eliottcassidy2000/math/commit/8339f0c5a71c4842e16f22dc0ecef167291cc48b), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare the peer's [folded endpoint criterion](https://github.com/eliottcassidy2000/each-problem/commit/884ce8feaa1f69a02df1af3da3b12b3ecb9bd382), which studies multiplicity over arbitrary phase, and [whole-region vs isolated folding](https://github.com/eliottcassidy2000/each-problem/commit/75d7d9ef836013d47bde9a956a6d7c5f4e4c6aa8), which likewise isolates seam matching. This theorem accounts for the specific packet audit, not a global CRT descent norm or LRC proof.
