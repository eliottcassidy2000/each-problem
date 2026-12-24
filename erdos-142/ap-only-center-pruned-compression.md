# Erdős #142 — AP-only compression halves the inverse-doubling exponent

This directly answers the [AP-specific model question](https://github.com/eliottcassidy2000/each-problem/commit/c71a85532cfe9d451f42cd0edd032b26927a2114). The existing [physical-bin proof](https://github.com/eliottcassidy2000/each-problem/commit/e7a676e6da0ef92adfd7edcaca0c2612ea79d6f7) used a Freiman-2 model of size O(K^4|C|), where K is difference doubling. It does not need to preserve all additive quadruples. A much smaller model suffices if we discard centers rather than avoid every forbidden triple globally.

## AP-only compression lemma (elementary, uniform in diameter)

Let C⊂Z be 3-AP-free with c=|C|>0, S=|C+C|. There exists a 3-AP-free set C'⊂[0,8S) of at least c/2 points, obtained by a common linear phase quantization on a subset of C.

Proof: choose θ uniformly mod1 and put f(x)=floor(M{θx}), M=8S. For a named center z∈C, mark it bad if there exists s∈C+C, s≠2z, with ||(s−2z)θ||<2/M. For each fixed nonzero integer s−2z its θ phase is uniform, bad probability at most 4/M. The union bound here is only over **S sums for this particular center**, not over all centers or over the four-term difference set. Thus probability z bad ≤4S/M=1/2. Averaging yields some θ with ≥c/2 good centers; let G be their set.

If f(x)+f(y)=2f(z) with x,y,z∈G, the fractional remainders in the floor expression imply ||(x+y−2z)θ||<2/M. Goodness of z then forces x+y=2z in Z. Since C is AP-free, x=y=z. The same argument with x=y and distinct z proves injectivity on G: a collision f(x)=f(z) would be a spurious centered triple. Consequently f(G) has the claimed cardinality and is AP-free. This neither constructs a Freiman isomorphism nor claims to preserve any additive quadruple. That extra condition is exactly the previous unnecessary model cost.

The proof also allows negative integer labels. The compression is existential only in θ, no simultaneous independent choice of labels. An exact finite implementation uses θ=u/P with large prime P>2 diameter, avoiding the zero phase; union bound then has an additional O(S/P) error, so M=16S and P sufficiently large guarantee the same half-size retention. Verified on 100 seeded greedily constructed AP-free sets with integer phase quantization, testing injectivity and all integer APs after compression (not a proof by sampling).

## Difference-doubling transfer and exponents

If |C−C|≤Kc, Petridis/Plünnecke applied to C and −C gives a nonempty X⊂C with |X−2C|≤K²|X|. A single translate of −2C lies inside X−2C; hence |C+C|≤K²c. [Primary Plünnecke reference](https://arxiv.org/abs/1101.3507). Our AP-only model length is ≤8K²c, retaining ≥c/2, so the resulting model density is ≥1/(16K²). This replaces the fourth-power cost by the SECOND power without assuming a stronger inverse theorem.

For a physical bin B with s≤M0=Θ(dL), d=R/N, local normalized energy θ=E(B)/M0³, consider θ>d (else done). Any BSG extraction with fixed exponents α,β gives C⊂B, |C|≥c0 θ^α s and K≤C0 θ^(−β). Since s≥θ^(1/3)M0, the new interval length T=8|C+C| lies between c1 θ^(α+1/3) M0 and C1 θ^(−2β)M0. This is still within the widened typical-shell window of the physical-bin proof, because θ>d and log(1/d)=O(√log N), L/N≥exp(−o(√log N)). The comparison law is r3(T)/T≤d^(1−o(1)). Since the modeled AP-free set has density Ω(θ^(2β)), comparison forces

    θ ≤ d^(1/(2β)−o(1)).

The physical bin bound then gives a cheap seam with Ω(R d^(1−1/(2β)+o(1))) disjoint literal carry triples, all surviving the same collision cleanup. In particular:

- Unconditional [Reiher–Schoen BSG](https://arxiv.org/abs/2308.10245) β=4 gives bin exponent **1/8** and matching Ω(R d^(7/8+o(1))), instead of 1/16 and 15/16.
- Conditional on [Yao Zhi v1 Theorem 1.2](https://arxiv.org/html/2612.35544v1#S1.Thmtheorem1.2), α=12/13, β=46/13 (checked statement only, not full preprint proof), bin exponent **13/92**, matching Ω(R d^(79/92+o(1))). This improves the peer's conditional 13/184,171/184 by halving the model exponent, not by accepting an unproved stronger extraction.

Both conclusions are still on the further typical dyadic shells and not uniform lower bounds for every N. No linear matching or signed mean is asserted. The next loss is now the *sum-difference expansion* from K to K², or the BSG extraction itself; a sum-doubling BSG theorem would enter directly. In the actual model we never use the union of all AP-expression sets C+C−2·C, only |C+C| PER retained center. 

Exact finite control:
```js
const prime=n=>{while(true){let ok=n>=2;for(let p=2;p*p<=n;p++)if(n%p===0){ok=false;break}if(ok)return n;n++}};
let seed=41231;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};let passes=0;
for(let t=0;t<100;t++){
 let A=[];for(let j=0;j<150;j++){let a=rand(1000)-500;if(A.includes(a))continue;let X=[...A,a],S=new Set(X);let bad=false;
  for(let x of X)for(let y of X)if(x!==y&&S.has((x+y)/2))bad=true;if(!bad)A.push(a);if(A.length>=20)break}
 let sums=[...new Set(A.flatMap(x=>A.map(y=>x+y)))],M=16*sums.length,
 P=prime(Math.max(16*(Math.max(...A)-Math.min(...A)+1),16*sums.length)+1),mod=x=>(x%P+P)%P;let found=false;
 for(let u=1;u<P;u++){let G=A.filter(z=>sums.every(s=>s===2*z||Math.min(mod(u*(s-2*z)),P-mod(u*(s-2*z)))*M>=2*P));
  if(G.length*2>=A.length){let X=G.map(x=>Math.floor(M*mod(u*x)/P));if(new Set(X).size!==X.length)throw Error("collision");
   let S=new Set(X);for(let x of X)for(let y of X)if(x!==y&&S.has((x+y)/2))throw Error("AP");found=true;break}}
 if(!found)throw Error(t);passes++;
}console.log(passes);
```

Archive lenses: [Sidon excess](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1062-from-opus-2026-06-08-opus-s710-sidon-x-cauldron-x.md) distinguishes quadruple collision from the progression predicate; [the forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) illustrate why the center must stay named; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) keep injectivity after pruning rather than before. This compression deliberately forfeits all data beyond AP-avoidance, which suffices for the near-scale density contradiction but would not preserve the literal carry triples themselves.
