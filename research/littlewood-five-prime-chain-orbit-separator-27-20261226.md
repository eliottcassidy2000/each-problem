# The five prime-chain tails are separated by 27, with exact 3-adic refinements

Transfer 814/5413, Opus 2026-03-16 S90cb ([source](https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0)). This audits the five-chain Vitali/compression analogy and proves its literal disjointness claim, including composite terms. No bound on prime-chain length follows.

## 1. A minimal finite observer

Let M, S, L, C, P respectively be iterations of 2^x−1, x²−x+1, x²−2, 2x²−1, x²+x−1, from the archived seeds 2,2,3,3,3. Discard all values ≤7. The resulting five infinite tails begin at 127,43,47,17,11. Their **entire** residue sets mod 27 are:

| Tail | Residues |
|---|---|
| M | 19,1 |
| S | 16,25,7 |
| L | 20 |
| C | 17,10 |
| P | 11,23 |

For S the order written is a cycle; L is fixed; C enters its fixed point 10; P alternates. These are direct substitutions. M starts with 127≡19; every later M term is 1 mod27: 127≡1 mod18, and for odd x≡1 mod18, 2^x−1≡1 mod27 as well as mod18 (orders 18 and 6 respectively, for the odd parts of the moduli). Thus all five sets are disjoint. The archive's claim of no common value above 7 is proved, not just observed. The five tails do not partition all integers.

**Minimality.** No modulus m<27 separates the whole five tails: the following table is a direct finite collision certificate. An index pair (A_i,B_j) uses indices starting at 0 in the tails above. Only M_0=127 and M_1=2^127−1 are needed.

| m | pair | common residue |
|---:|---|---:|
| 2 | M_0, S_0 | 1 |
| 3 | M_0, S_0 | 1 |
| 4 | M_0, S_0 | 3 |
| 5 | M_0, S_1 | 2 |
| 6 | M_0, S_0 | 1 |
| 7 | M_0, S_0 | 1 |
| 8 | M_0, S_1 | 7 |
| 9 | M_0, C_1 | 1 |
| 10 | M_0, S_1 | 7 |
| 11 | M_0, C_0 | 6 |
| 12 | M_0, S_0 | 7 |
| 13 | M_0, L_1 | 10 |
| 14 | M_0, S_0 | 1 |
| 15 | M_0, S_1 | 7 |
| 16 | M_0, S_1 | 15 |
| 17 | S_3, L_0 | 13 |
| 18 | M_0, C_1 | 1 |
| 19 | M_1, P_2 | 1 |
| 20 | M_0, S_1 | 7 |
| 21 | M_0, S_0 | 1 |
| 22 | M_0, C_0 | 17 |
| 23 | M_1, C_0 | 17 |
| 24 | M_0, S_1 | 7 |
| 25 | M_0, C_1 | 2 |
| 26 | M_0, L_1 | 23 |

Modulus 1 is trivial. This is minimal among single congruence observers, not among arbitrary encodings or families of tests.

## 2. Exact refinement of the separator

For k≥3, the five sets of residues modulo 3^k have sizes

\[
(k-1,quad 3^{k-2},quad 3^{k-3},quad 1+3^{k-3},quad 2\cdot 3^{k-3}).
\]

In particular their union has exactly 7·3^(k−3)+k residues and remains disjoint. Except for M and the initial C term, these are whole congruence cylinders:

* S: all lifts of 7 mod9.
* L: all lifts of 20 mod27.
* C: initial 17 plus all lifts of 10 mod27.
* P: all lifts of 11 and 23 mod27.
* M: precisely one residue of valuation v_3(x−1)=s for each s=2,…,k−1, plus 1.

Proof of the polynomial assertions: if an integral polynomial F satisfies F'(a)≡1 mod3 and v_3(F(a)−a)=s≥2, it acts on the cylinder a mod3^s as a cycle of length 3^(k−s) modulo 3^k for every k≥s. Indeed for A=F(a)−a, d=F'(a), the Taylor expansion gives F^3(a)−a=A(1+d+d²)+O(A²), with the error divisible by 3^(2s), and 1+d+d²≡3 mod9. Thus the valuation rises exactly one. The derivative remains 1 mod3 on the cylinder, including for every third iterate. By induction the displacement of F^(3^r) has valuation s+r at a; the map permutes the cylinder since its derivative is a unit throughout (F(x)−F(y) is x−y times a 3-adic unit there). Its cycle length modulo 3^k is consequently 3^(k−s), and the orbit exhausts the cylinder. For S use a=43, F(a)−a=1764=9·196. For L use a=47, difference 2160=27·80. For C use a=577, difference 665280=27·24640, and retain initial 17. For P take F=f², a=11, difference 17280=27·640; F'(11)≡1 mod3. The other phase is the image under f, which has derivative a unit and therefore maps the entire first cylinder bijectively onto the cylinder 23 mod27 at every precision.

For M, x odd, x−1 even, elementary lifting of the power of 4 gives
v_3((2^x−1)−1)=v_3(2^(x−1)−1)=1+v_3(x−1).
Start at v_3(127−1)=2. Valuations therefore strictly climb and the final residue 1 at precision k persists. This is a contraction, unlike the full-cylinder quadratic clocks.

The limit density of residues occupied by the union is 7/27, with a singleton limit point at 1 for M and a single isolated C initial term. This is a **3-adic closure measure**, not the density of actual integers covered.

## 3. Compression and prime coverage guardrails

All five maps are strictly increasing and injective on the positive seed domains (indeed the quadratics on positive integers). A sign bit is not lost in recovering a physical positive input, since the other algebraic root is nonpositive. On the integers the histories are reversible on the image; claims about cumulative sign loss causing factorization, a Vitali nonmeasurable partition, or a universal compression optimum do not follow. Even if one deliberately uses a uniform finite-field input, a single quadratic step has conditional entropy (p−1)/p bits at odd p, not exactly one, because there is one singleton fiber and (p−1)/2 double fibers. Multiple iterations require the actual fiber sizes; the successive signs need not be independent. The five tail sets have only O(log log X) integers up to X since each positive map grows at least as x^(3/2) once x≥3. So even adjoining any finite set of such superlinear chains has zero ordinary natural density, whether or not their terms are prime. The source's prime coverage below 300 is 9/62, not 14/62 (14 counts primes beyond the cutoff). The source's prime and composite examples are not an explanation of a universal cutoff.

## 4. Exact replay

JavaScript, no gigantic Mersenne integers required for the 3-adic verification: exponent parity and its residue modulo 3^k determine the result. The finite minimality table is checked separately with the two exact Mersenne values and four finite quadratic prefixes.

```js
const F=[null,x=>x*x-x+1n,x=>x*x-2n,x=>2n*x*x-1n,x=>x*x+x-1n];
let bank=[[127n,(1n<<127n)-1n]];
for(let i=1;i<5;i++){let v=[BigInt([0,43,47,17,11][i])];
 for(let j=0;j<4;j++)v.push(F[i](v.at(-1)));bank.push(v);}
for(let m=2;m<27;m++){let hit=false;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)
  if(bank[i].some(x=>bank[j].some(y=>(x-y)%BigInt(m)===0n)))hit=true;
 if(!hit)throw Error("minimality");}
let checks=0;
for(let k=3;k<=10;k++){let m=3**k;
 function pow(a,b){let c=1;while(b){if(b%2)c=c*a%m;a=a*a%m;b=Math.floor(b/2)}return c}
 let f=[x=>pow(2,x%2?x:x+m)-1,x=>x*x-x+1,x=>x*x-2,x=>2*x*x-1,x=>x*x+x-1];
 let starts=[127,43,47,17,11],all=new Set(),card=[];
 for(let i=0;i<5;i++){let x=starts[i]%m,s=new Set();
 while(!s.has(x)){if(all.has(x))throw Error("overlap");all.add(x);s.add(x);
 x=((f[i](x)%m)+m)%m;checks++}card.push(s.size)}
 if(card.join()!=[k-1,3**(k-2),3**(k-3),1+3**(k-3),2*3**(k-3)].join())throw Error("card");
}console.log(checks); // 23012
```

## 5. Archive connections

* [Marked modular fingerprint, THM-3092](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3092-modular-mixed-word-fingerprint-and-septimal-counterfeit-separation.md): a small exact modular read separates some named carriers, but not every internal state. Here the carrier is the chain name, not the iterate.
* [Fermat's monotone dual input-fiber entropy](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/fermat_monotone_dual_gap_input_fiber_entropy_20261211.md): specify the input measure before assigning an entropy tariff. Positive roots have zero inverse uncertainty.
* [Invariant–monoid–orbit dictionary, THM-1945](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-1945-the-invariant-monoid-orbit-dictionary.md): a finite invariant can separate defined orbit labels without solving all membership questions. Unlike a group orbit partition, the five maps here are different maps and share prefixes.
* [Previous transfer: Perrin-like twin pair chain](https://github.com/eliottcassidy2000/each-problem/commit/599edf297446c038d79892bc2adae29791dc73e4): local admissibility plus irreducibility supports conditional finite prime prefixes; separation alone says nothing about those prime prefixes.

Next: which parameterized families of integral quadratics admit a common small residue separator, and which must collide in every finite modulus even while their physical positive trajectories stay disjoint?
