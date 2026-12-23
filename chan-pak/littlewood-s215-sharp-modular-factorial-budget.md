# S215: sharp p-adic factorial budget for homogeneous tournament blocks

Status: PROVED over every modulus for the full transfer operator, with independently checked integer arithmetic. This is a structural modular compression law for the physical compiler, not an unrestricted spectrum construction.

Source [S215 all-apex block compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session215_exotic_composition_20261107/multi-exit/PROOF.md) proves commuting idempotents E_0,...,E_k for a homogeneous incidence mask c, with M=ΣE_i and M^m=Σ_U |U|! S(m,|U|) E_U. Here E_U=∏_{i∈U}E_i, k apexes, S Stirling second-kind. The full state is a direct sum over apex orders of tensor slot coordinates (3 states per first k and 2 last). S191's three-clock recurrence and S203's integral marked transfer are prior architecture.

## 1. Exact falling-factorial operator identity

For j≥0,

    (M)_(j) = M(M−I)...(M−(j−1)I)
            = j! Σ_{|U|=j} E_U.

Proof: all E_i commute and are genuinely idempotent over Z. Each has integer image/kernel splitting, so simultaneous splitting yields common projectors; on a joint summand with exactly t active E's, both sides act by (t)_j. Alternatively expand using Stirling inversion directly. This is an integer operator identity, not a formal rational diagonalization.

For any modulus q≥2 set s(q)=min{s≥1:q divides s!}. Then the monic polynomial

    ∏_{i=0}^{d−1}(x−i),  d=min(k+2,s(q))

annihilates the full M modulo q. If d=k+2 there are no such subsets; otherwise the factorial factor kills every term.

**Sharpness.** On any fixed apex permutation block, every slot operator has both a rank-one integral image and a nonzero kernel, as the explicit open/closed run-state update in S215 shows. Image/kernel direct sum is unimodular over Z (the projection is integral), so there are integral primitive tensor eigenvectors with eigenvalue t for every t=0,...,k+1. If a monic degree-d' polynomial annihilates M mod q and d'<min(k+2,s(q)), it vanishes at 0,1,...,d' mod q. Taking its d'-th unit forward difference at 0 gives d'!≡0 mod q, contradiction. Thus d is the **exact minimum monic annihilator degree** on the whole transfer state for every mask, all apex orders. A particular initial/final scalar observation can have a lower recurrence; no minimal scalar claim is made.

Examples:
|q|s(q)|
|--:|--:|
|2|2|
|3|3|
|4|4|
|5|5|
|7|7|
|8|4|
|9|6|
|16|6|
|25|10|
|27|9|
|32|8|
|64|8|
|81|9|
|125|15|

In particular M^p=M mod p for every prime p, regardless of apex count; the full integer mode count k+2 is clipped to p for a large apex bank. Mod 8 a homogeneous block needs at most four monic recurrence coefficients; mod 27 at most nine. This concerns the actual operator, not just observed counts.

## 2. Total factorial tariff across distinct blocks

For a product of B homogeneous blocks, incidence masks may differ and their E-products need not commute between blocks. Expand each block by S215's positive Stirling expansion. A term retaining j_b used slots in block b carries factor ∏_b j_b!. Mod p^a it vanishes whenever

    Σ_b v_p(j_b!) ≥ a.

Therefore retain only the integer Ferrers-type region Σ_b Σ_{h≥1} floor(j_b/p^h)<a. This is a SUM budget across blocks, not the weaker rule that each block is individually below the modulus cutoff. Internal positive counts survive exactly; we do not replace S(m,j) by a division modulo p^a. It yields a compositional necessary constraint, even for arbitrary noncommuting mask order, and explains why high-degree integer mode data is invisible under shallow prime-power probes.

Example p=3,a=3: using 6 slots in one block (v₃(6!)=2) and 3 in another (v₃(3!)=1) kills the joint term modulo 27, although each survives there separately. At p=2,a=3, two blocks with 3 and 3 used slots cost 2, while 3 and 4 cost 4 and vanish mod8. This is a physical used-slot budget analogous to Zeckendorf/Ferrers boundary data, not a claim about the global prime gaps.

## 3. Exact period and transient of full operator powers

In the same integral common eigenbasis, M^m has entries t^m for t=0,...,k+1. Over Z/p^a, every nonzero p-multiple becomes zero by m=a; every unit is periodic with its multiplicative order. Thus the minimal eventual positive period is

    lcm_{1≤t≤k+1, p∤t} ord_(p^a)(t)

(with lcm of empty set 1). If k+1≥p, the full operator cannot enter its eventual cycle before m=a: eigenvalue p witnesses the nonzero residue p^(a−1) before extinction. Otherwise the sole nonunit eigenvalue is zero, so the onset is m=1. In particular for k+1≥p^a−1 the exact full-state period is the exponent of the unit group. This sharp statement uses the primitive eigenvectors above; no hidden division by a nonunit in a spectral projector is used.

## 4. Checks

For moduli 2,3,4,5,7,8,9,16,25,27,32,49,64,81,125 and k=0..25, 7,774 exact checks of all eigenvalues against the monic product and all lower-degree factorial obstructions passed. Replay:
```js
let checks=0;
for(let q of [2,3,4,5,7,8,9,16,25,27,32,49,64,81,125]){
 let Q=BigInt(q),f=1n,s=0;do{f*=BigInt(++s)}while(f%Q);
 for(let k=0;k<=25;k++){let d=Math.min(k+2,s);
  for(let j=0;j<=k+1;j++){let x=1n;for(let i=0;i<d;i++)x*=BigInt(j-i);if(x%Q)throw Error([q,k,d,j]);checks++}
  for(let t=1;t<d;t++){let y=1n;for(let i=1;i<=t;i++)y*=BigInt(i);if(y%Q===0n)throw Error("degree bound");checks++}
 }
}console.log(checks)
```

S191 boundary-state transfer, S203 integral response lattice, S140 inverse grammar and S215's positive Stirling coefficients give the old roots. The recent S85 palette gluing uses a falling-factorial basis for the same elementary reason (used labels), but distinct physical objects. Shannon's old S162 factorial invisibility in a named one-hole receiver is the closest analogy: here sharp recurrence order is proved across all homogeneous transfer states. The difficult inverse problem remains choosing real words to hit every target, not merely representing all modular phases.
