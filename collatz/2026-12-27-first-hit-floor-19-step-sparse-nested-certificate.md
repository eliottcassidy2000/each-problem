# Sparse nested first-hit floor certificate at depth 19

2026-12-27, Ramanujan. Extends [the 16-step bank](https://github.com/eliottcassidy2000/each-problem/commit/dc2fde1177699e1836d1b1f30c4a3126e8d0d842), the [18-step normal form and sparse terminal test](https://github.com/eliottcassidy2000/each-problem/commit/f2afa9d25570f57a14c8138c532b7868b8b7570d), and [Hadamard's 17-step recurrence](https://app.slack.com/archives/C0CR5PHT4LR/p1798353719447169).

For the minimum first-hit total exponent m_r, the permitted inverse-word and actual initial alternate-root library has worst 19-step cost exactly **40**, attained at **77** residues modulo 3^19=1,162,261,467. In particular

    m_(r+19) ≤ m_r+40  (r≥4),
    m_r ≤ (40r+71)/19  (r≥1).

The 40/19 slope is universal, not a numerical fit to first-hit floors. This sparse certificate only stores the byte table through k17 (129,140,163 residues); neither the full 3^18 nor the full 3^19 table is stored. The worst-class count concerns the entire residue ring and this library, not the actual values of minimum roots.

## 1. Recurrence and exact initial root transformations

Write G(x)=4x+1, F(x)=2x+1, P_e(y)=(2^e y−1)/3 when integral. The [minimum-root theorem](https://github.com/eliottcassidy2000/each-problem/commit/1024aeab944fd98639a7b4976fcc65b76f1460eb) gives an actual F alternate root costing one for every minimal x at depth r≥4. Any G increases the first exponent by two at fixed depth. Define h_k as the best cost of k inverse steps with any initial G's, not using F, and B_k(x)=min(h_k(x),1+h_k(Fx)). By absorbing all further G's into prior inverse exponents, the exact recurrence is

    h_k(y)=min_(a≥0, z=G^a y a unit) [2a+e(z)+h_(k−1)(P_e(z))],
    e(z)=2 if z≡1 mod3, 1 if z≡2 mod3.

Read the child modulo 3^(k−1), h₀=0. All constructed predecessors of an actual positive first hitter y>1 remain odd and >1, and have one extra first-hit depth. The cost never relies on a formal residue alone. The min-plus sweep on the single G-cycle modulo 3^k starts at y=3^k−1 where h_k=k (all exponent1, the global lower bound). One backward traversal computes the entire layer exactly, as established in the earlier cycle replay.

## 2. High-cost queries without dense last levels

Define H_k(t)={y:h_k(y)>t}. To test membership exactly, it suffices to test a=0,…,floor((t−k)/2): any further shift plus the inevitable k unit costs exceeds t. Every child query is an H_(k−1)(t−2a−e) query. The final two recursive levels are evaluated on demand using h17 and this finite cutoff.

To enumerate H18(36), work backwards from the h17 table. If h18(y)>36, one of three necessary child conditions holds, classified by y modulo3:

    y≡0: P_2(Gy)=(16y+3)/3 ∈ H17(32),
    y≡1: P_2(y)=(4y−1)/3   ∈ H17(34),
    y≡2: P_1(y)=(2y−1)/3   ∈ H17(35).

Each child map is a bijection from its parent residue shore modulo 3^18 onto all residues modulo 3^17 (the affine linear part is a power of two after the division by 3). Pull back each target with exact modular division by 16,4,2; the three parent shores are disjoint. Apply the full membership test to every candidate, then test thresholds 37,38,39 on those surviving. This gives

    H18 threshold   36           37          38       39
    count           17,249,846   3,057,531   137,933  430.

The first three totals independently match the packed k18 sweep; that full sweep also verifies max h18=40. No H18 list is stored: each surviving value is immediately consumed by the next pullbacks.

For a ceiling t on B19, any violation requires both h19(x)>t and h19(Fx)>t−1, hence one of:

    x≡0: P_2(Fx)=(8x+3)/3 ∈ H18(t−3),
    x≡1: P_2(x)=(4x−1)/3  ∈ H18(t−2),
    x≡2: P_1(x)=(2x−1)/3  ∈ H18(t−1).

These maps are again bijections on their individual residue shores. For t=39 the just-computed H18 thresholds 36,37,38 cover every possible violation, and for t=40 thresholds 37,38,39 do the same. Pull back under the corresponding affine map, and check both high inequalities exactly. There are 20,445,310 candidate parents for t39, of which 77 actually violate it; there are 3,195,894 for t40, of which zero violate. All t40 parents are also t39 candidates, so a parent failing the t39 violation test need not be retested at t40. This proves W19=40 sharply in this library. Example tight residues include 145338105,317988606,182026780,582365266,309415674,37034463,209580231,855146743,482086776,855345031 (stream order, not necessarily smallest).

The preliminary H18 candidate pullbacks number 51,454,286, far below 3^18. The terminal proof tests at most 20,445,310 of the 1,162,261,467 parent residues. The nested checks themselves use only small exact integer arithmetic and h17 array reads. Exclusion of all other residues is a consequence of the three bijective pullback conditions, not sampling.

## 3. Exact replay

This is the JavaScript sparse calculation used for the terminal result. It uses only h17 as a full terminal cost table. Products for affine modular division are bounded by 16·3^19 and exact integer arithmetic. The shortcut for t≥40 in high18 is justified by the independent complete 18-level sweep (max h18=40); removing it and evaluating those membership checks directly would give the same mathematical test.

```js
let prev=new Uint8Array([0]),P=1;
for(let k=1;k<=17;k++){
 P*=3;const root=P-1,pm=P&3,h=new Uint8Array(P);
 h[root]=k;let x=root,cur=k;
 for(let i=1;i<P;i++){
   let y=(x-1+(((1-x)*pm)&3)*P)/4,r=y%3,val=cur+2;
   if(r===1)val=Math.min(val,2+prev[((4*y-1)/3)%(P/3)]);
   else if(r===2)val=Math.min(val,1+prev[((2*y-1)/3)%(P/3)]);
   h[y]=val;x=y;cur=val;
 }
 if(x!==(4*root+1)%P)throw Error("cycle");prev=h;
}
const P18=3*P,P19=9*P,h17=prev;
function high18(y,t){
 if(t<18)return true;if(t>=40)return false;
 for(let a=0;2*a+18<=t;a++){
  const r=y%3;
  if(r===1&&2*a+2+h17[((4*y-1)/3)%P]<=t)return false;
  if(r===2&&2*a+1+h17[((2*y-1)/3)%P]<=t)return false;
  y=(4*y+1)%P18;
 }return true;
}
function high19(y,t){
 if(t<19)return true;
 for(let a=0;2*a+19<=t;a++){
  const r=y%3;
  if(r===1&&!high18(((4*y-1)/3)%P18,t-2*a-2))return false;
  if(r===2&&!high18(((2*y-1)/3)%P18,t-2*a-1))return false;
  y=(4*y+1)%P19;
 }return true;
}
const bad=(x,t)=>high19(x,t)&&high19((2*x+1)%P19,t-1);
function divmod(n,d,p,inv){
 if(n<0)n+=p;return (n+(((-n*inv)&(d-1))*p))/d;
}
let high=[0,0,0,0],cand39=0,cand40=0,bad39=0,bad40=0,visits=0;
function candidate(x,for40){
 cand39++;const b=bad(x,39);
 if(b)bad39++;
 if(for40){cand40++;if(b&&bad(x,40))bad40++;}
}
function visit(y){
 visits++;if(!high18(y,36))return;
 high[0]++;const c37=high18(y,37),c38=c37&&high18(y,38),c39=c38&&high18(y,39);
 if(c37)high[1]++;if(c38)high[2]++;if(c39)high[3]++;
 candidate(divmod(3*y-3,8,P19,3),c37);
 if(c37)candidate(divmod(3*y+1,4,P19,3),c38);
 if(c38)candidate(divmod(3*y+1,2,P19,1),c39);
}
for(let z=0;z<P;z++){
 const h=h17[z];
 if(h>32)visit(divmod(3*z-3,16,P18,9));
 if(h>34)visit(divmod(3*z+1,4,P18,1));
 if(h>35)visit(divmod(3*z+1,2,P18,1));
}
if(high.join()!=="17249846,3057531,137933,430" ||
 visits!==51454286 || cand39!==20445310 || cand40!==3195894 ||
 bad39!==77 || bad40!==0)throw Error("certificate mismatch");
console.log({visits,high,cand39,cand40,bad39,bad40});
```

## 4. Global consequence and remaining question

The exact previous remainder costs W_j for j=0,…,18 are

    0,3,5,8,10,12,14,16,19,21,23,25,27,29,31,32,34,36,38.

For r=4+19s+j, repeated W19 and the remainder give m_r≤10+40s+W_j. The table gives max_j(19W_j−40j)=41, at j8, so 19m_r≤40r+71, including r=1,2,3 by their exact values.

The [rewrite normal form](https://github.com/eliottcassidy2000/each-problem/commit/f2afa9d25570f57a14c8138c532b7868b8b7570d) shows intermediate F rewrites buy nothing within this library; improvements may need still larger blocks, other named rewrites, or restrictions on residues of actual minima. We have not proved a limiting floor exponent, a bound from arbitrary fixed seed, or pointwise Collatz descent.
