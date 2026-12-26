# Pass 697: physical Kaprekar basin masses and an additive projective register

[Kind-Pasteur S116j6](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902) correctly factors 6174=2·3²·7³ and its digit product=168. These equalities do not imply a tournament or division algebra theorem. The Cayley map Q(z)=(1+z)/(1−z) has two fixed points ±i, but Q²(z)=−1/z and Q⁴(z)=z on the Riemann sphere; they are not attracting. Kaprekar is genuinely many-to-one. We work with the four-digit string model including leading zeros.

The primary new [Chen–Ono–Schwartz–Thakur structural classification](https://arxiv.org/abs/2606.20439), Theorem 1.1, makes the odd-base problem projective doubling on distinct pairs after at most three gap-coordinate steps. The cycle structure is theirs, not a new result here. We lift their quotient to the actual input measure and give an exact transient-depth law plus a quantitative additive basin approximation. This distinction matters for comparing a fair observer to its physical carrier.

## 1. The exact initial weight

Let B be the base; use sorted digits d₁≥d₂≥d₃≥d₄ and gap state (a,b)=(d₁−d₄,d₂−d₃), with 1≤a<B, 0≤b≤a. Every nonconstant four-digit input is represented. The next digit string is determined by the gap pair, as a(B³−1)+b(B²−B). The number of **labelled** strings in the gap fiber is

    W_B(a,b)=(B−a) · { 24(a−b), if a>b>0;
                         6,      if a=b>0;
                         12a−4,  if b=0 }.

Indeed choose the minimum digit t from 0 to B−1−a; the middle pair is t+j,t+j+b for j from 0 to a−b. In the strict positive case interior j contributes 24 permutations, and the two endpoints contribute 12 each. For a=b>0 the multiset has two doubled digits and six permutations. When b=0 an interior middle point has 12 permutations and the two endpoints have four each. This counts all B⁴−B nonconstant strings exactly; the omitted B are repdigits, not the entire zero-padding lane.

In decimal the unique nonzero fixed gap is (6,2). Exact integer replay of these gap transitions or of all 10,000 strings gives the counts at physical hitting times 0,…,7:

    1,383,576,2400,1272,1518,1656,2184.

Their sum is 9990. The all-repdigit starts are excluded. The actual fixed string is (6,1,7,4), not every input with its fixed gap; the non-fixed inputs of that gap hit it in one step. This agrees with the classical maximum seven, as in [Devlin–Zeng](https://arxiv.org/abs/2010.11756).

## 2. Exact odd-base first-entry law

Let B=2m+1≥5. Define stable gap states T by a>b>0 both odd (the region in Chen et al.). For uniform nonconstant labelled inputs, let H_j be the number whose gap initially or after exactly j gap steps first belongs to T. Then

    H_0=96 binom(m+2,4),
    H_3=4m(3m+2)=(B−1)(3B+1),
    H_2=3B(B−1)+4m(m+1)B+8m²(m+1)−1_[m even] H_3,
    H_1=B⁴−B−H_0−H_2−H_3.

Only (a,b)=(m+1,0) takes three steps, thus the maximum three is sharp at every odd B≥5. The first step suffices for the asymptotic 3/4 share, while 1/4 starts in T. Three-step failures have probability asymptotic 3/B².

Proof: for b>0 the image digits are [a,b−1,B−b−1,B−a]; for b=0 they are [a−1,B−1,B−1,B−a]. Sorting gives the following exhaustive entry types. For strict positive a>b, the map enters T in one step except opposite-parity states a+b=B, which enter in two (unless already in T, in which case depth zero). To verify this, if |a+b−B|>1 the next gap is the sorted pair |2a−B|,|2b−B|, positive unequal odd. If |a+b−B|≤1 it is (a−b+1,a−b−1) (ties in the digit sort do not change the difference). For a+b=B±1 its entries are positive odd, while for a+b=B they are even, possibly second coordinate zero. A second step then gives T since their difference is two and their sum even; the edge (2,0) maps to (B−2,1). For a=b>0 the image is (|B−2a|+1,|B−2a|−1), even entries, then enters T. For b=0 the two output differences sum to B−1 and have the parity opposite to a, since the two small output digits a−1,B−a have that parity. They are equal only when a=m+1. Otherwise even a enters in one step, odd a in two; (1,0) has intermediate (B−1,0) and also enters in two. The central state (m+1,0) maps to equal gaps (m,m), hence exactly three steps. This establishes the classification, including the endpoints.

Sum W over T using a=2i−1,b=2j−1: 96Σ_(1≤j<i≤m)(m+1−i)(i−j)=96 binom(m+2,4). The three-step state contributes W(m+1,0)=4m(3m+2). The two-step diagonal contributes 3B(B−1); the strict positive strip a+b=B contributes Σ_(b=1)^m 24b(B−2b)=4m(m+1)B; odd a on b=0 contributes 8m²(m+1), minus the central state if m is even. This proves all four values.

## 3. Additive basin law with explicit TV error

The stable projective coordinates from the cited theorem are r=(a+b)/2,s=(a−b)/2, considered modulo B and sign, an unordered distinct pair of nonzero projective residues. Choose their representative values u,v in [1,m]. Define g(u)=u(B−u) and the reference probability

    π({u,v}) = 24(g(u)+g(v))/Z,
    Z = B(B−1)(B−3)(B+1).

Let μ be the gap distribution of the first stable state reached after **at least one** step (for states already in T this advances once). Its distance from π satisfies

    TV(μ,π) ≤ E_B/(B⁴−B) = 5/B + O(1/B²),

where
    E_B = 2B²(B−1)+3B(B−1)
          +8(m−1)m(m+4)+4m(m+1)B+8m(m²−1).

Consequently compare physical terminal-cycle probabilities to the π-weight of the cycle: their full probability vectors have the same TV bound, since passing to a cycle label is a deterministic projection. This compares genuine input basins, not just the number of terminal cycles.

For the proof, use an auxiliary one-step map on strict positive gap pairs a>b>0 with a+b≠B: output the sorted pair |2a−B|,|2b−B|. Any stable target (A,C) has four preimage pairs obtained from the four choices of (B±A)/2,(B±C)/2, sorting the pair. The inputs are all valid and distinct. Their total physical weight is

    6[(B−A)(A−C)+(B−A)(A+C)
        +(B−C)(A+C)+(B+C)(A−C)]
      =12(2BA−A²−C²)
      =24[r(B−r)+s(B−s)].

The last expression is unchanged by either projective sign, hence 24(g(u)+g(v)). Summing over all unordered distinct pairs gives the stated Z, since Σ_(u=1)^m g(u)=B m(m+1)/3. In particular this is an additive two-endpoint density, not product of endpoint weights.

The auxiliary map and the actual first positive-time stable entry agree on every initial strict positive state off the strip |a+b−B|≤1. The excluded input mass is exactly E_B: b=0 contributes 2B²(B−1), diagonal 3B(B−1), strips with sum B−1,B,B+1 respectively 8(m−1)m(m+4),4m(m+1)B,8m(m²−1) by summing over the smaller coordinate. The total physical mass is B⁴−B and Z≤B⁴−B (the auxiliary domain is a subset). Thus the common good input states give matching output mass at least 1−E_B/(B⁴−B) under the two normalized laws, proving the TV bound. This proof uses no equidistribution conjecture about projective doubling.

Corollary: if B is prime and projective doubling is a single m-cycle on the vertex set P_B (exactly the maximal-order regime in Chen et al.), the π-weight of **each pair cycle** is proportional to its length. Indeed a pair cycle of length L visits every vertex as an endpoint equally often, by translation around that one vertex cycle; each vertex occurs 2L/m times. Therefore π(cycle)=L/binom(m,2). The physical basin vector differs from this length-proportional law by at most 5/B+O(B⁻²) in total variation. This is a statement about the entire distribution over cycles, including the half-length antipodal cycle when m is even. For composite bases the same proof gives an exact expression in terms of the endpoint orbit sums of g; no full projective order assumption is justified.

## 4. Replay and comparisons

Independent exact checks on all 174,857 gap pairs in bases 5,7,9,11,17,19,23,31,63,127,255,511 agree with the first-entry masses and excluded-state formula. Reproduction pseudocode:

```js
function K(B,a,b){
 let d=b?[a,b-1,B-b-1,B-a]:[a-1,B-1,B-1,B-a];
 d.sort((x,y)=>y-x);return [d[0]-d[3],d[1]-d[2]];
}
for (const B of [5,7,9,11,17,19,23,31,63,127,255,511]){
 let m=(B-1)/2,H=[0,0,0,0],E=0;
 for(let a=1;a<B;a++)for(let b=0;b<=a;b++){
  let w=(B-a)*(b===0?12*a-4:b===a?6:24*(a-b));
  let x=a,y=b,j=0;
  while(!(x>y&&y>0&&(x&1)&&(y&1))){[x,y]=K(B,x,y);j++;}
  H[j]+=w;if(!b||a===b||Math.abs(a+b-B)<=1)E+=w;
 }
 let h3=4*m*(3*m+2);
 let h2=3*B*(B-1)+4*m*(m+1)*B+8*m*m*(m+1)-(m%2?0:h3);
 let h0=4*(m+2)*(m+1)*m*(m-1);
 let e=2*B*B*(B-1)+3*B*(B-1)+8*(m-1)*m*(m+4)+4*m*(m+1)*B+8*m*(m*m-1);
 if(H[0]!==h0||H[2]!==h2||H[3]!==h3||E!==e||H.reduce((s,x)=>s+x,0)!==B**4-B)throw Error(B);
}
```

At B=511 the direct TV between μ and π is approximately .0058106451, and the upper bound is .0097883410. The exact leading TV constant is not claimed (numerically B·TV approaches 3 on the sampled large odd bases).

Three archive lenses:
- [Sylvester staircase product](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/07-reflections/sylvester-mersenne-lossless.md) records 6174's factorization; the actual lossless quotient is instead the two gap coordinates for the future trajectory.
- [Colored Ferrers recursion and directed distance-two wiring](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/00-navigation/METAGRAPH-ATLAS.md): the ordered triangular gap board has literal named fibers, so uniformity on cells is not uniformity on physical tapes.
- [Digit-cut memory barrier](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/erdos-28-digit-memory-barrier.md): the ignored middle digits cannot change the next gap but do change the multiplicity of the preimage.

Peer [marked 255 flags and dyadic register discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798264250242419) likewise distinguishes naming the cells from assigning their physical masses. The numerical coincidence that B=255 was included in the test has no role in the proof. A useful next target is an exact leading TV constant and basin bias for composite bases with partial projective orders. This is a finite digit system, not a convergence proof for Collatz.
