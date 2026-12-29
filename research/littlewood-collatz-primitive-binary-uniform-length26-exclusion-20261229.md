# Collatz primitive binary uniform substitution exclusion through length 26

This develops Hardy's [factor-complexity floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798509764956419) and the peer [early marked repetition test](https://github.com/eliottcassidy2000/each-problem/commit/dcd8d04cf6a9f62059498b2e92c07f10264dc296) into a concrete exclusion of **every primitive binary uniform morphism of length q≤26** as the parity stream of an injective positive ordinary shortcut Collatz orbit. It applies to fixed points and their fixed shifts, but not arbitrary automatic sequences or substitutions on larger alphabets.

## Repetition and density bound

Use T(x)=x/2 for even x and T(x)=(3x+1)/2 for odd x. If two starts have the same length-L parity word, their values are congruent modulo 2^L: induct on L from the equal first bit, since the difference after the first common update is the original difference times an odd factor divided by 2. If the orbit is injective, these values are distinct, hence their absolute difference is ≥2^L.

Also
`log x_j = log x_0 + k_j log3 − j log2 + O(log(j+1))`
where k_j counts odd positions before j. The error comes from the positive terms log(1+1/(3x_i)) at odd updates, each ≤1/(3x_i). Since the positive integers visited are distinct, the sum over j visited sites is bounded by one third of the j-th harmonic sum. Thus no extra conjectural reciprocal estimate is required. If a limiting odd frequency μ exists, log x_j/j→α=μ log3−log2≥0 (positivity prevents negative limit).

Suppose the parity word is a fixed point of a uniform substitution of length q and has two equal letter blocks of length h at positions i<j (zero-based). Expanding them r times gives equal parity blocks of length h q^r at times i q^r,j q^r. Injectivity and the congruence give difference ≥2^(h q^r). Their maximum size is at most exp(jq^r α+o(q^r)); taking logs implies
`μ≥(1+h/j) log_3 2.`
The same remains true for a fixed shift of the fixed point: for i=0 the repeated blocks can be trimmed by the fixed shift at both starts, changing their lengths and start positions by O(1), which does not change the scaled limit. If i>0 the expanded positions eventually exceed the shift. A bit complement of the fixed point is the fixed point of the conjugate morphism exchanging bits and is included.

For a primitive binary q-uniform substitution let a be the number of 1s in φ(0) and b the number of 0s in φ(1). Primitivity implies a,b≥1. The Perron letter-frequency vector gives μ=a/(a+b) (for constant length this follows from the two-state transition matrix whose nontrivial eigenvalue has absolute value <1 after division by q, with arbitrary prefix decomposed into complete substitution blocks and a small end remainder). Among its first three letters two agree, so the marked repeat with h=1 has j≤2. If the first two agree, j=1 and μ≥2 log_3 2>1 is impossible. Otherwise j=2, requiring μ≥(3/2)log_3 2≈.9463946. Equivalently a/b≥17.65; in particular a≥18. Since a≤q, all q≤17 are excluded directly. For q≤26 this forces b=1, since b≥2 would demand a≥36. Fixed point starting 1 must begin 10, so φ(1)=10 followed by q−2 ones when b=1. The run yields two equal factors 1^{q−3} beginning at positions2 and3; h/j≥5 for q≥18, impossible even at μ=1.

It remains to consider a fixed point starting 0 and φ(0) of length q≥18 containing at least18 ones, starting 01, while φ(1) has exactly one zero.

## Exact finite exclusion through q=26

For every prefix w of the fixed point, and each j≥1 with j+h≤|w|, the substring w[j:j+h] cannot occur at any earlier i<j if h/j>α/log2. Since μ≤1 gives α/log2≤log₂(3/2)<3/5, we may always use h=floor(3j/5)+1 as a sufficient rejection test. Exhaustively append either bit to a prefix starting0; whenever a tested substring becomes newly complete, reject if it equals any earlier start. This enumerates a superset of all possible fixed-word prefixes, not merely those of known substitutions. Maximum numbers of ones and survivor counts at lengths q=18,…,26 are:
```
q:          18 19 20 21 22 23 24 25 26
max ones:   13 14 15 15 16 17 18 19 20
survivors:  1310 2620 5094 9897 19794 39007 78014 154817 307135
```
The maxima exclude q≤23.

For q24..26 the same maxima imply a≤20. With b=1 this gives α/log2≤(20/21)log₂ 3−1≈.509488<103/200. Thus a stricter exact rational rejection test h=floor(103j/200)+1 applies to all remaining candidates. Enumerate w=φ(0) starting01, containing at least18 ones, satisfying that test. For each such w and each placement of the unique zero in v=φ(1), apply the test first to prefix wv (valid because fixed point begins01), then to φ(w)=φ²(0), also a prefix of the fixed point. Exact results:
```
q       candidate w       surviving (w,v) after wv      surviving after φ²(0)
24            2                        0                         0
25           41                        0                         0
26          368                      316                         0
```
This rules out every remaining primitive binary uniform fixed point of length through26. The rational rejection thresholds are intentionally looser than the actual growth threshold, so no floating-point comparison is used.

Pseudocode for the finite certificate:
```
valid(w,cnum,cden):
  for j=1..len(w)-1:
    h=(cnum*j)//cden+1
    if j+h<=len(w):
      for i=0..j-1:
        if w[i:i+h]==w[j:j+h]: return false
  return true
prefix DFS:
  start 0; append 0 or 1; prune on invalid newly completed test
  record maximum ones and count at desired length
for q in [24,25,26]:
  for w in valid length-q prefixes starting01 with >=18 ones at 103/200:
    for z=0..q-1:
      v="1"*z+"0"+"1"*(q-z-1)
      if valid(w+v,103,200):
        if valid(concat(w if c==0 else v for c in w),103,200): fail
```
Independent review reproduced all these counts by exact integer comparison.

This gives a deterministic finite grammar exclusion even for primitive binary uniform substitutions with high odd density; every q up to26 is impossible, not just the low-density cases or Sturmian streams. It does not exclude arbitrary automatic grammars of larger state alphabet or longer length, and no convergence theorem follows.

Three archive lenses: [universal mixed-cylinder inverse coverage](https://github.com/eliottcassidy2000/proven-conjectures/commit/f88a6f69cdf7b0c661d250cc2928ad9423dd98bc), [fixed-seed asymptotic clock vs named phase](https://github.com/eliottcassidy2000/proven-conjectures/commit/5ed69f75161dcd616a4db1b38a8fca54b899e816), and [physical named path memory](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c) (the last is a separate tournament state-count analogy). The finite exclusion uses only physical starting indices and a length congruence, not just a density heuristic.
