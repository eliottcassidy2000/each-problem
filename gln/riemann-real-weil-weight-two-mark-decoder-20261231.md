# Real Weil weight: one rational phase, one coset mark

## Source pass and scope

Pinned source: [Challenge.lean L15661–16160](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L15661-L16160), continuing the prior audit through L15660. Read these 500 consecutive lines in full: quaternion unit sphere and Pauli map; Chebyshev spin character; WeilReal.pos/phase; FiniteCoverTheory.HasShifts, Completion, Completes, IsInfinite; Frobenius polynomial and SlidingFunctions (semisimplicity, small traces, systems, Motive); FiniteCoverTheory.Statement.Always, HasWeight, HasEigenvalues; automorphic IsChar; local poles and lr; smoothing price, mass/comass and the initial Square fields. This is comparator source, not a Lean kernel replay. In particular inv_eq, det_pauli, toSU2_bijective and the adeles locally compact declaration have literal sorry in this comparator. Completion carries riemann as a field and Always assumes IsInfinite; these interfaces do not prove RH or a global construction. No conclusion about the separate proof files follows from the comparator holes alone.

## 1. Exact weight compatibility

Take ONE character possessing both the source's HasShifts finite positive-sum presentation and the source's pure weight identity on the complex component (e.g. H=Z in HasWeight, or compatible restrictions; we do not silently identify an arbitrary subgroup representation with a global one). Suppose a,d are its nonnegative integral weight and dimension. On w=e^(t/2) exp(iθ), the three nonzero atom types of HasShifts read

    one/sign: exp(iβt);
    induced n>0: exp(iβt) 2cos(nθ).

On w=e^(t/2)j, phase=0, they read +exp(iβt), -exp(iβt), 0 respectively. These are exactly the given definitions for pos and phase, with t=log‖w‖². At g=1 the HasWeight identity, after dividing by ‖u‖^a, says that the character on the complex component is Σ_i exp(i(2h_i−a)θ), 0≤h_i≤a, independent of t.

Set θ=0 and differentiate twice at t=0. The result is −Σ weight(atom)β²=0, with weights 1 or 2, so EVERY β is zero. No cancellation between nonnegative multiplicities can conceal a radial frequency. Fourier uniqueness on the circle then gives n≤a and n≡a mod 2 for every induced atom n; one/sign atoms occur only for even a. Conversely these conditions realize the displayed HasWeight character identity on the complex component: choose h=(a±n)/2, or a/2 for a one-dimensional atom. This is only the local weight identity, not HasWeight for all conjugating g in an ambient system.

Write m_n≥0 for multiplicity of induced n, u,v≥0 for multiplicities of one and sign. Thus d=u+v+2Σ m_n, with u=v=0 in odd weight. The source's shift multiset is exactly u copies of 0, v copies of 1, and m_n copies of each n/2,n/2+1. In odd weight its angular information already determines everything. In even weight the zero-angular-frequency line can contain different sign counts, undetectable even by ALL values on the complex component. The trace at j gives s=u−v. For this specific presentation the sign choice is literally the missing disconnected-component mark, not an infinitesimal phase or determinant parity.

## 2. Entire finite bank from two exact measurements

Let b be any odd integer ≥3 with b>floor(d/2). Choose θ with cos θ=1/b. Measure the single real trace T=χ(exp(iθ)) and s=χ(j), in addition to the known a,d.

Define R_n=b^n T_n(1/b), where T_n is Chebyshev of the first kind. Then

    R_0=R_1=1, R_n=2R_(n−1)−b²R_(n−2).
    R_n ≡ 2^(n−1) (mod b), n≥1.
    N=b^a T = (u+v)b^a + Σ_(n>0,n≡a mod 2) 2m_n R_n b^(a−n).

N is an integer. Start at positive n=a,a−2,...; divide the residual by b^(a−n), then read it modulo b. All lower frequencies and the constant term disappear, leaving 2^n m_n mod b. Since b odd this coefficient is invertible, and 0≤m_n≤floor(d/2)<b fixes m_n uniquely. Subtract its exact contribution and continue. The dimension then supplies u+v; s supplies u=(u+v+s)/2, v=(u+v−s)/2. This is bounded integer arithmetic and works with composite odd b as well as primes. No numerical root or interpolation inversion is required. The pure weight assumption is what turns unbounded radial frequencies into a finite radix register.

An absolute error strictly less than 1/(2b^a) in the real angular read suffices for rounding N back to its unique integer; error <1/2 in s suffices similarly. Exact recovery also works from the modular residue N mod b^a (the constant is already known from d once m_n are read). For a fixed record pair whose highest differing frequency is n, the difference of numerators is divisible by b^(a−n) but not by b^(a−n+1). This remains valid for composite b without calling it a prime valuation.

For even a≥2,d≥2, two disconnected-component kinds of reads are necessary if the entire arbitrary bank is to be distinguished by evaluations at individual Weil elements: the trivial vs sign choices agree on all complex elements, while the induced-2 atom and one+sign have the same trace zero on all j-coset elements. Append d−2 identical trivial atoms. Thus neither component alone suffices, even with all evaluations there; two marked samples suffice. For a=0 one coset read suffices given d. For odd a the angular read alone suffices; with nonzero d even it is unnecessary at a=1, where the only allowed induced atom has n=1. These observations concern exact evaluations, not a lower bound on bit complexity or arbitrary nonlinear encodings.

## 3. Exact finite replay

Enumerated every allowed record with a,d from 0 to 12, including the zero character: 17,130 records across the banks, 8,009,239 within-bank unordered record pairs separated by the two-value keys. The latter number counts pair implications from set-injectivity, not pairwise explicit comparisons. For every record explicitly decoded each frequency using its residue and checked the constant and sign. Example a=6,d=8: b=5 and 105 records. Minimal b chosen as above.

```js
let checks=0,pairs=0;
for(let a=0;a<=12;a++)for(let d=0;d<=12;d++){
 let b=3n;while(b<=BigInt(Math.floor(d/2)))b+=2n;
 let R=[1n,1n];for(let n=2;n<=a;n++)R[n]=2n*R[n-1]-b*b*R[n-2];
 let ns=[];for(let n=a;n>=1;n-=2)ns.push(n);
 let c=ns.map(n=>2n*R[n]*b**BigInt(a-n)),seen=new Set();
 let mod=(x,m)=>(x%m+m)%m;
 function rec(j,left,ms){
  if(j<ns.length){for(let m=0;m*2<=left;m++)rec(j+1,left-2*m,[...ms,m]);return}
  if(a%2&&left)return;
  for(let v=0;v<=left;v++){
   let N=BigInt(left)*b**BigInt(a);
   for(let i=0;i<ns.length;i++)N+=BigInt(ms[i])*c[i];
   let s=left-2*v,L=N;
   for(let i=0;i<ns.length;i++){
    let q=b**BigInt(a-ns[i]);if(L%q)throw Error("div");
    let z=mod(L/q,b),res=[];
    for(let m=0;m<=Math.floor(d/2);m++)
     if(mod(BigInt(m)*2n**BigInt(ns[i]),b)===z)res.push(m);
    if(res.length!==1||res[0]!==ms[i])throw Error("decode");
    L-=BigInt(res[0])*c[i];
   }
   if(L!==BigInt(left)*b**BigInt(a)||v!==(left-s)/2)throw Error("last");
   let key=N+","+s;if(seen.has(key))throw Error("collision");seen.add(key);checks++;
  }
 }
 rec(0,d,[]);pairs+=seen.size*(seen.size-1)/2;
}
console.log(checks,pairs);
```

## Connections, not global claims

- [Pollock cubic radix sign recovery](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/harmonic_pollock_cubic_radix_sign_recovery_20261210.md) reads an entire marked word from a single exact scalar and explicitly loses the last dyadic sign; here the odd modulus gives a unit leading coefficient and the disconnected coset pays separately for the invisible signs.
- [Decimal-radix seam and irrationality barrier](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/pi_six_seven_tail_radix_seam_and_irrationality_barrier.md) uses the finite difference carry to retain nearly the entire binary input; it does not settle the underlying orbit question, just as the finite archimedean code does not supply global automorphic occurrence.
- [Kepler polygon closed boundary guards](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4737-kepler-polygon-reformulation-of-the-lonely-runner-conjecture-observer-angular-momentum-vertex-times-and-the-relation-torus.md) distinguishes one-sided marked angular data from an unmarked orbit closure. Here angular sampling is exact only because the entire finite frequency support is forced by weight; no transfer to unrestricted runner phase escape is implied.
- [Lagrange's 319 signed prime-window dictionaries](https://github.com/eliottcassidy2000/each-problem/commit/47e94f13c120d05015efde1cfd876330c4ff16e8) distinguish retaining the coefficient forms from the nominal chamber count: here exact residue digits recover a finite form bank, whereas the coset sign has no corresponding coefficient on the connected chart. Can a similarly transparent bounded-denominator read compress the signed coefficient dictionaries without an a priori sampled chamber?

This is an independent finite compatibility and recovery theorem for the literal local interfaces. It does not prove the Completion exists, global reciprocity, weight-monodromy, or a new conjecture about RH. No new Lean compilation. Prior ledger: [initial audit](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b), [previous 600-line pass](https://github.com/eliottcassidy2000/each-problem/commit/6d47afb08cf5836a856756cce387e2df0cdbe7a2). Own contiguous comparator coverage now through L16160; only earlier actual audited files/ranges are counted, not the entire repository.
