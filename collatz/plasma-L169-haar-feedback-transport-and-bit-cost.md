# Haar transport on the bounded Collatz record alphabet

The [finite-alphabet support theorem](https://github.com/eliottcassidy2000/each-problem/commit/f768da924a35be4a06b9cd67b4f817e461891dac) distinguishes coverage and literal recovery. Here support and *uniform mass* have different alphabet prices. For p=3, {1,2,3,4} supports all allowed ternary records but **no iid weight on these four letters makes the record Haar** at every precision. Six residue types are necessary and sufficient for iid Haar. Four letters suffice with one recorded trit of feedback, and the exact remaining history uncertainty at length k is (k−1)/3 bits.

## Independent letters need all first lifts

Work only with the affine record map X↦d+p μ X, d=±1, μ=2^(−a). Every nonexcluded record lies in U={X≡d mod p, X≠d mod p²}. Assume we have literal multipliers covering all nonzero residues mod p; all following statements are about the supplied finite multipliers in this finite digit system. Start at d. Uniform depth one forces each mod-p multiplier class to have weight 1/(p−1). Within one such class the next output has the same residue mod p² for every input, and its next digit ranges over F_p. A specified multiplier lift sends uniform previous X mod p² (conditioned to be in U) to the uniform law on all but one next digit. Different lifts mod p² omit different digits: the excluded input X=d maps to d+p μ d, distinct mod p³. If w_j is the conditional probability of omitting digit j, then digit j has mass (1−w_j)/(p−1). It is uniform only if w_j=1/p for every j. This proves the lower bound p(p−1) lift types at depth two already, independent of any higher lift choices. Conversely those equal omitted-digit weights and equal class weights preserve normalized Haar on U and give every finite uniform projection by induction, because all higher digits within a named cylinder stay uniform under the scaled affine map.

## Two lifts per class suffice with one feedback trit

Within a fixed class choose two distinct lifts μ,ν. Fix an affine coordinate y on its next output digit. For allowed previous second digit b, the two images of b differ by one fixed nonzero translation Δ in F_p (multiplying d+p b by the difference of the two lifts makes all b-dependence vanish mod p²). Thus each of the p−1 old digits supplies a mass carrier bridging two target digits; the p possible bridges would be the additive cycle of step Δ, and the excluded old digit removes exactly one bridge. Number the surviving edges along the resulting path e_j={j−1,j}, j=1,...,p−1. Conditional on old digit e_j, send left with probability (p−j)/p and right with probability j/p. Each source has mass 1/(p−1), and every output vertex now has total 1/p, including the endpoints. At each step choose the new multiplier class uniformly and independently, then make precisely this state-dependent two-way choice. The feedback uses only the previous record mod p². Higher digits are transported uniformly by the single map on each chosen cylinder. Initialize the first multiplier class uniformly with any one fixed representative per class. This gives uniform records at every finite depth; starting with Haar on U gives a stationary Haar record process. Two lifts per class are necessary for this support requirement, by the finite-alphabet theorem.

## Exact ternary uncertainty

For p=3,d=1, old record states modulo 9 are 4 and 7. The table gives the new record modulo 27 for exponents 1,2,3,4:
```
       a=1  a=2  a=3  a=4
old 4    7    4   16   22
old 7   25   13    7    4
```
In each parity class the shared output receives probability 1/3 conditional on the old digit and that parity, and the unique output probability 2/3. Choose new exponent parity fair. Consequently per step after initialization the four letter probabilities are two copies of 1/6 and two copies of 1/3, in a state-dependent order. The first letter is fair on {1,2}. Every output at length k carries mass 1/(2·3^(k−1)). A compatible history with j shared-digit choices has posterior probability exactly 2^(−j): divide its initial 1/2 times the product of its transition probabilities by the common output mass. The shared-digit indicators along the sampled history are iid Bernoulli(1/3), since their probability given all past choices and either new class is always 1/3. Hence the posterior information (minus binary log of conditional mass) is exactly Binomial(k−1,1/3), giving the average remaining history uncertainty (k−1)/3. This does not say every output has the same number of preimages. Changing d to −1 is conjugate by X↦−X. These are record laws on finite words and the ternary space, not a theorem that ordinary Collatz trajectories choose these letters.

## Exact ternary replay
```js
let s=new Map([[7,1n],[4,1n]]);
for(let k=2;k<=10;k++){
 const m=3**(k+1), inv=[1];for(let a=1;a<=4;a++)inv[a]=inv[a-1]*(m+1)/2%m;
 const t=new Map();
 for(const [x,w] of s)for(let a=1;a<=4;a++){
  const y=(1+3*inv[a]*x)%m;
  const k0=(y%27===7||y%27===4)?1n:2n;
  t.set(y,(t.get(y)||0n)+k0*w);
 }
 if(t.size!==2*3**(k-1)||[...t.values()].some(w=>w!==2n**BigInt(k-1)))throw Error("not Haar");
 s=t;
}
```

Related mechanisms: [the same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7e95a900cc51f32e9763a5a7a41a6f04ab6ad7be) asks to keep the witness state instead of confusing digit data with an integer trajectory. The [primitive variable-cost head collision](https://github.com/eliottcassidy2000/each-problem/commit/209800cec6473b9a3f90fb0b2068c238eb6242c2) shows different intercepts can collide on one lane, whereas this calculation prices history loss under a deliberate probability law.

Three archive lenses: [joint-erasure Huffman law](https://github.com/eliottcassidy2000/math/commit/50b060cb661b70cd9463d9dd754c6353e1e88b9e) keeps information-band counts separate from erased values; [four-label Euler entropy](https://github.com/eliottcassidy2000/math/commit/55b718ad88701d3970696ee4ee8a8e52756c5b81) keeps the hidden seam state instead of presuming finite output memory; [fair-extractor capacity map](https://github.com/eliottcassidy2000/math/commit/acf57c0a95a77ab1526f2654cbc00003b535fb76) distinguishes how many symbols are reachable from the probability price of making their observed law uniform.
