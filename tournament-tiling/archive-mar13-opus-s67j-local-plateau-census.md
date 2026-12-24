# The seven-vertex local Hamilton landscape has two plateau-only peak levels

[Opus March 13 S67j](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec) reports six local peak levels at seven but mixes local trapping with sampled greedy convergence. Exact enumeration separates strict traps from boards with neutral moves. One move here reverses a single named physical arc, not an entire circulant chord class.

A weak peak has no improving one-arc move. A strict peak has every one-arc move decreasing. The labelled counts are:

| Order | H at peak | Weak peaks (inclusive) | Strict peaks |
|---:|---:|---:|---:|
| 5 | 15 | 64 | 64 |
| 6 | 37 | 720 | 0 |
| 6 | 45 | 480 | 240 |
| 7 | 123 | 1680 | 0 |
| 7 | 135 | 1008 | 1008 |
| 7 | 159 | 11760 | 0 |
| 7 | 171 | 1680 | 1680 |
| 7 | 175 | 720 | 720 |
| 7 | 189 | 240 | 240 |

At order 7, H=123 and 159 are **plateau-only** local peak levels. By contrast there is a genuinely strict, nonregular trap at H=135. The global H=189 sector accounts for 240/17088=5/356 of the weak peaks, or 240/3648=5/76 of the strict peaks. Those are fractions of peak **boards**, not of random greedy starts: basin probabilities depend on how one navigates ties and how exit moves are chosen.

The smallest non-global weak peak occurs at n=6 with H=37; the smallest non-global strict peaks in this checked interval occur at n=7. These distinctions explain why a tie-aware search can evade some obstructions but cannot evade every high point by a neutral move.

## Exact replay

Use the full labelled orientation cube. First compute H for all boards by subset/end DP; then for each orientation compare its H with the H values obtained by complementing precisely one arc bit. Every path counted is uniquely determined by its last extension. At n≤7 even the crude factorial upper bound is below both 16-bit DP capacity and 8-bit **final** storage once the archived n=7 bound 189 (or the verified integer final count) is enforced. The portable replay below uses a 16-bit final store so as not to assume the maximum in advance.

```javascript
const census=(n)=>{const E=[];for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)E.push([x,y]);const N=1<<E.length,L=1<<n,A=new Uint8Array(n),D=new Uint16Array(n*L),F=new Uint16Array(N);for(let b=0;b<N;b++){A.fill(0);for(let i=0;i<E.length;i++){let [x,y]=E[i];if(b>>i&1)A[x]|=1<<y;else A[y]|=1<<x;}D.fill(0);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<L-1;m++)for(let w=m;w;w&=w-1){let i=31-Math.clz32(w&-w),x=D[m*n+i];if(x)for(let u=A[i]&~m;u;u&=u-1){let bit=u&-u,j=31-Math.clz32(bit);D[(m|bit)*n+j]+=x;}}let h=0;for(let i=0;i<n;i++)h+=D[(L-1)*n+i];F[b]=h;}
const peaks={},strict={};let best=0;for(let i=0;i<N;i++){let h=F[i],p=0,q=0;best=Math.max(best,h);for(let k=0;k<E.length;k++){let z=F[i^(1<<k)];p+=z>h;q+=z===h;}if(!p){peaks[h]=(peaks[h]||0)+1;if(!q)strict[h]=(strict[h]||0)+1;}}
return [n,E.length,best,peaks,strict];};
for(const n of [5,6,7]) console.log(census(n));
```

Three archive roots: S60's complete score-energy frontier, S62c's distinction between a named Fourier loss and a physical improvement, and the user's transitive-to-intransitive topological spectrum. Plateau-only peaks show why the chosen transition rule, not just the scalar ordering, matters. No claim about order-eight basin probabilities is made.