# Exact cyclotomic inventory of lossless block dilations

This answers the all-shift scale question following the [signed endpoint overlap formula](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305). Let the two rational circle blocks have endpoint denominators \(H,J\), and signed boundary polynomials \(E_A,E_B\) in those grids. Set \(Z_A=\{d\mid H:\Phi_d\mid E_A\}\), and analogously for \(Z_B\).

**Divisor-only inventory.** Given scale \(g\), let \(m=H/\gcd(H,g)\), \(K=\operatorname{lcm}(m,J)\). The overlap is its product value at every relative shift precisely when
\[
 \forall t\mid K:\quad
 t/\gcd(t,K/m)\in Z_A
 \quad\text{or}\quad
 t/\gcd(t,K/J)\in Z_B .
\]
It follows that the set of scales is a union of entire gcd classes modulo \(H\). To compute it one can loop over divisors \(m\) of \(H\), not residues modulo \(H\); each test itself only uses divisors of \(K\). In particular, if \(H\mid J\) and \(\Phi_J\nmid E_B\), the primitive \(J\)-character forces \(m\in Z_A\). This is sufficient if \(Z_A\) contains all divisors of \(m\).

**Proof.** The supplied overlap formula, differentiated twice in relative shift, has Fourier character products \(E_A(\exp(-2\pi i kg/H))E_B(\exp(2\pi i k/J))\). The signs of either endpoint convention do not affect their zeros. The reduced numerator of \(g/H\) is coprime to \(m\); rational polynomial evaluation at a primitive root vanishes iff its cyclotomic polynomial divides the polynomial. Thus it suffices to read the orders of the two roots. If the common grid character has order \(t\), its powers \(K/m,K/J\) have orders exactly \(t/\gcd(t,K/m),t/\gcd(t,K/J)\). Every divisor \(t\) occurs. In the special case \(H\mid J\), \(K=J\), and the primitive \(J\)-character forces \(m\in Z_A\).

**Concrete replay.** At radius \(1/14\) for runner blocks \([1,6]\), \([1,7]\), take \(H=840,J=5880\). In each block the only vanishing cyclotomic orders on its grid are \(1,2,3,6\). Thus the primitive B character forces \(m\mid6\), and this condition is sufficient since the entire A endpoint measure vanishes at such dilation. Consequently all-shift product loss vanishes iff \(140\mid g\), without a scan of scales. In this example there are no cancellations achieving product overlap beyond universal endpoint cancellation.

A standalone exact replay for the two small cyclotomic inventories follows. At step \(j\), the open grid cell can be tested by its midpoint since all boundaries lie on the grid; the jump from the preceding bit is its endpoint coefficient.
```js
const divisors=n=>Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0);
function monic(a,b){
 a=a.slice();const q=Array(Math.max(0,a.length-b.length+1)).fill(0n);
 for(let i=q.length-1;i>=0;i--){
  const c=q[i]=a[i+b.length-1];
  if(c)for(let j=0;j<b.length;j++)a[i+j]-=c*b[j];
 }
 return [q,a.slice(0,b.length-1)];
}
function inventory(H,m){
 let good=j=>{for(let k=1;k<=m;k++){
  const r=((2*j+1)*k)%(2*H);
  if(14*Math.min(r,2*H-r)<2*H)return false;
 }return true;};
 const p=Array.from({length:H},(_,j)=>BigInt(Number(good(j))-Number(good((j+H-1)%H))));
 const phi={}, zero=[];
 for(const d of divisors(H)){
  let a=Array(d+1).fill(0n);a[0]=-1n;a[d]=1n;
  for(const e of divisors(d))if(e<d){
   const [q,r]=monic(a,phi[e]);
   if(r.some(Boolean))throw Error("bad cyclotomic quotient");
   a=q;
  }
  phi[d]=a;if(!monic(p,a)[1].some(Boolean))zero.push(d);
 }return zero;
}
for(const [H,m] of [[840,6],[5880,7]]){
 const z=inventory(H,m);
 if(String(z)!=="1,2,3,6")throw Error("unexpected inventory");
 console.log(H,z);
}
```
