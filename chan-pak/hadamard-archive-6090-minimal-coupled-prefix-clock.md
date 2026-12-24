# Minimal coupled prefix clock and exact orbit census
Source [marked prefix odd modulus orbits, record 6090](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_marked_prefix_odd_modulus_orbits_20261210/README.md). Its exact orbit theorem for safe transitive growth with fixed b gives horizontal doubling modulo G=gcd(M,b), and vertical step V=gcd(K,G) except for a single extra factor 3 in the stated exceptional case. We extract the exact number and sizes of all orbits, and find the least possible physical coupled modulus 63, below the source's 117.

## Orbit census
For each divisor N|G let L_N=ord_N(2), with L_1=1. Let t=v3(G), e=v3(M), f=v3(N), R=v3(ord_(N/3^f)(2)), and
ε_N=1 if 0<f≤R and t<e, otherwise 0.
Set V_N=(G/N)·3^ε_N. Then the exact number of pair orbits over the stratum gcd(K,G)=G/N is
φ(N)V_N/L_N.
Every such orbit has size (M/G)L_N·M/V_N. Sum over N|G to count all orbits. The source theorem proves this directly: the horizontal classes with that reduced order N split into φ(N)/L_N cycles, each with (M/G)L_N possible K values; above each horizontal orbit precisely V_N disjoint height classes persist. The extra factor occurs exactly when the remote odd-prime part supplies at least f powers of 3 in the doubling order; local 3^f contributes f−1 when f>0, so the criterion is equivalent to the source's. In particular the exceptional branch splits a size-only projected orbit into three equal pieces. Once G and the comparison t<e are fixed, the total number of orbits is independent of the higher digits of M.

## Least possible coupled modulus and physical witness
An exceptional modulus needs 9|M (s<t<e implies e≥2); some prime q≠3 dividing G must have ord_q(2) divisible by 3. Indeed the q-power order differs from ord_q(2) only by a q-power. Such q is at least 7: q=5 has order 4. Therefore M≥63.

Take the eight-vertex tournament, outgoing adjacency masks on labels 0..7 with marked vertex 0,
[140,157,136,80,101,143,167,24].
The exact packet (H,b,K) is (259,105,647), using K=b plus the ordered two-path covers whose first path is nonempty and ends at a vertex beating the mark. For M=63, G=21, N=21, L=6, and (s,t,e)=(0,1,2) at p=3. Thus V=3. At the starting continuation K mod63, exactly the 21 height residues congruent to 259 mod3 occur; the other 42 are impossible through all safe transitive extensions. Modulo 9 alone every height at the fixed continuation occurs. Modulo 7 alone every height occurs also. This realizes the algebraic lower bound on a literal tournament.

Moreover for every M=3^e7^j, e≥2,j≥1, the same core has orbit size 2M²/21, with M/3 heights at any accessible continuation. No extra coupled loss occurs at higher depth. A deletion count b divisible by 21 is essential, but the modulus argument does not assume existence of a tournament with 21 paths. At 63 the four divisor strata N=1,3,7,21 have respectively 21,7,6,6 orbits: 40 total.

## Exact packet and orbit replay
```js
const adj=[140,157,136,80,101,143,167,24],n=8,N=1<<n;
let D=Array.from({length:N},()=>Array(n).fill(0));
for(let i=0;i<n;i++)D[1<<i][i]=1;
for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){
 let r=adj[i]&~m;
 while(r){let b=r&-r;r-=b;D[m|b][31-Math.clz32(b)]+=D[m][i]}
}
let h=D.map((r,i)=>i?r.reduce((a,b)=>a+b):1),m=N-2,b=h[m],K=b;
for(let L=m;L;L=(L-1)&m){
 let a=0;for(let i=1;i<n;i++)if(adj[i]&1)a+=D[L][i];
 K+=a*h[m^L];
}
if(h[N-1]!==259||b!==105||K!==647)throw Error("packet");
for(let M of [9,21,63,189,441,1323]){
 let k0=K%M,h0=h[N-1]%M;
 let seen=new Set([k0*M+h0]),queue=[k0*M+h0];
 for(let z of queue){
  let k=Math.floor(z/M),h=z%M;
  for(let [x,y] of [[2*k%M,h],[(4*k-b)%M,(h+2*k)%M]]){
   x=(x+M)%M;let v=x*M+y;
   if(!seen.has(v)){seen.add(v);queue.push(v)}
  }
 }
 let hs=[...seen].filter(z=>Math.floor(z/M)===k0).map(z=>z%M);
 console.log(M,seen.size,hs.length);
 if(M%63===0&&(seen.size!==2*M*M/21||hs.length!==M/3||hs.some(x=>x%3!==h0%3)))throw Error("coupling");
}
```
Sizes: 54,126,378,3402,18522,166698. This exhibits a named 3–7 time obstruction at the minimal coupled modulus, linking modular multiplication tables and the old 7,21,63 arithmetic. It is a fixed-b physical residue theorem, not a proof of Chan–Pak.
