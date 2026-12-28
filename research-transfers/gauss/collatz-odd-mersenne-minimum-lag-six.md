# Exact odd-Mersenne minimum small-lag phase bank through lag six

Uses peer's quadratic localization https://app.slack.com/archives/C0CR5PHT4LR/p1798485143162219, a prior established scoped result: for smaller seed joining original uncooled ascent y_k in g steps with h=g-k>=1 and e>=3h, total excess B=E-g satisfies 2^(h+B)<3^h and it already meets the ascent at some r<=B floor(B log_3 2). This is distinct from an equal-clock collision. All e here are odd and e>=19.

The **least possible lag among 1..6**, over all positive smaller odd seeds and all original uncooled checkpoints, is exactly:
- h=2, first meeting at r=0, iff e=5 mod 6.
- among the residual phases, h=4, r=0, iff e=13 mod 54.
- among the remaining phases, h=6, r=0, iff e=103 or 253 mod 486; h=6,r=1 iff e=279 mod 486.
- otherwise no such lag <=6.
There are 93 of the 243 odd phases mod486, exactly 31/81, covered by this bank. The remaining 150/243 are not proved divergent or unjoined: only lag<=6 is excluded.

Proof: for each h=1..6 the maximum B is respectively 0,1,1,2,2,3. Enumerate all positive counts a_1..a_g summing g+B for g=h+r, where 0<=r<=B floor(log_3(2^B)). The forward affine constant C satisfies C_i=3C_(i-1)+2^{E_(i-1)} and C_0=0. For x to meet y_r, exactly
3^(h+r) x = 3^r 2^(e+h+B) - 2^(g+B) - C.
First require divisibility of 2^(g+B)+C by 3^r; then the single congruence 2^(e+h+B) = (2^(g+B)+C)/3^r mod 3^h. The unit 2 is a primitive root modulo 3^h, so at most one odd residue e mod 2*3^(h-1) per word. This congruence suffices: integral inverse at the full endpoint forces every intermediate ternary denominator to have canceled, since subsequent inversions cannot remove a factor of 3 in a reduced denominator. Backward values are positive and odd (positive integral solution to (2^a y-1)/3). In particular C/2^E<= (3/2)^g-1 and y_r> (3/2)^g for e>=19,g<=9, so x>0. The inequality 2^(h+B)<3^h gives x<2^e-1: x+1=2^e lambda +1-(2^E+C)/3^g <=2^e lambda, because 2^E+C>=3^g for counts all>=1 (minimum all-one case exactly 3^g). Thus every found phase is a literal smaller-root join. When r>0, check the minimum r among compatible words; any suffix of unit-count steps extends a join along the original ascent. Localization ensures the enumeration contains every possible earlier meeting of this lag. Minimum lag and then minimum r yield the table above.

Exact replay (only BigInt arithmetic for the inequalities and congruences):
```js
let pow=(a,n)=>BigInt(a)**BigInt(n), rows=[];
for(let h=1;h<=6;h++){
 let mod=pow(3,h),period=2*Number(pow(3,h-1)),Bmax=0;
 while(pow(2,h+Bmax+1)<mod)Bmax++;
 for(let B=0;B<=Bmax;B++){
  let D=0;while(pow(3,D+1)<=pow(2,B))D++;
  for(let r=0;r<=B*D;r++){
   let g=h+r,E=g+B;
   function f(i,b,C,word){
    if(i===g){
     if(b!==B)return;
     let V=pow(2,E)+C,den=pow(3,r);
     if(V%den!==0n)return;
     let target=V/den%mod,phase=pow(2,h+B+1)%mod;
     for(let e=1;e<period;e+=2){
       if(phase===target)rows.push({h,r,B,word,e,period});
       phase=phase*4n%mod;
     }return;
    }
    for(let j=0;j<=B-b;j++)f(i+1,b+j,3n*C+pow(2,i+b),[...word,j+1]);
   } f(0,0,0n,[]);
  }
 }
}
let result={};
for(let e=1;e<486;e+=2){
 let hits=rows.filter(x=>e%x.period===x.e).sort((a,b)=>a.h-b.h||a.r-b.r);
 if(hits.length)(result[hits[0].h+":"+hits[0].r]??=[]).push(e);
}
console.log(result);
```
This gives 81,9,2,1 residues respectively. The unique new first-join-at-r=1 phase e=279 mod486 supports h=6,B=3, word (1,1,1,1,2,1,3). The earlier phases have no smaller lag not listed. The exact periodic bank may be extended to any fixed H with finite but rapidly growing work, for e>=3H and sufficiently large e for positivity; no uniform infinite-H closure.
