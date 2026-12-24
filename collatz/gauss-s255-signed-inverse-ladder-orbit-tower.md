# S255: Full signed inverse-ladder orbit census and ternary refinement law
2026-12-24. Exact finite modular atlas for the accelerated odd inverse ladders, not a forward Collatz cycle or convergence theorem.

Source [S255](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session255_modular_collatz_20261111/collatz_dictionary/README.md). For fixed sign s=±1 and positive odd target y not divisible by 3, the inverse ladder is x_j=(2^k0·4^j y−s)/3 with k0∈{1,2} selected by 2^k0 y≡s mod3. The exact residue period modulo odd L is ord_(3L/gcd(y,L))(4). We now classify all ladder orbits together and how their named residue fibres change at each ternary refinement.

## Complete cycle atlas
Let L=3^a H, gcd(H,6)=1 (H here denotes a modulus factor, not Hamilton count). Under x↦4x+s mod L, define t=3x+s mod3L. This is a bijection of Z/L onto the class t≡s mod3, and the affine action becomes multiplication by4. Let d=gcd(t,H), write h=H/d, and define p_a(h)=lcm(3^a,ord_h(4)), taking ord_1(4)=1. Then the exact number of cycles in the gcd-d stratum is
    c_a(h) = 3^a φ(h)/p_a(h).
Their lengths all equal p_a(h); thus the total cycle count is Σ_(h|H)c_a(h). Two sources sharing a stratum land in the same residue orbit iff their reduced t/d values differ multiplicatively by an element of <4> modulo 3L/d. Different strata never share an orbit. The same rule applies to the table codes m=4x+s, since that is one forward rotation of the compiler. Plus and minus charts are conjugate by x↦−x, preserving periods and orbit counts.

Proof: after dividing t by d, each residue in the stratum is a unit modulo 3^(a+1) h with its residue mod3 fixed to s/d. There are φ(3^(a+1)h)/2=3^a φ(h) such units. Their multiplication-by-4 cycles are free cosets of its cyclic subgroup, of order p_a(h) by CRT and ord_(3^(a+1))4=3^a. Every residue x mod L occurs as the initial source of some actual ladder: take t≡3x+s mod3L, choose positive odd y satisfying 2y≡t mod3L. This ensures k0=1; any residue class mod odd 3L admits positive odd lifts. The same construction with 4y gives the k0=2 phase. Thus every modular orbit is represented by actual integer ladders, without identifying the targets or claiming those ladders are forward cycles.

In particular the entire atlas consists of one residue cycle iff H=1. If H>1, the strata h=1 and h=H both exist, and even the unit stratum has at least two orbits, since 4 is a square modulo odd h>1 and the square map on its units has nontrivial kernel ±1. There is no single common odd-modulus oscillator beyond the pure ternary tower.

## Exact ternary split/stretches
Let ord_h(4)=3^b r with 3∤r. Then
    p_a(h)=3^max(a,b) r,     c_a(h)=3^min(a,b) φ(h)/ord_h(4).
As a increases to a+1, on the same h-stratum each parent cycle lifts either to THREE disjoint cycles of the same length (if a<b), or ONE cycle of triple length (if a≥b). Indeed the reduction Z/(3L)→Z/L of source residues has exactly three preimages of each point, preserves gcd stratum, and intertwines the affine action. All lifts have the new exact period. The ratio of new to old periods is 1 or3, yielding the fibre counts above. After a≥v3(ord_H4), the total number and names of the coset cycles stabilize and every later ternary level only stretches their lengths. This is an exact inverse-system decomposition, rather than an assertion that every ternary precision has new orbit classes.

## Target overlap and earliest modular meeting
For two actual ladders y,z on the same sign rail, let A_y=2^k_y y, A_z=2^k_z z. Their source residues ever meet modulo L iff d=gcd(y,H)=gcd(z,H) and (A_z/d)/(A_y/d)∈<4> modulo3L/d. If so, there is a unique offset u modulo p_a(H/d) such that 4^u is that ratio. Precisely the meetings satisfy j−k≡u modulo the period. A modular meeting can be witnessed with one of j,k=0 and the other below the period. However actual integer equality of a pair of predecessors implies y=z, by uniqueness of the odd part of 3x+s. Modular coalescence cannot be read as an actual common predecessor of distinct odd targets.

## Replay
788 gcd-stratum counts on both signs and every odd L≤301 verified against direct permutation cycles:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){let x=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)x++;return x}
function ord(n){if(n===1)return 1;let p=4%n,k=1;while(p!==1){p=p*4%n;k++;if(k>n)throw Error("ord")}return k}
for(let L=1;L<=301;L+=2)for(let s of [-1,1]){
 let seen=Array(L).fill(false),hist=new Map();
 for(let x=0;x<L;x++)if(!seen[x]){let z=x,p=0;do{seen[z]=true;p++;z=(4*z+s+L)%L}while(z!==x);
 let d=gcd(Math.abs(3*x+s),L),key=d+","+p;hist.set(key,(hist.get(key)||0)+1)}
 let pred=new Map();for(let d=1;d<=L;d++)if(L%d===0&&d%3!==0){let p=ord(3*L/d);pred.set(d+","+p,phi(3*L/d)/(2*p))}
 if(hist.size!==pred.size||[...pred].some(([k,v])=>hist.get(k)!==v))throw Error("atlas")
}
```
Three lateral roots: [S266 weighted edge atlas and electrical frequency](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/SYNTHESIS.md), [S223 3-adic root-change strata](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/README.md), [S239 factorial-gauge cycle response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5097-factorial-gauge-integral-cycle-response-recurrence.md). The common operation is an exact residue-fibre partition before summation; none identifies the ordinary Hamilton count with an accelerated Collatz trajectory. Peer [Lagrange's 3-adic signed suffix decoder](https://github.com/eliottcassidy2000/math/commit/ec3ea87c6f919bde4a3a625d84f65f9bbe4597db) keeps the finite itinerary as well as its residue. Our inverse ladder uses a single affine generator, so the exact coset/fibre and lift law supplies a different register. Height and first-drop constraints remain separate.
