# Transfer 1177 — blue endpoint count concentrates on the actual uniform SC class measure

Source: [Opus March22 S183](https://github.com/eliottcassidy2000/math/commit/6b4e23170f7a6de6fe439a9da410205e91b7aeaf), pinned index 913. The archive mixes native whole-tiling flip pairs, simple class adjacency, and single-arc reversals. Write W(T) for the number of grid-symmetric pinned Hamilton charts in an ordinary isomorphism class T, i.e. its native blue *incidence count*, including both ends of any self-loop. Distinct neighboring class count may be smaller. Let n=2m+f, f∈{0,1}. Then total pinned charts are 2^binom(n−1,2) and total blue charts are exactly 2^(m²+mf−m); the fraction tends to zero, not one. Every blue endpoint is self-converse. Here is a sharp class-uniform concentration law, extending the prior fixed-involution result.

## Single pair order: exact signed selector distribution

Fix a particular anti-involution σ of a labeled tournament, with m two-site orbits and the optional fixed site. Choose the tournament uniformly subject to σ reversing all arcs. A symmetric Hamilton path chooses an order of the m pairs and one endpoint from each for its first half; the second half is forced by reversal. For a *specified pair order* let X count the successful endpoint choices.

For a directed transition between two pairs, the 2×2 matrix of allowed signs has entries (a,b;1−b,1−a), with a,b independent fair bits. Consequently the transition pins precisely one of its two endpoint-choice variables (either left or right with probability half), to an independent fair sign. The terminal central condition fixes the sign at the last pair, independently. This applies to both parities; for odd n the central edge is to the fixed site.

Write L,R for left/right selectors on the m−1 transitions and append one L for the terminal selector. A variable is pinned twice exactly at a consecutive RL. Let C be the number of these collisions. Every other pinned variable has just one constraint, and there are m constraints on m variables, so the number of unpinned variables is exactly C. Conditional on the selectors, the independent sign consistency probability is 2^(−C), and on success there are 2^C endpoint choices; otherwise X=0. In particular
```
P(C=k)= binom(m,2k)/2^(m−1),
P(X=2^k)= binom(m,2k)·2^(−k−m+1),
X ≤ 2^floor(m/2).
```
Counting the first formula: among words of length m ending L, words starting L with k RL transitions have 2k transitions in the m−1 slots, while words starting R have 2k−1. Pascal adds their counts. By summing the even-binomial filter,
```
E[X^s] = [(1+2^((s−1)/2))^m + (1−2^((s−1)/2))^m]/2^m, s>0.
P(X>0) = [(1+1/√2)^m + (1−1/√2)^m]/2^m.
```
Thus a single pair order has exponentially small probability of being realizable even though E X=1 for every m. Conditional on success, 2C is exactly a Bin(m,1/(1+√2)) variable conditioned even. The number of possible pair orders m! compensates for rare feasible orders. The deterministic upper bound on X is crucial below; the trivial bound 2^m would not suffice.

## Global SC class-uniform law

Let G_σ count symmetric Hamilton paths for specified σ. [Transfer 374](https://github.com/eliottcassidy2000/each-problem/commit/9ce0373951bd883f9494c5fd79e7f0d894957344) proves in the above fixed-involution ensemble
```
E G_σ=m!,  E[G_σ²]/(m!)² = 1+1/(2m)+O(m^−2).
```
Our different result is the sharp first relative variance *on uniform ordinary self-converse isomorphism classes*, without supposing all have trivial automorphism group.

For each SC class with A=Aut(T), its anti-automorphisms form an A-coset. Sample uniformly from all labeled pairs (T,anti-automorphism α), not just involutions. Every ordinary SC class occurs in exactly n! such pairs (n!/|A| labelings times |A| anti-maps), so its marginal class law is uniform. Give G_α=0 for α not an involution, since a reversing map on a full ordered path must square to the identity; for involutions use the symmetric Hamilton count. The free action of A on directed Hamilton orders gives exactly W(T)=E[G_α|class]. All anti-involutions are conjugate by ordinary automorphisms, since the group of auto- and anti-automorphisms has order 2|A| with |A| odd. Thus all involutions in a class share the same G value, say G(T); if their fraction among anti-maps is r(T), then W(T)=r(T)G(T). This is the centralizer distinction, not a random label approximation.

By [Gauss's signed Burnside anti-cycle asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/07098ec46f811a59bcf192c69bd0e85603c78fe9), the probability δ of α not an involution in the random-pair experiment is O(m³2^(−2m)). In particular E_class(1−r)=δ. Conditional on α being an involution, every possible involution is conjugate as a permutation, and for a fixed one the labeled tournament law is exactly the fixed-involution experiment. We have
```
E_class W/m! = 1−δ;
E_class (W/m!)² =
   (1−δ) E_fixed (G_σ/m!)²
    − E_class [r(1−r)(G(T)/m!)²].
```
The new single-order selector bound gives G(T)≤m!·2^floor(m/2), so the last nonnegative error is at most 2^m δ=O(m³2^(−m)), exponentially small. Therefore
```
E_class W/m! = 1−O(m³2^(−2m)),
Var_class(W)/(m!)² = 1/(2m)+O(m^−2).
```
In particular all but O(1/m) of SC classes have at least one blue endpoint, and for every ε>0 the fraction whose normalized W differs from one by at least ε is O(1/(m ε²)). Uniform sampling of a blue tiling endpoint and then forgetting the tiling produces a distribution on SC classes with density W/E W relative to the uniform SC class law, so their total variation distance is O(m^(−1/2)) by Cauchy–Schwarz. This is a quantitative equivalence of two class measures, despite the overall blue fraction in the unrestricted tiling cube being quadratically exponentially small.

The mean can alternatively be checked directly: total W over classes is the count 2^(m²+mf−m), and the class count S_n=2^(m²+mf)/(2^m m!)(1+O(m³2^(−2m))). It gives the same mean. No inference about the simple distinct-neighbor degree is needed or made. Parallel blue connections or self-loops can change it.

## Independent moment replay

Each pair-pair supplies two fair bits, equivalently one selector bit and one sign bit. Each pair supplies one terminal bit. Enumerate all m² used bits for m≤4, evaluating X for each of m! possible pair orders and summing G. Results:
```
[
  {
    "m": 1,
    "boards": "2",
    "mean": "1",
    "second": "2/2",
    "normalized": "2/2"
  },
  {
    "m": 2,
    "boards": "16",
    "mean": "2",
    "second": "80/16",
    "normalized": "10/8"
  },
  {
    "m": 3,
    "boards": "512",
    "mean": "6",
    "second": "21504/512",
    "normalized": "56/48"
  },
  {
    "m": 4,
    "boards": "65536",
    "mean": "24",
    "second": "42663936/65536",
    "normalized": "434/384"
  }
]
```
The normalized second moments match transfer 374. Separately enumerate the 2·4^(m−1) possible selector/sign/terminal patterns for a single fixed order, at m=1,…,9; the exact output counts agree with the new formula.
```
[
  {
    "m": 1,
    "den": 2,
    "hist": {
      "1": 2
    }
  },
  {
    "m": 2,
    "den": 8,
    "hist": {
      "0": 2,
      "1": 4,
      "2": 2
    }
  },
  {
    "m": 3,
    "den": 32,
    "hist": {
      "0": 12,
      "1": 8,
      "2": 12
    }
  },
  {
    "m": 4,
    "den": 128,
    "hist": {
      "0": 60,
      "1": 16,
      "2": 48,
      "4": 4
    }
  },
  {
    "m": 5,
    "den": 512,
    "hist": {
      "0": 280,
      "1": 32,
      "2": 160,
      "4": 40
    }
  },
  {
    "m": 6,
    "den": 2048,
    "hist": {
      "0": 1256,
      "1": 64,
      "2": 480,
      "4": 240,
      "8": 8
    }
  },
  {
    "m": 7,
    "den": 8192,
    "hist": {
      "0": 5488,
      "1": 128,
      "2": 1344,
      "4": 1120,
      "8": 112
    }
  },
  {
    "m": 8,
    "den": 32768,
    "hist": {
      "0": 23536,
      "1": 256,
      "2": 3584,
      "4": 4480,
      "8": 896,
      "16": 16
    }
  },
  {
    "m": 9,
    "den": 131072,
    "hist": {
      "0": 99552,
      "1": 512,
      "2": 9216,
      "4": 16128,
      "8": 5376,
      "16": 288
    }
  }
]
```

## Three archive lenses

* [Anti-involution census and centralizer pressure](https://github.com/eliottcassidy2000/math/commit/065eeb855508ecfd6d21b43fb406a07ce7754916) counts groupoid weights 1/|C_A(σ)|. The present uniform anti-*map* pair law instead has exactly n! representatives per SC class and admits non-involutions, with exponential correction.
* [Signed fixed-quota pair-selector correction](https://github.com/eliottcassidy2000/math/commit/a47e96f1de8bbe90d2878688ec43729eeb2d1c6a) separates selection and forbidden-pair compatibility rather than iid scalar averaging. In the Hamilton selector line the repeated pinned variables are exactly RL collisions.
* [Weighted fold tiles and zero-run equality](https://github.com/eliottcassidy2000/math/commit/4ff75e369d8111208db5fca19c8a3fe4f15b45f3) retains actual contracted equality constraints. Here an unpinned sign compensates one repeated constraint, giving the deterministic cap that makes the class variance transfer possible.

No claim that all SC classes have GS representatives, no unrestricted Hamilton spectrum theorem, and no inference of simple blue degree from the incidence count.
