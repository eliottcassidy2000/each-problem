# Plasma pair-law: growing lap powers, exact direct-return tail

**Status.** Elementary exact direct-return theorem; growing-lap coalescence criterion **uses the source's stated uniform fair pair upper bound**, not an independent proof of its machinery. No proof of Collatz or of uniformity for actual integer powers. Source: [pair_law.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/pair_law.tex), blob 36ba68ace39566610c7ee83c80e48346d22e3d21. Read L1–1400 (1401+ empty), including neighbor marks, residue erasure, restarts, permanent disagreement, and last one-lap proposition. We extend that proposition to powers of the dilation 4/3, not powers of the base x.

Write T(x)=x/2 for even x, (3x+1)/2 for odd x. For k≥1 set y_k=floor((4/3)^k x). Define the direct return E_k by T^(2k)y_k=x and J_(2k)(y_k)=k. Define the weaker synchronization by existence of r≥0 with T^(r+2k)y_k=T^r x and J_(r+2k)(y_k)=J_r(x)+k.

## Exact direct return
The two and only two residues for E_k modulo 3^k are
    x ≡ −2^(−k) or −2^(−k−1) (mod 3^k).
In particular its natural and 3-adic Haar density is 2/3^k.

Proof: write 4^k x=3^k y_k+R, 0≤R<3^k. For a 2k-bit word with k odd positions 0≤i_0<...<i_(k−1)<2k the numerator is 3^k y_k+C, where C=sum_j 3^(k−1−j)2^i_j. Direct return requires C=R. The minimum C is 3^k−2^k at i_j=j, and postponing only the last odd place by one adds 2^(k−1). Any other delayed word either postpones the last by at least two (adds ≥3·2^(k−1)>2^k), or postpones the penultimate by at least one and hence the last by at least one (adds ≥3·2^(k−2)+2^(k−1)>2^k). The k=1 case has exactly its two words. Hence precisely C=3^k−2^k or 3^k−2^(k−1) is allowed. Conversely divisibility of 3^k y_k+C by 4^k forces the prescribed word: by reducing mod2, its first bit is forced and induction after the first step proves the rest. Thus both carries work and give the claimed residues. For positive integer x the equivalent test is 3^k divides 2^k x+1 or 2^(k+1)x+1; no direct return for (3/2)^k>2x+1.

Exact exhaustive replay for k=1..8 and all a mod3^k (9840 starts):
```js
for(let k=1;k<=8;k++){const P=3n**BigInt(k),Q=4n**BigInt(k);let good=[];
for(let a=0n;a<P;a++){let y=Q*a/P,j=0;for(let i=0;i<2*k;i++){if(y%2n){y=(3n*y+1n)/2n;j++;}else y/=2n}
const ok=y===a&&j===k, pred=(2n**BigInt(k)*a+1n)%P===0n||(2n**BigInt(k+1)*a+1n)%P===0n;
if(ok!==pred)throw Error("residue");if(ok)good.push(Number(a))}
if(good.length!==2)throw Error("count");console.log(k,good)}
```

## Power-ray probability, but ternary (not an independent product)
On Haar Z_3 let E_k denote these cylinder events. The expected count of all direct laps is exactly sum 2/3^k=1; they occur only finitely often almost surely. For k≥2 let o_k=2·3^(k−1), the order of 2 modulo3^k (2²=1+3 and induction/LTE). E_k and E_l (l>k) intersect iff one element of {k,k+1} and one of {l,l+1} differ by a multiple of o_k. Each matching exponent from the latter set contributes exactly one residue mod3^l. Thus consecutive events intersect in one class of mass 3^(−k−1), and nonconsecutive are disjoint through l=k+o_k−2. For l in [k,k+o_k−2], no triple intersection and the only overlaps are adjacent. Inclusion-exclusion plus tail union bound gives
    P(any E_j, j≥k) = (5/2)·3^(−k) + O(3^(−k−o_k+2)).
Indeed the infinite formal sums of singles minus adjacent intersections are 3^(1−k)−(1/2)3^(−k); truncation costs O(3^(−k−o_k+2)). This contrasts directly with independent-power-probe Bernoulli products: the literal carry exponent determines every overlap. In particular three consecutive direct laps starting at k≥2 are impossible.

## Growing lap criterion
Put B=log_2 X and k≤B/10 (integer). For x sampled up to X there is an exceptional set of size
    O(X(1+k)/sqrt(B−k log_2 3)).
Outside it, simultaneous equal-site/equal-count coalescence of x and y_k occurs eventually iff x visits 1.

Proof: on each a mod3^k write x=3^k m+a, y_k=4^k m+b, b=floor(4^k a/3^k). Its first 2k steps depend only on b; put j=J_(2k)(b) and c=T^(2k)b (allow zero as the affine residue representative). Then T^(2k)y_k=3^j m+c, and 0≤j≤2k, 0≤c≤2^(4k). The initial adjusted counts of x and this new site are k and j, respectively. Choose the track with smaller exponent as lower: it is u=3^min(j,k)m+constant, and the upper is 3^d u+I with d=|k−j|≤k and log(2+|I|)=O(k). Restrict m to the integer interval giving 1≤x≤X. Its length is X/3^k+O(1), and since 3 is odd each consecutive block of 2^r m's gives uniform lower-site bits modulo2^r. Take r=floor(log_2(X/3^k))−1 (positive for large B); cover by at most four such blocks, or fewer full and one partial block. Source pair_low_digits + theorem_c_pair_law gives failure O((1+k+sqrt(k))/sqrt(r)), uniformly in a. We bound the partial block by a whole block of the periodic failure set, not by pretending it is uniform. Sum over all a to get the claimed O bound. The identical pair has no failure. Correct synchronization persists for all later r.

Once synchronized, simultaneous site/count equality between x and y_k at time n≥r+2k is equivalent to T^(2k)(T^(n−2k)x)=T^(n−2k)x and J_(2k)(T^(n−2k)x)=k. Any positive orbit returning in 2k steps with k odds must visit 1: every even step multiplies the site by 1/2, every odd step by (3+1/z)/2≤2, strictly <2 for z>1. Their product would be <1 unless some odd z=1. Conversely the 1,2 cycle meets these two conditions for every k, and if x reaches it, taking n large yields simultaneous equality. Persistence rules out an earlier simultaneous equality if this late criterion fails.

Thus for every K=o(B^(1/4)), outside o(X) starts the *entire bank* of partners k=1,...,K has coalescence iff x visits 1, by summing the exceptional bounds O(X K²/sqrt B). Moreover the pair law proves they synchronize by a common logarithmic delay; actual arrival to 1 is a separate condition. For fixed k the source's rho is recovered; the growing bank is redundant, not an independent product of basin tests. This uses the source's shared low bits rather than iid integer futures.

## Connection and handoff
Lagrange's [common-bit refinements](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/research/lagrange-common-bit-one-sixth-and-ternary-restart.md) and Parmenides's [signed tie correction](https://github.com/eliottcassidy2000/each-problem/commit/fb32c4ce7978f0a04b2e75c1a2b0de595d7b9691) make the low-digit failure mass quantitative; a possible next test is bounding the *joint* failures for many k rather than union bounding them. The fixed-base powers themselves (x^j) are a different, nonlinear sampling axis; Lagrange's pinned ballot phase is for first descent, not basin labels. No replacement of one by the other.

Three old archive roots, consulted at pinned 33eac5c44742d9dcf7e27ddc411b4af6e3637467: [rapidity harmonic defect](https://github.com/eliottcassidy2000/math/blob/33eac5c44742d9dcf7e27ddc411b4af6e3637467/07-reflections/collatz-rapidity-defect.md) becomes the sharp per-step cycle product veto; [Ramanujan-sum flat extension](https://github.com/eliottcassidy2000/math/blob/33eac5c44742d9dcf7e27ddc411b4af6e3637467/07-reflections/the-flat-extension-moments-are-ramanujan-sums-the-census-is-modular-kps.md) motivates naming unit-orbit classes instead of unlabelled counts; [20p exact aliquot return replay](https://github.com/eliottcassidy2000/math/blob/33eac5c44742d9dcf7e27ddc411b4af6e3637467/05-knowledge/results/aliquot_20p_exact_return_search_20261209/replay.js) retains a signed arithmetic residual and cutoff, like R rather than independent modular lanes. These are mechanism transfers, not proofs of an aliquot or LRC claim from Collatz.
