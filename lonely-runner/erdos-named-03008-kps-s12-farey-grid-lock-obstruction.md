# Transfer 726 — Farey-grid-lock obstruction to local rigidity
Source [KPS S12 actual reflection](https://github.com/eliottcassidy2000/math/blob/69a9a40a3dfc926a7776f4570c72e980a1c5a14b/07-reflections/the-loose-branch-is-the-lrc13-second-value-gap-kps-S12.md), logical index 3008, full receipt 69a9a40a3dfc926a7776f4570c72e980a1c5a14b. The second-value gap above 1/13 and below 2/25 is OPEN outside the previously certified finite ranges. Source correctly requires globally best merge point, not only a local binding pair. We give an exact quantified obstruction to replacing that global requirement by one entire rational grid plus the local opposite binding.

For reduced r/q with 1/13<=r/q<2/25, define a grid lock as a folded residue set A⊆{r,...,floor(q/2)} containing r, with min_{a∈A}||ha/q||<=r/q for every integer h. This means the ENTIRE q-grid has maximum exactly r/q (h=1 attains it). For any actual 12-speed family with M=r/q at a rational time k/q, gcd(k,q)=1, its folded residues after multiplication by k must be a grid lock, and a local maximum must have opposite slopes (thus two physical speeds of signed residues +r and -r).

Find the minimum number of distinct folded residues by the following exact set-cover problem: for each a define mask B_a={h=1,...,floor(q/2): min(ha mod q,q-(ha mod q))<=r}. Require a=r first and hit every uncovered h via its incidence clause on other a. Discard supersets of clauses. Branch over the smallest clause, deleting clauses hit by a chosen residue; a greedy disjoint clause packing bounds the remaining number of choices below. Iterative deepening gives the exact minimum when a satisfying leaf is first found.

## Complete first fourteen reduced grid candidates (numerators ≤9)
| r/q | min distinct | certificate A | nodes |
|---|---:|---|---:|
| 1/13 | 6 | 1,6,4,3,5,2 | 11 |
| 3/38 | 6 | 3,18,13,19,7,5 | 25 |
| 4/51 | 7 | 4,24,17,13,10,7,9 | 201 |
| 5/63 | 7 | 5,30,21,9,6,16,26 | 148 |
| 5/64 | 6 | 5,32,27,21,12,11 | 28 |
| 6/77 | 8 | 6,36,11,25,19,16,7,17 | 332 |
| 7/88 | 7 | 7,44,37,29,8,15,36 | 888 |
| 7/89 | 9 | 7,42,8,29,9,23,35,38,11 | 54126 |
| 7/90 | 7 | 7,45,30,37,23,12,24 | 3922 |
| 8/101 | 9 | 8,47,31,25,46,15,21,34,36 | 74546 |
| 8/103 | 9 | 8,48,32,51,31,15,47,40,11 | 73364 |
| 9/113 | 10 | 9,52,10,35,29,23,20,49,25,54 | 1804269 |
| 9/115 | 8 | 9,55,14,37,23,30,32,25 | 29951 |
| 9/116 | 7 | 9,58,49,38,47,20,11 | 20274 |

All 2,062,085 exact search nodes, no caps hit in this displayed bank; r=2 has no reduced fraction in the interval. The proof and replay concern these fourteen candidates only. Later search at r>=10 encountered caps, not part of the result.

## Realizable primitive local locks with large global margin
Every displayed row has at most ten classes, so add a second r residue and an opposite -r residue: choose M any multiple of q with M≥20q. Start with physical speeds M+a for every a∈A, then add M+q-r and M+q+r. Fill to twelve with M+(j+1)q+r, using j equal to the current size of the list. All are distinct within [M,2M); the two speeds M+r and M+q+r are coprime because gcd(q,r)=1. The folded residue set is unchanged. The q-grid maximum remains r/q exactly. At t=1/q the opposite signed r binding sites yield a strict local maximum (one active function falls in each time direction). But at t=1/(4M) all twelve phases lie in [1/4,1/2) so the global margin is at least 1/4. This is a primitive non-AP family at arbitrarily large heights; it is not a gap violator. It proves the equioscillation and full single-grid check by themselves cannot disprove ANY displayed Farey value as a candidate LOCAL maximum. It does not refute a stronger test that retains all merge denominators or uses global rational intervals.

The min-class table is also the minimum physical cardinality minus one if opposite binding is required but not primitive gcd: add the signed -r site. For primitive gcd we used one extra same-sign site, still within twelve. We do not assert all minimal primitive realizations require that extra site.

## Exact replay
```js
function solve(r,q){
 const m=q>>1,F=(1n<<BigInt(m))-1n,mask=a=>{
   let b=0n;for(let h=1;h<=m;h++){let x=h*a%q;
     if(Math.min(x,q-x)<=r)b|=1n<<BigInt(h-1)}return b};
 const A=Array.from({length:m-r+1},(_,i)=>[r+i,mask(r+i)]),rem=F^A[0][1];
 let clauses=[];
 for(let h=0;h<m;h++)if(rem>>BigInt(h)&1n){
   let b=0n;for(let i=1;i<A.length;i++)if(A[i][1]>>BigInt(h)&1n)b|=1n<<BigInt(i);
   clauses.push(b);
 }
 const pop=x=>{let n=0;while(x){x&=x-1n;n++}return n};
 clauses=[...new Set(clauses)].sort((a,b)=>pop(a)-pop(b));
 clauses=clauses.filter((a,i)=>!clauses.slice(0,i).some(b=>(b&a)===b));
 let nodes=0,best=null;
 function rec(C,k,sel){
   nodes++;if(!C.length){best=sel;return true}if(!k)return false;
   let used=0n,num=0;for(let e of C)if(!(e&used)){
     used|=e;num++;if(num>k)return false;
   }
   let e=C[0];while(e){
     let bit=e&-e;e^=bit;let i=bit.toString(2).length-1;
     if(rec(C.filter(c=>!(c&bit)),k-1,[...sel,A[i][0]]))return true;
   }return false;
 }
 for(let k=0;k<=10;k++)if(rec(clauses,k,[r]))break;
 return {r,q,min:best?.length,best,nodes};
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let r=1;r<=9;r++)for(let q=Math.floor(25*r/2)+1;q<=13*r;q++)if(gcd(r,q)===1){
 let z=solve(r,q),M=20*q,w=z.best.map(a=>M+a);
 w.push(M+q-r,M+q+r);while(w.length<12)w.push(M+(w.length+1)*q+r);
 if(w.reduce(gcd)!==1||new Set(w).size!==12||Math.max(...w)>=2*M)throw Error("lift");
 let best=0;for(let h=1;h<q;h++)best=Math.max(best,Math.min(...w.map(v=>{
   let x=v*h%q;return Math.min(x,q-x)
 })));
 if(best!==r)throw Error("grid");
 console.log(z);
}
```

Archive lenses: [composed-grid realization with actual phase check](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19200-L19208), [dihedral parity descent](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37000-L37007), [forbidden H finite evidence versus maximizer branches](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63100-L63107). Littlewood's [integer dilation boundary register](https://github.com/eliottcassidy2000/each-problem/commit/d07a47bae5deaa5b9bb1d836679215fd8233a1a1) retains named boundary subgroups; the q-grid here likewise keeps every boundary sample but still forgets physical between-grid motion. Next: require simultaneous locks across several named pair-sum grids at the same physical height and identify which finite closure first forces a new witness.
