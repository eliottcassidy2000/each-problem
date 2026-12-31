# Transfer 1895 — S581 exact one-endpoint truncated CRT rays for cover compatibility

Actual source [S581 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57196-L57204), [large-owner residue sieve](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_large_owner_residue_sieve_s581.py) and [actual translator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_cover_to_congruence_translator_s574.py). The latter tests strict endpoint inequalities for an open component and the former stores complete periodic residue sets; both can be refined. An open safe component is covered by the CLOSED danger set, so endpoints can coincide with either wall; and same-tooth feasibility is not purely periodic in w because the interval width is multiplied by w.

## Exact ray law

Fix an open interval I=(a,b), L=b−a>0, rational a,b (unwrap if necessary). For v=nw, threshold h=H/D with 0<h<1/2, write na=p/m in lowest terms. Define r∈{0,…,m−1} as p w mod m. Necessary and sufficient for I to fit in ONE closed bad tooth is:

* if r/m≤h, then w≤(h−r/m)/(nL);
* if r/m≥1−h, then w≤(1+h−r/m)/(nL);
* otherwise impossible.

For proof let t0=nwa, t1=t0+nwL. A tooth is [j−h,j+h] for integer j; the only candidates are floor(t0) and ceil(t0), and the left-endpoint inclusion is exactly the stated phase split. The remaining allowance at the right wall gives the cap. Equality is allowed (the OPEN component is still covered). Hence for each allowed residue r the multiplier constraint is ONE truncated arithmetic ray

w≡p^(−1)r mod m, 1≤w≤K_r,

where K_r is the integer floor of the corresponding bound. This formulation uses only the denominator of ONE endpoint, not the lcm of both endpoints or all owner charts. A reversed formula from the right endpoint is equally valid; choose the smaller modulus.

Intersect components by generalized CRT on a pair of rays and take minimum of their caps; discard if least positive representative is larger than the cap. Keep moduli as BigInts; no dense enumeration of the lcm, and no loss of bounded feasibility. This finite deterministic algorithm is exact; no polynomial or uniformly small state bound is asserted. All positive w are exhausted automatically by at least one component (K≤2h/(nL)) if the original safe set contains a nonempty component. An arbitrary imposed finite search bound may also be intersected.

At h=1/n with left owner a=(k n+1)/(nu), the reduced denominator m divides u. If u<n, only r=0 can fit the left or right phase bands, so exact centre pin and the half-tooth cap 1/(n²L) reproduce Lemmas E/F. For large owners this compiler prices all allowable off-centre shifts, without assuming actual endpoint-owner choices independent. For n=14, I=(13/196,15/196) is completely covered by w=1, with equality at both walls; w=15 is in the same residue class modulo 14 but cannot cover it. This demonstrates why pure periodic residue alignment and strict endpoint testing are not exact general replacements. It is an interval counterexample, not an assertion about every prior sampled physical core.

## Independent exact replay

79,204 comparisons on mixed arbitrary rational component banks and 30,000 comparisons on designed cover banks (including endpoint equalities), against direct tooth containment. A further 1,500 deterministic 12-speed n14 cores at heights 22 and 60 had no live ray; their small caps make this a diagnostic, not an all-short residual proof.

Core standalone replay for designed banks:
```js
let checks=0,states=0,seed=99;const rnd=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a},mod=(a,b)=>(a%b+b)%b;
function inv(a,m){if(m===1n)return 0n;let x=0n,X=1n,b=m;while(a){let q=b/a;[b,a]=[a,b%a];[x,X]=[X,x-q*X]}return mod(x,m)}
function crt(a,m,b,n){let g=gcd(m,n);if((b-a)%g)return null;let l=m/g*n;return [mod(a+m*mod((b-a)/g*inv(m/g,n/g),n/g),l]}
function rays(I,n,H,D,B){let [a,b,c,d]=I.map(BigInt),g=gcd(n*a,b),p=n*a/g,m=b/g,Ln=c*b-a*d,Ld=d*b,z=[];
 for(let rem=0n;rem<m;rem++){
  let num;if(rem*D<=H*m)num=H*m-rem*D;else if(rem*D>=(D-H)*m)num=(D+H)*m-rem*D;else continue;
  let bound=num*Ld/(D*m*n*Ln);bound=bound<B?bound:B;let r=mod(rem*inv(p,m),m);if((r||m)<=bound)z.push([r,m,bound])
 }return z
}
function cross(A,B){let z=[];for(let [a,m,c]of A)for(let [b,n,d]of B){let x=crt(a,m,b,n);if(x){let cap=c<d?c:d;if((x[0]||x[1])<=cap)z.push([...x,cap])}}return z}
function direct(I,n,H,D,w){let [a,b,c,d]=I.map(BigInt),v=n*w,j=v*a/b;for(let k=j;k<=j+1n;k++)if(v*a*D>=(k*D-H)*b&&v*c*D<=(k*D+H)*d)return true;return false}
for(let z=0;z<500;z++){
 let n=3+rnd(12),w=1+rnd(30),D=n,B=60,Is=[],count=1+rnd(4);
 for(let i=0;i<count;i++){let j=1+rnd(n*w-1),a=2*(j*n-1)+rnd(2),b=2*n*n*w,c=2*(j*n+1)-rnd(2);Is.push([a,b,c,b])}
 let N=BigInt(n),DD=BigInt(D),BB=BigInt(B),A=[[0n,1n,BB]];
 for(let I of Is)A=cross(A,rays(I,N,1n,DD,BB));states+=A.length;
 if(!A.some(([r,m,k])=>BigInt(w)<=k&&mod(BigInt(w),m)===r))throw Error(["designed",z,w]);
 for(let k=1n;k<=BB;k++){
  let act=Is.every(I=>direct(I,N,1n,DD,k)),pred=A.some(([r,m,b])=>k<=b&&mod(k,m)===r);
  if(act!==pred)throw Error([z,String(k)]);checks++
 }
}
console.log({checks,states})
```

Archive lenses: [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [seven-unit fixed-14 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/79f8a97719c3521bf30364ca8244f8e8524c9c79) closes one physical branch; the ray compiler can test arbitrary remaining multiplier banks with the exact physical endpoints. No general Cprime or LRC proof.
