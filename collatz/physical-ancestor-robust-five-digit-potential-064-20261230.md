# Uniform physical odd-ancestor exponent 16/25 by a five-digit robust potential
2026-12-30. Improves the peer's two-state uniform exponent .436588... in https://github.com/eliottcassidy2000/each-problem/commit/095b56af1eefdcab10a44ff1fd34d7bdc15065f0.

Use accelerated odd inverse w=(2^a u−1)/3, a>=1 with positive unit endpoint. Retain only a<=40. Virtual growth g=2^a/3 except a=1 use g=4/3, so actual w<g u and all g>=4/3. Let Q=3^5=243. For state r=u mod Q (unit), define a positive potential H(r). A genuine child residue modulo Q needs one additional digit of u. Rather than averaging that digit, take the MINIMUM over its three possibilities r+jQ modulo 3Q. This is an adversarial all-integer transfer, not a ternary Haar average.

For s=16/25, there is H with for every unit r and every j=0,1,2,
   ∑_{a<=40 legal, child unit} g_a^(-s) H(w mod Q) >= 1.01 H(r).
All 486 inequalities verified by exact integer arithmetic with lower rational gain weights. The least numerical ratio was 1.01391706193535. H is bounded above and below on the unit states, independent of u and R.

Use transition probabilities proportional to g^-s H(child). A path of multiplier M then has probability <= (max H/min H) M^-s. Stop at M>=R/B with B=max g among the finite choices, and M<=R. Every leaf has physical size <R u, depth O(log R), probability <=C R^-s. Hence at least cR^s leaves. As in the peer proof, take an initial off-cycle unit predecessor (one of two choices of exponent<=6, at most one can be on a cycle), and adjust R by a fixed factor. Different stopped leaves are distinct actual integers since the forward accelerated map is deterministic and the chosen new root is nonperiodic. Therefore every positive odd 3-unit has >=cR^(16/25) distinct positive odd unit ancestors below R u, with O(log R) odd steps. Combined with the terminal-marked sharp gain theorem this yields >=c t^.64 fresh odd visitors at the first successor of >=c_eta X/t² novel odd multiples of three, uniformly in the already established gain range. Not a convergence proof.

## Replay (JS)
Floating proposals are followed by the exact verifier; no numerical threshold is used in the theorem.
```js
const s=16/25,Q=243,P=729,cap=40;
let pow=[1];for(let a=1;a<=cap;a++)pow.push(2*pow[a-1]%P);
let H=Array.from({length:Q},(_,i)=>i%3?1:0);
for(let it=0;it<180;it++){
 let V=Array(Q).fill(0);
 for(let r=1;r<Q;r++)if(r%3){
  let best=Infinity;
  for(let j=0;j<3;j++){
   let total=0;
   for(let a=r%3===2?1:2;a<=cap;a+=2){
    let w=(pow[a]*(r+j*Q)%P-1)/3;
    if(w%3)total+=(3/2**(a===1?2:a))**s*H[w];
   }
   best=Math.min(best,total);
  }
  V[r]=best;
 }
 H=V.map(x=>x/V[1]);
}
H=H.map(x=>BigInt(Math.round(x*1e9)));
const D=10n**12n,K=Array(cap+1).fill(0n);
for(let a=1;a<=cap;a++){
 let den=2n**BigInt(16*(a===1?2:a)),num=D**25n*3n**16n,lo=0n,hi=2n*D;
 while(lo+1n<hi){let z=(lo+hi)>>1n;if(z**25n*den<=num)lo=z;else hi=z}
 K[a]=lo;
}
let checks=0;
for(let r=1;r<Q;r++)if(r%3){
 if(H[r]<=0n)throw Error("weight");
 for(let j=0;j<3;j++){
  let total=0n;
  for(let a=r%3===2?1:2;a<=cap;a+=2){
   let w=(pow[a]*(r+j*Q)%P-1)/3;
   if(w%3)total+=K[a]*H[w];
  }
  if(100n*total<101n*D*H[r])throw Error("inequality "+r+" "+j);
  checks++;
 }
}
console.log(checks);
```
The exact min-over-lifts construction avoids any unproved conditional equidistribution. It separates physical ancestor growth from the earlier maximum-gain Haar tail. No extrapolation to the optimal uniform exponent.
