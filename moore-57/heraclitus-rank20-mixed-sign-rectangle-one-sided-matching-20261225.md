# Rank20 Moore trade: the mixed-sign rectangle retains a physical pivot

25 Dec 2026. Conditional only on two actual degree-57 Moore graph adjacencies on the same 3250 vertices. Extends the [rank18 theorem](https://github.com/eliottcassidy2000/each-problem/commit/a07ab03c0da31069369c851403b29b979b60a29d) and [integer rank20 screen](https://github.com/eliottcassidy2000/each-problem/commit/35e7b2592d8e52bd37a85cb53987bfeb1793345b). No rank20 rigidity or existence conclusion.

In the same distinct-row residual H=XQX^T, choose j pivot coordinates J. Let V=diag(Q_J)1^T+1diag(Q_J)^T−2Q_J, s0=max(0,2j−q), r=max(0,s0−2). Define m_i^+ and m_i^- as the counts of missing ordered patterns e_i−e_a and e_a−e_i respectively for a≠i; each sums to M. A nonzero V_ij forces both opposite directions missing. If r>0, choose a nonzero minor of size r and a nonzero permutation term. Its rows and columns are individually distinct, so for some entry V_ij≠0 we have 2≤s=m_i^++m_j^-≤floor(2M/r). Also s≤M+1 because exactly the one missing pattern e_i−e_j is counted twice.

There are at least j−m_i^+−deg_V(j)≥j−s actual patterns u_a=e_i−e_a with a≠i,j and V_ja=0. Indeed after excluding i,j, at most m_i^+−1 and deg_V(j)−1 further sites are removed. Likewise there are at least j−s actual v_b=e_b−e_j with b≠i,j and V_ib=0, using m_j^- and deg_V(i)≤m_i^+. Presence forces V_ia=V_jb=0. If l=j−s≥2, choose l rows from each pool. The physical pools are disjoint (equality would require a=j,b=i).

The matrix entry H(u_a,v_b)=(V_ij+V_ab)/2. Every ordered cell with V_ab=0 has the same nonzero sign. If any such cell exists, its value is literally +1 or −1. For positive sign all u_a already share a B-neighbor, the physical pivot i (their i restriction is +1). Thus any v_b other than that one pivot can meet at most one u_a by a positive edge, since B has no square; the exception can meet at most l. If negative, all v_b share the A-neighbor pivot j and the symmetric bound holds. Hence the number E of clean cells is ≤2l−1, stronger than merely forbidding K2,2. If there are no clean cells the bound is automatic.

The distinguished missing union has size s−1. The reverse pattern e_j−e_i is also absent and belongs neither to that union nor to any cross cell. Every nonzero V_ab entry requires another distinct missing pattern e_a−e_b, with a,b≠i,j. Therefore at most M−s cross cells can have V_ab≠0, and E≥max(0,l²−M+s). Necessarily
    l²−2l+s+1 ≤ M
whenever l≥2. The signs matter: the two same-positive pools of the preceding screen do not automatically have one common physical pivot in the relevant graph.

Let M_mix be the least M admitting such s (or l<2), and M_same the previous integral rectangle threshold. Both are necessary, so replace the previous low-row loss by max(M_mix,M_same), leaving all other charges and the full layer-cake bound unchanged.

## Reproducible integer screen
```js
function cap(j,q){
 let s0=Math.max(0,2*j-q),L=Math.ceil(s0/2),r=Math.max(0,s0-2),m0=0,m1=0;
 if(r>0)for(let M=0;M<=j*(j-1);M++){
  let ok=false;
  for(let s=2;s<=Math.min(M,Math.floor(2*M/r));s++){
   let l=j-s,E=Math.max(0,l*l-M+s);
   if(l<2){ok=true;break}
   let a=Math.floor(E/l),b=E%l;
   if(E<=l*l&&l*a*(a-1)+2*b*a<=l*(l-1)){ok=true;break}
  }
  if(ok){m0=M;break}
 }
 if(r>0)for(let M=0;M<=j*(j-1);M++){
  let ok=false;
  for(let s=2;s<=Math.min(M+1,Math.floor(2*M/r));s++){
   let l=j-s;
   if(l<2||l*l-2*l+s+1<=M){ok=true;break}
  }
  if(ok){m1=M;break}
 }
 return Math.min(2*j*j-3*Math.max(0,j-Math.floor(q/2)),2*j*j-L-Math.max(m0,m1))
}
let fail=[],checks=0,reduced=0;
for(let q=5;q<=20;q++){
 let C=Array.from({length:q+1},(_,j)=>cap(j,q));
 for(let c=0;c<=20-q;c++)for(let t=q;t<=C[q];t++){
  let S=Math.min(2*t+q*(q-1)-Math.ceil(q/2)+q*c,q*(t+c)),rn=0,rd=1;
  for(let j=1;j<=q;j++){let a=Math.min(t,C[j]);if(a*rd>rn*j){rn=a;rd=j}}
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=BigInt((57-2*c)*ud-un),D=BigInt(ud),T=BigInt(t),W=3250n-T,E=57n*D-dn;
  let slope=(2n*dn+D)*W-2n*T*E,gap=(dn*dn-E*D-(T-1n)*D*D)*W+T*E*E;
  checks++;
  if(dn<=0n||slope<0n||gap<=0n){
   let R=Math.max(0,2*Math.ceil(Number(dn)*t/(2*ud))),V=57*t-R,w=3250-t;
   let a=Math.floor(R/t),b=Math.floor(V/w);
   let I=t*a*a+(R-a*t)*(2*a+1)+w*b*(b-1)+2*b*(V-w*b);
   if(R>57*t||(2*a+1-2*Math.floor((V-1)/w)>=0&&I>t*(t-1)))reduced++;
   else fail.push([q,c,t])
  }
 }
}
if(checks!==25872||reduced!==24||fail.length!==499)throw Error("screen");
```
The integer rounding operands are below 2^53 as in the previous exact screen. Full-rank capacities q=12..20: 251,292,342,390,447,501,566,627,699. Residual groups q,c: count [min,max]:
14,6: 11 [332,342]; 15,5: 14 [377,390]; 16,4: 47 [392,447]; 17,3: 61 [441,501]; 18,1: 12 [555,566]; 18,2: 77 [490,566]; 19,0: 20 [608,627]; 19,1: 119 [509,627]; 20,0: 138 [562,699]. This reduces 555 to 499 raw residual triples and eliminates three previous groups, but not the last high-rank window.

Three archive connections: [27-cell negative core wing matching](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/moore57-27-negative-core-cannot-fill-heavy-rectangle.md) uses unique shared line heads to force a matching; [mixed-pair antipode matching](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/erdos-straus-mixed-pair-antipode-matching.md) demonstrates that opposite direction labels alter the achievable budget; [two-semigroup pivots in Keller constant terms](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/heraclitus-keller-binomial-constant-term-two-semigroup-pivots-monomial-spectrum.md) separates input/output degree pivots even when their dimensions agree. The mathematical implication here is the physical one-neighbor constraint, not an implication between these other conjectures.
