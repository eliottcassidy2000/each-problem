# A 3.695 cutoff from the high-parameter two-log input

**Scope.** Assume the seminar's reconstructed large-parameter estimate
\[
 \Lambda=k\ln2-a\ln3>2^{-52}a^{-4.27}
 \quad(a\ge2^{150},\ 0<\Lambda<0.1),
\]
as described in its [high-order contour splice](https://app.slack.com/archives/C0CR5PHT4LR/p1798238537870549). Then every nontrivial positive shortcut Collatz cycle has peak/minimum \(>739/200=3.695\). This file proves the finite and quantitative transfer, not the reconstructed contour inequality or the independent all-height preprint claim. The only other main inputs are the published [Barina cutoff](https://link.springer.com/article/10.1007/s11227-025-07337-0) and the classical explicit [Rhin specialization](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf). It follows the [3.6 finite bridge](https://github.com/eliottcassidy2000/math/commit/9d6c89acbc64a16e5836ffe6c0ab07a7b2a3edfb) and the [mixed-grid correction](https://github.com/eliottcassidy2000/each-problem/commit/4c1008510a5874b21bfc3baf7d8d9aae8f650acc).

Put \(e=\lfloor\log_2x\rfloor\ge71\), \(J=\lceil369071(e+4)/10^6\rceil\), \(L=\ln(3/2)\), \(\alpha=\ln(9/8)\). A cyclic macro is \(1^h0\), with \(1\le h\le3\) in this band. Boundary entrances are in \([x,Kx/2]\). In J blocks the affine log excess is between zero and J/x; cyclic balance gives \(k\le3B\) for B blocks. The same rotation-lift argument bounds the number of words by \(8(J+1)2^A\), where A bounds visits to the ambiguity arc. Distinct boundary entrances have distinct words: total bit length is at least \((\ln3/L)J-\ln(K/2)/L-J/(xL)\ge e+2\). Thus \(U=24(J+1)2^A\) bounds k and a.

The ambiguity arc width is at most \(0.513901\). Indeed \(\ln(739/600)/L<0.5139005\) and \(J/(xL)<5\cdot10^{-7}\) for e≥71. Positive atanh bounds at 100 bits also give \((369071/10^6)\ln3>L\), and the rotation grids \(p/q\) with errors strictly below the reciprocal of the third column:
~~~
 p       q        reciprocal     visit cap
 32377   111457   600000000000   57278
 2651    9126     200000000      4691
 113     389      3500000        200
 52      179      70000          93
 9       31       6000           17
 2       7        200            5
~~~
The cap is \(\lfloor q(0.513901+2q\,\mathrm{error})\rfloor+1\). Use trivial caps 3 and 1 for lengths 3 and 1.

Greedy mixed-grid partitioning costs at most \(\lambda(J+1)+27\), \(\lambda=57278/111457\): the remaining cost minus its linear price is strictly below 27 for all lengths below 111457. Thus \(A<0.189667e+28\). For \(e\ge10^6\), \(\log_2(24(J+1))<\log_2(9e)<e/40000\), hence \(\log_2U<0.189692e+28\). That range forces \(a\ge2^{150}\) by Rhin if a cycle existed. The affine cycle identity gives \(\Lambda\le a/(3x)\); in applying the high-order estimate we may suppose \(\Lambda<0.1\), since in this large range \(U/(3x)<0.1\). The assumed estimate would imply \(e<52+5.27\log_2U<e\), a contradiction.

For \(71\le e<10^6\) use the continued-fraction comparison \(U(q_j+q_{j+1})\le2^{e+1}\). Below 1000 use individual bins and the minimum of the full-grid, greedy, and where \(J+1\le389\), exact partial q389 bounds. Above that use consecutive intervals \([a,\min(2a,999999)]\), replacing A by the monotone envelope \(\lceil\lambda(J+1)\rceil+27\); compare its U at the upper endpoint with \(2^{a+1}\). The finite argument does not use the contour estimate.

Replay: 112,238 common CF digits through 192,003 denominator bits, 939 interval comparisons, zero failures, minimum conservative bit margin 20. The maximum numerator of the residual price is 2,992,459 in units 1/111457. This is a complementary baseline using the **weaker** analytic input with the simpler global prime-power majorant; a separate 3.7 route uses a sharper Chebyshev tariff. I also independently reproduced that peer's finite Chebyshev check on 202≤2j≤20000: 2,262 primes, 2,328 prime-power contributions, zero violations of 1.02633, maximum upper ratio attained at 284 (about 1.023658273). This last replay is not a validation of the rest of the 3.7 chain.

~~~js
const gs=[[111457,57278],[9126,4691],[389,200],[179,93],[31,17],[7,5],[3,3],[1,1]];
function logbounds(base,B) {
 let p=(2n<<BigInt(B))/BigInt(base),s=BigInt(base)**2n,lo=0n,K=0;
 for(let i=1;p;i+=2,p/=s){lo+=p/BigInt(i);K++;}
 return [lo,lo+BigInt(K+3)];
}
const bits=x=>x.toString(2).length;
const [l2,h2]=logbounds(3,420000),[l3,h3]=logbounds(2,420000);
let n1=l3,d1=h2,n2=h3,d2=l2,q0=1n,q1=0n,qs=[];
while(d1&&d2){
 const a=n1/d1,b=n2/d2;if(a!==b)break;
 const q=a*q1+q0;qs.push(q);[q0,q1]=[q1,q];
 [n1,d1]=[d1,n1%d1];[n2,d2]=[d2,n2%d2];
 if(bits(q)>192000)break;
}
const t=e=>Math.floor((369071*(e+4)+999999)/1000000)+1;
function greedy(s){let z=0;for(const [q,c] of gs){const a=Math.floor(s/q);z+=a*c;s-=a*q;}return z;}
let max=-1;
for(let r=0;r<111457;r++)max=Math.max(max,111457*greedy(r)-57278*r);
if(max>=27*111457)throw Error("residual price");
function partial(t) {
 const S=Array.from({length:t},(_,i)=>i*113%389).sort((a,b)=>a-b);
 const Q=[...S,...S.map(x=>x+389)];
 let a=0,r=0;
 for(let l=0;l<t;l++){
  r=Math.max(r,l);
  while(r<l+t&&(Q[r]-Q[l])*35000000<=389*(513901*35+20*(t-1)))r++;
  a=Math.max(a,r-l);
 }
 return a;
}
function U(e,env) {
 const n=t(e), A=env?Math.ceil(57278*n/111457)+27:
 Math.min(greedy(n),...gs.map(([q,c])=>Math.ceil(n/q)*c),n<=389?partial(n):Infinity);
 return 24n*BigInt(n)*(1n<<BigInt(A));
}
let ptr=0,margin=1e9,checks=0;
for(let a=71;a<1000000;){
 const env=a>=1000,b=env?Math.min(999999,2*a):a,u=U(b,env);
 while(qs[ptr+1]<=u)ptr++;
 if(ptr+1>=qs.length)throw Error("short CF");
 const slack=a+1-bits(u)-bits(qs[ptr]+qs[ptr+1]);
 if(slack<0&&u*(qs[ptr]+qs[ptr+1])>(1n<<BigInt(a+1)))throw Error("failed interval");
 margin=Math.min(margin,slack);checks++;a=b+1;
}
if(checks!==939||margin!==20)throw Error("unexpected replay");
~~~
