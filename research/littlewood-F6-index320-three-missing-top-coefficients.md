# F6 base-sixteen: three missing top subgroup coefficients at index 320

Source: [December 22 index320 two-moment construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_320_coset_two_moment/README.md). Extend the actual common-lift palette {0,a,b}, a=-255b mod q, from the physical cube mask examples in the [index256 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md), rather than inventing an admissible-looking residue alphabet.

Let q=67280421310721, N=320, L=(q-1)/320=210251316596, g=18961425296881=3^L mod q, and physical b=-4206121374209 (anchor mask40663, rare31092, common162). Use the prior primitive-root certificate (or the replay's exact order check for g). The following **new explicit 64-zero-root set** makes both the first AND second power sums -256:
```
Z = {220,1,65,129,193,257}
    union {i,i+160 : i in I}
I = {7,14,17,21,29,44,46,47,53,69,73,88,92,98,106,113,
     118,123,125,127,131,142,144,145,146,151,155,157,159}.
```
The roots are t_i=g^i. All indices distinct modulo320, zero absent. Exact sums in F_q:
sum_Z t = q-256,
sum_Z t² = q-256,
sum_Z t³ = 67280404533505 = q-16777216 (not q-256).
Choose f(0)=0 and on x!=0 put t=x^L. Set f(x)=a if t=1, f(x)=0 for the above 64 roots, f(x)=b elsewhere.

The 1+255 rare/common counts have mean a+255b=0. For j>=1 less than 320, the full set of roots has sum t^j=0, hence
sum_t t^j f(t) = (a-b) - b sum_Z t^j = -b(256+sum_Z t^j).
The first two weighted moments vanish, the third is nonzero. Including the mean gives exactly three consecutive missing coefficients in the subgroup-type interpolation. The coefficient at X^(q-1-jL) is -L times the displayed moment, since each t has L preimages under x->x^L. L is nonzero modulo q. All other exponents between these grid levels are absent by multiplicative invariance. Thus the degree is exactly
**317 L = 66,649,667,360,932**, improving the previous 318 L bound by 210,251,316,596. This is a witnessed common-lift polynomial, not a claim of the unrestricted minimal degree.

The prior minimum mean-zero index is 256, and the only permitted histogram at 256 has one rare and 255 common with no zeros; its first moment is nonzero. Since the next divisor of q-1 is320, the minimum subgroup index for three missing top coefficients is therefore also320. We do not assert this for four or more missing coefficients.

## Why the root bank works, and how it was found

The six special roots are the one compensating root g^220=-256 and the complete order-five coset at indices 1,65,129,193,257. The coset vanishes in power sums 1,2,3. Each antipodal pair (i,i+160) vanishes in odd moments and gives 2g^(2i) in the second. It is thus sufficient to solve an exact *one-dimensional subset-sum* over the squares:
sum_(i in I) g^(2i) = -32896 mod q,
with 29 distinct pair indices avoiding the special root/coset and rare index. The previous construction padded by antipodes without pricing this second moment.

To find I, partition the available 153 pair indices (exclude 0,60,1,65,129,33,97) into eight disjoint 18-index banks and spare indices. Enumerate subsets of sizes 0..4 of each bank, storing exact modular sums and named chosen indices. Subtract the target in the first bank. Join bank pairs on signed residue sums in an interval of radius floor(q/7000); join pairs again within floor(q/7000/3500); finally match exact opposite residues. This is only a discovery filter, so it need not exhaust all solutions. It works quickly because the final exact equality is one field register rather than two simultaneous unconstrained root moments. Restrict to <=29 pairs and pad with unused opposite-square pairs (size2 and sum zero) or complete order-five square cosets (size5). Seeded permutations gave the displayed 29-pair solution on the third attempt. All proof obligations reduce to the exact witness independently of search success/heuristics. The remaining third power sum of this design is fixed by the single compensating cube, so this specific construction cannot achieve four missing coefficients merely by changing the antipodal pairs.

## Exact independent verification

```js
const q=67280421310721n,p=274177n,L=(q-1n)/320n,g=18961425296881n,b=-4206121374209n;
const mod=x=>(x%q+q)%q;
let R=[1n];for(let i=1;i<320;i++)R.push(mod(R.at(-1)*g));
if(mod(R[319]*g)!==1n||new Set(R.map(String)).size!==320)throw Error("root order");
const I=[7,14,17,21,29,44,46,47,53,69,73,88,92,98,106,113,118,123,125,127,131,142,144,145,146,151,155,157,159];
const Z=[220,1,65,129,193,257,...I.flatMap(i=>[i,i+160])];
if(Z.length!==64||new Set(Z).size!==64||Z.includes(0))throw Error("zero labels");
if(R[220]!==q-256n||I.reduce((s,i)=>mod(s+R[i]*R[i]),0n)!==q-32896n)throw Error("pair sum");
let sums=[1,2,3].map(j=>Z.reduce((s,i)=>mod(s+R[i]**BigInt(j)),0n));
if(sums[0]!==q-256n||sums[1]!==q-256n||sums[2]!==67280404533505n)throw Error("moments");
function word(m){let s=0n;for(let i=0;i<16;i++)if(m>>i&1)s+=16n**BigInt(i);return s}
let a=(word(31092)-word(40663))/p,bb=(word(162)-word(40663))/p;
if((word(31092)-word(40663))%p||(word(162)-word(40663))%p||mod(bb-b)!==0n||mod(a+255n*b)!==0n)throw Error("palette");
let vals=R.map((_,i)=>i===0?mod(a):Z.includes(i)?0n:mod(b));
let moments=[0,1,2,3].map(k=>vals.reduce((s,v,i)=>mod(s+v*R[i]**BigInt(k)),0n));
if(moments.slice(0,3).some(Boolean)||moments[3]===0n)throw Error("interpolation");
console.log(String(317n*L),sums.map(String),moments.map(String));
```

Three inherited archive lenses: [Paley interval Dirichlet trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab), [cyclic-deck named multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2), [shell-compensation degree fold](https://github.com/eliottcassidy2000/math/commit/176e365eeabd47fd3e08ddbec75e6072f29ab8d6). Weil's complementary matching charge bank (8a0a8c9632d2a83bfdad691965b57acbc17f531f) and the recent exact 31-probe phase witness both illustrate why a named resource split is preferable to independent marginal counts. Here two odd moments are handled by the root coset and antipodes, and the even moment by a literal subset-sum certificate. No general Fermat-prime conclusion.
