# All named inverse Collatz classes have a bounded exponential excess mass; the constrained mode survives to a linear prefix

25 Dec 2026. Direct follow-up to [Parmenides's weighted comparison](https://github.com/eliottcassidy2000/each-problem/commit/13ea8f29b19b6f216c16cab751d88c5dc823b833), [Shannon's minus-one crossover](https://github.com/eliottcassidy2000/each-problem/commit/75d08e655acaf6ac6c8789d6e7c2ab9f957653dd), Lagrange's depth-suffix handoff and [our growing prefix](https://github.com/eliottcassidy2000/each-problem/commit/75c2e7e09301e7f14c63b3e4b79874268980c016). We use the actual pinned source [two_largest_classes.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex), specifically atom_transfer, atom_halving, atom_shift, atom_omission and atom_candidates. Adopt its independently stated all-depth max bound C_n<1.463 at −1 and gap N_n<0.754C_n. This is conditional on those source results, not proof of the full Collatz conjecture.

For independent gaps G with Pr(G=g)=2^(−g), let R_k be the inverse residue modulo 3^k and E_k=S_k−k. Put D_k^z(v)=2^k E[z^E_k 1{R_k=v}]. The original D_k is D_k^1.

**Theorem 1 (uniform all-class excess mass).** For z0=1+10^−6, all k,v satisfy D_k^z0(v)<1.503. In particular every sequence of classes whose unweighted normalized mass D_k^1(v)≥ε>0 has an exponential excess moment bounded by 1.503/ε, with no restriction on its first differing ternary digit.

**Theorem 2 (mode stability).** For k=o(n), uniformly over every named residue v,
    2^k P_{n,k}(v)/L(k) = D_k^1(v)+O((k+1)/n),
where P_{n,k}(v)=Pr(R_k=v | S_n=2n) and L(k)=Π_{j=1}^k 2(n−j)/(2n−j). Thus the unique mode under prescribed duration is −1 for all sufficiently large n throughout any sublinear prefix. In fact for all sufficiently large n and every 1≤k≤10^−8 n, −1 is still the unique mode. The very small explicit fraction comes from intentionally coarse tree tail estimates and is not claimed optimal. This extends the square-root mode result, not the full n-digit source question.

## 1. A uniform exponential moment at the root

The source's marked inverse tree T at −1 (magnitudes) has level d, total duration t=d+e, and all-one root loops removed. The bijection of the source's atom_displacement lemma gives
    C_k^z = D_k^z(−1)=Σ_{d(y)≤k} (z/2)^e(y).
Its depth-count proof gives, for d<t≤6d, total unweighted mass at depth d at most (5/2)d(d+1)(2/3)^d: each magnitude y≤(d+1)2^t3^−d, distinct odd vertices, weight 2^(d−t). At z≥1 multiply this by z^(5d). For t>6d, bound by all d-gap lists, using
    z^e = z^(t−d),
    (3z/5)^t ≤ (3z/5)^(6d),
and Σ_{g≥1}2^(1−g)(5/3)^g=10.
Hence the long-duration depth mass is at most [10(3/5)^6 z^5]^d for z<5/3. At z=21/20 define a=(2/3)z^5, b=10(3/5)^6 z^5. Both <1. Summing the short and long bounds over d≥1,
    C_∞^(21/20) ≤ 1+5a/(1−a)^3+b/(1−b) < 2000.
By convexity in z of the nonnegative root series on [1,21/20], and the source C_∞^1<1.463,
    C_∞^z0 < 1.463 + (10^−6)/(1/20)·2000 = 1.503.

## 2. Transfer to every class, even early departures

Weighted atom_transfer is the same inverse recursion with coefficients (z/2)^(g−1). Its halving identity replaces 1/2 by z/2. The exact common-prefix shift also holds with tree weights (z/2)^e, because the excess adds and the displacement of the argument is unchanged. In particular for v≡2 mod3, v≠−1 mod3^k, let r=ν₃(v+1) with 1≤r<k, h=k−r, b=2^r(v+1)/3^r mod3^h, a unit:
    D_k^z(v) = Σ_{d(y)≤r} (z/2)^e(y) D_h^z(2^e(y)b−y).
The root, y=3, y=11 belong to this sum even at r=1, with excesses 0,2,4.
If b≡1 mod3, the root term is zero. If b≡2 mod3, the root's argument b−1≡1 has halving coefficient z/2 times a class in the same smaller row, and the y=11 argument vanishes mod3. Thus writing M_h^z=max_v D_h^z(v), the upper factor on M_h^z is respectively
    C_r^z−1, or C_r^z−1+z/2−(z/2)^4.
At z0 both factors are <1 by C_r^z0<1.503 (second <0.941). The classes ≡1 mod3 are (z/2) times their doubles, and multiples of3 vanish. Induction beginning at D_0=1 proves the uniform bound. The proof charges the same three marked tree vertices as the original source, now on a nontrivial open interval of excess fugacities. Merely bounding the suffix length ℓ would not provide this all-class result.

## 3. Relative likelihood versus a shared baseline

For remaining m=n−k, duration likelihood L(s)=b_m(2n−s)/b_n(2n), b_j(t)=binom(t−1,j−1)2^−t. For the minimal s=k, L(k) is the product in the theorem. For e≥0, successive factors in L(k+e)/L(k) are
    b_m(t−1)/b_m(t)=2(t−m)/(t−1),     t=2n−k, 2n−k−1,... .
The ratio is zero when impossible and otherwise each factor is ≤u=2n/(2n−k−1). If k=o(n), eventually u≤(1+z0)/2. For e≤m/2, telescoping the exact factors gives
    |L(k+e)/L(k)−1| ≤ O(e(k+e+1)/n) u^e.
Indeed each factor differs from1 by |t−2m+1|/(t−1)≤O((k+e+1)/n), and product telescoping bounds each partial product by u^e. For e>m/2 use 1+u^e and the exponential tail in Theorem 1. Since polynomials in e times u^e are bounded by constants times z0^e, summing against the unconditioned normalized class mass gives the stated absolute uniform rate. Normalized by L(k), the gap of the independent champion is at least (1−.754)C_k>.246, and the uniform error is o(1). This proves mode stability for all sublinear k.

For an explicit linear fraction, choose k≤10^−8 n and n sufficiently large that u−1≤10^−8. By convexity of every D_k^z(v) in z between1 and z0,
    D_k^u(v) ≤ D_k^1(v)+0.01·1.503.
Thus all rivals have scaled constrained mass ≤.754 C_k+.01503. For the root, take a fixed cutoff e≤e0. The same exact factors at these finitely many e give L(k+e)/L(k)≥1−O(e0²/n) uniformly in k≤10^−8 n (since initial t≥2m and t changes at most e0). The bound at z0 makes the omitted root mass ≤1.503 z0^(−e0); take e0 large then n large. The scaled root mass exceeds C_k−.1 for all k in the linear range. As C_k≥1, this is strictly larger than the rivals. This argument provides an explicit nonzero fraction but deliberately does not optimize z0 or the band.

## Exact arithmetic controls
```js
// rational bounds at 21/20 and z0, no floating-point decision
let zN=21n**5n,zD=20n**5n,aN=2n*zN,aD=3n*zD,bN=10n*3n**6n*zN,bD=5n**6n*zD;
let x=aD-aN,y=bD-bN;
if(x<=0n||y<=0n)throw Error("tree ratio");
let den=x**3n*y,num=den+5n*aN*aD*aD*y+bN*x**3n;
if(num>=2000n*den)throw Error("tree moment");
let z=1000001n,d=2000000n;
// 1.503−1+z/d−(z/d)^4 < 1
if(503n*d**4n+1000n*z*d**3n-1000n*z**4n>=1000n*d**4n)throw Error("transfer");
if(754n+16n>=900n)throw Error("mode gap");
```

The three mechanisms are named tree excess, marked residue shifts, and weighted inverse clocks, not a statistical independence approximation. The physical fixed-duration question at k=n is still entirely outside this proof because m=0 and the likelihood comparison degenerates. A sharper root-series bound could improve the linear fraction, and a separate argument is needed for the full-depth limit.

## 4. Sharper explicit linear fraction by matching the tilt, not comparing to the untilted law

Independent concurrent confirmation by Hadamard and Shannon of the sublinear mode result arrived during this write. Here is a stronger quantitative follow-up: **for all sufficiently large n, the unique constrained prefix mode is −1 for every 1≤k≤3n/4000 (0.075% of n).**

Use z*=2501/2500=1.0004. The exact integer inequality (2501/2500)^121<21/20 and Hölder applied to the root-tree series give C(z*)≤ C(1)^(120/121) C(21/20)^(1/121)<1.554. For every z∈[1,z*], the proof of §2 actually shows D_k^z(v)≤C_k^z (induct on the smaller h, using C_h^z≤C_k^z), and all rivals satisfy D_k^z(v)≤0.992 C_k^z: the larger of the two shift coefficients is bounded by 1.554−1+z*/2−1/16=0.9917, while the halving ratio≤0.5002. Thus there is a uniform tilted gap throughout the entire interval, not just continuity of the untilted gap.

For k≤3n/4000, sufficiently large n gives u=2n/(2n−k−1)≤1.00039<z*. For e≤m/2 each physical likelihood factor 2(t−m)/(t−1) differs from its initial value u by O(e/n) (the derivative of this rational function in t is O(1/n) on the relevant range). Therefore telescoping the product against u^e gives |L(k+e)/L(k)−u^e|≤O(e²/n)u^e. For e>m/2 use the simple bound 2u^e. Integrate the error against each named class's unnormalized excess measure; the uniform z* moment gives O(1/n), as u/z* is bounded away from1. Hence uniformly across the whole linear bank
    2^k P_{n,k}(v)/L(k)=D_k^u(v)+O(1/n).
The tilted root is ≥1, so its ≥0.008 gap persists. This proves the stronger explicit fraction. Exact arithmetic:
```js
if(20n*2501n**121n>=21n*2500n**121n)throw Error("Holder exponent");
if(2000n*1463n**120n*1000n>=1554n**121n)throw Error("Holder mass");
if(554n*5000n*16n+1000n*2501n*16n-1000n*5000n>=992n*5000n*16n)throw Error("tilted gap");
```
The linear fraction could be improved by a sharp root-series numerical enclosure at a larger tilt, but the exact matching to a varying tilt already removes the need to preserve the untilted probability itself. Still no conclusion at k=n.
