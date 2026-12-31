# Transfer 1900 — S586 exact augmentation index and minimum observer-coupling cost for APs

Sources: [S586 extremality order](https://github.com/eliottcassidy2000/math/blob/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31/05-knowledge/hypotheses/HYP-2119-lrc-extremality-order.md) and actual [THM-400 balanced iff translation invariant](https://github.com/eliottcassidy2000/math/blob/c0fe5d4bc8521d990a1d3b9888cb3ee8074f1f31/01-canon/theorems/THM-400-balanced-iff-translation-invariant.md). They distinguish the augmentation ε(c)=Σc_i of integral relations from support. The entire augmentation image has an exact arithmetic invariant, but the LENGTH of its shortest generator relation is a different, deformation-sensitive statistic.

Let positive integral V=(v_1,…,v_k) be primitive, k≥2, with at least two distinct entries. Write g=gcd_i(v_i−v_1)>0 and L=ker_Z(v·). Then

ε(L)=gZ;  L/ker(ε|L)≅gZ.

Proof: v_i≡v_1 mod g and gcd(v_1,g)=1 by primitivity, so ε(c) must be a multiple of g. Conversely solve Σ_{i≥2} c_i(v_i−v_1)=−g v_1 using Bézout for the differences, then set c_1=g−Σ_{i≥2}c_i. This yields relation and augmentation exactly g. Without primitivity, divide all speeds by their gcd d, giving index g/d. Translation preserves the difference gcd g but may alter primitivity, so the primitive-normalized index becomes g/gcd(v_1+t,g).

For primitive g≥2 choose k0 such that v_1 k0≡floor(g/2) mod g. At t=k0/g every physical phase has the same folded distance floor(g/2)/g≥1/3 (exactly 1/2 when g is even). Therefore any strict sub-edge candidate with n≥4 has g=1. This is a literal common-phase clock, not a heuristic based on a histogram of balanced relations. A primitive tight bank with at least 3 runners necessarily has index 1. However that index does NOT tell how small a relation realizes it.

## Exact minimum coupling cost for all primitive APs

For V=(a,a+d,…,a+(k−1)d), gcd(a,d)=1, augmentation image is dZ. Among relations c with ε(c)=d, the minimum ℓ¹ norm is

d + 2 ceil(a/(k−1)).

Proof: let P=sum positive coefficients, N=sum absolute negative coefficients, hence P−N=d. Weighted balance forces aP≤(a+(k−1)d)N, so N≥ceil(a/(k−1)). Conversely write a as sum of N integers between 1 and k−1 (possible since N≤a≤N(k−1)). Put coefficient N+d at the first speed and subtract one at each of those index positions including repetitions. Then ε=d and weighted sum is a d−d a=0. Supports of positive and negative signs are disjoint, so norm hits the bound. The same argument for augmentation jd yields minimum |j|d+2ceil(|j|a/(k−1)) for every nonzero integer j.

For translated consecutive intervals d=1 the observer index remains 1 at EVERY translation but its shortest positive generator relation grows exactly as 1+2ceil(a/(k−1)). At the same time the exact [AP radius theorem](https://github.com/eliottcassidy2000/each-problem/commit/32e7b143aeefbe420edff637ddc7e916c136147f) says M=a/(2a+k−1). Thus shifting preserves the entire balanced relation lattice and augmentation quotient yet lengthens the minimum observer-coupled witness, while radius increases. If N=ceil(a/(k−1)), then (N−1)/(2N−1)<M≤N/(2N+1). The quotient alone cannot be an extremality classifier; the marked norm filtration is essential.

Independent exact relation-construction replay over 5,700 primitive APs:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let count=0;for(let a=1;a<=40;a++)for(let d=1;d<=12;d++)if(gcd(a,d)===1)for(let k=2;k<=20;k++){
 let N=Math.ceil(a/(k-1)),c=Array(k).fill(0);c[0]=N+d;let R=a;
 for(let j=0;j<N;j++){let t=Math.min(k-1,R-(N-j-1));if(t<1)throw Error("allocation");c[t]--;R-=t}
 if(R||c.reduce((x,y)=>x+y)!==d||c.reduce((x,y,i)=>x+y*(a+i*d),0)!==0||c.reduce((x,y)=>x+Math.abs(y),0)!==d+2*N)throw Error([a,d,k,c]);count++
}
console.log(count)
```

## Critical saturation: structural quantitative consequence, conditional on lower-order LRC

At threshold h=1/n let J count dangerous runners in a bank of n−1 speeds. If strict safe measure is zero, J≥1 almost everywhere and E J=2−2/n; hence total private sleeve mass (J=1) is exactly 2/n+Σ_{j≥3}(j−2)Pr(J=j). In particular if n≥4, the interval ||t||<1/(nVmax) has J=n−1, so private mass≥2/n+2(n−3)/(nVmax), strictly exceeding one sleeve's entire mass. At least TWO indispensable sleeves exist unconditionally. If LRC(n−1) holds, every deletion row has a point of clearance≥1/(n−1); Lipschitz continuity at slope≤Vmax gives a strict-safe interval of measure≥2/[n(n−1)Vmax]. Thus every sleeve is indispensable under that lower-order hypothesis, and each deletion has an explicit positive measure bound. This alone does not establish floor-tightness or LRC(n) without the lower-order premise. More generally deleting r and assuming LRC(n−r) gives private-union mass at least 2r/[n(n−r)Vmax]. The total private mass identity uses occupancy, not the order in which sleeves are adjoined.

Archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) gives the exact generator, [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) keeps the full relation lattice, and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates a nonzero quotient from shortest realizable certificate. Compare Gauss's [bounded odd relation](https://github.com/eliottcassidy2000/each-problem/commit/f085818e6b1c37a365b13cce8aa851d872883ab3): finite coefficient size is precisely the extra invariant, not merely the existence of an unbalanced relation. No unrestricted LRC result.
