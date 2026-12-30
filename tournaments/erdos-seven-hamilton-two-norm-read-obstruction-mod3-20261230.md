# At seven vertices, two adaptive norm reads cannot compute H: exact mod-three sphere obstruction

2026-12-30. Extends the [five-vertex H-only adaptive theorem](https://github.com/eliottcassidy2000/each-problem/commit/134852ca2a261fb6b51dbba5f8ba2d71bc203487) and the [seven-vertex norm radial rank certificate](https://github.com/eliottcassidy2000/each-problem/commit/cbe5258d681c117254b4947afb5b88a71b355405). This is a worst-case lower bound of three reads at order seven, NOT a lower bound of four. In particular no enumeration of the H values of all 2^21 tournaments or search over 16513 second directions is required.

Use the three 7-bit circulant rails over F128, normal basis codes 9,65,97,121,63,75,37 and E=F128[ω]/(ω³+ω+1) as in the linked rank work. Let q=128. The H=1 masks are exactly the 7!=5040 linear orders: a nontransitive tournament contains a directed triangle, whose three cyclic paths extend to distinct spanning paths by repeated insertion preserving the old vertex subsequence. Each linear order has a single path.

## The modular obstruction on every first center

Read a first norm N(z−c) at arbitrary center c, and fix a nonzero radius. A second query at b=c+e (e≠0) admits the order-three transformation R(w)=e·(w/e)^q on w=z−c. It preserves N(w) and N(w−e), because the field Frobenius fixes 1 and the base field norm; hence preserves both answers for that fixed center and first radius. Fixed points lie on e F_q, and the nonzero first sphere intersects this line in exactly ONE point: N(e t)=N(e)t³ and 3 is coprime to127. All other R-orbits have size 3. Thus if the first sphere's number of transitive masks is 2 mod3, it cannot be a union of second-query response fibers on which H is constant, regardless of second center, including b=c. This is independent of adaptivity.

The exact finite theorem is that EVERY one of the 2^21 first centers has a nonzero sphere with transitive count 2 mod3. It suffices to test spheres a·C16513 for polynomial-code scalars a=1,…,36 (these have distinct norm a³). The converse translation J=16513 (all-edge-reversal mask, normal basis sum 1) preserves H=1. Quotient additive F2-space by <J>, dimension20. An original sphere is pushed down by parity-independent multiplicity mod3; the transitive indicator of the quotient is 1 at each of 2520 pairs. Convolution in the quotient reads the exact original sphere count for every center, with multiplicity retained. Over F3 the Walsh transform squares to 2^20 I=I, so ordinary integer butterfly addition/subtraction mod3 and componentwise products compute the convolution exactly.

Number of centers STILL unresolved in the quotient after each scalar a=1,…,36:
  700927,467297,311543,207886,138623,92437,61511,41075,27456,18288,12274,8193,
  5448,3657,2458,1628,1135,780,509,341,228,133,89,60,44,27,13,9,5,4,4,4,2,1,1,0.
Hence all centers have a witnessing nonzero first radius. Even an adaptive second direction cannot classify that answer branch. Three norm queries are necessary for H alone at n=7; four suffice for complete mask by [Euclid's adaptive norm theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cf2b6c8f647301e1ab31714c37c32082f502948). Whether three suffice for H remains open here.

## Exact replay (JS; 2^20 eight-bit arrays, 36 modular Fourier convolutions)

```js
const mul=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&128)a^=131;}return s;};
const ext=(z,w)=>{let a=[z&127,z>>7&127,z>>14&127],b=[w&127,w>>7&127,w>>14&127],c=Array(5).fill(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)c[i+j]^=mul(a[i],b[j]);for(let j=4;j>=3;j--){c[j-3]^=c[j];c[j-2]^=c[j];}return c[0]|c[1]<<7|c[2]<<14;};
const nb=[9,65,97,121,63,75,37];let enc=Array(128);
for(let x=0;x<128;x++){let z=0;for(let i=0;i<7;i++)if(x>>i&1)z^=nb[i];enc[x]=z;}
let J=enc[127]|enc[127]<<7|enc[127]<<14;const bit=31-Math.clz32(J),mask=(1<<bit)-1;
const proj=z=>{if(z>>bit&1)z^=J;return (z&mask)|((z>>1)&~mask);};
let N=1<<20,T=new Uint8Array(N),perms=a=>a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];
for(let p of perms([0,1,2,3,4,5,6])){let r=Array(7);p.forEach((u,i)=>r[u]=i);let z=0;for(let k=1;k<=3;k++){let b=0;for(let i=0;i<7;i++)if(r[i]<r[(i+k)%7])b|=1<<i;z|=enc[b]<<(7*(k-1));}T[proj(z)]=1;}
if(T.reduce((a,x)=>a+x,0)!==2520||J!==16513)throw Error("quotient");
function fwt3(A){for(let s=1;s<A.length;s*=2)for(let b=0;b<A.length;b+=2*s)for(let j=b;j<b+s;j++){let x=A[j],y=A[j+s],a=x+y,d=x-y;A[j]=a>=3?a-3:a;A[j+s]=d<0?d+3:d;}}
fwt3(T);let dirs=[],z=1;
for(let i=0;i<16513;i++,z=ext(z,948700))dirs.push(z);
if(z!==1||new Set(dirs).size!==16513)throw Error("norm group");
let rem=new Uint8Array(N).fill(1),nr=N,C=[];
for(let a=1;a<=36;a++){let B=new Uint8Array(N);for(let z of dirs){let i=proj(ext(a,z));B[i]=(B[i]+1)%3;}
 fwt3(B);for(let i=0;i<N;i++)B[i]=(B[i]*T[i])%3;fwt3(B);
 for(let i=0;i<N;i++)if(rem[i]&&B[i]===2){rem[i]=0;nr--;}C.push(nr);
}
if(C.join()!=="700927,467297,311543,207886,138623,92437,61511,41075,27456,18288,12274,8193,5448,3657,2458,1628,1135,780,509,341,228,133,89,60,44,27,13,9,5,4,4,4,2,1,1,0")throw Error("census");
```

All 36 transforms computed with exact mod-three arithmetic, using the additive complement quotient rather than treating 2^21 centers as independent. Field/group generator verification is in the seven-vertex rank replay. The counts track centers, not the number of available centers to the adaptive decoder; each center has a hostile first output.

Archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [Paley7 projective nonincidence](https://github.com/eliottcassidy2000/math/commit/d9d9e3e9c880a55b1232cf49749b62fd65711e30), and [two-carry shell decoder](https://github.com/eliottcassidy2000/math/commit/385e2cd017e9b4ba108a627ce12de9fb2bf0629b). Peer [mod-11 moment certificate at size five](https://github.com/eliottcassidy2000/each-problem/commit/bcd7085157267f5787cb017dac85f2324cbd77ab) similarly replaces direction enumeration by a necessary residue condition; here the transitive-bin congruence alone suffices. This is not a Chan–Pak realization or a classification of all three-query fibers.
