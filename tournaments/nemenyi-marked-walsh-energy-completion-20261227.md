# Exact marked Walsh energy kernel

Archive transfer 644, kind-pasteur:2026-03-14:S73: [source](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9). S73's grand synthesis juxtaposed odd-cycle packing evaluation, Fourier levels and landscape. Replace the finite energy ratios with an exact all-order marked energy formula.

Write f=H/(n!/2^(n−1)), a_G=Walsh(G). For a named arc set F define E_b(F)=Σ_{G⊃F, |G|=n−b} a_G². This is the energy of the b-block shell surviving the normalized mixed derivative (difference divided by 2 per mark), before forgetting all marks.

If F is not a linear forest, E_b(F)=0. Otherwise let s,a,e be its counts of singleton, odd-size nonsingleton, and even-size components respectively. Put r_F=a+e and let

B(x,y,z) = 2(x+y)/((1−z)^2−(x+y)^2) − x.

Then

E_b(F) = (b! 2^{r_F} s! a! e! / (n!)²) [x^s y^a z^e] B(x,y,z)^b.

Proof: a nonzero G completing F is obtained by grouping the F-components into b nonempty blocks, ordering the components inside each block, orienting each nonsingleton F component in either direction, and joining the endpoints. Each final block must contain an odd number of odd-size input components (including the singletons). Its total size is then odd. A nontrivial resulting G block has two orientations, so divide by 2 for the unoriented result. In squared normalized Walsh amplitude each such G block carries weight 4, giving net weight 2 after dividing. A singleton carries 1 instead. Thus the labeled exponential series for one ordered list with an odd number of x/y terms and any number of z terms is (x+y)/((1−z)^2−(x+y)^2). The factor 2 and singleton adjustment −x give B; the original internal orientations contribute the global 2^{r_F}. Divide ordered blocks by b!, multiply the three category labeling factorials, and multiply the per-monomial squared amplitude base (b!)²/(n!)². This proves the formula.

It reduces the energy of ANY fixed physical forest to just three component counters (plus n). Shape and lengths beyond those counters do not matter to this squared statistic, although actual signed derivatives retain context. This is a genuine distinction from the peer's [H-only fixed adversarial score read](https://github.com/eliottcassidy2000/each-problem/commit/8f85d70e1f559ad6311d937ced34076e5a8533a4): a non-linear forest receives zero mixed-derivative energy but a cycle reversal can still change H because it is not that mixed derivative. No contradiction.

For F empty the kernel recovers the all-order even-block energy; for F with all components even it is identically zero, recovering the full support test. It also offers a low-dimensional input for designing mixed-arc sensing banks, with the caveat that squared energy does not give worst-case signed recovery.

## Exact replay

The following implements a weighted partition DP equivalent to the displayed rational kernel. For each n it compares every mask and every shell against the independently computed Hamilton cube transform and superset-zeta sum. 202,012 marked energy identities through n=6 pass. It also replays transfer 642's majority dynamics.

```js
function edges(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function H(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(R[i]>>j&1))D[s|1<<j][j]+=D[s][i];return n?D[N-1].reduce((a,b)=>a+b,0):1}
function rows(n,b){let R=Array(n).fill(0);edges(n).forEach(([i,j],k)=>{if(b>>k&1)R[i]|=1<<j;else R[j]|=1<<i});return R}
function classify(n,F){let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});if(a.some(q=>q.length>2))return false;let seen=new Set();for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0,d=0;seen.add(i);while(st.length){let x=st.pop();v++;d+=a[x].length;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(d!==2*(v-1))return false}return true}
function exactSupport(n,F){if(!classify(n,F))return false;let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});let seen=new Set(),odd=false;for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0;seen.add(i);while(st.length){let x=st.pop();v++;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(v%2)odd=true}return odd}

function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function majority(R){let n=R.length,s=R.map(pop);return R.map((r,i)=>{let q=0;for(let j=0;j<n;j++)if(i!==j&&(s[i]>s[j]||s[i]===s[j]&&!(r>>j&1)))q|=1<<j;return q})}
function literal(R){let n=R.length,S=R.slice();for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let f=0;for(let k=0;k<n;k++)if(k!==i&&k!==j)f+=((R[i]>>k&1)&&(R[k]>>j&1)?1:0)-((R[j]>>k&1)&&(R[k]>>i&1)?1:0);if(f>0){S[i]|=1<<j;S[j]&=~(1<<i)}if(f<0){S[j]|=1<<i;S[i]&=~(1<<j)}}return S}
function triangles(R){let t=0,n=R.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=R[i]>>j&1,b=R[j]>>k&1,c=R[k]>>i&1;if(a===b&&b===c)t++}return t}
function equal(a,b){return a.every((x,i)=>x===b[i])}
function dynamics(){let out=[];for(let n=2;n<=6;n++){let hist={},trans=0,period2=0,checks=0;for(let b=0;b<1<<edges(n).length;b++){let R=rows(n,b),depth=0;while(true){let S=majority(R);if(!equal(S,literal(R)))throw Error("literal");let P=majority(S);if(equal(P,R)){if(equal(S,R))trans++;else period2++;break}if(triangles(S)>=triangles(R))throw Error("potential");R=S;depth++;if(depth>=n)throw Error("bound");checks++}hist[depth]=(hist[depth]||0)+1}out.push([n,hist,trans,period2,checks])}return out}
function fact(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function components(n,F){let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});if(a.some(q=>q.length>2))return null;let seen=new Set(),sizes=[];for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0,d=0;seen.add(i);while(st.length){let x=st.pop();v++;d+=a[x].length;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(d!==2*(v-1))return null;sizes.push(v)}return sizes.sort((a,b)=>a-b)}
function completions(sizes){if(!sizes)return [];let N=1<<sizes.length,D=Array.from({length:N},()=>Array(sizes.length+1).fill(0));D[0][0]=1;
for(let U=1;U<N;U++){let low=U&-U;for(let V=U;V;V=(V-1)&U)if(V&low){let v=0,t=0,r=0;for(let i=0;i<sizes.length;i++)if(V>>i&1){v+=sizes[i];t++;r+=+(sizes[i]>1)}if(!(v%2))continue;let w=v===1?1:2*fact(t)*2**r;for(let b=1;b<=sizes.length;b++)D[U][b]+=w*D[U^V][b-1]}}return D[N-1]}
function energy(){let out=[];for(let n=2;n<=6;n++){let N=1<<edges(n).length,V=Array.from({length:N},(_,b)=>H(rows(n,b)));for(let l=1;l<N;l*=2)for(let a=0;a<N;a+=2*l)for(let j=0;j<l;j++){let x=V[a+j],y=V[a+j+l];V[a+j]=x+y;V[a+j+l]=x-y}let cache=new Map(),checks=0;for(let b=1;b<=n;b++){let U=V.map((v,f)=>pop(f)===n-b?v*v/2**(2*(edges(n).length-(n-1))):0);for(let k=1;k<N;k*=2)for(let f=0;f<N;f++)if(!(f&k))U[f]+=U[f|k];for(let F=0;F<N;F++){let s=components(n,F),key=JSON.stringify(s);if(!cache.has(key))cache.set(key,completions(s));let pred=fact(b)**2*(cache.get(key)[b]||0);if(U[F]!==pred)throw Error(JSON.stringify({n,b,F,actual:U[F],pred,s}));checks++}}out.push([n,checks])}return out}
console.log(dynamics(),energy());
```
