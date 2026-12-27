# Transfer 423 (S215): exact Fermat primality as a strong tournament divisibility test at order 2F_j

Source [S215 cyclic composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/README.md). This transfer uses the actual singleton-cap gate and changes the seed from its five-site (H,Q(2))=(11,100) to the four-site strong reversed-extreme board D.

Take D with outgoing bit rows [8,1,3,6] (vertex labels 0..3, bit j denotes arc to j). It is the transitive order 3,2,1,0 reversed on its extreme arc. Direct subset DP gives H(D)=5 and Q_D(2)=sum_{S subset D} H(D[S])H(D[D-S])=32. For r>=1 form the order join W of r copies of D and add singleton cyclic caps a,b in orientation a->b->W->a, making a strong tournament G_r on 4r+2 vertices. The source's cyclic gate formula is H(G_r)=H(W)+Q_W(2). Both H and Q(2) multiply over order joins, the latter by splitting the summation subset independently in each seed. Therefore
H(G_r)=32^r+5^r.
For clarity one can derive Q(2) for D directly: two terms of size 0/4 contribute 10; the 8 terms of size 1/3 contribute 16 (two of the four triples cyclic, others transitive); the 6 size-2 terms contribute 6. Total 32.

**Exact Fermat test**. Let F_j=2^(2^j)+1 and j>=2. Set r=(F_j-1)/2=2^(2^j-1). The literal tournament G_r has exactly 2F_j vertices. Then
F_j is prime iff F_j divides H(G_r).

Forward: if F_j prime, F_j≡1 mod8 and F_j≡2 mod5, so by quadratic reciprocity (2/F_j)=1, (5/F_j)=-1. Euler's criterion gives (32/5)^r=-1 mod F_j. Reverse: F_j is odd and coprime to 160. If 32^r+5^r≡0 mod F_j, let p be any prime divisor and u=32/5 mod p. Then u^r=-1 and u^(2r)=1. Since 2r=F_j-1 is a pure power of two, ord_p(u)=F_j-1, so F_j-1 divides p-1. But p<=F_j, forcing p=F_j. Same proof works for every integer N=2^s+1 with s a positive multiple of 4, giving equivalence N prime iff N divides H(G_((N-1)/2)) of order 2N. This is a physically realized variant of Pepin's test, not a proof of exactly five Fermat primes. The two small Fermat primes F0=3,F1=5 are separate.

**Prime factor fences.** If r has any odd divisor d>1, 32^r+5^r factors as (32^(r/d)+5^(r/d)) times a larger integer. Thus prime counts in this gate family require r a power of two. For r=2^k, all prime factors p satisfy p≡1 mod2^(k+1) and the rung numbers are pairwise coprime, by coprimality of seeds 32 and 5 and the exact order argument above. No fixed finite prime wheel can rule out infinitely many such rungs. This makes precise why a finite residue censor cannot settle even this special physical tournament prime ladder.

The archived 100^r+11^r family has a complementary parity law. Every Fermat prime F_j with j>=2 divides exactly one rung 100^(2^k)+11^(2^k), because 100/11 is a unit not equal to 1 mod F_j. For even j the rung is exactly k=2^j-1: F_j mod11 is 6 or 10 (nonresidues), so quadratic reciprocity gives (11/F_j)=-1. For odd j>=3 F_j mod11 is 5 or 4 (residues), giving k<=2^j-2. The observed first rungs are F2=17 at k3, F3=257 at k6, F4=65537 at k15. This identifies a concrete geometry-specific distinction between even and odd Fermat index, not an asymptotic exclusion.

Connections: [unscaled Singer repunits](https://github.com/eliottcassidy2000/math/commit/d7281e09c2fd0c4a66c6c0edf25e3ec686e0431c), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47); peer [Tribonacci prime-position wheel](https://github.com/eliottcassidy2000/each-problem/commit/c70280c849b70b998526be0408dd3465ab654252) has a finite prime-run barrier whereas this pure-power gate ladder has disjoint prime factor sets. The cyclic caps are an explicit path-count compiler, not a black-box numerical coincidence.

Replay: j=2,3,4 return zero; j=5..10 return nonzero, e.g. j5 residue 3484838167. Exact modular arithmetic.
```js
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
let table=[];for(let j=2;j<=10;j++){let s=1n<<BigInt(j),N=(1n<<s)+1n,r=(N-1n)/2n;let rem=(pow(32n,r,N)+pow(5n,r,N))%N;table.push({j,bits:Number(s)+1,zero:rem===0n,rem:j<=7?rem.toString():undefined});}console.log(table)
```
