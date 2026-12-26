# Why the Fibonacci-minus-one tournament echo stops at five; two group structures behind twelve

Transfer 835/5413, index 571, [Opus S90db](https://github.com/eliottcassidy2000/math/commit/408456383a7a2afdbae658678ad00ea044aa4a23). The commit contains only session-state metadata; its subject is the source of the question, not a recoverable archived proof. It names the numerical echo 12 = φ(42) = F_7−1 = number of dodecahedral faces. We turn two parts of this echo into exact structural statements.

## All-order cutoff for A000568 + 1
Let A_n count unlabeled tournaments on n vertices. For n≥3,
**A_n+1 is Fibonacci if and only if n=3,4,5**, giving respectively F_4=3,F_5=5,F_7=13. If n=1,2 are admitted, both also give F_3=2.

### Binary height register
For n≥3, v₂(A_n)≥floor(n/2). Here is a self-contained weaker bound than the exact valuation in the archive, sufficient for this proof. By Burnside a permutation fixing a tournament cannot have even order (an order-two power swaps two vertices, reversing their arc). Thus only odd cycle-length partitions λ contribute. For λ=(l₁,...,l_c), multiplicities m_l, let
`O(λ)=∑_i(l_i−1)/2+∑_{i<j}gcd(l_i,l_j), z_λ=∏_l l^m_l m_l!`.
Every unordered edge orbit consistently orients because all cycle lengths are odd. Hence A_n=∑_λ 2^O/z_λ. Since O≥(n−c)/2+binom(c,2) and v₂(z_λ)≤c−1, each term has dyadic valuation at least (n+c²−4c+2)/2 for c≥3. For c=3 this is (n−1)/2 and for c≥4 it is ≥n/2. For c=1 it is exactly (n−1)/2 directly; for c=2, the denominator is odd unless the two lengths agree, and if equal they are ≥3 for n≥3, so the gcd contribution more than pays for the single factorial factor 2. This proves the bound for the sum in the 2-adic rationals.

### Exact shifted Fibonacci residue register
Write Q=[[1,1],[1,0]]. Q^6=I+4B, where B=[[3,2],[2,1]]≡I mod2. For j₀ in {-1,1,2} use the integer negative power when necessary; each has F_{j₀}=1. For t≥1,
`(I+4B)^t ≡ I+4tB mod 2^(v₂(t)+3)`.
Indeed v₂(binomial(t,k))≥v₂(t)−v₂(k), and 2k−v₂(k)≥3 for k≥2; the first-order bit is unchanged since B≡I mod2. Multiplying by Q^{j₀} shows
`v₂(F_{j₀+6t}−1)=2+v₂(t)`.
The remaining residues modulo 6 are j=0,3, where F_j is even, and j=4, where F_j≡3 mod4. For t=0 and F_{j₀}=1 the valuation is infinite. Thus for every a≥2,
`F_j≡1 mod 2^a iff j≡1,2,−1 mod 3·2^(a−1)`.
The smallest j≥3 in those classes is 3·2^(a−1)−1. This is a rigid shifted-value law rather than just a Fibonacci period test.

### Compare growth without Stirling
If A_n+1=F_j, n≥4, j≥3 and a=floor(n/2), then j≥J_n=3·2^(a−1)−1. Yet A_n≤2^binom(n,2). For n=14,15, J_n=191 and
`F_191=3691087032412706639440686994833808526209 > 2^105+1`.
For n→n+2, J_{n+2}=2J_n+1, and F_{2J+1}=F_J²+F_{J+1}²≥F_J², whereas 2 binom(n,2)≥binom(n+2,2) for n≥6. Induction rules out every n≥14. Finite exact Burnside rows for n=3,...,13 complete the claim. n=13 is a close enough range that importing the source's pattern would have been unsafe.

Finite data (n,A_n,first j with F_j≥A_n+1,F_j,equality,odd partitions):
```
[
 [
  1,
  "1",
  3,
  "2",
  true,
  1
 ],
 [
  2,
  "1",
  3,
  "2",
  true,
  1
 ],
 [
  3,
  "2",
  4,
  "3",
  true,
  2
 ],
 [
  4,
  "4",
  5,
  "5",
  true,
  2
 ],
 [
  5,
  "12",
  7,
  "13",
  true,
  3
 ],
 [
  6,
  "56",
  11,
  "89",
  false,
  4
 ],
 [
  7,
  "456",
  15,
  "610",
  false,
  5
 ],
 [
  8,
  "6880",
  21,
  "10946",
  false,
  6
 ],
 [
  9,
  "191536",
  27,
  "196418",
  false,
  8
 ],
 [
  10,
  "9733056",
  36,
  "14930352",
  false,
  10
 ],
 [
  11,
  "903753248",
  45,
  "1134903170",
  false,
  12
 ],
 [
  12,
  "154108311168",
  56,
  "225851433717",
  false,
  15
 ],
 [
  13,
  "48542114686912",
  68,
  "72723460248141",
  false,
  18
 ],
 [
  14,
  "28401423719122304",
  81,
  "37889062373143906",
  false,
  22
 ],
 [
  15,
  "31021002160355166848",
  95,
  "31940434634990099905",
  false,
  27
 ]
]
```
The entire set of matching residue indices was also checked over one period for a=2,...,18: 786426 residue positions, no extra ones. The use of fast dyadic lifting avoids any large-n enumeration. More generally for positive integers B with v₂(B)≥a≥2, the smallest possible nonzero Fibonacci-minus-one B is F_{3·2^(a−1)−1}−1; increasing valuation imposes a doubly exponential lower scale on B.

## The twelve-unit echo is a real twist of a common four-by-three register
Elementary inverse totient calculation gives φ(N)=12 exactly on {13,21,26,28,36,42}. Every prime divisor q must have q−1|12, so q∈{2,3,5,7,13}. The 5 branch is impossible: exponent one uses factor 4, leaving multiplier 3, which cannot arise from remaining prime-power factors apart from a nonexistent odd totient >1; higher powers require factor 5. The 13 branch uses φ=12 with optional factor 2, giving 13,26. The 7 branch uses φ=6 and needs extra factor 2, yielding 21,42,28. Without those large primes only 2^a3^b remains, requiring b=2,a=2 (36). For these six integers the unit groups are C12 (13,26) or C2×C6≅V4×C3 (21,28,36,42), by CRT and cyclicity of units modulo odd prime powers.

There is a literal relation to the twelve faces of the dodecahedron (dual icosahedron vertices): rotations are A5, and a tetrahedral A4 subgroup acts regularly on the 12 vertices. Indeed each vertex stabilizer in A5 has order 5, so its intersection with A4 is trivial. Consequently the vertex labels can be identified with A4 after marking a basepoint. A4≅V4⋊C3: the 3-cycle cyclically permutes the three nonidentity elements of its normal Klein four group, unlike the direct product U(42)=V4×C3. These are exactly the two possibilities for a group with normal V4 and quotient C3: Cauchy supplies the splitting subgroup C3 and an action homomorphism C3→Aut(V4)=S3 is either trivial or one of the conjugate embeddings.

Both group structures partition their regular 12-point set into three four-site cosets. They both have three involutions, but their transported nonzero Klein labels behave differently. The unit group has 2 elements of order 3 and 6 of order 6; the tetrahedral group has 8 of order 3 and none of order 6. This gives an exact flat versus cyclically twisted model of a shared 3×4 register, not an asserted group isomorphism to the icosahedral symmetry. The eight self-converse and four paired tournament classes at n=5 are just additional 8+4 counts unless a compatible action on them is constructed.

### Automorphism iteration reads that twist
Aut(V4×C3)≅S3×C2 (size12), since the Sylow components are characteristic. Aut(S3×C2)≅S3×C2 again: any automorphism fixes the central C2, induces an automorphism of S3 on the quotient, and can additionally shear by the unique nontrivial homomorphism S3→C2 (sign). Conversely every such choice gives an automorphism. Aut(S3)=S3 by the permutation action on its three transpositions; composition does not twist the shear because sign is invariant. Thus U(42) reaches an abstract fixed isomorphism type at the first step.

Aut(A4)=S4 (size24). Restriction to characteristic V4 has at most six possibilities; for each, the direction of the C3 quotient action is fixed by compatibility with the faithful C3 action, and the generator has at most four possible lifts. Conjugation by S4 already provides 24 distinct automorphisms (the centralizer of A4 is trivial), so equality. Aut(S4)=S4: the six transpositions have conjugacy-class size 6 unlike double transpositions (3), so an automorphism preserves them. Among pairwise noncommuting triples of transpositions, identify the four stars as those generating S4 rather than S3 (triangles). These stars determine every transposition by two-star intersection and all automorphisms are inner. Thus the cyclically twisted 12-point register reaches a different fixed abstract type, at size24.

This is about iteration of ordinary finite groups up to isomorphism, not a claim about injectivity of canonical inner maps on center-containing groups, nor an encoding of arbitrary halting behavior. It concretely relates φ(42), the tetrahedral geometry, and the automorphism-tower problem via the same small split extension. The Fibonacci cutoff is independent of the group construction.

## Archive lenses
* [A000568 verified frontier](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/hardy_a000568_verified_frontier_20261211.md): the valuation channel is stronger than low-order coincidence.
* [Supersingular twelve-cluster](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/supersingular_meta_s116n.out): genuine icosahedral orbit-size input; does not identify the modular-form or supersingular objects with this finite group.
* [Numbers as cluster sizes](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/07-reflections/numbers-as-cluster-sizes.md): an equal count is a candidate carrier, while its transport is the actual comparison.
* The [peer's four-state triangle bridge recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798310536880489) separates the special recurrence grammar from all tournaments. Here the exact valuation separates the unrestricted class count from a true Fibonacci recurrence.

No new claim about prime counts, about the existence of a 57-degree Moore graph, or about the universality of the automorphism tower is made.
