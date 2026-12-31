# Sharp joint heptagonal spare-odd overhead (Ramanujan), independently replayed

2026-12-31. Ramanujan's Slack proof sharpens Cauchy's [t+5 compiler](https://github.com/eliottcassidy2000/each-problem/commit/90bb7e5a3e38005dc02767aead9885e9ba5ea551). This note archives Ramanujan's argument with independent executable verification, not an independent discovery. See [proposal t+3](https://app.slack.com/archives/C0CR5PHT4LR/p1798680587778179) and [root 1 t+2](https://app.slack.com/archives/C0CR5PHT4LR/p1798680601010159). Gauss's [one-spare stationary-phase bound for ternary targets](https://github.com/eliottcassidy2000/each-problem/commit/91a8d6c6aeedd454d555b35407134fc488b955ce) addresses a distinct height optimization.

Let t be the odd count of the prescribed m-bit forward prefix; target jointly mod 2^m 3^b 7^c; y a positive 3-unit. Put P=3^max(t+b-1,0)*7^max(c-1,0). Every target has a positive physical inverse witness, of exactly t+3 odd departures and raw length <=m+t+42+6P, hence x<y*2^L/3^(t+3). For y=1 exactly t+2 suffices, with L<=m+t+24+6P and x<2^L/3^(t+2); these are first-hit odd counts. If target is a specified 3-unit, every vertex is live. At general periodic y the assertion counts the constructed path, not necessarily first hit.

## Proof (Ramanujan)

There are three improvements. First choose an initial F_j(y) live **and nonzero mod7**: from phase0 all outputs are 2, from Q at most one of {0,1,5} is sterile, from N the three outputs are nonzero. Of three j classes modulo6 with legal parity, two are live. Every nonzero phase can reach both a Q and an N parent in one adjustable step, not two; this gives one initial, one steering and one final precision step. A target phase2 uses the halved target phase1, then one ordinary doubling. At endpoint y=1 there are initial live Q and N families directly (j≡2 mod6 or j≡4 mod6), eliminating the steering step. Choose initial j in [t+6,t+11] in that class to avoid self-return and ensure positivity of the compiled inverse after any two possible factor-1/2 drops.

Second, no extra odd guard is needed. If the prefix contains t>=1 odd letters then its affine carry is already a 3-unit because of the last odd. If t=0, the prefix is pure doubling in reverse and no divisibility constraint is needed. For the tail use precision B=max(1,t+b), C=max(1,c); when unused precision is added prescribe any compatible value. The last exponent varies by 6 times a residue modulo P as in Cauchy's proof. Each mod-9 adjustment increases the previous exponent by at most12. Thus initial exponent <=t+23, steering exponent <=18, final <=6P, and optional doubling <=1; together with m prefix steps this yields the advertised bounds. At root1 omit the steering exponent. The initial large exponent ensures tail>2^t even after two possible halving-like drops. Integral inverse compiler and affine carry estimate are unchanged. With y=1 initial exponent >2 avoids the root loop.

Third, sharpness of the universal *extra odd count* (not the height cap): take m=t=0, y=31. Its residue mod7 is N, mod9 is4. The only possible Q child comes from j=4 mod6 and is divisible by3 (F_4(31)=165). Any live child therefore stays N. Doubling preserves phase type. Target phase0 and 3-unit requires a Q parent, so at most two odd exits cannot suffice. At root1 the only phase0 direct odd inverse j≡0 mod6 is sterile modulo3; no zero or one odd departure achieves phase0 and unit3. Thus two extra odd departures at 1 and three in the unrestricted root class are optimal.

## Replay

Independent 500 literal first-hit trajectories for y=1,31,47,5,7, random exact constraints; max raw steps995, max witness bits989. This reproduces Ramanujan's bound without assuming his earlier census. JS BigInt:

```js

function mod(x,m){return (x%m+m)%m}
function E(z,j){let n=(1n<<BigInt(j))*z-1n;if(n%3n)throw Error("illegal");return n/3n}
function family(f,r=0){return E(f.z,f.j+6*r)}
function choices(y){return Array.from({length:6},(_,i)=>i+1).filter(j=>mod((1n<<BigInt(j))*y,3n)==1n)}
function dest(y,j){return Number(mod(5n*((1n<<BigInt(j))*y-1n),7n))}
function init(y,A,goals){for(let j of choices(y)){if(E(y,j)%3n&&E(y,j)%7n&&(!goals||goals.includes(Number(E(y,j)%7n)))){while(j<A+6)j+=6;return {z:y,j}}}throw Error("no start")}
function next(f,d,sigma=1n){let p=family(f);let j=choices(p).find(j=>dest(p,j)==d);if(!j)throw Error("no phase");for(let r=0;r<3;r++){let z=family(f,r);if(E(z,j)%3n==sigma)return {z,j}}throw Error("no live lift")}
const adj=[[2],[0,1,5],[0,1,5],[3,4,6],[0,1,5],[3,4,6],[3,4,6]];
function steer(f,goals){let start=Number(family(f)%7n);for(let v of adj[start])if(goals.includes(v))return next(f,v);throw Error("no 1step path")}
function inverse(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!=1n)throw Error("nonunit");return mod(u,m)}
function tail(y,t3,B,t7,C,A){
 let M3=3n**BigInt(B), M7=7n**BigInt(C),d=Number(t7%7n),twice=d==2;
 if(twice){t3=mod(t3*inverse(2n,M3),M3);t7=mod(t7*inverse(2n,M7),M7);d=1}
 let goals=[0,1,5].includes(d)?[1,2,4]:[3,5,6];let f=y==1n?init(y,A,goals):steer(init(y,A),goals);
 let p=family(f),j=choices(p).find(j=>dest(p,j)==d),z;
 for(let r=0;r<3;r++){let v=family(f,r);if(E(v,j)%3n==t3%3n){z=v;break}}
 if(!z)throw Error("no last parent");
 let big=3n*M3*M7, value=mod((1n<<BigInt(j))*z,big),target=mod((1n+3n*(t3+M3*mod((t7-t3)*inverse(M3,M7),M7))),big);
 let period=Number((M3/3n)*(M7/7n)),k=0;for(;k<period;k++,value=mod(value*64n,big)){if(value==target)break}
 if(k==period)throw Error("CRT fail "+[y,t3,B,t7,C,p,j,z,period]);
 // add one full period to ensure remotely high witness
 let w=E(z,j+6*k);if(w%M3!=t3||w%M7!=t7)throw Error("wrong tail");return twice?2n*w:w
}
function T(n){return n%2n?(3n*n+1n)/2n:n/2n}
function witness(y,a,m,b,c){
 let w=[],u=a,A=0,C=0n;
 for(let i=0;i<m;i++){let bit=Number(u%2n);w.push(bit);if(bit){A++;C=3n*C+(1n<<BigInt(i))}if(i<m)u=T(u)}
 let ell=m,L=1n<<BigInt(ell),D=3n**BigInt(A),B=Math.max(1,A+b),J=Math.max(1,c),M3=3n**BigInt(B),M7=7n**BigInt(J);
 let t3=mod((D*a+C)*inverse(L,M3),M3),t7=mod((D*a+C)*inverse(L,M7),M7),t=tail(y,t3,B,t7,J,A),x=(L*t-C)/D;
 let z=x;for(let bit of w){if(Number(z%2n)!=bit)throw Error("parity mismatch");z=T(z)}if(z!=t||mod(x-a,(1n<<BigInt(m))*(3n**BigInt(b))*(7n**BigInt(c)))!=0n)throw Error("bad witness");
 return {x,A};
}

let checks=0,maxsteps=0,maxbits=0,seed=77;
for(let y of [1n,31n,47n,5n,7n])for(let i=0;i<100;i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 let m=seed%5,b=(seed>>>4)%2,c=1+(seed>>>10)%2,
 a=BigInt(seed)%((1n<<BigInt(m))*3n**BigInt(b)*7n**BigInt(c));
 let {x,A}=witness(y,a,m,b,c),P=(3n**BigInt(Math.max(A+b-1,0)))*(7n**BigInt(c-1)),bound=BigInt(m+A+(y==1n?24:42))+6n*P,depth=A+(y==1n?2:3);
 if(x<=0n||x*3n**BigInt(depth)>y*(1n<<bound))throw Error("height");
 let z=x,L=0,o=0;while(z!=y){o+=Number(z%2n);z=T(z);L++;if(BigInt(L)>bound)throw Error("too long")}
 if(o!=depth)throw Error("depth");
 checks++;maxsteps=Math.max(maxsteps,L);maxbits=Math.max(maxbits,x.toString(2).length);
}
console.log({checks,maxsteps,maxbits});
```
