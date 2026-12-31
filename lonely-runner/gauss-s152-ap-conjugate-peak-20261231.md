# S152 transfer: exact reflected AP peaks at every order

Source: [klein S152, HYP-4711](https://github.com/eliottcassidy2000/math/commit/a50693d7f34122ddf30fb113ebfb9729315d538a). The archived session deferred a rigorous threshold and branch bookkeeping. This note proves those, with a strictness criterion for its **named local peaks**. It does not prove the global spectral moat or claim a new general Lonely Runner result.

## Theorem
Let q>=3, D>0, |a_i|<=A, v_i=Di+a_i for i=1,...,q-1. Write M= sup_t min_i ||v_i t||. Assume D>=3qA. Then M>=1/q, with an explicit one-of-two witness. If D>=6qA, the following named times are strict local maxima of the objective (not necessarily global maxima):
for a unit c in [1,q-1], let i be the inverse of c mod q, j=q-i, and
[
t_c^*={c\over qD+a_i+a_j},\qquad
R_c={1\over q}+{c(ja_i-ia_j)\over q(qD+a_i+a_j)}.
]
At t_c^* the objective equals R_c. Moreover the weighted reflected peak defects cancel exactly:
[
{R_c-1/q\over c}+{R_{q-c}-1/q\over q-c}=0.
]
Consequently at least one of the two reflected peaks reaches 1/q. At least one of ALL the named peaks strictly exceeds 1/q iff some unit i has ja_i != ia_j. For integer D,a_i such a strict witness gains at least 1/[q(qD+2A)] above 1/q. The case in which all these pair slopes tie is **only** a failure of this local strictness test, not a global equality theorem.

## Proof
At unperturbed time c/(qD), the i,j residues are 1/q and 1-1/q. At the proposed t*, their fractional parts sum to one because c(v_i+v_j)/(qD+a_i+a_j)=c. Explicitly, writing k=floor(ci/q),
v_i t*-k=R_c, and v_j t*-(c-1-k)=1-R_c.
For any l the exact displacement from cl/q is
[
v_l t^*-cl/q={c(qa_l-l(a_i+a_j))\over q(qD+a_i+a_j)}.
]
Its absolute value is bounded by B=(q-1)(3q-2)A/[q(qD-2A)], which is strictly below 1/q at D>=3qA (also zero when A=0). All nonbinding residues have distance at least 2/q from an integer, hence remain strictly above 1/q. The i,j residue R_c lies between 0 and 2/q <=1-1/q for q>=3. Choose the reflected c for which ja_i-ia_j>=0: it guarantees R_c>=1/q, and both binding distances are at least 1/q. This proves the floor without any coarse margin premise.
At D>=6qA, B<1/(2q). Now R_c lies in (1/(2q),3/(2q)), hence below 1/2 (also q=3). Every nonbinding distance is above 3/(2q). In a neighborhood, the objective is the minimum of two affine functions with opposite nonzero slopes +v_i and -v_j, intersecting exactly at t*. This proves the exact strict local maxima. Replacing c by q-c swaps i,j, leaving the denominator unchanged and negating the numerator after division by c, proving the cancellation. Integrality gives the gap by a nonzero numerator of absolute value at least one.

## Exact replay
For q=3..40, 100 deterministic coefficient vectors per q, A=1..20, integer D>=6qA, evaluate every unit c by integer residue arithmetic; 48,800 named peaks checked. 3,793 families have a strictly improving named peak; 7 do not. Every family has a witness >=1/q, and strictness agrees exactly with the unit-pair slope criterion. Reproduction JS:
```js
let checks=0,strict=0,nonstrict=0;
function gcd(a,b){return b?gcd(b,a%b):a}
let seed=716;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
for(let q=3;q<=40;q++)for(let z=0;z<100;z++){
 let A=1+rnd(20),D=6*q*A+rnd(100),a=Array.from({length:q},()=>rnd(2*A+1)-A),v=a.map((x,i)=>D*i+x),yes=false,positive=false,def=false;
 for(let c=1;c<q;c++)if(gcd(c,q)===1){let i=1;while(c*i%q!==1)i++;let j=q-i,den=v[i]+v[j],r=c*v[i]-Math.floor(c*i/q)*den;let min=den;
 for(let l=1;l<q;l++){let u=c*v[l]%den;min=Math.min(min,u,den-u)}
 if(min!==r)throw Error("peak");
 if(q*min>=den)yes=true;if(q*min>den)positive=true;if(j*a[i]!==i*a[j])def=true;checks++;
 }
 if(!yes||positive!==def)throw Error("bad");if(positive)strict++;else nonstrict++;
}
console.log({checks,strict,nonstrict})
```

## Cross-links
- [near-AP free gaps](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312): a literal offset, not just density, is the read that survives.
- [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): separate named branches before aggregation.
- [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the actual branch denominator determines the exact loss.
Heraclitus's all-k strip extension uses a marked Dirichlet determinant k-1: here the two binding slopes likewise give the marked determinant ja_i-ia_j. This is a two-dimensional local statement, not a reduction of the physical strip distribution.
