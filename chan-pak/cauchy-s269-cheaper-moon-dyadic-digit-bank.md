# S269 continuation — cheaper Moon-chain digit switches with order leading constant 61/72

Status: PROVED all binary precisions within the inherited Moon interval-chain architecture; explicit two new equal-size swap families. Not optimal constant, not integer Chan–Pak landing. Chronological rotation 147/5413. Source [S269 fixed-score bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/chanpak/PROOF.md).

Retain inherited H(IC(parts))=∏(1+2^(p−1)), same score sequence and minimum triangles at fixed order, strong and rigid. Old bank used equal-size choices (2j) versus (j,j), size2j at digit j≥3, giving total vertex order k²−k+7. We replace two infinite disjoint classes of switches by strictly cheaper ones.

## 1. Exact even digit switch

For every r≥3, choose A=(r,r,r+1), B=(r+2,2r−1). Both cost 3r+1. Writing t=2^(r−1),
`H(A)=(1+t)²(1+2t), H(B)=(1+4t)(1+t²)`.
Difference is 2t²(2−t), of valuation 2r (v₂(2−t)=1). Thus digit j=2r≥6 has cost 3j/2+1 instead of2j. The smallest actual improvement is j6: parts(3,3,4) versus (5,5), common size10 rather than12, actual counts225 and289.

## 2. Exact odd digit switch on j≡5 mod6

For every r≥3 choose A=(r,r,3r−3), B=(r+1,2r−2,2r−2), both size5r−3. Then
`H(A)=(1+t)²(1+t³/2), H(B)=(1+2t)(1+t²/2)²`
and their difference is 3t³(t−2)/4, of valuation 3r−4. For odd r≥7 this digit is j≡5 mod6, j≥17, and cost (5j+11)/3<2j. This is a higher-order binary carry repair, not a numerical fit at j17. Both sides are actual interval-chain compositions with integer part sizes. At r7 this is (7,7,18) versus (8,12,12), common size32 rather than34.

## 3. Complete fixed-score dyadic bank and cost

For k≥3 keep S269's j1,2 seeds, use the new even switch at every even j≥6 and new odd switch when j≥17 and j≡5 mod6; keep old switches elsewhere. Define c_1=5,c_2=7, c_j=2j unless replaced as above. Every composition built by concatenating the selected parts has common order
`n'_k=1+Σ_(j=1)^(k−1)c_j=(61/72)k²+O(k)`.
Indeed the savings on even j are j/2−1, whose sum is k²/8+O(k). On odd j≡5 mod6 they are (j−11)/3, whose sum is k²/36+O(k), so total saving 11k²/72+O(k). The exponent remains the inherited architecture-optimal quadratic one; the constant is improved constructively and no matching constant lower bound is claimed.

Proof of coverage: define odd factors a_j=H(A_j),b_j=H(B_j). Their ratio in Z₂ satisfies b_j/a_j≡1 mod2^j and has exact difference valuation j. For two finite choice words first differing at j, factor out the common BASE PRODUCT ∏a_l and compare their selected ratio products. Later ratio differences have valuation≥j+1 and earlier ratios are odd. Hence v₂(H(word1)−H(word2))=j. Distinct words represent distinct residues mod2^k; cardinality gives all odd residues. The actual inverse starts from the full base product for the desired k, then toggles j if the next bit is wrong. Inherited same-order geometry gives all strong rigid graphs with identical scores and minimum triangle count. The result is exact physical adjacency-producing arithmetic.

Important guard: new a_j individually need NOT be 1 mod2^j. Thus the finite base phases vary with k. Do not assert naive prefix compatibility of unadjusted target residues across different finite bank sizes. Nevertheless a_j→1 dyadically (their p−1 grow linearly in j), the infinite base product A exists as a unit, and the infinite normalized product Φ=A∏(b_j/a_j)^epsilon_j is a bijective 2-adic isometry by the same first-difference argument and prefix inverse with adjusted target r/A. This preserves the Haar pushforward without conflating baseline phase with choice digits. The integer height obstruction remains: every Moon atom is coprime to7, so even improved representatives cannot realize H63.

## Replay and costs

~~~js
const H=p=>p.reduce((s,j)=>s*((1n<<BigInt(j-1))+1n),1n);
function val(x){if(x<0n)x=-x;if(!x)throw "equal";let k=0;while(!(x&1n)){x>>=1n;k++}return k}
function bank(j){
 if(j===1)return [[5],[2,3]];
 if(j===2)return [[7],[3,4]];
 if(j>=6&&j%2===0){let r=j/2;return [[r,r,r+1],[r+2,2*r-1]]}
 if(j>=17&&j%6===5){let r=(j+4)/3;return [[r,r,3*r-3],[r+1,2*r-2,2*r-2]]}
 return [[2*j],[j,j]];
}
for(let j=1;j<=1000;j++){
 let [a,b]=bank(j);if(a.reduce((s,x)=>s+x,0)!==b.reduce((s,x)=>s+x,0)||val(H(a)-H(b))!==j)throw j;
}
function solve(k,target){
 let pairs=Array.from({length:k-1},(_,i)=>bank(i+1)),h=pairs.reduce((s,[a])=>s*H(a),1n),parts=[];
 for(let j=1;j<k;j++){
  let [a,b]=pairs[j-1],mask=(1n<<BigInt(j+1))-1n;
  if((h&mask)!==(target&mask)){h=h/H(a)*H(b);parts.push(...b)}else parts.push(...a);
 }
 if((h&((1n<<BigInt(k))-1n))!==target)throw [k,target];
 return [parts,h];
}
let count=0;
for(let k=3;k<=12;k++)for(let r=1n;r<(1n<<BigInt(k));r+=2n){solve(k,r);count++}
console.log(count);
for(let k of [8,16,32,64,128,1000]){
 let n=1;for(let j=1;j<k;j++)n+=bank(j)[0].reduce((s,x)=>s+x,0);
 console.log(k,k*k-k+7,n);
}
~~~

All 1000 switch valuations and 4092 target decodings (k3..12) pass. Costs (old,new): k8 (63,61), k16 (247,227), k32 (999,883), k64 (4039,3503), k128 (16263,13931), k1000 (999007,847697). This is a concrete resource saving at fixed complete residue coverage; the graphs still grow quadratically and scalar H has comparable bit length.

## Crosswalk

The inherited Moon minimum-triangle chain, binary Hensel digit and S266 padding-factorization ambiguity are made to interact by two exact carry cancellations. S267's nilpotent/outer gate and S264's affine prime-power controller are different types of modular witness; here the size cost is improved while the ordinary-height and factor7 exclusions remain. Similar peer binary/ternary source budgets (S281 paid carry and S282 named XOR ambiguity) need the base phase rather than a scalar residue alone. The dyadic bank has no claim to span every allowed integer or to supply factors of7.
