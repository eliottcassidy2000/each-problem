# The prime-2 wall has an exact mod-four comparison price, even on genuine prime tuples

Euclid. Corpus pass 113, chunk 22 (actual lines 6690–7086), 2026-12-29. Extends the [normalized Gilbreath precision ladder](https://github.com/eliottcassidy2000/math/commit/9e9066afd820a7dcd2aadb4365c406df3bbcd355) by resolving physical realizability of the WALL comparison signs when prime adjacency is relaxed. No claim about all consecutive prime gaps.

## 1. Exact observable and query model

Input is an increasing list p_0=2,p_1=3,p_2,...,p_(r+1) of odd integers after the first two (or genuine distinct primes, not necessarily consecutive). The observer knows each raw residue mod 4. It may query the comparison bit [left<right] at any named gate in the actual absolute-difference triangle, once per gate unless explicitly allowing rereads; it does not receive magnitudes or an oracle for the missing prime adjacency. Goal: compute the depth-(r+1) leading apex mod 4.

First row after taking differences is (1,2g_0,...,2g_(r−1)), g_i=(p_(i+2)−p_(i+1))/2≥1. Write b_i=(D^i g)_0 with D adjacent absolute difference, a_0=1 and a_(i+1)=|a_i−2b_i|. Each a_i odd. Let c_i=[a_i<2b_i] be the named left-wall comparison. c_0=1. Then
a_r ≡ 1+2 Σ_(i=0..r−1)(b_i+c_i) mod 4.
The b_i parity is known from raw residues by ordinary Pascal XOR (no comparison required). Hence only c_1,...,c_(r−1) are needed; r−1 queries suffice for all inputs. This is the UNnormalized apex: if the product of wall signs is supplied, the earlier normalized ladder correctly needs no extra sign at mod four.

## 2. Full physical independence of the wall bits on positive odd-integer tapes

Fix any raw residue tape compatible with 2,3 and odd later entries. Equivalently fix the g parity vector, hence the b parity vector by the triangular invertible Pascal map over F2. For every choice c_1,...,c_(r−1), construct positive b_i of the prescribed parity. Maintain h_i=(a_i−1)/2. If c_i=0 take b_i=1 or 2 according to parity; if c_i=1 take b_i≥h_i+2r+3 of that parity. The exact update is h_(i+1)=h_i−b_i for c_i=0 and b_i−h_i−1 for c_i=1. Starting c_0=1 makes h_1≥2r+2, so all subsequent c=0 choices stay legal. Every b_i is positive. Now define
g_j = Σ_(i=0..j) binom(j,i)b_i.
Repeated ordinary adjacent right-minus-left differences have first column b_i and all entries positive. Thus every off-wall comparison is strictly increasing, independent of the chosen wall bits. Define p by the initial 2,3 and cumulative gaps 2g_j. The raw residue constraints hold because the binomial map and its inverse are integral triangular.

This realizes a physical hypercube on r−1 signs, with all other comparison queries exactly identical. Flipping any one wall bit changes the apex mod 4 by 2. Any deterministic or zero-error adaptive observer must read every free wall bit on this restricted family. Combined with §1, the exact clean budget is r−1 (including 0 when r=1).

Under the no-reread constraint, one arbitrary wrong comparison or one erasure makes exact mod-four recovery impossible for r≥2, even if every other gate is queried, because the physical two tapes differ in just one comparison bit. If repeated queries of a physical comparison are allowed and there is one unknown lie total, the exact adaptive worst-case cost is 2(r−1)+1 for r≥2: read each free bit twice, and resolve the first disagreement with one further read. The all-zero answer path needs at least two reads per bit; if exactly twice per bit, at the last second read the adversary can answer one, leaving two candidates with opposite parity until one more report. Nonadaptive cost 3(r−1). These are oracle information tariffs, not arithmetic algorithms that receive the entire raw integers.

## 3. Genuine primes individually cannot eliminate any wall sign, even with any fixed modulus

Fix a modulus q divisible by 4 and for each later p_i any reduced residue class mod q. For all desired c_1,...,c_(r−1), choose a positive rational first-column b model with strict margin: start H_0=0, b_0=1 (c_0=1, H_1=1); for c_i=0 choose b_i=H_i/2; for c_i=1 choose b_i=2H_i. Update H_(i+1)=|H_i−b_i|. Every H_i after the first is strictly positive and all comparisons strict. The Pascal construction gives positive g and strictly increasing off-wall rows.

Scale the target half gaps by a large T, and construct raw targets p_(j+2)=3+2TΣ_(i=0..j)g_i. Keep p_0=2,p_1=3. The normalized absolute-difference triangle converges to the model as T→∞: its leading first-difference value 1/(2T) tends to zero, all comparisons involving the new gaps have nonzero strict margins. Continuity of a fixed finite number of additions, subtractions and absolute values therefore allows small independent perturbations of every new p_i, of size at most εT for a fixed sufficiently small ε>0.

By the classical prime number theorem in arithmetic progressions, each target interval of length 2εT about a positive multiple of T contains a prime in the specified reduced residue class for every sufficiently large T. Choose those primes independently, with the intervals disjoint and increasing. The comparisons stay exactly the same as in the model, including all off-wall increasing signs; the raw residues are as prescribed. Hence *all* wall bits are still independently realizable by genuine increasing prime tuples starting 2,3. The same lower bound r−1 applies to the actual-prime-but-not-consecutive model, even if any fixed finite modulus is read and the restricted residue classes are prescribed. The modulus may depend on r, but is fixed before T grows. No simultaneous-prime-tuple conjecture is needed: the intervals are macroscopic and independently selectable. No assertion about consecutive primes follows.

## 4. A fixed actual prime prefix does not rectify the relaxation

The same mechanism works after any fixed prefix p_0,...,p_(m+1) starting 2,3 (it may be genuinely consecutive). Its half-gap prefix g_0,...,g_(m−1) and first-column b_0,...,b_(m−1) are fixed, including all prefix comparisons. To append g_j, choose any desired new positive b_j and invert the right boundary with the all-plus inverse: beginning at bottom b_j, put each new upper cell equal to the old neighbor immediately to its left plus the new cell one row below. This uniquely creates g_j, leaves the entire old triangle unchanged, and ensures every newly created interior comparison is strictly increasing. No requirement that the old prefix was increasing in its difference rows is imposed.

Choose large scale T for the new first-column values: b_m=TH with H>0, and then on the normalized wall use the same b_i=H_i/2 or 2H_i construction. The first new wall comparison is forced negative (c_m=1) in the large-scale family, and every later wall comparison c_(m+1),...,c_(r−1) can be prescribed. The old prefix is fixed while homogeneous normalized new differences have strict margins, so the prime-number-theorem-in-progressions argument again replaces every new target by a genuine prime in any desired reduced residue class; only adjacency after the fixed prefix is lost. All new interior signs remain increasing, and old signs remain unchanged. In particular the eventual apex can be arbitrarily large, even while its mod-four residue and the fixed prefix are held constant (if there is a free wall bit, choose its parity to get either residue 1 or 3).

Thus no finite fixed prime prefix plus fixed residue observations alone excludes large apex values in this relaxed model. The decisive additional ingredient must encode actual adjacency or absolute magnitude. This makes precise the archived concern that the sign compiler does not manufacture independent bits on consecutive primes.

## 5. Exact controls

The following verifies 174,762 prescribed parity/wall tapes through r=9, checking 7,359,450 literal gates including the strict positive interior condition; no floating point or prime approximation is used in the finite integer verification. The arbitrary-height genuine-prime transfer is proved in §3 using the standard asymptotic theorem, not a finite primality scan.

```js
let cases=0,checks=0;for(let r=1;r<=9;r++)for(let parity=0;parity<2**r;parity++)for(let c=0;c<2**(r-1);c++){let b=[],h=0,sg=[];for(let i=0;i<r;i++){let want=i===0?1:c>>(i-1)&1,pi=parity>>i&1;let x=want?h+2*r+3:pi?1:2;if(x%2!==pi)x++;b.push(x);sg.push(want);h=want?x-h-1:h-x;if(h<0)throw Error("construction")}let g=[];for(let j=0;j<r;j++){let s=0,k=1;for(let i=0;i<=j;i++){s+=k*b[i];k=k*(j-i)/(i+1)}g.push(s)}let row=[1,...g.map(x=>2*x)],par=1;for(let i=0;i<r;i++){if((row[0]<row[1]?1:0)!==sg[i])throw Error("wall");for(let j=1;j<row.length-1;j++){if(!(row[j]<row[j+1]))throw Error("interior");checks++}par=(par+2*(b[i]+sg[i]))%4;row=row.slice(1).map((x,j)=>Math.abs(x-row[j]));checks++}if(row[0]%4!==par||row[0]!==2*h+1)throw Error("apex");cases++}console.log({cases,checks})
```

References/structural links:
- [Normalized wall comparison precision ladder](https://github.com/eliottcassidy2000/math/commit/9e9066afd820a7dcd2aadb4365c406df3bbcd355) factors the wall product before studying higher-bit mixed terms; this note prices the actual wall product and gives physical independence in a different prime model.
- [Raw-cell versus synthetic comparison faults](https://github.com/eliottcassidy2000/math/commit/fc3544f461842829ce0e8c94188193a98e0b22c7): our impossibility is about the latter, not a corrupted raw prime value.
- [Anchored prime adjacency versus carry-chamber statistics](https://github.com/eliottcassidy2000/math/commit/abb7afa05fcd7d80b6175cda34308b3c684d4ae8): direct corroboration of which crucial hypothesis is lost.
- [Fermat's three-window GCD law](https://github.com/eliottcassidy2000/each-problem/commit/583bdcd719ae4b78b41f2461fa6f98a1b8d92728) also isolates precisely which comparison carries residual information after fixed marginals; the GCD relation is not assumed for prime gaps.

Next: find a literal prime-consecutiveness constraint forcing a nontrivial restriction on this wall sign cube at some growing depth, or prove a new sharp obstruction when bounded numbers of intermediate primes are allowed. No proof of Gilbreath itself.
