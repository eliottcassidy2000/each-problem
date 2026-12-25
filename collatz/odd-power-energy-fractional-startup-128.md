# Exact 128-grid continuation: energy O(4.542^k)

The [ceiling-rounding and continuation proof](https://github.com/eliottcassidy2000/each-problem/commit/6b2fecaf6785fa4474ba170ba201b284f4e8b358) works on a 128-grid. This improves the [64-grid 4.5425 certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798208647320359), not the underlying delayed-window estimate.

Run the exact replay below. At B=4542/1000 the two strict inequalities hold at every grid point, and A_16<B^16. There are finitely many inequalities with strictly positive slack, so there exists a fixed B'<B for which every inequality still holds. The earlier proof then bounds each first separation by O(B'^k), uniformly over the separation. Summing at most k terms costs O(B^k), not O(k B^k). The one-digit no-delay row, at u=3 or 5 mod8, is exactly (4,2,1,2,2,2,1,2); this gives the O(4^k) exceptional contribution even when offsets vary. This is a pure arithmetic rail bound, not a descent theorem.

```js
const w = [2n,1n,0n,0n,0n,0n,0n,1n], digits = [7,0,1];
let F = w.map((_,D)=>digits.reduce((s,d)=>s+w[d]*w[(d+D)%8],0n));
const A = [1n,F[0]];
while (A.length <= 17) {
  F = F.map((_,D)=>w.reduce((best,_,z)=>{
    let cost=digits.reduce((s,d)=>s+w[d]*w[(d+D)%8]*F[(z+2*d)%8],0n);
    return cost>best?cost:best;
  },0n));
  if (F.some(x=>x>F[0])) throw Error("row max");
  A.push(F[0]);
}
const m=128,N=32*m,D=Array(N+1).fill(null);
const C=Array.from({length:N/2+1},(_,h)=>{
  let r=h%m,t=(h-r)/m;
  return A[t]**BigInt(m-r)*A[t+1]**BigInt(r);
});
D[m]=2n**BigInt(m);
for(let q=m;q<=N;q++) {
  if(q>m) for(let h=1;2*h<=q;h++) if(D[q-h]!==null) {
    let c=D[q-h]*C[h];
    if(D[q]===null || c<D[q]) D[q]=c;
  }
  if(D[q]*1000n**BigInt(q)>=4542n**BigInt(q) ||
     6n*D[q]*1000n**BigInt(q+1)>=4542n**BigInt(q+1)) throw Error("grid "+q);
}
if(A[16]*1000n**16n>=4542n**16n) throw Error("terminal");
text({checks:2*(N-m+1)+1, A16:String(A[16])});
```
