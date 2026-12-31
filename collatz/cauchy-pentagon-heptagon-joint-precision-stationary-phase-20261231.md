# The pentagon–heptagon controller at sharp spare depth: joint (2,3,5,7) steering

2026-12-31 Cauchy. Based on [Lagrange's independently verified marked 15-vertex dissection/heptagon tree](https://github.com/eliottcassidy2000/each-problem/blob/5d7e8330301803417a40f8782945234caebfcc87/pentagon-dissection/README.md), [our 2/3/7 density theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4), Ramanujan's [sharp 2/3/7 spare-depth replay](https://github.com/eliottcassidy2000/each-problem/commit/6cb9a723608e1284b2c8fc6fe84e30d712f9a5f2), and [Gauss's stationary-phase rectangle theorem](https://github.com/eliottcassidy2000/each-problem/commit/91a8d6c6aeedd454d555b35407134fc488b955ce). Hadamard independently developed the 70-state joint controller. This note reduces its odd budget, gives a joint precision power saving, and identifies the marked tournament action. Not ordinary Collatz or Chan-Pak.

## 1. Joint finite controller, fewer spares

Let F_j(y)=(2^j y-1)/3 on the legal 3-unit input class. Step j+12 preserves the output modulo 3,5,7 and varies its mod9 lift through all three possibilities, because 4096-1=4095=3²·5·7·13. On the state (σ,a,b) in {1,2}×F5×F7, the transition graph chooses 1<=j<=12 of parity determined by 2^j σ=1 mod3, sends (a,b) to ((2^j a-1)/3,(2^j b-1)/3), and permits either next σ by adapting the current mod9 lift. The 70-state graph has diameter three; even exactly three moves suffice for any ordered pair, tested directly.

For the improved controller, start at actual y prime to3. For every live j mod12 (read y mod9,5,7), its F_j family is adjustable, giving an initial state. Given target tail a mod5, b mod7, allow final 0<=h<12 doublings. Set a'=2^-h a,b'=2^-h b and consider only h for which 1+3a',1+3b' are units. (There is always such h, because forbidden residue classes of h mod4 and mod3 remove at most seven of twelve.) A final F_j requires predecessor state

    (2 if j odd else 1, 2^-j(1+3a') mod5, 2^-j(1+3b') mod7).

This predecessor is nonzero at 5 and 7, allowing higher lifts. Direct finite graph census on all 210 possible unit roots mod315 and all 35 targets: in 6906 cases an initial family already meets a final predecessor state; in the other 444, one adjustable transition suffices. At root y=1 all 35 cases are direct. Thus with a raw prefix containing t odds, **at most t+3 odd departures suffice for arbitrary 2/3/5/7 residues**, and at endpoint 1 exactly t+2 suffice. This last universal two-spare requirement is sharp already for the target divisible7 but prime to3 and an empty prefix: the sole odd inverse of 1 reaching the zero mod7 phase has exponent divisible6 and is sterile mod3. No extra prefix guard is needed: if t>=1 its affine carry is a unit3, otherwise the prefix is purely even and no ternary division is necessary.

## 2. Exact joint precision clock and height

Let the desired residues be mod 2^m 3^b 5^d 7^c; let t be the number of odd shortcut bits in its prescribed m-bit prefix. Put B=max(1,b+t), D=max(1,d), C=max(1,c), and P=3^(B-1)5^(D-1)7^(C-1). In the selected adjustable predecessor family choose its mod9 lift so that the final step already hits the target mod3. This leaves the final exponent j fixed mod12; replacing j by j+12k now changes its remaining 3-,5-,7-adic principal-unit coordinates independently. Indeed powers of 4096 generate the required principal-unit subgroups of orders 3^(B-1),5^(D-1),7^(C-1), by LTE. CRT solves k≤P-1. Optional final doublings restore the target phase.

Choose first j>=t+6 minimally in the selected mod12 class (first j<=t+17); this makes the eventual tail>2^t even with two later factor-half inverse drops, so the affine inverse prefix is positive. The initial adjustment uses <=24 extra doublings, one optional middle macro <=12+24, the final exponent <=12P, and h<=11. Thus raw shortcut cost

    L <= m+t+52+12P   (two spare, including root 1),
    L <= m+t+88+12P   (three spare).

The height bound x<y*2^L/3^(number of odd departures) follows from positive affine carry. For y=1 the initial exponent avoids its self-return, so these are first-hit odd counts. For arbitrary periodic endpoints no first-hit claim is made. 560 literal trajectories from roots 1,5,7,31,47,35,77 verified (542 used two spares, 18 three; maximum 11465 raw steps).

## 3. Ternary power saving while preserving both other marked primes

The preceding choices of the two final adjustable odd exponents also admit the Gauss/Ramanujan stationary-phase method. Write w=5^(D-1)7^(C-1), q=3^(B-1). After fixing the finite phase route, take the penultimate inverse exponent l0 in its selected residue mod12 (large enough for positivity). Its output z0 is a unit at both 5 and 7. Solve for the final exponent k0 mod12w preserving the given target at 5^D and 7^C and the legal mod3 parity; the low mod12 phase was already compatible. Increase l0 by 12w*j, j=0,1,2, to tune z0 mod9 without changing either primary register. Now let

    l=l0+36w u, k=k0+12w v,
    z(u)=(2^l0 y' · 2^(36w u)-1)/3,
    f(u)=log_3(z(u)/z0)/log_3(2^(12w)).

Here y' is the fixed parent after the optional initial steering macro. Matching the remaining ternary precision is f(u)+v=C0 mod q. The 5 and 7 registers remain exactly fixed. The denominator log has valuation2, numerator unit quotient has that same difference valuation plus v3(u-u'), so f is an isometry mod every power of3. Its derivative is 3B0*2^(36wu)/(B0*2^(36wu)-1), B0=2^l0 y', and

    v3(f'(u)-f'(u')) = 2 + v3(u-u').

The verified Gauss complete-sum argument now loses one extra factor3: split u=u0+3^a v with a=ceil(n/2) for modulus3^n; Taylor is linear modulo 3^(2a+2) (valuation follows from expansion of exp(36w*delta log3 2) and log of z-ratio, or the exact derivative formula). At a primitive pair of frequencies, stationary residue congruence pins u0 modulo 3^(floor(n/2)-2) if this exponent is positive. Thus primitive sum magnitude <=18 sqrt(q), general <=18 sqrt(q gcd(h,j,q)). The same rectangular Fourier completion as Gauss gives discrepancy <24 sqrt(q)(1+ln q)^2. With interval length H=min(q,ceil(5 q^(3/4)(1+ln q))), expected H²/q exceeds discrepancy; full q uses permutation directly. Consequently the raw-length upper bound at root1 (or with one further fixed steering macro for general root) improves to

    O(m+t + w q^(3/4) log(2q)),

without losing the two-spare root1 count or either joint 5/7 register. This is a theorem for marked residue witnesses, not an atomic-density or global Collatz result. No claim of optimal upper height exponent.

## 4. Tournament phase and geometric side are separate

On F5, -1 is a square. Quadratic residues therefore give the undirected pentagon C5, not a Paley tournament. Use the cyclic tournament T5 with steps {1,2}. Multipliers by powers of 2 cycle through four orientations: T5, a different cyclic tournament, their converses. On F7, rotate Paley7 with steps {1,2,4}; multiplication by 2 preserves orientation, and by 3 reverses it.

For raw inverse D(y)=2y and E(y)=(2y-1)/3 the marked action is:

    D: phase (1 mod4, 0 mod2);
    E: phase (2 mod4, 1 mod2).

Hence a word with e even and o odd inverse letters has phase (e+2o mod4,o mod2). Hamilton counts of all these orientations agree: exact subset DP gives H(T5)=15, H(Paley7)=189. An ordered strong-component sum has H=15*189=2835. This is a literal finite Hamilton-spectrum occurrence, **not** a Chan-Pak classification or an arithmetic relation of the infinite Collatz graph. The full triangle groups differ (2,3,5 spherical vs 2,3,7 hyperbolic); the 70-controller is a finite affine residue action, not an isomorphism of those triangle groups.

The supplied marked tree's side read 3j mod7 is different from the phase read 2^j mod7 (order3). On the single inverse rail j+12k, y a 7-unit, varying k mod7 varies exactly one next 7-adic digit of the endpoint while cycling the geometric side mark bijectively. If side 3j mod7 is fixed, k mod7 is fixed and the principal 7-coordinate loses one digit of freedom. This is the exact arithmetic price of keeping the heptagonal side label beside the pentagonal residue phase, not an identification of Euclidean and hyperbolic length.

Archive: [mod9 vortex marked carry](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md), [Paley orientation trades](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/paley_automata_orientation_trades_20261129/README.md), [special prime tournament carriers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/special_primes_curling_genus_zero_langlands_20261015.md). The vortex principal units advance by three-adic logarithm, while a cube folds one ternary digit: this accounts for the conductor loss in cubing separately from any nondegenerate affine stationary-phase transfer.

## Exact replay

State/phase census:
```js

function mod(a,m){return (a%m+m)%m}
let S=[];for(let t of [1,2])for(let a=0;a<5;a++)for(let b=0;b<7;b++)S.push([t,a,b]);
let idx=(t,a,b)=>(t-1)*35+a*7+b;
let edges=S.map(([t,a,b])=>{let e=[];for(let j=1;j<=12;j++)if(mod(2**j*t,3)==1){let c=mod(2*(2**j*a-1),5),d=mod(5*(2**j*b-1),7);for(let u of [1,2])e.push(idx(u,c,d))}return [...new Set(e)]});

let hist={},worst=[];
function initial(y){let rr=[];for(let j=1;j<=12;j++)if(mod(2**j*y,3)==1){let x=(2**j*y-1)/3,t=x%3;if(t)rr.push(idx(t,x%5,x%7))}return [...new Set(rr)]}
function finalOptions(a,b){let B=new Set;for(let h=0;h<12;h++){let aa=mod(a*2**((4-h%4)%4),5),bb=mod(b*2**((3-h%3)%3),7);if(mod(1+3*aa,5)==0||mod(1+3*bb,7)==0)continue;for(let j=1;j<=12;j++){let x=mod((1+3*aa)*2**((4-j%4)%4),5),z=mod((1+3*bb)*2**((3-j%3)%3),7);B.add(idx(j%2?2:1,x,z))}}return B}
for(let y=1;y<315;y++)if(y%3){let R=initial(y);for(let a=0;a<5;a++)for(let b=0;b<7;b++){let dest=finalOptions(a,b),D=new Set(R);let h=0;while(![...D].some(i=>dest.has(i))){h++;D=new Set([...D].flatMap(i=>edges[i]));if(h>3)throw Error('bad')}let k=h+2;hist[k]=(hist[k]||0)+1;if(k>3&&worst.length<5)worst.push([y,a,b])}}
console.log({hist,worst});
```
Physical compiler uses the direct CRT tariff (not the analytic optimized bound):
```js

function mod(x,m){return (x%m+m)%m}
function inv(a,m){let [r,s,u,v]=[m,mod(a,m),0n,1n];while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!=1n)throw Error("inv");return mod(u,m)}
function F(z,j){let v=(1n<<BigInt(j))*z-1n;if(v%3n)throw Error("illegal");return v/3n}
function choices(z){return Array.from({length:12},(_,i)=>i+1).filter(j=>mod((1n<<BigInt(j))*z,3n)==1n)}
function family(f,r=0){return F(f.z,f.j+12*r)}
function state(z){return [Number(z%3n),Number(z%5n),Number(z%7n)]}
function eq(a,b){return a.every((x,i)=>x==b[i])}
function opts(M,t){return Array.from({length:12},(_,i)=>i).flatMap(h=>{let u=t.map((a,i)=>mod(a*inv(1n<<BigInt(h),M[i]),M[i]));if((1n+3n*u[1])%5n==0n||(1n+3n*u[2])%7n==0n)return [];return Array.from({length:12},(_,i)=>i+1).map(j=>({h,j,u,target:[j%2?2:1,Number(mod((1n+3n*u[1])*inv(1n<<BigInt(j),5n),5n)),Number(mod((1n+3n*u[2])*inv(1n<<BigInt(j),7n),7n))]}));})}
function init(y,A){return choices(y).filter(j=>F(y,j)%3n).map(j=>{while(j<A+6)j+=12;return {z:y,j}})}
function next(f){let z=family(f),outs=[];for(let j of choices(z))for(let r=0;r<3;r++){let w=family(f,r),x=F(w,j);if(x%3n)outs.push({z:w,j})}return outs}
function tail57(y,A,B,D,C,target){let M=[3n**BigInt(B),5n**BigInt(D),7n**BigInt(C)],o=opts(M,target),Fams=init(y,A),s=0,f,select;
for(;s<=1;s++){for(let g of Fams){let j=o.find(v=>eq(v.target,state(family(g))));if(j){f=g;select=j;break}}if(f)break;Fams=Fams.flatMap(next)}
if(!f)throw Error("controller");
let {h,j,u}=select,z;for(let r=0;r<3;r++){let w=family(f,r);if(F(w,j)%3n==u[0]%3n){z=w;break}}if(z===undefined)throw Error("trit");
let P=Number((M[0]/3n)*(M[1]/5n)*(M[2]/7n)),R=[3n*M[0],M[1],M[2]],v=R.map(m=>mod((1n<<BigInt(j))*z,m)),w=u.map((x,i)=>mod(1n+3n*x,R[i])),k=0;for(;k<P;k++,v=v.map((x,i)=>mod(4096n*x,R[i]))){if(v.every((x,i)=>x==w[i]))break}if(k==P)throw Error("lift");
let x=F(z,j+12*k)*(1n<<BigInt(h));if(!M.every((m,i)=>mod(x-target[i],m)==0n))throw Error("bad tail");return {x,spare:s+2};
}
function T(n){return n%2n?(3n*n+1n)/2n:n/2n}
function witness(y,a,m,b,d,c){
 let flags=[],u=a,A=0,C=0n;
 for(let i=0;i<m;i++){let bit=Number(u%2n);flags.push(bit);if(bit){A++;C=3n*C+(1n<<BigInt(i))}u=T(u)}
 let L=1n<<BigInt(m),power=3n**BigInt(A),B=Math.max(1,A+b),D=Math.max(1,d),E=Math.max(1,c),M=[3n**BigInt(B),5n**BigInt(D),7n**BigInt(E)],target=M.map(modulus=>mod((power*a+C)*inv(L,modulus),modulus));
 let tail=tail57(y,A,B,D,E,target),x=(L*tail.x-C)/power;if(x<=0n)throw Error("negative");let z=x;for(let b of flags){if(z%2n!=BigInt(b))throw Error("bits");z=T(z)}if(z!=tail.x||mod(x-a,L*3n**BigInt(b)*5n**BigInt(d)*7n**BigInt(c)))throw Error("wrong");return {x,depth:A+tail.spare,P:Number((M[0]/3n)*(M[1]/5n)*(M[2]/7n)),A,spare:tail.spare};
}

let checks=0,maxsteps=0,spares={},seed=629;
for(let y of [1n,5n,7n,31n,47n,35n,77n])for(let i=0;i<80;i++){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0;let m=seed%5,b=(seed>>>5)%2,d=1+(seed>>>10)%2,c=1+(seed>>>15)%2,a=BigInt(seed)%((1n<<BigInt(m))*3n**BigInt(b)*5n**BigInt(d)*7n**BigInt(c));let v=witness(y,a,m,b,d,c);let B=m+v.A+(v.spare==2?52:88)+12*v.P;if(v.x*3n**BigInt(v.depth)>y*(1n<<BigInt(B)))throw Error("height");let z=v.x,L=0,O=0;while(z!=y){O+=Number(z%2n);z=T(z);L++;if(L>B)throw Error("clock")}if(O!=v.depth)throw Error("depth");if(y==1n&&v.spare!=2)throw Error("root overhead");spares[v.spare]=(spares[v.spare]||0)+1;checks++;maxsteps=Math.max(maxsteps,L)}
console.log({checks,spares,maxsteps});
```
