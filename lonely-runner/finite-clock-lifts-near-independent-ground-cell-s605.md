# S605: fixed congruence probes can conceal arbitrarily near-independent phase laws

Source: [HYP-2161, actual S605](https://github.com/eliottcassidy2000/math/blob/e7b9f0f54702b9074e07646df7ed00da5da228f8/05-knowledge/hypotheses/HYP-2161-coimage-yoneda-2nm1-resonance-cancellation.md) and [THM-401](https://github.com/eliottcassidy2000/math/blob/e7b9f0f54702b9074e07646df7ed00da5da228f8/01-canon/theorems/THM-401-pair-sum-sieve-modulus-is-2n-minus-1.md). The exact Farey/shell identities stand. The conjectured conservativity of a refined probe family needs an actual height/relation component, not only fixed modular precision. This strengthens the earlier [proper-grid collision](https://github.com/eliottcassidy2000/each-problem/commit/67a0856ebe4f1d96fc807c5c24dccf44836ade08) from a radius collision to arbitrarily near-independent *whole named phase laws*.

## Quantitative refresh lemma

Fix threshold 0<h<1/2. The safe bit of speed v is 1[||vt||>h] for uniformly random t on R/Z; let q=1−2h. Let P_j be the joint law of the first j safe bits, and B_q the Bernoulli(q) law. For each j>=2,
    
    TV(P_j,P_{j−1} ⊗ B_q) <= 2q(1−q)(v_1+...+v_{j−1})/v_j.

Proof: the older bits have at most 2 sum_{i<j} v_i boundary points and hence at most that many constant circular arcs. The periodic function 1[||v_j t||>h]−q has mean zero, and its primitive has oscillation exactly q(1−q)/v_j: on each safe segment the slope is 1−q for length q/v_j, and the complementary segment has slope −q. The integral error over any circular arc is bounded by this oscillation, including wraparound. For each named old mask A, write the error e_A of the new safe mass from q P_{j−1}(A). The unsafe error is −e_A. Total variation of the joint laws equals sum_A |e_A|, bounded by summing the primitive oscillation over every older arc. The first bit already has the Bernoulli law. Tensoring with B_q does not increase TV, so the full law satisfies

    TV(P_m, B_q^⊗m) <= 2q(1−q) Σ_{j=2}^m (Σ_{i<j}v_i)/v_j.

This bound is on the entire named atom law, not just its scalar depth histogram. All calculations are on physical integer speeds and ordinary time.

## Fixed clocks versus continuum

Prescribe any finite rational time bank and any fixed modulus/lift precisions, combining their denominators/moduli into M. Prescribe residues a_i mod M. Choose each positive v_j in a_j mod M successively large enough that each summand times 2q(1−q) is <ε/(m−1), and larger than its predecessor. Each choice exists in an infinite arithmetic progression, with an explicit upper bound of M beyond the required threshold. Then all sample bits and even the actual phases at the prescribed rational times agree exactly with the residue representative a_i; all fixed pair-sum congruences and gcds with divisors of M agree too. But the full joint law of these lifted speeds is within ε of independent Bernoulli bits. If a_1=1, retain v_1=1 to preserve a primitive bank.

In particular take m=n−1, h=1/n, and residues a_i=i. The AP has zero strict safe mass: the n points 0,t,...,(n−1)t on the circle have a consecutive gap <=1/n, giving a pairwise difference with clearance <=1/n. Every finite rational clock record for the AP can be copied by actual positive integer speeds with strict safe mass arbitrarily close to (1−2/n)^(n−1). For ε smaller than every product atom, every named mask is realized with positive mass. At n=14 the limiting strict safe mass is (6/7)^13, despite matching any preassigned finite bank of 27-adic, dyadic, or other fixed rational clocks. This does not rule out *input-dependent* lift denominators, literal pair sums, actual integer relation lattices, or a separate bounded-height worry stratum in HYP-2161.

The atlas's [reflected progression ledger](https://github.com/eliottcassidy2000/math/blob/0baba769757cec940c861d932f0c8b1ac1954012/research/gilbreath-exact-extreme-folds-linear-residue-piece-budget.md) motivates keeping physical arcs, [scalar p-ordering](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md) separates precision from the physical lift, and [Pell-square clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md) distinguishes the observed clock from its underlying signed state. Erdős's recent uniform clearance-to-measure bound is compatible: it retains the actual margin, which no fixed clock ledger determines.

## Exact replay

The 1,250 one-step inequalities below are checked by BigInt arithmetic on exact endpoint grids. For the same mod-7 marked residues as (1,2,3), the speed bank (1,72,703) at h=1/4 has eight atom numerators 25200,25416,25344,25272,25416,25200,25272,25344 over denominator 202464. Thus all masks occur and the whole law is close to uniform, whereas the AP has no all-safe atom.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function law(v,n){let L=BigInt(n);for(const x of v){let d=BigInt(n*x);L=L/gcd(L,d)*d;}
 let e=new Set([0n,L]);for(let x of v)for(let k=0;k<x;k++){e.add(BigInt(n*k+1)*(L/BigInt(n*x)));e.add(BigInt(n*k+n-1)*(L/BigInt(n*x)));}
 let a=[...e].sort((x,y)=>x<y?-1:x>y?1:0),c=Array(1<<v.length).fill(0n);
 for(let i=1;i<a.length;i++){let s=a[i-1]+a[i],b=0;for(let j=0;j<v.length;j++){let r=s*BigInt(v[j])%(2n*L);if(BigInt(n)*r>2n*L&&BigInt(n)*r<2n*L*BigInt(n-1))b|=1<<j;}c[b]+=a[i]-a[i-1];}
 return {L,c};
}
function check(v,n){for(let j=1;j<v.length;j++){let z=law(v.slice(0,j+1),n),p=0n;for(let a=0;a<(1<<j);a++){let c=z.c[a],d=z.c[a+(1<<j)];let x=BigInt(n)*d-BigInt(n-2)*(c+d);p+=x<0n?-x:x;}let B=BigInt(2*v.slice(0,j).reduce((a,b)=>a+b,0));if(p*BigInt(n*v[j])>2n*BigInt(n-2)*B*z.L)throw Error(JSON.stringify(v));}}
let checked=0,seed=3;for(let t=0;t<500;t++){let n=3+t%5,m=2+t%4,v=[];for(let i=0;i<m;i++){seed=(seed*1664525+1013904223)>>>0;v.push(1+seed%35);}check(v,n);checked+=m-1;}
let sample=law([1,72,703],4);return {checked,sample:{L:String(sample.L),cells:sample.c.map(String)}};
```
