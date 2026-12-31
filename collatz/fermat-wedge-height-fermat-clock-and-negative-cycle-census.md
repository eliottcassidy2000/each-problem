# Signed Collatz: two physical wedge marks, exact Fermat-clock loss, and a bounded negative-cycle certificate

December 31, 2026. The three known cycles of the 3x−1 map on positive odd magnitudes have least elements 1,5,17, as summarized in [Lagarias's survey of the signed problem](https://www.cecm.sfu.ca/organics/papers/lagarias/paper/html/node8-an.shtml). Completeness remains open. These results extend the actual [signed three-band seam](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/collatz-signed-modular-table-wedge-carry-law.md), the [marked descent packet](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/collatz-marked-wedge-petersen-holonomy-and-first-crossing.md), and the archived [Fermat return observer](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/fermat_signed_collatz_triangle_probe_20261202/RETURNS.md). All scope limitations are explicit.

## 1. The 7/8–1/8 seam's boundary can carry an exact integer height

Set m=4n−1, compare the signed tables at m,m+2 on the actual centered wedge 1≤x≤y≤(m−1)/2. Define D(x,y)=floor(xy/m)−floor(xy/(m+2)); it is 0 or 1 here. The bulk limiting proportion of 1's is 1/8 (source above). It is **not** an orbit probability.

**Result.** Two marked boundary positions, rather than the unmarked fraction of wrap cells, recover n exactly for every n≥3. In row y=(m−1)/2,
- every even x has D=0;
- odd x has D=1 if and only if 3x>m+2.
In the next row Y=(m−3)/2, on odd x≤Y,
- D=1 if and only if (m+2)/5<x≤m/3;
and on even x≤Y, D=1 iff 5x>2(m+2).

Proof by writing x=2u or 2u+1. On the first row, even x has quotient u−1 and remainder m−u, and r−2q>0; odd x has q=u and remainder (m−x)/2, so r−2q<0 exactly at the stated threshold. On the next row, even x has q=u−1,r=m−3u, yielding 5u>m+2. For odd x, if 3x≤m then q=u,r=(m−3x)/2, giving 5x>m+2; otherwise q=u−1,r=(3m−3x)/2, and one-wrap would require 5x>3m+6, impossible in the wedge. This proves the full finite row law.

Let a(n) be the FIRST odd wrapped position in the first row, and b(n) the LAST odd wrapped position in the second row. They exist for n≥3: the first threshold is below the last odd site, and the second interval contains its largest odd integer ≤m/3 (check n=3,4 directly; for larger m the interval has length ≥2). Then a is the smallest odd integer > (4n+1)/3, and b the largest odd integer ≤(4n−1)/3. For n=3h,3h+1,3h+2 respectively,
 (a,b)=(4h+1,4h−1), (4h+3,4h+1), (4h+5,4h+1).
Thus (a,b) is strictly lexicographically increasing, including the transition 3h+2→3h+3: a ties but b increases by 2. There is no ambiguity. The two small n cases are separate fixed checks.

This gives an actual exact order observer on signed magnitudes using only two marked positions in two physical rows. A marked return is strictly descending iff its new (a,b) is lexicographically smaller (with the tiny cases handled). A cyclic sequence cannot have all strictly decreasing marker pairs. This is a constructive *certificate read*, not a proof that every orbit has such a certified return. It retains an unbounded integer address, and forgetting it back to the 1/8 aggregate discards precisely the needed height order. Exact enumeration n=1..1200, both rows, 2,878,800 checks; all predicted wraps and decoder transitions agree.

## 2. The four nontrivial known Fermat clocks have exactly 20 bits of return-exponent information

Write an odd-accelerated marked word w of m odd steps and total valuation K as
 T_s^w(x)=(3^m x+s C_w)/2^K, s=±1,
where T_− is the 3x−1 magnitude map and T_+ ordinary Collatz. On displacements from its affine fixed center, the slope is μ=3^m/2^K. At p=3 it is zero for m>0. For p_j=5,17,257,65537 (Fermat primes F_1..F_4), 3 generates the multiplicative group, and the exact discrete logarithms ℓ_j=log_3 2 are 3,14,48,55296 respectively; verify by modular exponentiation (or by direct group enumeration). The marked multipliers read m−ℓ_j K mod p_j−1.

**Exact kernel lattice.** Two exponent pairs have all four multipliers equal iff their difference lies in
 Λ=⟨(65536,0),(32768,16)⟩ ⊂ Z².
Proof: the largest equation forces Δm≡55296 ΔK mod65536. Reducing modulo256 (the 257 clock), 55296≡0 and ℓ_3=48, forcing 16|ΔK. This condition implies both smaller equations (orders of 2 divide 16). Then 55296·16≡32768 mod65536, giving the lattice, and conversely each generator satisfies every equation. The Smith factors are 16 and 65536, index 2²⁰. For 0≤m<32768 the bank reads m exactly and K modulo32 (there are exactly that many canonical combinations). For unbounded m the top m bit can trade with a valuation shift by16. Thus a genuine finite integer exponent register survives, but it cannot identify the word order, the center, or the sign of its real drift. The known cycles' exponent pairs (1,1),(2,3),(7,11) are distinct, not a proof that precisely these cycles exist.

There is also a general obstruction strengthening the finite false-loop observation. For any fixed odd modulus Q=3^e P with gcd(P,6)=1 choose a positive common multiple d of the orders of 3/2 and 3/4 modulo P. Let L be a sufficiently large multiple of d. The valuation-one affine branch B_1(x)=(3x+s)/2 fixes −s, and B_2(x)=(3x+s)/4 fixes s. Consequently B_1^L and B_2^L are both the identity mod P. Append exactly e valuation-one odd steps to both words; those suffix maps make the slope divisible by 3^e and erase the previous input mod 3^e. The **entire composed affine maps** then agree modulo Q, and the two words have the SAME number L+e of odd steps. On the real line their slopes are (3/2)^(L+e)>1 and (3/4)^L (3/2)^e<1, respectively. Any finite valuation word has one odd congruence class of legal heads modulo 2^(K+1): pull back an odd terminal value through the inverse affine maps in Z_2 and reduce to the required precision. CRT gives arbitrarily large positive legal heads with any prescribed residue mod Q on each word. For sufficiently large heads the first word grows and the second descends. In particular Q=3·5·17·257·65537=2^32−1 allows L=65536 and e=1. They have indistinguishable full endpoint affine reads on every known Fermat prime, and opposite physical order. This cannot happen with the two marked height positions in §1; the omitted register matters. This extends the finite-modular false-loop idea, not a counterexample trajectory to Collatz. Recording every word symbol or an intermediate physical height is substantially different information.

## 3. Fermat seeds: the first two minus-rail blocks have an exact secondary 2-adic clock

For j≥1 let L=2^j, F_j=2^L+1, whether prime or composite. On the negative magnitude rule use B_1(x)=(3x−1)/2. Since B_1(x)−1=3(x−1)/2, F_j has exactly L−1 consecutive valuation-one steps, followed by valuation two: at the last odd value 1+2·3^(L−1), the next numerator is 2(1+3^L) with v2=2 since L is even. It lands at y=(3^L+1)/2. F_1=5 returns at this point; no other j≥1 returns after this first block since 3^L+1>2(2^L+1) for L≥4. F_0=3 enters 1 in one accelerated step.

Now v2(3^L−1)=j+2 (elementary lifting: 3²−1=8, squaring adds one factor 2 thereafter). Hence y−1 has valuation j+1, giving exactly j valuation-one steps in the second block. Write z_j=(3^(2^j)−1)/2^(j+2), odd. The next valuation b(j) and the second landing are
 b(j)=1+v2(1+3^(j+1)z_j),
 landing=[2^(j+2)+3^(j+1)(3^L−1)]/2^(j+1+b(j)).
The z-clock satisfies z_(j+1)=z_j(1+2^(j+1) z_j) exactly, so z_j stabilizes mod 2^h for j≥h−1. For j≥2, z_j≡5 mod8. For each threshold t≥4 and j≥t−2, the test b(j)≥t is therefore a single congruence class j mod2^(t−3): solve 3^(j+1)≡−z_(t−2)^(-1) mod2^(t−1). The right-hand side is 3 mod8 and the subgroup generated by 3 modulo 2^(t−1) consists of the 1 or 3 mod8 residues, of order 2^(t−3) (by the same lifting). This proves exact eventual density 2^(3−t) of seed indices passing the threshold. First classes for t=4,5,6,7,8 are j≡0 mod2, 2 mod4, 6 mod8,14 mod16,14 mod32. In particular b=2 at odd j, b=4 at j divisible by4. This is a genuine hierarchical clock, not evidence that only five Fermat primes exist.

At j=2 the second block has b=4 and lands exactly at17, accounting for the familiar seven-odd-step word 1,1,1,2,1,1,4. For j≥3 with b≤4 the second landing is strictly above F_j: divide by F_j and use 3^(j+1)/2^(j+5)≥81/256 and (3^L−1)/(2^L+1)≥6560/257. Thus the known F_3 and F_4 cannot close in these first two blocks. The residue clock explains the exceptional first returns of 5 and17, but does not rule out later blocks, unseen cycles, or divergence.

## 4. Exact bounded negative cycle census through 16,265 odd steps

This is an independent, much smaller target than the full signed conjecture. Suppose a positive odd-magnitude cycle of the minus map has m odd visits, total K halvings, and least odd magnitude x. Then
 2^K/3^m = product_i(1−1/(3 x_i)) ≥ (1−1/(3x))^m,
so K≤floor(log₂ 3^m), and (3x−1)^m ≤ 2^K x^m. The ratio K/m controls a bound on the least point. The exact running record through m=16,265 is 1054/665 (first next improvement 25781/16266). Integer verification:
```js
let a=1n;
for(let m=1;m<=16265;m++){
 a*=3n;
 const k=a.toString(2).length-1;
 if(665*k>1054*m)throw Error("record "+m);
}
a*=3n;
if(665*(a.toString(2).length-1)!==1054*16266+1)throw Error("next record");
const B=5077797n;
if((1n<<1054n)*B**665n >= (3n*B-1n)**665n)throw Error("cap");
```
Consequently x≤5,077,796 for every primitive cycle of length at most 16,265 in odd steps: at x=B the inequality already fails at the maximal K/m, and the left/base expression increases strictly with x. Multiples of 3 are not in such a cycle, since every odd image of 3x−1 is nonzero mod3.

Enumerate every odd n≤5,077,796 not divisible by3 and follow the odd accelerated 3x−1 map until a smaller odd value or a return to n. A proof-grade finite guard of 2047 iterations is enough for this entire start bank. Our replay: 1,692,599 starts, 5,913,257 odd steps, no unresolved start, maximum 147 odd steps, no intermediate exceeding the exact Number integer range. The only starts returning before seeing a smaller value are 1 (m=1,K=1), 5 (2,3), 17 (7,11). Thus **there is no other primitive integer minus cycle through 16,265 odd steps**, and indeed none with least point ≤5,077,796 regardless of period. Exact reproducible check:
```js
let starts=0,steps=0,maxOdd=0,cycles=[];
for(let n=1;n<=5077796;n+=2){
 if(n%3===0)continue;
 starts++; let x=n,m=0,K=0;
 for(;m<2047;){
  if(x>(Number.MAX_SAFE_INTEGER-1)/3)throw Error("precision");
  let y=3*x-1,k=0;
  while(y%2===0){y/=2;k++}
  x=y; m++; K+=k; steps++;
  if(x<n)break;
  if(x===n){cycles.push([n,m,K]);break;}
 }
 if(x>n)throw Error("unresolved "+n);
 maxOdd=Math.max(maxOdd,m);
}
if(JSON.stringify(cycles)!=="[[1,1,1],[5,2,3],[17,7,11]]"||
 starts!==1692599||steps!==5913257||maxOdd!==147)throw Error("census");
```
This finite audit neither implies all orbits enter a cycle nor proves the complete integer cycle list. A future cycle can have arbitrarily large odd length and minimum. The next coefficient record at 16,266 shows precisely why a finite enumeration must be enlarged with new Diophantine bounds; the Fermat residue bank is periodic and cannot do that job.

The three principal carriers are the physical two-position height read, the marked power-cycle exponent lattice, and the real inequality bounding a hypothetical minimum. Only the last two together with actual finite iteration constrain a cycle; none can be substituted for a uniform descent mechanism.

## Extended negative-cycle census (independent of long-block count)

The maximum of floor(log2(3^m))/m for 1 <= m <= 31866 is 25781/16266 (exact powers; equality at m=16266). With B=212965511, (3B-1)^16266 > 2^25781 B^16266, so the least odd member of every such cycle is below B. Scanning all 70,988,503 positive odd 3-units below B for the map x -> (3x-1)/2^v2(3x-1), until a smaller value or return, took 247,931,094 odd steps, maximum 201 per start. All intermediate odd outputs were <=734264182467163, and every arithmetic operation was exact (guard against unsafe integer multiplication). Only 1, 5, 17 returned, with (m,K)=(1,1),(2,3),(7,11). Thus there is no other negative cycle with <=31866 odd visits; no other minimum below B either, regardless of cycle length. This is a finite census, complementary to Lagrange's independent long-valuation-block theorem, not a global cycle classification.

```js
let p=1n;
for(let m=1;m<=31866;m++){
  p*=3n;
  const k=p.toString(2).length-1;
  if(16266*k>25781*m) throw Error('ratio');
}
const B=212965511n;
if((1n<<25781n)*B**16266n >= (3n*B-1n)**16266n) throw Error('cap');
let starts=0,steps=0,maxOdd=0,cycles=[];
for(let n=1;n<Number(B);n+=2){
  if(n%3===0) continue;
  starts++; let x=n,m=0,K=0;
  for(;m<2047;){
    if(x>(Number.MAX_SAFE_INTEGER-1)/3) throw Error('precision');
    let y=3*x-1,k=0;
    while(y%2===0){y/=2;k++}
    x=y; m++; K+=k; steps++;
    if(x<n) break;
    if(x===n){cycles.push([n,m,K]);break;}
  }
  if(x>n) throw Error('unresolved');
  maxOdd=Math.max(maxOdd,m);
}
if(starts!==70988503 || steps!==247931094 || maxOdd!==201 || JSON.stringify(cycles)!=='[[1,1,1],[5,2,3],[17,7,11]]') throw Error('census');
```
