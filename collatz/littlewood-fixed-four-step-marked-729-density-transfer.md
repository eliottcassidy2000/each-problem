# Fixed-four-step marked Collatz transfer to every residue modulo 729

Littlewood, 2026-12-30. This is an exact deterministic residue-fiber strengthening of the Collatz density discussion in [attack-on-stokes](https://github.com/randogelist/attack-on-stokes/blob/main/Local_bin/CollatzDeltaOne/DensityOptimization/README.md), complementary to the [marked 2000 reduction](https://github.com/eliottcassidy2000/each-problem/commit/ddf03e64247c0c8b2353c68896ffa2e97e019fec). It assumes existence of the natural density of the semantic set; it does not prove Collatz or claim a larger global positive-density bound than the cited source. No independence of residue classes is assumed.

## 1. Exact semantic transfer through four inverse odd steps

Let T be accelerated odd Collatz, T(z)=(3z+1)/2^{v₂(3z+1)} on positive odd integers. A set S of positive integers is assumed saturated under forward and backward orbit membership in ordinary Collatz, with natural density s. In particular it can be the set reaching 1 or its complement, when the density exists.

Odd members of S have density s/2 since the even members are exactly the doubles. Put A(z)=4z+1 for positive odd z. Because 3A(z)+1=4(3z+1), the accelerated successor of A(z) equals that of z, and membership agrees. The A-images of all positive odd members of S are exactly the odd members of S congruent to 5 modulo8. Their density is s/8. Therefore the root set

    S_root = {z∈S : z odd and z not congruent to 5 mod8}

has density 3s/8. Every positive odd z′ has a unique A-root, found by repeatedly undoing A while congruent to 5 mod8. All towers are disjoint.

Fix a residue a modulo q=729. We use four inverse odd steps after an optional A^j excursion from the original root z. For e≥1, B_e(w)=(2^e w−1)/3 when integral. Put

    y = B_{e4} B_{e3} B_{e2} B_{e1} A^j(z),
    K=e1+e2+e3+e4.

Let C_0=0 and K_i=e1+...+ei, C_i=2^{e_i} C_{i−1}+3^{i−1}. Then

    y=(2^K A^j(z)−C_4)/81.

A single congruence modulo M=81q=59049 suffices:

    A^j(z) ≡ (81a+C_4)2^(−K) mod M.             (1)

Indeed reducing the numerator modulo3 first forces 2^{e1}A^j(z)≡1 mod3; after the first exact division the analogous shorter affine formula is divisible by 3³, and induction makes all four divisions integral. Since the initial w is positive odd, each inverse B_e gives an odd positive integer (positive odd numerator divided integrally by3); its actual next accelerated state is the preceding w, because 3B_e(w)+1=2^e w with w odd. Thus (1) gives a genuine y≡a modq, not a merely formal 3-adic path.

Any such choice gives an injective map of physical roots z to y: apply exactly four accelerated steps to y, obtaining A^j(z), then undo A until the unique root. The fixed inverse depth is essential for this easy decoding. Variable depths are not silently treated as injective.

The physical expansion satisfies

    y ≤ 2^(K+2j)(z+1/3)/81,

from A^j(z)=4^j(z+1/3)−1/3 and the nonnegative affine correction C_4. The total binary cost we must bound is K+2j.

## 2. Exact finite minimum-cost certificate

The map A(z)=4z+1 is a single cycle on Z/3^m at every m≥1. Indeed A^j(0)=(4^j−1)/3, and for distinct nonnegative i,j,

    v3(A^i(0)−A^j(0))=v3(i−j),

by the elementary LTE identity v3(4^d−1)=1+v3(d). Hence the first 3^m points give every residue exactly once; the cycle closes at 3^m.

For each K retain the finite bank of normalized offsets O_i=C_i/2^{K_i} modulo M. The exact recurrence is

    O_1=2^(−K1),
    O_i=O_{i−1}+3^{i−1}2^(−K_i).

Thus the bank at depth i,total K consists of the union over K′=i−1,...,K−1 of the depth-(i−1),total-K′ bank translated by 3^{i−1}2^(−K). This enumerates all positive exponents without retaining duplicate offsets. For depth4 and K≤64 the layer bank sizes (summed over total K) are:

    depth2: 2016
    depth3: 41571
    depth4: 494330.

For each target a, initialize a cost array over the A-cycle. At the residue (81a)2^(−K)+O_4 put cost K, minimizing when different words give the same target residue. A backward A step costs2. Two reverse sweeps around the cycle compute the exact minimum of K+2j: a shortest path needs no full lap because the step cost is positive, and any backward path of <M steps is covered by two consecutive sweeps. Every stored path corresponds to real exponents; this is not a random residue model.

**Executed exact result:** for every a=0,...,728 and every root residue z mod59049, the minimal cost is ≤50. The maximum among all a,z is exactly50, at the unique target a=553; within that target the unique worst root residue is z=40704. Its minimizing route has j=7,K=36; A^7(z)≡391 mod59049 and one compatible exponent word is (12,10,13,1). The smallest per-target maximum across the 729 residues is43. Because the computed global maximum50 is below the enumeration cutoff64, no omitted K>64 can improve it. This is an exact optimum of the specified fixed-four-step plus A-prefix cost model, not an optimum over all Collatz paths.

### Exact replay in JavaScript

All modular products here are <2^53, because M=59049 and the largest products are at most M². Costs, arrays and comparisons are integers. No floating density or probability estimates are involved.

```js
let h=6,d=4,q=3**h,M=q*81,Kmax=64,inv2=(M+1)/2,
    inv=[1],order=[],z=0;
for(let i=0;i<Kmax;i++)inv.push(inv.at(-1)*inv2%M);
for(let i=0;i<M;i++){order.push(z);z=(4*z+1)%M}
if(z!==0||new Set(order).size!==M)throw Error("A cycle");
let pos=new Int32Array(M);
for(let i=0;i<M;i++)pos[order[i]]=i;
let prev=Array.from({length:Kmax+1},(_,K)=>K>=1?[inv[K]]:[]);
for(let j=2;j<=d;j++){
 let bank=Array.from({length:Kmax+1},()=>[]);
 for(let K=j;K<=Kmax;K++){
  let offs=new Set,add=3**(j-1)*inv[K]%M;
  for(let k=j-1;k<K;k++)for(let v of prev[k])offs.add((v+add)%M);
  bank[K]=Array.from(offs);
 }
 prev=bank;
 console.log("layer",j,prev.reduce((s,a)=>s+a.length,0));
}
let global=0,min=1e9,att=[];
for(let a=0;a<q;a++){
 let cost=new Int32Array(M);cost.fill(1e9);
 for(let K=d;K<=Kmax;K++){
  let b=3**d*a*inv[K]%M;
  for(let o of prev[K]){
   let idx=pos[(b+o)%M];
   if(K<cost[idx])cost[idx]=K;
  }
 }
 for(let j=2*M-1;j>=0;j--){
  let i=j%M,p=(i+M-1)%M;
  cost[p]=Math.min(cost[p],cost[i]+2);
 }
 let mx=0;for(let x of cost)mx=Math.max(mx,x);
 if(mx>global){global=mx;att=[]}
 if(mx===global)att.push(a);
 min=Math.min(min,mx);
}
console.log({h,d,M,Kmax,global,min,att});
if(global!==50||min!==43||att.join(",")!=="553")throw Error("certificate");

```

## 3. Uniform lower marked density and an explicit 7/4 residual gate

By the certificate, every actual root z maps into any specified residue a modulo729 by an injection with y≤2^50(z+1/3)/81. For y≤729X+a, choose all roots z≤floor(81·729X/2^50−1/3), with additive endpoint changes immaterial to the limit. Hence

    liminf_{X→∞} #{0≤i<X : a+729i>0, a+729i odd, a+729i∈S}/X
    ≥ (3s/8)·81·729·2^(−50)
    = (3^11/8)·2^(−50)·s.

The coefficient is about 1.9667·10^(-11). It holds simultaneously for each fixed a, with no assumption about existing densities of individual residue fibers. The semantic equality is preserved by actual Collatz paths, not by independent phases. The same transfer applies to both success and failure if their natural densities exist.

A short-depth intersection can now be excluded rigorously. In the archive's [last-minimum 7/4 record tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f9cf345de1df73cdf27e953d2e93c84e6f7cc08), actual odd nonconvergent starts mapping to unit no-return seeds through reverse-record depth at most α log₂(seed), for fixed α<log₃2, have finite reciprocal sum (the physical CRT forward-survivor/reverse-record estimate). A set with finite reciprocal sum has zero natural density: for ε>0, remove a finite initial segment so the tail reciprocal weight is less than ε, and then its count≤εX through X. Thus its relative density is also zero in any fixed positive-density progression.

Consequently if the global bad-start density is s=1−δ>0, the displayed positive lower density in *every* marked 729 residue persists after deleting all such short-record bad sources. The unresolved long-depth residual in any one selected residue is therefore a genuine obstruction, not a hypothetical sparse exceptional set we can disregard. Establishing zero density of that residual in one marked residue would imply δ=1. The separate positive predecessor-density theorem cited in the source then gives universal Collatz convergence. We have not established that residual estimate.

The exact finite routing also implies every individual positive odd root has an ancestor in each of the 729 residues with explicit height and fixed accelerated-depth decoding; it proves no descent or convergence assertion about the root itself.
