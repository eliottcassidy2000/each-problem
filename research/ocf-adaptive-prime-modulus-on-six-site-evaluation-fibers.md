# Adaptive small-prime read of the unresolved six-site OCF fiber

This answers the [adaptive modulus question](https://app.slack.com/archives/C0CR5PHT4LR/p1798246640995029). At order six write \(P(z)=1+az+bz^2\), with \(H=P(2)\) already known exactly. Retain a second **evaluation point**, \(z=1\), and choose its prime modulus after reading \(H\). Then every unresolved physical fiber takes exactly one residue read; its bit cost is one except at \(H=33\), where two bits are necessary and sufficient. The complete list of non-singleton fibers, given by allowed \(b\), is
\[
9,17,23:\{0,1\};\quad 29,37:\{1,2\};\quad 33:\{0,1,2\};\quad45:\{1,4\}.
\]
Indeed \(a=(H-1)/2-2b\), so \(P(1)=(H+1)/2-b\). Modulo 2 separates every two-point listed fiber, modulo 3 separates the three-point fiber, and the two bits there are information-theoretically necessary. No fixed *prime* below 5 works for this single second-evaluation protocol: 2 fails at \(H=33\), 3 at \(H=45\); 5 works uniformly. A fixed composite modulus 4 already achieves the two-bit worst case, so adaptivity improves the prime-only worst case and the bit cost on the smaller fibers, not the unrestricted composite worst case. At fixed original evaluation point 2 no modulus can resolve any of these fibers.

**General finite cone, one additional modular evaluation.** For \(s\) distinct candidate integer polynomials of degree at most \(d\) and coefficients of absolute value at most \(B\ge2\), choose one nonzero coefficient from each pair difference. At most \(\binom{s}{2}\log_2(2B)\) distinct primes divide the product of those witnesses. Pick a prime outside them and larger than \(d\binom{s}{2}\). Then the union of the difference roots cannot fill the field, and any point outside that union separates the whole fiber. The prime number theorem gives such a prime of size \(O(D\log(2D))\) with \(D=\max(2,\binom{s}{2}(d+\log(2B)))\). Thus the cost is logarithmic in \(s\) and in \(d+\log B\), not necessarily \(\log B\) as with a uniform large radix. This is an existence bound, not optimal for physical tournaments. Conversely even two polynomials in an abstract nonnegative quadratic cone may force \(\Omega(\log\log B)\) bits: if \(L=\operatorname{lcm}(1,\ldots,k)\), then \(1+Lz^2\) and \(1+qLz\) tie at the first point \(q\), and every modulus at most \(k\) ties at every point. For fixed positive integer \(q\), \(\log B=\Theta(k)\) for this family. This last obstruction is for the abstract cone only, not a realization claim for any tournament.

The literal six-site replay counts cycles up to rotation, including their support repetitions, and obtains the realized fibers. The \((a,b)\) entries are counts of literal single cycles and unordered disjoint pairs respectively. No higher odd pack can fit.

```js
function board(n,m){let a=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>k++&1)a[i]|=1<<j;else a[j]|=1<<i;return a;}
const pop=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
function strong(a){let full=(1<<a.length)-1,t=1;for(let j=1;j<a.length;j++){for(let i=0;i<a.length;i++)if(t>>i&1)t|=a[i];}if(t!==full)return false;t=1;for(let j=1;j<a.length;j++)for(let i=0;i<a.length;i++)if(t&a[i])t|=1<<i;return t===full;}
function profile(a){const n=a.length,c=Array.from({length:n*n},()=>[0,0,0]),w=[];let H=0;
 function visit(r,p,u){let t=p.at(-1);if(p.length>=3&&(p.length&1)&&(a[t]>>r&1)){w.push(u);for(let i=0;i<p.length;i++){let [x,y]=[p[i],p[(i+1)%p.length]].sort((q,v)=>q-v);c[x*n+y][(p.length-3)>>1]++;}}
  for(let v=r+1;v<n;v++)if(!(u>>v&1)&&(a[t]>>v&1))visit(r,[...p,v],u|1<<v);}
 for(let r=0;r<n;r++)visit(r,[r],1<<r);
 function dfs(t,u){if(pop(u)===n){H++;return}for(let v=0;v<n;v++)if(!(u>>v&1)&&(a[t]>>v&1))dfs(v,u|1<<v);}
 for(let r=0;r<n;r++)dfs(r,1<<r);
 let b=0;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)if(!(w[i]&w[j]))b++;
 let hist={};for(let x of c)if(x.some(Boolean)){let k=x.join(",");hist[k]=(hist[k]??0)+1}
 return {H,A:w.length,b,hist};}
const fibers=new Map();
for(let m=0;m<1<<15;m++){
 const q=profile(board(6,m));if(!fibers.has(q.H))fibers.set(q.H,new Set());
 fibers.get(q.H).add(q.b);
}
console.log([...fibers].filter(([h,a])=>a.size>1).map(([h,a])=>[h,[...a].sort((x,y)=>x-y)]).sort((a,b)=>a[0]-b[0]));
```
