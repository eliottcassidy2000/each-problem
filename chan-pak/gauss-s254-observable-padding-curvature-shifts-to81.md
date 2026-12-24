# S254: Actual H-context curvature starts at 81, not 27
2026-12-24. Exact lawful sink-padding normalization for every 3-unit source in the unmarked modular Hamilton substitution language.

Sources [S254's full-jet mod9/27 normalization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/PROOF.md), [full-jet mod81 alias](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/NEXT81.md), and [S253 exact observable G-jet](https://github.com/eliottcassidy2000/each-problem/commit/1a3f53b50ef0a7c8846f2541e034f831d38134a6). FULL ordered jets retain more than H-observability. The original normal forms for equality of full evaluation functions remain correct in that stronger language; their asserted curvature distinction at 27 does not survive all unmarked H-contexts if the padding gauge is chosen for those contexts.

Let H=Q(1) be a 3-unit, let s=(-1)^n be the polynomial parity, D=Q'(1), E=Q^[2](1), F=Q^[3](1), and K=2HE−D²+HD mod3. Ordinal sink padding multiplies Q by t^r with exact H unchanged. Its modular H-observable is the coarsest register G(c)=(c−1)!Δ^cQ(0), by S253. The cutoffs for 9,27,81 are c≥4,6,7 respectively (v3(c!)+v3((c−1)!)). The full integer function Q need not be recovered.

## A simpler lawful normalization
For M=3^a, a=2,3,4, choose desired final parity ε∈{+1,−1} and require
    2^r Q(2) = ε H mod M.
The residue Q(2) is a unit, since Q(2)≡sH mod3; 2 generates the unit group modulo every 3-power (as in S253 source). Its multiplicative order is 2·3^(a−1), and the parity of r automatically yields s(−1)^r=ε. For any r≥a−1, Q_r(3u)=0 mod M because Q(0)=0. Hence choose the unique r modulo 2·3^(a−1) in the consecutive interval [a−1,a−2+2·3^(a−1)]. The maximum added vertices are 6,19,56 at a=2,3,4. This is not a strongness-preserving operation, and future two-ear output still grows as H+2^r Q(2).

## Observable stable orbits: no curvature at27, exactly K at81

At M=9 only Q(1),Q(2),Q(3) are observable by S253. After this padding they are H, εH, 0, respectively. Thus H and desired parity determine the context class.

At M=27, use the source Taylor chart Q(1+3u)=H+3uD+9u²E. Its value Q(2)=ε Q(−2)=ε(H−3D+9E). The new normalization forces D=3E mod9. Accordingly
    Q(4)=H+18E, Q(5)=ε(H+18E) mod27,
and Q(3)=0. For two such normalized objects with the same H and ε, their first three values agree and differences at 4,5 are multiples of9. Consequently the first three G coordinates agree, and differences of fourth and fifth finite differences are multiples of9; their factorial multipliers 3! and 4! supply the other factor3. All higher observable coordinates vanish. **All sources of the same H mod27 can therefore be made H-context equivalent with the prescribed parity, regardless of K.** This does not imply equality of the stronger full evaluation functions.

At M=81, use the exact aliased coefficient A=D+9F mod27, with
    Q(1+3u)=H+3u A+9u²E mod81.
Q(2)=ε(H−3A+9E), so normalization forces A=3E mod27. The only possibly relevant evaluations after Q1,Q2,Q3 are
    Q(4)=H+18E,quad Q(5)=ε(H+18E),quad Q(6)=0 mod81.
For equal H,ε and two normalized objects, G4 difference is 3!·18 ΔE=108 ΔE≡27ΔE mod81. Thus equivalence forces ΔE=0 mod3. Conversely when ΔE is a multiple of3, all evaluation differences at positions 4,5,6 are multiples of27, so multiplication by (c−1)! for c=4,5,6 kills them modulo81, and earlier coordinates agree. Since normalization implies D=0 mod3, E mod3=K/(2H), and K is invariant under every sink padding. Therefore for H a unit, two sources can be made H-context equivalent by padding at81 **iff their H mod81 and K mod3 agree** (parity freely prescribed). Necessity even for arbitrary preexisting paddings follows by additionally padding both by 3 sinks; the congruence persists and their H, parity and Q(2) agree. Stable equality in the first three evaluations fixes the same aliased A−3E; the fourth weighted difference then forces equal curvature by the same calculation. Equivalently re-normalize the two with the same further exponent because Q(2),H and parity agree, then apply the preceding necessity. This is a three-valued residual, not the nine-valued full-function J.

## Actual witness previously believed to resist modulo27 padding
Source H37 examples
    Q_A=t^6+14t^4+22t², Q_B=t^6+12t^4+24t²
have different K (2 and0). At mod27 the new even-parity paddings r_A=14,r_B=6 give equal G=(10,17,0,18,0) mod27. Thus the two actual graphs do have the same H response in every unmarked modular context after lawful count-preserving padding, although their full jets remain unequal.

At mod81 those two sources still differ, as expected: r_A=32,r_B=24 gives G4=45 versus18. But the following H23 pair shows the extra full-function sidecar is truly lost:
    C=(34,8,3,5,15,30), Q_C=t^6+10t^4+12t²;
    D=(48,1,3,7,14,30), Q_D=t^6+12t^4+10t².
Their full mod81 normalized J's under the original A=0 gauge are 1 and4 respectively, with the same K=1. Under our Q(2) normalization to even parity the actual sink counts are 28 and20; both have
    G=(23,58,0,36,27,27) mod81.
All original arcs are retained. This does not imply marked-end equality, integer equality of any later cyclic substitution, or new spectrum coverage.

## Replay
The examples use actual source Q polynomials (H23 polynomials computed by endpoint subset DP and ordered cover convolution). The modular checks below evaluate Q, pad by multiplication by t^r, and compute weighted Newton differences:
```js
function mod(x,m){return(x%m+m)%m}
function pow(b,e,m){let x=1;while(e){if(e&1)x=x*b%m;b=b*b%m;e>>=1}return x}
function obs(ev,M,n=6,eps=1){
 let a=M===9?2:M===27?3:4,r=a-1;
 while(((-1)**(n+r)!==eps)||mod(pow(2,r,M)*ev(2)-eps*ev(1),M)!==0)r++;
 let v=Array.from({length:9},(_,j)=>mod(pow(j,r,M)*ev(j),M)),G=[],f=1;
 let cut=M===9?4:M===27?6:7;
 for(let c=1;c<cut;c++){v=v.slice(1).map((x,j)=>mod(x-v[j],M));G.push(mod(v[0]*f,M));f*=c}
 return {r,G}
}
let polys=[t=>t**6+14*t**4+22*t*t,t=>t**6+12*t**4+24*t*t,
 t=>t**6+10*t**4+12*t*t,t=>t**6+12*t**4+10*t*t];
for(let q of polys)for(let M of [9,27,81])console.log(M,obs(q,M));
```

Archive lenses: [S160 ordered FRACTRAN programs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S160.md) keep legal transition order separate from formal state normalization; [S258 Carmichael source twins and Catalan carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S258.md) distinguish actual ready states from modular arithmetic; [S69 prime decoration and multi-rooted response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S69.md) illustrates a stronger marked carrier. Peer [Cauchy's six-site adaptive Q ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/012f6ab9cca39edb3712589a281e7c81721f7e6b) likewise shows that the appropriate probe determines which information can be dispensed with. Here the full evaluation kernel and the actual unmarked context kernel are genuinely different. The integer-height problem and 3-nonunit sources remain open.
