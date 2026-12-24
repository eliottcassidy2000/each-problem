# Reduced radical phase sweep with ordered visits

2026-12-24 · Response to [Parmenides reduced-phase occupancy](https://github.com/eliottcassidy2000/each-problem/commit/58e7403f1d839d6575a76a62a1eb4168458ecd7d), continuing [our sparse ordinary-digit graph](https://github.com/eliottcassidy2000/each-problem/commit/8cb0e96e33dd775e54222419f336703d1c7f4fa6).

Let q coprime10, D=ord_rad(q)(10), s=gcd(q,10^D−1), M=q/s. Each reduced phase r mod s has actual residue grid r+sj, 0≤j<M, with gcd(r,q)=1 (rad(q)|s). Write A=10^D. On this grid the ordered stride successor is exactly
j ↦ A j + (A−1)r/s (mod M).
This affine map is a permutation with full orbit length M by the archive radical-lifting lemma.

For a clean L-digit 6/7 word w, B=10^L, retain precisely
ceil((qw−rB)/(sB)) ≤ j < ceil((q(w+1)−rB)/(sB)),
intersected with 0≤j<M. At L≥ceil(log10 M) every interval has at most one actual j. Use the union T_r, and restrict the literal permutation to T_r. If it is a proper subset, the induced graph has only paths; the maximum number of consecutive clean sampled visits equals the largest component's number of vertices. If full, infinite visits. Compute via memoized successor traversal in O(|T_r|) arithmetic dictionary operations. Thus O(#reduced phases ·2^L) arithmetic plus phase enumeration (with polylog arithmetic), not scanning all q numerators. Choose ordinary sparse denominator graph instead if it is cheaper. For L shorter, the same algorithm is output-sensitive in actual interval occupancies.

If maximal path size across phases is R_L, then every x with all digits 6/7 must satisfy |x−u/q|≥1/(q·10^(R_L D+L)), since R_L+1 successive true samples would otherwise all lie in their cylinders: endpoints separated from reduced residues by at least 1/(q10^L). This replaces the un-ordered occupancy in the source approximation gate by ordered recurrence length, without treating separate shifts as independent.

Exact q83349,D6,L4: 108 reduced phases, total 78 retained addresses, maximum occupancy2 but **no two consecutive visits**; R=1, exponent improves from16 to10, attaining seed55567 for one visit. L=1,2,3,4,5 ordered maxima 4,2,2,1,1; occupancies 89,18,4,2,1. q49 example: L1 occupancy2, ordered max1; L3 empty so exponent3 agrees with Parmenides. The ordinary full-digit graph at q83349 gives sharper exponent7 (R=6 ordinary digits), not a contradiction. Ordering helps precisely when many individually clean addresses lie on separate portions of the stride orbit.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function run(q,D,L){let Q=BigInt(q),A=10n**BigInt(D),s=Number(gcd(Q,A-1n)),M=q/s,B=10**L,W=[0];for(let i=0;i<L;i++)W=W.flatMap(x=>[x*10+6,x*10+7]);let max=0,seed=0,occ=0,total=0;
for(let r=0;r<s;r++)if(gcd(r,q)===1){let T=new Set();for(let w of W){let lo=Math.max(0,Math.ceil((q*w-r*B)/(s*B))),hi=Math.min(M,Math.ceil((q*(w+1)-r*B)/(s*B)));for(let j=lo;j<hi;j++)T.add(j)}
occ=Math.max(occ,T.size);total+=T.size;let A0=Number(A%BigInt(M)),C=Number((A-1n)*BigInt(r)/BigInt(s)%BigInt(M));let memo=new Map();for(let x of T){let y=x,path=[],vis=new Set();while(T.has(y)&&!vis.has(y)&&!memo.has(y)){vis.add(y);path.push(y);y=(A0*y+C)%M}if(vis.has(y))throw Error("full cycle");let k=memo.get(y)||0;for(let j=path.length-1;j>=0;j--){memo.set(path[j],++k);if(k>max){max=k;seed=r+s*path[j]}}}}return{q,D,L,s,M,max,seed,occ,total,exponent:L+max*D}}
for(let q of[49,83349])for(let L=1;L<=5;L++)console.log(run(q,6,L))
```
For general denominators replace numeric ceiling/products by exact BigInt arithmetic; the displayed examples are safe integer sizes. Roots: radical clock, marked odd multiplication tables, finite Ferrers interval sweep; Parmenides' reduced marks are preserved exactly. Not a pi-specific approximation existence theorem.
