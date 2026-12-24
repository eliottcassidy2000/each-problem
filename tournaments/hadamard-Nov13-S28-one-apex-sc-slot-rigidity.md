# November13 KP S28 extension (Hadamard pass 224): all-order self-converse slot rigidity inside strong one-apex tournaments

Read [S28 exact pairing and SC census](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/kps_s28_exact_pairing_sc_census_20261113/README.md) and the audited [S26 one-apex slot polynomial](https://github.com/eliottcassidy2000/math/blob/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md). S28 finds mixed self-converse/non-self-converse Q-classes in the entire tournament universe already at order5. We classify a particular infinite family in which that ambiguity is IMPOSSIBLE.

**Theorem.** For order n=m+1≥6, among strong one-apex tournaments the full slot polynomial of any SELF-CONVERSE member identifies that member up to isomorphism. In fact:
- An apex-unique self-converse member has an even-length body m=2k and reverse-complement word. Its slot polynomial determines the literal word among ALL strong one-apex words of that length.
- The remaining self-converse type arises from the two extremal one-apex words 0^(m−1)1 and 01^(m−1), representing the same C3[TT_(m−1),1,1] tournament. Their common slot polynomial occurs for no other strong one-apex word when m≥5.

Consequently the exact number of self-converse one-apex Q-classes at order n≥6 is 1 for m odd, and 1+2^(m/2−1) for m even. This is not a claim about Q twins outside the one-apex family. The preceding S26 power-of-four strong slot twins therefore necessarily occupy a non-self-converse fiber.

## 1. When the marked apex is intrinsically unique

Use body word w_i, i=0,...,m−1, with w_0=0,w_(m−1)=1 by strong connectivity, and w_i=1 iff body vertex i beats the apex. Every triangle uses the apex and a body pair i<j with bits01. A second vertex whose deletion is transitive would need to lie in every triangle. The first and last body vertices are in one such triangle; hence any second possible apex is one of these endpoints. If it is first then every other zero must be absent (it would form a triangle with the last one), giving 01^(m−1). If it is last then similarly the only one is the last, giving 0^(m−1)1. Both are the stated C3 blowup, isomorphic and self-converse (swap the singleton module vertices and reverse the long chain).

Otherwise the apex is unique, so a converse isomorphism must fix it and reverse the intrinsic transitive body order. The word condition is w_i=1−w_(m−1−i), impossible if m odd and equivalent to self-converse if m even. Thus all SC candidates have been identified physically before reading the polynomial.

## 2. Reverse-complement word is recoverable from the weaker even-moment observer

Define L_i=1−w_i, R_i=w_(m−1−i), so L0=R0=1. Define the high-gap sequence

    A_s = g_(m−1−s) = Σ_(i=0)^s L_i R_(s−i),  0≤s≤m−2,

where g_d counts directed 01 pairs at distance d. The inherited slot formula retains the sums of binom(d−1,2l−2)g_d for every l. Let m even and w self reverse-complement, so L_i=R_i for every i. Suppose another strong word w' has the same slot Q. Write Δ for primed minus reference.

We prove by steps of two that all endpoint pairs L_i',R_i' match reference, starting from i=0. Suppose indices through s−2 are fixed, with s≥2 even. Compare slot moment at 2l−2=m−2−s. Earlier A_j for j≤s−2 already agree, so the exact coefficient equality is

    ΔA_s + (m−1−s) ΔA_(s−1)=0.                 (1)

At the next unknown depth s−1, ΔA_(s−1)=ΔL_(s−1)+ΔR_(s−1). Because the reference values are equal binary bits, these two differences cannot have opposite signs. Further, in ΔA_s apart from ΔL_s+ΔR_s, all changed terms have the SAME sign as ΔA_(s−1): for s=2 the only such term is L_1 R_1, monotone when both bits move in one direction; for s≥4 they are L_1 ΔR_(s−1) and R_1 ΔL_(s−1), with known nonnegative coefficients. The two deepest new bits can compensate by at most2 in magnitude.

Thus if m−1−s≥3 and ΔA_(s−1)≠0, equation(1) is impossible. We must have ΔA_(s−1)=0; because both differences are of same sign, both bits match. Then equation(1) gives ΔA_s=0 and again both bits match. This induction works through the first even s≥m/2−1: for m≥6 every such required s has m−1−s≥3 (check m=6 and8, then the gap only grows). It thereby recovers all pairs of body positions, allowing an overlap at the central step. This proof uses the actual triangular coefficients, NOT the stronger full oriented gap spectrum or an incorrect parity inference.

The strict factor ≥3 in(1) acts as an exact endpoint carry fence: two available binary changes cannot compensate for losing an earlier symmetric pair.

## 3. The exceptional extremal pair is also isolated for m≥5

The total directed 01 pair count (triangle count) is at least m−1: all pairs starting at the first0 or ending at the last1, counting the overlap once. Equality holds exactly if the interior has no 01 pair, so w=0 1^a 0^b 1 with a+b=m−2. Its gap sequence is

    g_d=1_[1≤d≤a]+1_[1≤d≤b]+1_[d=m−1].

The extreme words correspond to a=0 or b=0. If a,b>0, then g_(m−2)=0 instead of1. When m is odd, the largest even exponent of the binomial observer is m−3; it reads g_(m−2)+(m−2)g_(m−1), distinguishing the extremes immediately. When m even≥6 the observer at exponent m−4 reads g_(m−3)+(m−3)g_(m−2)+binom(m−2,2)g_(m−1); the first term can differ by at most1, while the lost second term costs m−3≥3. Thus no other word has the extreme Q. This uses only two endpoint moments and total triangles.

Every SC class in this family is therefore alone among its Q-profile classes. For m even, choose the first half of the reverse-complement word, with first bit0 and the rest freely specified; 2^(m/2−1) unique words. Add one extremal class, which never appears in the literal reverse-complement list for m≥5. For odd m only the extremal class qualifies. The stated enumeration follows.

## 4. Exact controls
131,064 literal strong words through m=18; all 522 predicted SC profile fibers inspected, no mixed or extra marked twins except the two identified extremal descriptions. This is a curved-out subclass of the general S28 mixed-fiber census, not a reclassification of all tournaments.
```json
[
  {
    "m": 5,
    "profiles": 4,
    "scFibers": 1
  },
  {
    "m": 6,
    "profiles": 10,
    "scFibers": 5
  },
  {
    "m": 7,
    "profiles": 15,
    "scFibers": 1
  },
  {
    "m": 8,
    "profiles": 35,
    "scFibers": 9
  },
  {
    "m": 9,
    "profiles": 62,
    "scFibers": 1
  },
  {
    "m": 10,
    "profiles": 134,
    "scFibers": 17
  },
  {
    "m": 11,
    "profiles": 250,
    "scFibers": 1
  },
  {
    "m": 12,
    "profiles": 522,
    "scFibers": 33
  },
  {
    "m": 13,
    "profiles": 1010,
    "scFibers": 1
  },
  {
    "m": 14,
    "profiles": 2069,
    "scFibers": 65
  },
  {
    "m": 15,
    "profiles": 4063,
    "scFibers": 1
  },
  {
    "m": 16,
    "profiles": 8218,
    "scFibers": 129
  },
  {
    "m": 17,
    "profiles": 16311,
    "scFibers": 1
  },
  {
    "m": 18,
    "profiles": 32818,
    "scFibers": 257
  }
]
```
Replay:
```js
let checks=0,scFibers=0,stats=[];
for(let m=5;m<=18;m++){
 let bin=Array.from({length:m},()=>Array(m).fill(0));for(let i=0;i<m;i++){bin[i][0]=1;for(let j=1;j<=i;j++)bin[i][j]=bin[i-1][j]+bin[i-1][j-1]}
 let groups=new Map,sc=w=>w===(1<<(m-1))||w===((1<<m)-2)||Array.from({length:m},(_,i)=>((w>>i)&1)!==((w>>(m-1-i))&1)).every(Boolean);
 for(let mask=0;mask<(1<<(m-2));mask++){
  let w=(mask<<1)|(1<<(m-1)),g=Array(Math.floor((m+1)/2)).fill(0);
  for(let i=0;i<m;i++)if(!(w>>i&1))for(let j=i+1;j<m;j++)if(w>>j&1)for(let a=0;2*a<j-i;a++)g[a]+=bin[j-i-1][2*a];
  let key=g.join(","),a=groups.get(key);if(a)a.push(w);else groups.set(key,[w]);checks++;
 }
 let k=0;for(let a of groups.values())if(a.some(sc)){k++;if(a.some(w=>!sc(w)))throw Error("mixed");if(a.length!==1&&!(a.length===2&&a.includes(1<<(m-1))&&a.includes((1<<m)-2)))throw Error("SC fiber not singleton")}
 scFibers+=k;stats.push({m,profiles:groups.size,scFibers:k});
}
return{checks,scFibers,stats}
```

## 5. Three fresh archive bridges
- [kind-pasteur:2026-03-22:S20bn](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585): partition-function observer at different fugacities: we use the actual full slot coefficient list, not H alone, and show exactly which symmetry it recovers within a restricted physical family.
- [klein:2026-06-30:S48](https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028): duplicate/drop residue classification vs apparent clean patterns: the two exceptional extremal words are literal isomorphic descriptions, while all other SC words require matching every endpoint pair.
- [boxeph:2026-07-17:S79](https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5): Lipschitz converter from a real margin to a discrete witness: inequality(1) uses the integer gap ≥3 as a hard carry barrier against at most two compensating bit changes, not an empirical small margin.
Shannon's exact bilinear one-apex law with one shared parity-pair bit is complementary: here endpoint bits are locked in symmetric pairs by an exact binomial carry observer. This explains why the preceding base-four reciprocal twin families can create huge count-equivalent fibers but cannot land in the self-converse one-apex subfamily.

No statement about exact strong/decomposable partners outside this family, global self-converse spectrum, or Chan–Pak is claimed.
