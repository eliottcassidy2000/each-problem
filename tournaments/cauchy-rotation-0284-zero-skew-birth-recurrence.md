# Rotation 284 — S23b: isolated-skew birth recurrence, parity-hidden seed and modular tariff

Pinned [S23b](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28) seeks a vertex-deletion recurrence for endpoint transfer parity. Rotation283 already established exact named forest coefficients for arbitrary signed anchor banks. Here this yields an all-order **two-birth operator** and a sharp obstruction to one-birth recovery, not the tautology that the difference of two even polynomials is even.

Let P_l(r) denote that marked k-path cover polynomial after adjoining l new vertices whose skew weights to every vertex (including one another) are zero. Their actual r+s arc weights remain r; they are not isolated vertices in the directed board, just isolated in the skew support. Let ε_j sign the unanchored occupancy in each path, p positive, m negative, k=p+m, d=p−m, and E=r∂_r. Then exactly

  P_(l+2)=d r P_(l+1)+r²(E+1)(E+k)P_l.

Proof: every old admissible skew forest from rotation283 acquires l isolated unanchored singleton components, with no additional skew orientation factors. For q free components put a_q=q![z^q]C(z), C=(1−z)^(-p)(1+z)^(-m). Logarithmic differentiation gives (1−z²)C'=(d+kz)C and hence a_(q+2)=d a_(q+1)+(q+1)(q+k)a_q. Multiplying by the fixed old skew sign product and r^(q+2), then summing over old forests, gives the operator. This reasoning remains valid when some a_q vanish, since there was no division by earlier coefficients.

## Balanced case

For p=m (k even), the parity levels decouple. For j≥0,

  P_(2j)=r^(2j) Π_(i=0)^(j−1) (E+2i+1)(E+2i+k) P_0,

and the same operator on P_1 gives P_(2j+1). The base P_1 is **not** obtained from P_0 by a universal coefficientwise multiplier: old monomials with odd q are invisible in P_0 but are resurrected by a single new singleton. Explicitly, at k=2,n=3, all old skew weights zero gives P_0=0 and P_1=2r². The stronger, coefficient-level obstruction is direct: each odd-q coefficient is entirely annihilated in P_0, whereas its corresponding P_1 coefficient equals σ 2^f(q+1)! times the positive balanced composition coefficient. It is a second seed, not a recoverable scalar multiplier on the first. In the two-anchor n3 example, P_0 is an r-independent linear combination of skew entries; scaling all skew entries to zero makes P_0=0 but P_1 still has the pure-r term. We claim non-recovery of the odd monomial channel by coefficientwise transport, not a general impossibility result for an arbitrary nonlinear inverse using the full labeled board.

At k=2, the even-birth operator simplifies to r^(2j) Π_(i=1)^(2j)(E+i): each old r^q coefficient is multiplied by (q+2j)!/q!. So the exact modular recovery tariff in this coefficient register is v_p((q+2j)!/q!) additional p-adic digits (using p here as a prime, not the positive sign count). Over rationals every even-birth coefficient is recoverable by dividing by the known nonzero factor; over integers mod p^h it is not invertible precisely at primes dividing that multiplier. For a single pair-birth, q even implies v₂(q+1)=0, so the dyadic loss is exactly v₂(q+2). This is a literal factorial carry, bridging the historical A000568 binary observer and named cut-port deletion.

## Verification

550 literal coefficient comparisons for k2,3,4, n≤8, varying sign banks, anchor ends and signed integer skew entries, with two fresh zero-skew vertices. All satisfy the second-order recurrence. The one-birth-zero hypothesis was explicitly tested and fails because it resurrects old canceled q odd coefficients; it is the paired recurrence that closes. This is not a recurrence for arbitrary nonzero skew arcs at the new sites.

Three roots: S23b deletion recurrence, S23's parity cancellation, archive T119 transfer trace; peer's A000568 fourth/fifth normalized-bit carry makes the exact valuation tariff relevant. It does not turn arbitrary enlargement into a height-controlled Chan–Pak proof.

## Replay
```js
function poly(n,eps,ends,S){let k=eps.length,out=Array(n-k+1).fill(0);function cover(P,L){let off=0,sgn=1,a=[1];for(let j=0;j<k;j++){let p=P.slice(off,off+L[j]);off+=L[j];sgn*=eps[j]**L[j];if(ends[j])p.push(j);else p.unshift(j);for(let x=1;x<p.length;x++){let v=S[p[x-1]][p[x]],b=Array(a.length+1).fill(0);for(let i=0;i<a.length;i++){b[i]+=v*a[i];b[i+1]+=a[i]}a=b}}a.forEach((v,i)=>out[i]+=sgn*v)}function comp(P,j,left,L){if(j===k-1){cover(P,[...L,left]);return}for(let i=0;i<=left;i++)comp(P,j+1,left-i,[...L,i])}function gen(P,U){if(P.length===n-k){comp(P,0,n-k,[]);return}for(let i=k;i<n;i++)if(!(U>>i&1)){P.push(i);gen(P,U|1<<i);P.pop()}}gen([],0);return out}function test(){let fail=0,checks=0,state=78901;function draw(){state=(Math.imul(1664525,state)+1013904223)>>>0;return (state%7)-3}for(let k=2;k<=4;k++)for(let n=k;n<=6;n++)for(let j=0;j<10;j++){let eps=Array.from({length:k},(_,i)=>j>>i&1?1:-1),ends=Array.from({length:k},(_,i)=>i%2===0),S=Array.from({length:n+2},()=>Array(n+2).fill(0));for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){S[u][v]=draw();S[v][u]=-S[u][v]}let P=poly(n,eps,ends,S),Q=poly(n+1,eps,ends,S),R=poly(n+2,eps,ends,S),d=eps.reduce((a,b)=>a+b,0);for(let l=0;l<R.length;l++){let v=d*(Q[l-1]??0)+(l-1)*(l-2+k)*(P[l-2]??0);checks++;if(v!==R[l])fail++}}return {checks,fail}}
console.log(test());
```
