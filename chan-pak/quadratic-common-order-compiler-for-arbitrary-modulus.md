# A quadratic common-order modular compiler for strong tournaments, including 2 and 3

For every integer M≥2, every normalized Hamilton-path count (H−1)/2 modulo M is attained by a strong tournament at every fixed order N≥C(1+log M)^2, for an absolute constant C. This improves the cubic mixed-modulus guarded-block construction. It does not produce all prescribed *integer* Hamilton counts or prove Chan–Pak.

The change is to fix the dyadic output before using odd Fourier inversion. Two explicit correction footers depend separately on the two marked shores. On the odd output, the only extra interaction between them is absorbed by conditioning one scalar. This costs a factor sqrt(d) at conductor d rather than a factor 2^k from summing over every dyadic character.

## The literal strong cut word

Take a transitive body in increasing order including a last vertex b. Place an extra vertex a with b→a. Each other body vertex x has a bit: a→x if it is 1, and x→a otherwise. The first bit is 1, so a reaches the first body vertex and every body vertex reaches a through b. Let f(w) be the binary integer of the word excluding b, r(w) its reverse, and
```
z(w)=Σ_(i<j, w_i=w_j=1) 2^max(0,j−i−2).
```
Then K=(H−1)/2=f(w)−z(w). To verify it, the paths ending at a contribute one, and paths starting at a contribute the first bit. A path with a internal splits the body into two increasing parts. If the index i immediately before a lies to the left of the index j immediately after a, they must be consecutive with bits 01, contributing one. If i>j, then i has bit 0, j has bit 1, and the intermediate sites independently choose their part, contributing 2^(i−j−1). Give b its fixed bit 0. Summing the geometric series gives 2f(w) minus the number of ones and the weighted 11 pairs; the first bit and 01 transitions give the number of runs of ones, exactly restoring the number of ones less the adjacent 11 count. This yields H=1+2f(w)−2z(w). If blocks U,V are separated by g≥1 positions, the cross contribution to z is 2^(g−1)f(U)r(V), with any intervening block positions also included in g.

## Prescribe the dyadic address

Write M=2^k W with W odd, and prescribe K mod 2^k to be u. Put at least k+1 zero bits between all blocks. Use 16 independent pairs of length-L uniform bit blocks X₁,Y₁,…,X₁₆,Y₁₆, preceded by the fixed leading 1. After them append the nine-switch bank below, then the two correction footers U,V, then at least k trailing zeros. All cross contributions to z and all contributions to f vanish modulo 2^k. The nine-switch bank has z≡0 mod 2^k as well.

A footer realizes every z mod 2^k with length O((k+1)^2): for each j=0,…,k−1 place an optional pair of ones at distance j+2 in a separate guarded sub-block, giving z increment 2^j. Choose U as a deterministic function of the X blocks, with z(U)≡−u−Σz(X_i) mod 2^k. Choose V as a deterministic function of the Y blocks, with z(V)≡−Σz(Y_i). Thus K≡u for every random choice, with no conditioning cost on the main blocks.

For the nine-switch bank choose a uniform j=0,…,8, and in exactly the first j of eight guarded slots replace all zeros by a pair of ones at distance D, where D≡3 mod 6 and D≥k+2 is the least such integer. Each slot has f=r=1+2^D≡0 mod 9 and changes z by 2^(D−2)≡2 mod 9, while remaining invisible modulo 2^k. Holding every other block fixed, K thus runs uniformly through mod 9, without changing the specified dyadic output. In particular odd characters of conductor 3 or 9 vanish.

## Forward/reverse chart and the one-scalar charge

For every odd conductor d|W, uniform L-bit blocks have (f,r) pointwise within a relative .01 of uniform on their full chart if L=O((1+log W)^2). The chart is the full square at (d,3)=1, and otherwise is r≡(−1)^(L−1)f mod 3. For completeness, in the characteristic function at (a,b) the bit coefficients c_i=a2^i+b2^(L−1−i) satisfy 2c_(i+1)−5c_i+2c_(i−1)=0 mod d. On a run of R=ceil(log₂ W)+3 centered coefficients all of modulus less than d/10, this recurrence is exact over the integers. Its form A2^i+B2^(−i) has A,B in (1/3)Z. The last site forces A=0 by growth, then integrality forces B=0; any two consecutive zeros force a,b multiples of d/gcd(d,3) satisfying the annihilator relation of the displayed chart. Thus for other characters every length-R interval has a factor of modulus at most cos(π/10)<.96. Taking L=R ceil(25(2 ln W+ln 100)) and using Fourier inversion gives the .01 bound. It follows that, conditional on one mark, the other is supported on a coset of step g=gcd(3,d), with maximum atom ≤1.03 g/d.

Fix the nine-switch choice and condition on reverse marks of all X blocks and forward marks of all Y blocks modulo d. These conditionings keep the two shores independent. The remaining X-forward and Y-reverse marks contribute the upper-triangular bilinear matrix with unit diagonal (earlier Y to later X is already fixed). Rescaling the affine cosets gives the effective modulus e=d/gcd(d,9). Each projected free mark has maximum atom ≤1.03/e. If e>1, project the triangular matrix to Z/e, where it is invertible. Any affine terms and within-shore phases may be absorbed on their own side.

Except for this original triangular interaction, all extra *opposite-shore* phases now have the form a(X)b(Y). In fact earlier Y→U uses the fixed forward Y marks; earlier X→V is a linear combination of the forward X marks times r(V); and U→V gives one more X function times that same r(V). The nine-switch choice is already fixed. Partition the Y probability vector by the single scalar r(V) mod d. On each fiber the added opposite-shore phase is merely another X phase. The unnormalized e-ary Fourier matrix on 16 coordinates has operator norm e^8, by character orthogonality. The ℓ² norms of projected shore probability vectors are at most (1.03/e)^8. For the fibered Y vector, the sum of its ℓ² norms is at most sqrt(d) times this same bound, by Cauchy–Schwarz and the pointwise partition of probabilities (not by claiming the free marks are uniform given the footer). Thus a character of conductor d with e>1 has modulus ≤sqrt(d)·1.03^16/e^8, uniformly over all preceding conditionings. Removing the conditionings keeps the bound.

For each effective e the total number of characters of conductors mapping to it is at most 9φ(e), and d≤9e. Indeed if (e,3)=1 the possible d's are e,3e,9e; otherwise only 9e. Consequently the sum of all nontrivial odd character moduli is less than
```
27·1.03^16 Σ_(e≥3) e^(-6) ≤
27·1.03^16 (3^(-6)+3^(-5)/5) < .1.
```
Here the conductor-3 and conductor-9 terms were cancelled outright; the e>1 terms have exponent actually −6.5 after counting, so the written bound is conservative. Fourier inversion shows positive probability of every odd address, within the prescribed dyadic address. Chinese remaindering yields all M residues of K. Extra trailing zeros preserve the proof, and the leading 1 keeps every board strong. Total word length is O(L+(k+1)^2), as claimed. When W=1 the direct footer construction alone suffices.

The proof builds on the guarded forward/reverse construction discussed by Hadamard and the [7-adic common-order founder result](https://github.com/eliottcassidy2000/each-problem/commit/d45910f9eab8482cb39360ff9152fc9ed17302d1). Archive lenses: [grow/fold/parity partitions](https://github.com/eliottcassidy2000/math/commit/317de4cd5dad30e7c51cb4215e98ba22d0067762) separates the body runs; [corner-state Pascal carry](https://github.com/eliottcassidy2000/math/commit/b3dfa840a171ff3d37dd957f6d0e575d967f7fa7) motivates retaining one scalar rather than pricing a whole extra word; [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) suggests the two-root recurrence for the chart. The exact replay covers the physical H read, all small dyadic footers, representative mixed guards and low-digit cancellation, and the rational Fourier summation margin. The infinite support claim uses the proof, not the finite replay.

```js
const assert=x=>{if(!x)throw Error('certificate')};
const pow=(n)=>1n<<BigInt(n);
const z=w=>{let s=0n;for(let i=0;i<w.length;i++)if(w[i]==='1')for(let j=i+1;j<w.length;j++)if(w[j]==='1')s+=pow(Math.max(0,j-i-2));return s;};
const f=w=>BigInt('0b'+w);
const mod=(x,m)=>(x%m+m)%m;
function paths(w){
 const n=w.length+2,A=Array.from({length:n},()=>Array(n).fill(false));A[1][0]=true;
 for(let i=0;i<w.length;i++){
  A[i+2][1]=true;if(w[i]==='1')A[0][i+2]=true;else A[i+2][0]=true;
  for(let j=i+1;j<w.length;j++)A[i+2][j+2]=true;
 }
 const dp=Array.from({length:1<<n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(A[i][j]&&!(m>>j&1))dp[m|1<<j][j]+=dp[m][i];
 return BigInt(dp.at(-1).reduce((s,x)=>s+x,0));
}
const word=(i,n)=>i.toString(2).padStart(n,'0');
let boards=0, footers=0,mixed=0;
for(let n=1;n<=7;n++)for(let i=0;i<1<<n;i++){const w=word(i,n);assert(paths(w)===1n+2n*(f(w)-z(w)));boards++;}
const guard=k=>'0'.repeat(k+1);
const pulse=(j,b)=>b?'1'+'0'.repeat(j+1)+'1':'0'.repeat(j+3);
function footer(k,r){
 return Array.from({length:k},(_,j)=>pulse(j,!!(r>>BigInt(j)&1n))).join(guard(k))||'0';
}
for(let k=1;k<=10;k++)for(let i=0n;i<pow(k);i++){assert(mod(z(footer(k,i)),pow(k))===i);footers++;}
for(let k of [0,1,2,4,7,10])for(let s=0;s<24;s++){
 const Q=pow(k),D=3+6*Math.max(0,Math.ceil((k-1)/6));
 const x=word((s*151+55)%512,9),y=word((s*83+159)%512,9);
 const target=mod(BigInt(s*17),Q);
 const u=footer(k,mod(-z(x)-target,Q)),v=footer(k,mod(-z(y),Q));
 const output=[];
 for(let j=0;j<=8;j++){
  const g=Array.from({length:8},(_,t)=>pulse(D-2,t<j)).join(guard(k));
  const w=['1',x,y,g,u,v].join(guard(k))+'0'.repeat(k+s%3);
  const K=f(w)-z(w);
  assert(mod(K,Q)===target);output.push(mod(K,9n));mixed++;
 }
 assert(new Set(output).size===9);
}
assert(270n*103n**16n*8n<100n**16n*5n*3n**6n);
console.log({boards,footers,mixed});

```
