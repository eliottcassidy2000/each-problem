# S217: chunked square-root inverse, time/space tradeoff

Status: PROVED improvement in elementary arithmetic-operation count, any fixed nonempty strong-core bank. Finite implementation controls. Neither occupancy nor full Chan–Pak is proved.

Primary source [S217 square-root inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session217_exact_inverse_and_gate_limits_20261107/inverse/SUFFIX_INVERSE.md). It already proves the stronger O(sqrt(N)log² N) complete membership algorithm than our preceding independent S216 N^(3/4) variant. Credit that archive result. Here the state recursion and branch counts are inherited; the improvement is to remove the per-leaf logarithmic evaluation cost via exact word chunks.

## 1. Exact binary seam evaluation

For the selected-pair function f and fixed-length reversal, the S216 cross-seam identity (verified in our preceding packet) is

    f(2^d x+y)=f(x)+f(y)+x rev_d(y)+(x mod2)first_d(y),
    rev_(a+d)(2^d x+y)=rev_a(x)+2^a rev_d(y),

where x is an a-bit word (including leading zeros) and y a d-bit word. Proof of cross term: the dyadic weights of cross pairs factor into x times rev_d(y); only the adjoining two indices have the extra adjacent-pair charge. No approximation or modular division is involved.

Choose a chunk size L≥1 and precompute for all 0≤v<2^L the exact f(v), rev_L(v). Both tables are constructed in O(2^L) operations by the f recurrence and reversal recurrence rev_L(v)=floor(rev_L(floor(v/2))/2)+(v mod2)2^(L−1). For any chunk width d≤L, rev_d(v)=rev_L(v)/2^(L−d) exactly for v<2^d. Split a longer word (including leading zeroes as required) from the left into chunks and apply the two seam identities. This evaluates f and fixed-length reversal together in O(1+log N/L) elementary operations for any O(log N)-bit word. In arbitrary precision use a known O(log N)-bit word-width bound for f, avoiding a per-word search for bit length. Precompute the relevant powers of two. Prefix/suffix candidate numbers and intermediate coordinates in S217 all have O(log N) bits for a fixed bank; table lookups use short chunks.

## 2. Improved full inverse bounds

The S217 prefix and reversed-suffix recursion leave at most one positive integer candidate per nontruncated branch (plus zero where allowed). The number of DFS leaves and internal nodes is O(sqrt N) for each of O(log N) dyadic suffix lengths, proved in the source. Computing each child's residual coefficients and testing the necessary interval takes O(1) arithmetic operations. The only O(log N) cost per candidate or initial short word is evaluation of f and reversal and possibly reconstruction of the full word. Replace them by the chunk evaluator, retaining low stripped bits as a single integer. Exact final count tests can use the residual equation itself, since every branch substitution was an identity; alternatively reevaluate the original formula with the chunk table. In either case verify the physical prefix/core cut and alpha bound, and reconstruct the one literal recipe on success.

The resulting bounds for the complete inverse (including all-length nonmembership) are

    time O(2^L + sqrt(N)log N · (1+log N/L)),
    space O(2^L + log N) live O(log N)-bit records.

For any fixed 0<epsilon≤1/2, take L=max(1,floor(epsilon log₂N)). Then time is O_epsilon(sqrt(N)log N), space O(N^epsilon+log N). More economically, L=max(1,floor(log₂log₂N)) gives table O(log N), so the original DFS storage order is unchanged but the time improves to O(sqrt(N)(log N)^2/log log N). This is arithmetic complexity; bit complexity additionally charges each division/multiplication on O(log N)-bit integers. No unit-cost unbounded-word RAM claim.

## 3. Independent checks and reproduction

Check all 65,536 low words with leading-zero widths 16..18 against the direct f and reversal computations for L=1,2,3,4,5,6,8: 458,752 exact compound comparisons. Independently implement the source's reversed-suffix parity recursion and short-suffix recursion, using only the chunk evaluator for f/reversal. Complete recipe sets agree with all-length direct enumeration for odd N=23..401 (190 controls; 191,041 leaves). Absence for 47,63 reproduced, and exact known repairs for 4295971 and 9948407 recovered at respectively (2,367,73,8), (12,705,226,8), using 40,636 and 383,767 leaf visits. These are finite controls, not new target coverage.

The demonstration uses JS safe integer operations over its small declared input range; abstract implementation uses integer threshold comparisons and exact arbitrary-width arithmetic. Read the pinned [80 state table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/CORE_STATES.txt) and substitute its text for STATES below:
```js
const states=STATES.trim().split(/\n/).map(s=>s.split(/ +/).map(Number));
function table(L){let n=2**L,F=Array(n).fill(0),R=Array(n).fill(0);for(let i=1;i<n;i++){let p=Math.floor(i/2);F[i]=F[p]+i%2*(p+p%2);R[i]=Math.floor(R[p]/2)+i%2*(n/2)}return{L,n,F,R}}
const first=(x,b)=>b?Math.floor(x/2**(b-1)):0;
function evalword(x,b,T){let{L,n,F,R}=T,a=0,f=0,r=0,len=0;if(b===0)return[0,0];let d=b%L||L;while(len<b){let y=Math.floor(x/2**(b-len-d))%2**d,ry=R[y]/2**(L-d);f+=F[y]+a*ry+(a%2)*first(y,d);r+=2**len*ry;a=a*2**d+y;len+=d;d=L}return[f,r]}
function Fdirect(x){let t=0;while(x){let y=Math.floor(x/2);if(x%2)t+=y+y%2;x=y}return t}
function Rdirect(x,b){let r=0;while(b--){r=2*r+x%2;x=Math.floor(x/2)}return r}
let checks=0;for(let L of [1,2,3,4,5,6,8]){let T=table(L);for(let x=0;x<65536;x++){let b=16+(x%3),[f,r]=evalword(x,b,T);if(f!==Fdirect(x)||r!==Rdirect(x,b))throw Error([x,L]);checks++}}
function fast(N,chunk,stop=false){let T=table(chunk),f=x=>evalword(x,Math.ceil(Math.log2(x+1)),T)[0],rev=(x,b)=>evalword(x,b,T)[1];let out=[],branches=0;
for(let c=0;c<states.length;c++){let s=states[c],[h,q,A,G,D,S,E]=s;
for(let b=0;2**b<=N-h;b++){let z=2**b,pmax=Math.floor(((N-h)/z-A)/q);if(pmax<0)continue;
let record=(p,r)=>{if(p<0||p>pmax||r<0||r>=z||(!p&&!A))return false;out.push([c,p,r,b].join(","));return stop};
if(z<Math.sqrt(N)){for(let r=0;r<z;r++){let L=2*z-rev(r,b),K=q*L-G,C=A*L+h*(2*r+1-f(r))-D-E*first(r,b);let t=0;while(4**t*(K-h)**2<=h*N)t++;function go(k,s,c0,i,l){if(i===t){branches++;if(c0>N)return false;let x=N-c0;if(x===0&&record(l,r))return true;let u=Math.max(1,Math.ceil(x/k)),hi=Math.floor((x-h+s)/(k-h));if(u<=hi&&k*u-h*f(u)-s*(u%2)===x&&record(2**t*u+l,r))return true;return false}return go(2*k,0,c0,i+1,l)||go(2*k-h,h,c0+k-s,i+1,l+2**i)}if(go(K,S,C,0,0)&&stop)return{out,branches}}}
else{for(let p=0;p<=pmax;p++){let A0=q*p+A;if(!A0)continue;let tau=p*G+h*f(p)+D+S*(p%2),X=2*z*A0+h-tau-N;let t=2;while(A0*4**t<24*h*z)t++;t=Math.min(t,b);function go(k,s,m,C,i,l){if(i===t){branches++;let x=X-C,u=Math.max(0,Math.ceil((x-h)/(k+h))),hi=Math.min(2**m-1,Math.floor((x+2*h*(2**m-1))/k));if(u<=hi&&k*u+h*f(u)+s*(u%2)-2*h*rev(u,m)===x&&record(p,rev(2**t*u+l,b)))return true;return false}return go(2*k,0,m-1,C,i+1,l)||go(2*k+h,h,m-1,C+k+s-2*h*2**(m-1),i+1,l+2**i)}if(go(A0,E,b,0,0,0)&&stop)return{out,branches};}}}}return{out,branches}}
function brute(N){let hits=[];for(let c=0;c<states.length;c++){let [h,q,A,G,D,S,E]=states[c];for(let b=0;2**b<=N-h;b++){let z=2**b,pmax=Math.floor(((N-h)/z-A)/q);for(let p=0;p<=pmax;p++)if(p||A)for(let r=0;r<z;r++){let v=(q*p+A)*(2*z-Rdirect(r,b))+h*(2*r+1-Fdirect(r))-p*G-h*Fdirect(p)-D-S*(p%2)-E*first(r,b);if(v===N)hits.push([c,p,r,b].join(","))}}}return hits.sort()}
let tests=0,branches=0;for(let N=23;N<=401;N+=2){let a=fast(N,Math.max(1,Math.floor(Math.log2(N)/4))),b=brute(N);if(a.out.sort().join(";")!==b.join(";"))throw Error([N,a.out,b]);tests++;branches+=a.branches}let large=[];for(let N of [47,63,4295971,9948407]){let a=fast(N,Math.max(1,Math.floor(Math.log2(N)/4)),true);large.push([N,a.out[0]??null,a.branches])}console.log({checks,tests,branches,large})
```

The S203 invariant quadratic bit tariff, S216 two-sided carry seam, S214 triangle-bootstrap cost, and S217 exact inverse make a surprising numerical dictionary: a long binary Ferrers board is recoverable from a small repeated multiplication seam plus local chunks, not a scalar-only radix recurrence. Hardy's named two-counter exact preparation and Shannon's factorial visibility both retain what a shortcut otherwise discards. The remaining proof obligation is to guarantee some real recipe for each N≥65, not to optimize the finite check indefinitely.
