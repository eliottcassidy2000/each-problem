# Simultaneous primitive-wall tariff for the unshifted star

Source: Erdős's [primitive-wall star theorem](https://github.com/eliottcassidy2000/each-problem/commit/8bd846694639b37d537f364c12119daada9fac7d), read in full, and [strict open arc compiler](https://github.com/eliottcassidy2000/each-problem/commit/0f4b6cdf8cf99dda199b7962ad295ac90f6bf64d).

Retain its odd q≥3, center C=qm, q coprime leaves and strict threshold 1/(2q). Suppose the unique largest leaf W exceeds C. Put g=gcd(m,2W), N=2W/g, and U=# {u∈(Z/N)^× : 2q min(u,N−u)>N}. The strict common safe mass S satisfies

S ≥ φ(2W) U / (2q W² φ(N)).

Proof. With B the center-safe set and J the leaf danger occupancy, each leaf has conditional mean 1/q on B by the q-shift partition. Thus S=∫_B (J−1)_+=½∫_B |J−1|. Count all primitive W walls a/(2qW) inside B: precisely a≡±1 mod 2q, gcd(a,2qW)=1 and ||ma/(2W)||>1/(2q). The CRT modulo 2q and 2W has common divisor 2, so each unit residue modulo 2W admits both choices of sign. Reduction U(2W)→U(N) is onto with constant fiber size φ(2W)/φ(N). Multiplication by m/g permutes U(N). Hence the exact number of distinct marked walls is M=2φ(2W)U/φ(N).

All distinct walls of any speed at most W are separated on the circle by δ=1/(2qW²). The marked primitive walls cannot be walls of any smaller speed. Each is inside B, so the open intervals of length δ on either side stay in B with constant J, and the two values differ by one. Their combined absolute defect integral is at least δ. Different marked walls are separated by at least 1/(qW) (their numerators are odd), so their length-2δ neighborhoods have disjoint interiors. Summing gives S≥Mδ/2 as asserted.

For fixed q this is Ω_q(φ(2W)/W²), uniformly in C<W: inclusion-exclusion over the distinct primes of N counts units in the central interval with error at most 2·2^ω(N), so U/φ(N)→1−1/q as N→∞ (φ(N)/2^ω(N)→∞). For the remaining finite N>2q use the source's explicit unit existence. In particular the power of W in the original single-wall bound improves to −1−ε for every ε>0, since φ(2W)≫_ε W^(1−ε). These are scoped bounds for a unique largest leaf, not a claim about arbitrary shifted runners.

If two leaves coincide, their overlap already contributes (q−1)/q² by the exact pair relation. If C is strictly largest, on the interval (1/(2qC), min(1/(2qW),(1−1/(2q))/C)) and its reflection all leaves are dangerous and the center is safe, yielding S≥2(q−1)[min(1/(2qW),(1−1/(2q))/C)−1/(2qC)]. That case does not use the marked-wall count.

The following independent exact replay verifies the formula for M on 4,541 triples, not the asymptotic estimate:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){let c=0;for(let i=1;i<=n;i++)if(gcd(i,n)==1)c++;return c}
let count=0;
for(let q of [3,5,7,9,11])for(let W=1;W<=120;W++)if(gcd(W,q)==1)
for(let C=q;C<W;C+=q){
 let g=gcd(C/q,2*W),N=2*W/g,U=0,M=0;
 for(let k=1;k<N;k++)if(gcd(k,N)==1&&2*q*Math.min(k,N-k)>N)U++;
 for(let a=1;a<2*q*W;a++)if((a%(2*q)==1||a%(2*q)==2*q-1)&&gcd(a,2*q*W)==1){
  let r=C*a%(2*q*W);if(2*q*Math.min(r,2*q*W-r)>2*q*W)M++}
 if(M*phi(N)!=2*phi(2*W)*U)throw Error([q,W,C]);count++;
}
console.log(count)
```

Archive connections: [physical Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) preserve distinct endpoints before integrating; [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) suggest charging disjoint local intervals; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separate a primitive residue from its metric wall gap.
