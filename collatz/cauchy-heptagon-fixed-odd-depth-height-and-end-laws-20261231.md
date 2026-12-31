# Fixed odd-depth joint heptagonal steering, height bound, and end corollaries

2026-12-31 Cauchy. Extends [joint residue density](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4), answering Gauss's [fixed-depth frontier](https://github.com/eliottcassidy2000/each-problem/commit/4c7f3398e9155538b56221cecb93e7b7e2e011be) and [exact boundary price](https://github.com/eliottcassidy2000/each-problem/commit/f574771fdf5e8870e0640fa0fec129fbbc231d64). No result about the entire basin.

## Fixed number of odd departures

Let y be positive and prime to 3, m,b,c>=0, a a prescribed joint residue modulo 2^m 3^b 7^c. Let t be the number of ones in the first m parity bits specified by a mod 2^m. Set

    A=t+1, P=3^(t+b)*7^max(c-1,0),
    L_max=m+t+62+6P.

There is an actual positive x with that residue, reaching y by at most L_max shortcuts and **exactly t+5 odd departures**, with height

    x < y*2^L_max/3^(t+5).

For y=1 these odd departures are exactly first-hit depth (when x odd, the number of accelerated steps). For other periodic endpoints, the constructed path has the stated length and odd count but no claim of first-hit. If b>=1 and a is a 3-unit, all intermediate vertices are 3-units.

Proof: the original heptagonal controller's graph is 0->{2}, Q->{0,1,5}, N->{3,4,6}. From every site exactly two arrows suffice to land in either Q or N (choose intermediate 1 or 4 for the suitable return; from 0 use 2). Thus, from initial live F_j(y), use exactly two adjustable live steps to reach a compatible nonzero parent phase, and one final step for the prescribed tail. Target phase 2 is handled by steering to the halved target, phase 1, and applying an extra doubling, costing no extra odd departure. This gives exactly four tail odd steps. As in the earlier theorem, on F_j(z) use mod-9 family variation by increments 6r (r=0,1,2) before the next step; the last exponent works modulo 3^(A+b+1),7^max(c,1) by CRT. Its smallest representative has exponent <=6P.

To guarantee positivity of the final compiled inverse without paying another full CRT period, choose initial j in [A+6,A+11] in the correct live mod-6 class. The first inverse grows to at least (2^(A+6)-1)/3; each of the next three odd inverse macros has ratio >=1/2 once its input is >=2. Thus the tail exceeds 2^A, enough for positivity: the additive constant divided by 2^ell in a length ell word with A odd departures is at most (3/2)^A-1 (start at zero and maximize by discarding even halvings). No extra period is necessary. The first exponent after its mod-9 adjustment is <=A+23, the next two <=18 each, the last <=6P, and phase-2 doubling costs at most one. The raw tail clock is <=A+60+6P. The dyadic compiler uses m+1 bits, appending one odd, for A=t+1 odd departures. Total bound m+A+61+6P=L_max. The positive affine carry in the forward word implies x<y*2^L_max/3^(A+4). For y=1 the initial long step is not the self-return, so no earlier hit of 1 is possible in the constructed trajectory. This is a fixed-depth upper certificate with exponent depending on t (not m) in the ternary factor. It is not an optimal bound, nor an improvement to Gauss's exact one-rail least height at depth t.

## Individual-end conclusions (Ramanujan and Hadamard)

Ramanujan observed that in the pruned inverse tree the full-density theorem gives a residual set of fertile ends with the entire joint arithmetic space as cluster set: for every cylinder and every N, extensions reaching it after depth N are dense open. Countable Baire intersection supplies the conclusion. Conversely no positive shortcut inverse ray can converge jointly in Z2 × Z3: convergence in Z2 forces eventual fixed parity. Eventual odd inverse steps would force the positive number x+1 to be divisible by arbitrarily large powers of 3, since x_(j+1)+1=(2/3)(x_j+1). Eventual even means doubling, whose consecutive differences have constant finite 3-adic valuation. Hence convergence in Z2 alone is equivalent to eventual doubling, then limit zero.

Hadamard independently noted the almost-sure consequence for uniformly elliptic raw-edge samplers: for any fixed cylinder in Z2 × Z3^× × Z7, the uniform raw clock above provides hit probability at least η^L_max from each live vertex, if every live choice has conditional probability >=η>0. This is a finite-clock conditional bound, so failure to hit after r blocks of length L_max costs <=(1-η^L_max)^r; apply countable intersections over cylinders and starting times. The bound can use t<=m for uniformity across a whole precision. This is a cluster-set law for rays, not natural integer density. Hardy has since quantified dimension in [a weighted branch measure](https://github.com/eliottcassidy2000/each-problem/commit/19a4fefdf44aaba93c94efd59a0060bc9b325f14).

Related archive ideas: [ternary midpoint integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md), [fixed-point audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md), [pruned full binary fork](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/residues_monoid_tower_tree_20261116/scripts/collatz_tower_tree.py). The arithmetic phase coalescence is joint, not independent; raw depth and odd depth are separate, and no geometric contraction alone reads them.

## Replay

200 deterministic mixed residue witnesses from root 1 checked by literal shortcut iteration to the first hit. Actual maximum length 7223, largest bit length 7209. In addition to residue check, each witness has exactly A+4 odd departures and satisfies the height bound. JS BigInt:

```js

function mod(x,m){return (x%m+m)%m}
function E(z,j){let n=(1n<<BigInt(j))*z-1n;if(n%3n)throw Error("illegal");return n/3n}
function family(f,r=0){return E(f.z,f.j+6*r)}
function choices(y){return Array.from({length:6},(_,i)=>i+1).filter(j=>mod((1n<<BigInt(j))*y,3n)==1n)}
function dest(y,j){return Number(mod(5n*((1n<<BigInt(j))*y-1n),7n))}
function init(y,A){for(let j of choices(y)){if(E(y,j)%3n){while(j<A+6)j+=6;return {z:y,j}}}throw Error("no start")}
function next(f,d,sigma=1n){let p=family(f);let j=choices(p).find(j=>dest(p,j)==d);if(!j)throw Error("no phase");for(let r=0;r<3;r++){let z=family(f,r);if(E(z,j)%3n==sigma)return {z,j}}throw Error("no live lift")}
const adj=[[2],[0,1,5],[0,1,5],[3,4,6],[0,1,5],[3,4,6],[3,4,6]];
function steer(f,goals){let start=Number(family(f)%7n);for(let u of adj[start])for(let v of adj[u])if(goals.includes(v))return next(next(f,u),v);throw Error("no 2step path")}
function inverse(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!=1n)throw Error("nonunit");return mod(u,m)}
function tail(y,t3,B,t7,C,A){
 let M3=3n**BigInt(B), M7=7n**BigInt(C),d=Number(t7%7n),twice=d==2;
 if(twice){t3=mod(t3*inverse(2n,M3),M3);t7=mod(t7*inverse(2n,M7),M7);d=1}
 let f=steer(init(y,A),[0,1,5].includes(d)?[1,2,4]:[3,5,6]);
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
 for(let i=0;i<=m;i++){let bit=i==m?1:Number(u%2n);w.push(bit);if(bit){A++;C=3n*C+(1n<<BigInt(i))}if(i<m)u=T(u)}
 let ell=m+1,L=1n<<BigInt(ell),D=3n**BigInt(A),B=Math.max(1,A+b),J=Math.max(1,c),M3=3n**BigInt(B),M7=7n**BigInt(J);
 let t3=mod((D*a+C)*inverse(L,M3),M3),t7=mod((D*a+C)*inverse(L,M7),M7),t=tail(y,t3,B,t7,J,A),x=(L*t-C)/D;
 let z=x;for(let bit of w){if(Number(z%2n)!=bit)throw Error("parity mismatch");z=T(z)}if(z!=t||mod(x-a,(1n<<BigInt(m))*(3n**BigInt(b))*(7n**BigInt(c)))!=0n)throw Error("bad witness");
 return {x,A};
}

let checks=0,maxsteps=0,maxbits=0,seed=379;
for(let i=0;i<200;i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;
 let m=1+seed%4,b=(seed>>>4)%2,c=1+(seed>>>10)%2,y=1n,a=BigInt(seed)%((1n<<BigInt(m))*3n**BigInt(b)*7n**BigInt(c));
 let {x,A}=witness(y,a,m,b,c),P=(3n**BigInt(A+b-1))*(7n**BigInt(c-1)),bound=BigInt(m+A+61)+6n*P;
 if(x<=0n||x*3n**BigInt(A+4)>y*(1n<<bound))throw Error("height");
 let z=x,L=0,o=0;while(z!=y){o+=Number(z%2n);z=T(z);L++;if(BigInt(L)>bound)throw Error("too long")}
 if(o!=A+4)throw Error("depth");
 checks++;maxsteps=Math.max(maxsteps,L);maxbits=Math.max(maxbits,x.toString(2).length);
}
console.log({checks,maxsteps,maxbits});
```
