# Three-lift inverse pressure sweep with on-the-fly shared child addresses
2026-12-30. The [13-trit .87 certificate](https://github.com/eliottcassidy2000/each-problem/commit/f9a9687036ef4117836ffbbb85fdb0fe342392e3) stores six edges per physical lift, total 18 per root state. This is avoidable exactly.

For q=3^k with k>=2, write d=q/3. For r a unit representative in [0,q), consider physical lifts u_j=r+j q, j=0,1,2. An exponent a is legal for all three lifts or none, because q divisible by3. Its child residue is
 w_j = (w_0+j (2^a mod3)d) mod q,
 w_0=(2^a r mod3q−1)/3.
Since d divisible by3, child unit status is independent of j. Thus each legal unit edge from r produces three translated child addresses, with one common sign (2^a mod3) equal to 1 or2. For one sweep no transition table is required; compute the legal w0 for each of the at most18 exponent slots, then update three scalar sums by indexing the three translations. The three lifts' weighted sums are exact integers; their minimum is the same as the full packed table. This uses only two potential arrays and the small weight vector plus O(1) temporary scalars, versus 18 index/edge records per state.

The time tradeoff is one modular doubling per exponent within a state, rather than precomputed transitions. A better hybrid caches six base addresses and six exponents per state (one third the earlier storage). Because all valid exponents share parity depending on r mod3, j translation shifts are consistent across them: for r=1 all a even and 2^a=1 mod3; for r=2 all a odd and 2^a=2 mod3. So the order of the three scalar sums is irrelevant to the minimum: simply add H(w0), H(w0+d), H(w0+2d), modulo q in the same order for every retained exponent. This is a literal three-offer reduction, not an average or a relaxation. It permits higher precision at lower memory cost without changing the verified inequality.

## Reproducible no-table sweep
```js
function sweep(q,W,H,N,D){
 const d=q/3,P=3*q,A=W.length-1,idx=x=>Math.floor(2*x/3);
 let min=Infinity,max=0;
 for(let r=1;r<q;r++)if(r%3){
  let v=r,a0=0,a1=0,a2=0;
  for(let a=1;a<=A;a++){
   v=2*v%P;
   if(v%3!==1)continue;
   let w=(v-1)/3;
   if(w%3===0)continue;
   let k=w+d;if(k>=q)k-=q;
   let l=k+d;if(l>=q)l-=q;
   a0+=W[a]*H[idx(w)];a1+=W[a]*H[idx(k)];a2+=W[a]*H[idx(l)];
  }
  let i=idx(r),best=Math.min(a0,a1,a2);N[i]=best;
  min=Math.min(min,best-D*H[i]);max=Math.max(max,best);
 }
 return {min,max}
}
```
The exact arithmetic safety check remains sum W*max H<2^53. This does not itself improve the exponent or settle the limiting pressure; it lowers memory for certification and retains all three true lift constraints.
