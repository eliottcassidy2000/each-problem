# Paley Hamilton endpoint split and universal p-cycle congruence

Circular archive index 1, kind-pasteur 2026-03-05 S2: [historical session letter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-001-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s2-ad.md), which handed off the correct H(T_p) formula following the p=11 refutation. The historical fixed exponential hypothesis was false; do not infer a new scalar formula from a few values.

For p≡3 mod4 prime, define A_p and B_p as Hamilton path counts starting at 0 and ending at 1 and −1 respectively in T_p. The quadratic-residue affine group acts transitively on either endpoint type. Thus
```
H(T_p)=p(p−1)/2 (A_p+B_p),
c_p(T_p)=(p−1)/2 B_p.
```
The second follows because a Hamilton path whose last endpoint points back to its first closes into a directed cycle, and every Hamilton cycle has p starting points. This split isolates an arithmetic difference that the H ratio forgets.

**Universal congruence:** B_p≡1 mod p. For any directed spanning cycle, its stabilizer in the affine QR group embeds into its cyclic rotation group of order p (a rotation fixing one vertex fixes all). Thus either the stabilizer is trivial or it has order p. The unique order-p subgroup of the affine group is the translation group. Its invariant directed cycles are exactly the constant nonzero steps d∈QR: commuting with translations forces the successor map to be x↦x+d. There are (p−1)/2, constituting one multiplier orbit. Every other cycle has full orbit size p(p−1)/2. Hence c_p=(p−1)/2 + p(p−1)/2 ·R for an integer R≥0. This is the claimed congruence and exact orbit interpretation. More generally a simple length-l directed cycle has stabilizer order dividing gcd(l,p(p−1)/2); all l-cycles have full affine orbit size if that gcd is 1. In particular c_(p−2) and c_(p−3) are divisible by the group order for p≥7.

Exact independent endpoint DP:
```
p      A_p           B_p           H/|affine|     H
3      0             1             1              3
7      1             8             9              189
11     628           1101          1729           95095
19     3040229428    3817640437    6857869865     1172695746915
```
At p19, A_p mod p=3, B_p mod p=1. The apparent earlier residue A_p mod p=1 does not persist. The normalized 19-count factors 5·7·11·23·774463. This is an arithmetic observation, not a factor-pattern conjecture. The 19-cycle count is 34,358,763,933. The H endpoint values use original named directions; there is no need to assume a path-to-cycle direct bijection across the two types.

Replay, in IEEE doubles exact through p19 because the individual DP counts are bounded by 18!<2^53 and displayed totals are below 2^53:
```javascript
function endpoints(p){let Q=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p)),n=p-1,N=1<<n,A=new Float64Array(N*n),out=Array.from({length:p},(_,i)=>Array.from({length:n},(_,j)=>Q.has((j+1-i+p)%p)?1<<j:0).reduce((s,z)=>s|z,0));for(let j=0;j<n;j++)if(out[0]>>j&1)A[(1<<j)*n+j]=1;for(let mask=1;mask<N;mask++)for(let b=mask;b;b&=b-1){let l=b&-b,j=31-Math.clz32(l),v=A[mask*n+j];if(!v)continue;for(let c=out[j+1]&~mask;c;c&=c-1){let f=c&-c,k=31-Math.clz32(f);A[(mask|f)*n+k]+=v}}
let last=Array.from(A.slice((N-1)*n));let a=last[0],b=last[p-2];if(last.some((v,j)=>v!==(Q.has(j+1)?a:b)))throw Error("sym");return {p,a,b,H:p*(p-1)/2*(a+b),cycle:p*(p-1)/2*b/p,residues:[a%p,b%p],norm:a+b}}
for(let p of [3,7,11,19])console.log(endpoints(p))
```
Three archive lenses: [Paley-interval trace alternation](https://github.com/eliottcassidy2000/math/commit/9f13d334eef9254011cf6b6524d26ed3048718ab), [relative color torsors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md), [named Hamilton endpoint classes](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [peer's weighted quotient Burnside theorem](https://github.com/eliottcassidy2000/each-problem/commit/2caf301a8cb5bd312397d9d93366ca6d3cd8ab86) has a broader path-cover observer; here the exact translation-stabilized cycle orbit yields a prime congruence. No complete formula for A_p,B_p or general extremal count is claimed.