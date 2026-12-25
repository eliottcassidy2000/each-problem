# Transfer 341 (opus S13): a strong fixed-order dyadic coefficient cube

Source: [S13, transitive+flip and cone theorem](https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278). The archive's single reversal formula needs distance at least two (an adjacent reversal remains transitive). The useful generalization is an apex over a transitive spine, with the [known inversion formula and buffered all-modulus compiler](https://github.com/eliottcassidy2000/math/blob/5a7117bd78abd346beced041b3fbf7c1e8b825c9/research/chan-pak-one-apex-all-modulus-buffered-bit-compiler.md). The new point is a smaller *fixed-order* physical coefficient bank with the information-theoretically optimal number of binary switches. It directly complements the [formal adaptive evaluation theorem](https://github.com/eliottcassidy2000/each-problem/commit/a086bdfe356ed66151fcc167eca61088ca050c08) and the [physical local Hensel realization](https://github.com/eliottcassidy2000/each-problem/commit/fdc4519d55e7a2db6a4f618b3d3e1b5e97735db9).

## Fixed strong apex bank

Let spine vertices be in increasing transitive order; bit 0 means apex beats vertex, bit 1 means vertex beats apex. Every cycle uses the apex. Hence odd-cycle packing polynomial is 1+λz, H=1+2λ, and H=1+sum of w(j-i) over 0→1 pairs i<j, where w(1)=2 and w(d)=2^(d-1) for d≥2. The latter follows by choosing the even-sized subset of intermediate vertices on an odd cycle.

For a≥2 (modulus 2^a for H), use the fixed word template
```
00 x_1 0 1  |  0^(h-1) x_h 0^(h-1) 1   for h=2,3,...,a-1
```
All x_h are independent binary variables. There are a(a−1)+3 spine sites, hence a(a−1)+4 total vertices; first bit 0 and last bit 1 guarantee strong connectivity: apex reaches first, every spine vertex reaches last, last reaches apex.

**Lemma.** Toggle x_h from 0 to 1 with every other choice arbitrary. Then ΔH≡2^h mod 2^(h+1).

Proof: index positions from zero. With a toggle at i≥1, the new 0→1 pairs contribute the sum of w(i−j) over earlier zero sites and the lost pairs are the sum of w(j−i) over later one sites. Since sum_{d=1}^i w(d)=2^i, the change equals
```
ΔH = 2^i − sum_{j≠i, bit_j=1} w(|j−i|).
```
For h=1 the toggle has i=2 and precisely one fixed 1 at distance 2, all other 1s at distance ≥3. Thus ΔH≡−2≡2 mod4. For h≥2, i≥h+1, and its two neighboring fixed ones are exactly distance h, every other one at distance at least h+2 (the initial block's extra zero matters at h=2). Each near term equals 2^(h−1); all other terms and 2^i vanish mod2^(h+1). Thus ΔH≡−2^h≡2^h mod2^(h+1).

For two different assignments, let h be their first different switch. Toggle that switch and then all remaining differing switches; the larger h' changes vanish modulo 2^(h+1). Consequently the Hamilton counts differ at bit h, giving an isometry between the low-first binary input cube and odd residues under the dyadic first-difference metric. There are exactly 2^(a−1) assignments and residues: bijective, not just surjective. The inverse sets bits in increasing h, using the current H mod2^(h+1). The a−1 binary controls are information-theoretically minimal. This is smaller than the fixed full-width buffer compiler's quadratic leading constant, and keeps the same strong order for every residue.

Equivalently every linear packing polynomial 1+λz modulo 2^t (λ arbitrary) is physically realized at the fixed strong order t(t+1)+4 by exactly t independent apex-arc switches (take a=t+1). A singleton coefficient zero mod2^t does not require changing the board's size.

## Fixed-order consequence for Hensel physical bank

Combine d such templates by ordinal join, with each coefficient chosen independently. Every product of d linear factors mod2^t with constant one is realized by an actual tournament of exactly d[t(t+1)+4] vertices. In particular the peer's local split neighborhood around ∏(1+iz), i=0,...,d−1, can be represented at this order. At its high-precision regime the d paid-read lower bound and d consecutive-node upper bound now hold even on this one fixed-order physical class. This does not remove the Hensel precision threshold, prove global fixed-order optimality, or give a strongly connected join. The individual degree-one banks are strong. As a Chan–Pak construction it controls congruence, not absolute target height, so no unrestricted coverage follows.

## Exact checks

The following tested every control assignment for a=2,...,14: 16,382 assignments and 98,305 single-control comparisons. The compressed read uses the same actual inversion formula; prev tracks the adjacent correction.
```js
for(let a=2;a<=14;a++){
 const mod=2**a,seen=new Set;
 function value(m){
   let w=[0,0,m&1,0,1];
   for(let h=2;h<a;h++)w.push(...Array(h-1).fill(0),(m>>(h-1))&1,...Array(h-1).fill(0),1);
   if(w.length!==a*(a-1)+3)throw Error("length");
   let P=0,H=1,prev=1;
   for(let b of w){if(b)H=(H+P+(prev===0?1:0))%mod;P=(2*P+1-b)%mod;prev=b}
   return H;
 }
 let V=Array.from({length:2**(a-1)},(_,m)=>value(m));
 for(let m=0;m<V.length;m++) {
   seen.add(V[m]);
   for(let h=1;h<a;h++)if(!(m>>(h-1)&1))
    if((V[m|(1<<(h-1))]-V[m]+mod)%2**(h+1)!==2**h)throw Error("toggle");
 }
 if(seen.size!==V.length)throw Error("bijection");
}
```

Three archive lenses from the randomized source sample:
- [S226 tilings × Aut = H](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0): here distinct residues force distinct isomorphism classes, hence the marked cube is not an artificial labelling multiplicity.
- [S123 LRC defect stratification](https://github.com/eliottcassidy2000/math/commit/48b68083db8572586a9aaa35b38f827372e90245): local defects have a precise arithmetic threshold; the two near neighbors, not total word width, decide the switch valuation.
- [S255 mod-seven aligned extremal missed by local search](https://github.com/eliottcassidy2000/math/commit/7218dce9acc4524384b2b2d5d12029e8b1497e58): a deliberately aligned sentinel mask is much cheaper than waiting for random residue coverage. This is a construction analogy, not a Lonely Runner result.

Collatz analogy: the low-first switch cube is a physical dyadic read with no carry into lower bits. A Collatz inverse first-passage word also retains a residue plus a height constraint, but neither this residue isometry nor a finite inverse bank controls that second constraint.
