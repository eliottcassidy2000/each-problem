# S216: sublinear COMPLETE inverse for the three-core formula

Status: proved O(N^(3/4) log N) elementary integer-operation all-length membership algorithm for the fixed 80-state grammar, with independently exhaustive small controls. No universal-occupancy or Chan–Pak proof.

Source [S216 three-core formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/PROOF.md), [numeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/numeration/PROOF.md). Its balanced-band inverse costs O(sqrt(N)log N) but need not find a recipe; the alpha stripping gives a complete but O(N log N) scan. We combine the prefix carry with an independent reversed-suffix decomposition. This solves the computational inverse complexity barrier at a sublinear exponent, not the existence problem.

Write the fixed cut state (h,q,A,G,T,S,E), B=qP+A, z=2^b. The readout is

    N=B(2z-rev_b(R))+h(2R+1-f(R))-PG-hf(P)-T-S(P mod2)-E first_b(R).

Always P≥0, 0≤R<z, B>0 for a strong recipe, and Bz≤N−h. In particular b≤log₂ N. The exact f recurrence and inequality 0≤f(w)≤w−1 for w>0 are inherited.

## 1. Short and middle suffixes: recursive unique candidate prefix

Fix b,R; put K=q(2z-rev_b(R))−G and C=A(2z-rev_b(R))+h(2R+1-f(R))−T−E first_b(R). Inherited properties K−h≥qz, C≥h, 0≤S≤h. The equation is

    N=KP−hf(P)−S(P mod2)+C.

Strip t low bits of P, branching over both choices via the exact S216 updates

    even: (K,S,C)→(2K,0,C),
    odd:  (K,S,C)→(2K−h,h,C+K−S).

Inductively K_t−h≥2^t(K−h); C_t≥h and S_t≤h. Choose t least with 4^t(K−h)^2>hN. On each of these 2^t residue branches, the remaining prefix u is either zero (test directly) or lies in the necessary interval

    max(1,ceil((N−C_t)/K_t)) ≤ u ≤ floor((N−C_t−h+S_t)/(K_t−h)).

If C_t>N discard; the interval has length ≤hN/[K_t(K_t−h)]<1. Thus at most one positive candidate, checked in the exact formula. The total work per suffix is O((1+sqrt(N)/z) log N), with no balanced-band premise. Summing across all z suffixes of a fixed length costs O((z+sqrt(N))log N).

## 2. Long suffixes: invert the high part once the low part is given

The following exact concatenation identity comes directly from the selected-pair tariff (including the adjacent-pair surcharge):

    f(2^d u+v)=f(u)+f(v)+u rev_d(v)+(u mod2) first_d(v).

Every cross pair contributes the product bit_u*bit_v*2^(d+j−i−1); summing gives u rev_d(v), with the sole adjacent cross pair at the seam contributing the last term.

For fixed P,b and 0≤v<2^d write R=2^d u+v, t=b−d, w=2^t. Then rev_b(R)=w rev_d(v)+rev_t(u). If t>0,

    N = K'u − h f(u) − B rev_t(u) − h first_d(v)(u mod2) − E first_t(u) + C',
    K'=h(2^(d+1)−rev_d(v))≥h2^d,
    C'=B(2z−w rev_d(v)) + h(2v+1−f(v)) − PG−hf(P)−T−S(P mod2).

With x=N−C', any u∈[0,w−1] lies in

    max(0,ceil(x/K')) ≤ u ≤ min(w−1,floor((x+(B+h)w+h)/K')),

because the entire subtracted correction is nonnegative and ≤(B+h)w+h (use f(u)≤u, rev_t(u)≤w−1, E≤h).

Choose d as the least integer with h 4^d≥(B+h)z, clipped at b. If d=b, test all v directly (u=0, no high-bit expression needed). Otherwise the interval width is at most 1+2^(-d)≤2, giving at most three candidate u; test each exactly. This requires at most O(sqrt((B+h)z/h) log N) operations for fixed P,b, including the clipped case. Since Bz≤N−h and B is a positive integer, z≤N, this is O(sqrt(N)log N).

## 3. Full length balance

If z≤N^(3/4), use method 1. This costs sum over dyadic z of O((z+sqrt(N))log N)=O((N^(3/4)+sqrt(N)log N)log N).

For z>N^(3/4), enumerate ONLY P allowed by P≤floor(( (N−h)/z−A)/q), at most O(N/z+1), skipping B=0. Apply method 2 per P. Summing over long dyadic lengths costs O((N^1.5/N^.75+sqrt(N)log N)log N). Thus the total is O(N^(3/4)log N) integer operations for the finite bank (sqrt N log² N is asymptotically smaller). Check all candidates using the original readout and strongness rule (P=0 requires nonempty core cut). Absence after completing both branches is an ALL-LENGTH absence certificate for this grammar. No heuristic balanced window or numerical resource ceiling is used in the proof.

For arbitrary precision implement the comparisons by integers: z^4≤N³, 4^t(K−h)^2>hN, h4^d≥(B+h)z. All integers have O(log N) bits up to constant factors; explicit bit complexity gains the corresponding arithmetic cost. The control JS below uses ordinary exact small integer arithmetic for its declared tested range only, not arbitrary BigInt precision.

## 4. Independent exact finite controls

Read the pinned [80 state table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/three-core/CORE_STATES.txt).
For every odd N=23..401 compare the COMPLETE sorted recipe set with direct all-length enumeration, both at split exponent .75 and at a deliberately different .4 (to exercise the long suffix lane). All 190 agree; .75 visited 225,145 branches and made 4,057 exact final checks. It also certifies absent 47 and63; rediscovers 1237,4295971,9948407 with parameter recipes (49,2,2,2), (2,367,73,8), (12,705,226,8) respectively (c,P,R,b). These are known positive controls, not new coverage records.

Replay by setting STATES to the pinned table text:
```js
const states=STATES.trim().split(/\n/).map(s=>s.split(/ +/).map(Number));
function f(x){let t=0;while(x){let y=Math.floor(x/2);if(x%2)t+=y+y%2;x=y}return t}
function rev(x,b){let r=0;for(let i=0;i<b;i++){r=2*r+x%2;x=Math.floor(x/2)}return r}
const first=(x,b)=>b?Math.floor(x/2**(b-1)):0;
function val(s,p,r,b){let[h,q,A,G,T,S,E]=s;return(q*p+A)*(2**(b+1)-rev(r,b))+h*(2*r+1-f(r))-p*G-h*f(p)-T-p%2*S-E*first(r,b)}
function fast(N,split=0.75,stop=false){let out=[],checks=0,branches=0;
for(let c=0;c<states.length;c++){let s=states[c],[h,q,A,G,T,S,E]=s;
for(let b=0;2**b<=N-h;b++){let z=2**b,pmax=Math.floor(((N-h)/z-A)/q);if(pmax<0)continue;
let test=(p,r)=>{checks++;if(p<0||p>pmax||r<0||r>=z||(!p&&!A)||val(s,p,r,b)!==N)return false;out.push([c,p,r,b].join(","));return stop};
if(z<=N**split){for(let r=0;r<z;r++){let L=2*z-rev(r,b),K=q*L-G,C=A*L+h*(2*r+1-f(r))-T-E*first(r,b);let d=0;while(2**d*(K-h)<=Math.sqrt(h*N))d++;let u=2**d;for(let v=0;v<u;v++){branches++;let kk=K,ss=S,cc=C;for(let i=0;i<d;i++){let e=Math.floor(v/2**i)%2;if(e){cc+=kk-ss;kk=2*kk-h;ss=h}else{kk*=2;ss=0}}if(cc>N)continue;let x=N-cc;if(x===0&&test(v,r))return {out,checks,branches};let lo=Math.max(1,Math.ceil(x/kk)),hi=Math.floor((x-h+ss)/(kk-h));for(let p0=lo;p0<=hi;p0++){if(test(u*p0+v,r))return {out,checks,branches}}}}}
else{for(let p=0;p<=pmax;p++){let B=q*p+A;if(!B)continue;let d=Math.min(b,Math.ceil(Math.log2(Math.sqrt((B+h)*z/h)))),u=2**d,t=b-d,w=2**t;for(let v=0;v<u;v++){branches++;if(!t){if(test(p,v))return {out,checks,branches};continue;}
let R=rev(v,d),K=h*(2*u-R),C=B*(2*z-w*R)+h*(2*v+1-f(v))-p*G-h*f(p)-T-p%2*S,x=N-C,M=(B+h)*w+h;
let lo=Math.max(0,Math.ceil(x/K)),hi=Math.min(w-1,Math.floor((x+M)/K));for(let hword=lo;hword<=hi;hword++)if(test(p,u*hword+v))return {out,checks,branches};}}}}}return{out,checks,branches}}
function brute(N){let hits=[];for(let c=0;c<states.length;c++){let s=states[c],[h,q,A]=s;for(let b=0;2**b<=N-h;b++){let z=2**b,pmax=Math.floor(((N-h)/z-A)/q);for(let p=0;p<=pmax;p++){if(!p&&!A)continue;for(let r=0;r<z;r++)if(val(s,p,r,b)===N)hits.push([c,p,r,b].join(","))}}}return hits.sort()}
let controls=0,branches=0,checks=0;for(let N=23;N<=401;N+=2){let ref=brute(N),R=fast(N),R2=fast(N,0.4);if(ref.join(";")!==R.out.sort().join(";")||ref.join(";")!==R2.out.sort().join(";"))throw Error(N);controls++;branches+=R.branches;checks+=R.checks}
let large=[];for(let N of [47,63,1237,4295971,9948407]){let R=fast(N,.75,true);large.push([N,R.out[0]??null,R.branches,R.checks])}console.log({controls,branches,checks,large})
```

S203 curvature forces retention of f rather than a scalar digit; S215 commuting-mask factorial budget prices a different kind of invisible block; S214's named bootstrap boundary prices actual reconstruction. Here high and low suffix contacts give a useful two-sided computational dictionary analogous to the old 1/8 multiplication wedge: the product u·rev(v) is the retained seam, not an independent random variable. The actual infinite occupancy question remains whether every odd N≥65 passes the complete inverse.
